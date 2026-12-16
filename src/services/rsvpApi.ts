import { weddingConfig } from '../weddingConfig';
import { GuestRsvpRecord, RSVP_STORAGE_KEY } from '../types/rsvp';

export interface SubmitRsvpResponse {
  ok: boolean;
  emailStatus?: 'Sent' | 'Queued' | 'Skipped (No Email)' | string;
  error?: string;
}

/**
 * Finds the matching RSVP record for a given guest or family.
 */
export function findSavedRsvpRecord(
  records: GuestRsvpRecord[],
  guestId: string,
  guestName: string,
  familyId?: string
): GuestRsvpRecord | undefined {
  return records.find((r) => {
    if (r.familyId && familyId) {
      return r.familyId === familyId;
    }
    if (r.guestId) {
      return r.guestId === guestId;
    }
    return !r.familyId && !familyId && r.guestName.toLowerCase() === guestName.toLowerCase();
  });
}

/**
 * Upserts a single RSVP record into localStorage.
 */
export function saveRsvpToLocalStorage(newRecord: GuestRsvpRecord): void {
  try {
    const existing: GuestRsvpRecord[] = JSON.parse(
      localStorage.getItem(RSVP_STORAGE_KEY) || '[]'
    );
    const filtered = existing.filter((r) => {
      if (newRecord.familyId && r.familyId) {
        return r.familyId !== newRecord.familyId;
      }
      if (newRecord.guestId && r.guestId) {
        return r.guestId !== newRecord.guestId;
      }
      return r.guestName.toLowerCase() !== newRecord.guestName.toLowerCase();
    });
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify([newRecord, ...filtered]));
  } catch {
    // ignore storage errors
  }
}

/**
 * Sends RSVP submission to the Google Apps Script Web App.
 * Uses text/plain to avoid CORS preflight failures against script.google.com.
 */
export async function submitRsvpToSheet(record: GuestRsvpRecord): Promise<SubmitRsvpResponse> {
  const apiUrl = weddingConfig.rsvp.apiUrl;
  if (!apiUrl) {
    return { ok: true, emailStatus: 'Skipped (No API URL)' };
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      return { ok: false, error: `Server responded with status ${response.status}` };
    }

    const data = await response.json();
    if (!data?.ok) {
      return { ok: false, error: data?.error || 'Failed to record RSVP on server.' };
    }

    return { ok: true, emailStatus: data.emailStatus };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error submitting RSVP.',
    };
  }
}

/**
 * Loads all RSVP records from Google Sheets via the Apps Script Web App.
 */
export async function fetchRsvpsFromSheet(): Promise<GuestRsvpRecord[] | null> {
  const apiUrl = weddingConfig.rsvp.apiUrl;
  if (!apiUrl) return null;

  try {
    const separator = apiUrl.includes('?') ? '&' : '?';
    const response = await fetch(`${apiUrl}${separator}t=${Date.now()}`, {
      method: 'GET',
    });
    if (!response.ok) return null;

    const data = await response.json();
    if (data?.ok && Array.isArray(data.records)) {
      return data.records as GuestRsvpRecord[];
    }
    return null;
  } catch {
    return null;
  }
}
