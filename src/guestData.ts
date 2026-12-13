export interface GuestProfile {
  id: string;
  name: string;
  allowedPlusOnes: number;
  invitedEventIds: string[]; // IDs: 'garba' | 'vidhi' | 'lagna' | 'reception'
  familyId?: string; // Grouping identifier so unrelated families with same last name aren't mixed
  familyGroupName?: string; // Display name for the family unit
  searchable?: boolean; // Set false for placeholders like "Plus 1", "Baby", "Kid 1"
  disambiguationHint?: string; // Optional label shown if two guests share the exact same full name
  note?: string;
}

export type GuestLookupResult =
  | { status: 'found'; guest: GuestProfile }
  | { status: 'ambiguous-first-name'; query: string }
  | { status: 'ambiguous-full-name'; query: string; matches: GuestProfile[] }
  | { status: 'not-found'; query: string };

/**
 * GUEST DATABASE
 * Testing family group: Ishaan Goswami, Yogesh Goswami, Jigna Goswami, Keya Goswami
 * All invited to all 4 wedding events
 */
export const mockGuestsDatabase: GuestProfile[] = [
  {
    id: "guest-ishaan-goswami",
    name: "Ishaan Goswami",
    allowedPlusOnes: 0,
    invitedEventIds: ["garba", "vidhi", "lagna", "reception"],
    familyId: "goswami-immediate",
    note: "We are thrilled and honored to celebrate all wedding ceremonies with you and your family in Atlanta, Georgia!"
  },
  {
    id: "guest-yogesh-goswami",
    name: "Yogesh Goswami",
    allowedPlusOnes: 0,
    invitedEventIds: ["garba", "vidhi", "lagna", "reception"],
    familyId: "goswami-immediate",
    note: "We are thrilled and honored to celebrate all wedding ceremonies with you and your family in Atlanta, Georgia!"
  },
  {
    id: "guest-jigna-goswami",
    name: "Jigna Goswami",
    allowedPlusOnes: 0,
    invitedEventIds: ["garba", "vidhi", "lagna", "reception"],
    familyId: "goswami-immediate",
    note: "We are thrilled and honored to celebrate all wedding ceremonies with you and your family in Atlanta, Georgia!"
  },
  {
    id: "guest-keya-goswami",
    name: "Keya Goswami",
    allowedPlusOnes: 0,
    invitedEventIds: ["garba", "vidhi", "lagna", "reception"],
    familyId: "goswami-immediate",
    note: "We are thrilled and honored to celebrate all wedding ceremonies with you and your family in Atlanta, Georgia!"
  }
];

/**
 * Helper to fetch all members belonging to a family group
 */
export function getFamilyMembers(familyId?: string): GuestProfile[] {
  if (!familyId) return [];
  return mockGuestsDatabase.filter((g) => g.familyId === familyId);
}

/**
 * Structured guest lookup with disambiguation for duplicate first names
 * and duplicate full (first + last) names.
 */
export function lookupGuests(query: string): GuestLookupResult {
  const trimmed = query.trim();
  const clean = trimmed.toLowerCase().replace(/\s+/g, ' ');
  if (!clean) {
    return { status: 'not-found', query: trimmed };
  }

  const searchableGuests = mockGuestsDatabase.filter((g) => g.searchable !== false);

  // 1. Exact match on full name
  const fullMatches = searchableGuests.filter(
    (g) => g.name.trim().toLowerCase().replace(/\s+/g, ' ') === clean
  );
  if (fullMatches.length === 1) {
    return { status: 'found', guest: fullMatches[0] };
  }
  if (fullMatches.length > 1) {
    return { status: 'ambiguous-full-name', query: trimmed, matches: fullMatches };
  }

  // 2. Exact match on first name (only for single-token queries)
  if (!clean.includes(' ')) {
    const firstNameMatches = searchableGuests.filter(
      (g) => g.name.trim().split(/\s+/)[0].toLowerCase() === clean
    );
    if (firstNameMatches.length === 1) {
      return { status: 'found', guest: firstNameMatches[0] };
    }
    if (firstNameMatches.length > 1) {
      return { status: 'ambiguous-first-name', query: trimmed };
    }
  }

  // 3. No match (including surname-only queries like "Goswami")
  return { status: 'not-found', query: trimmed };
}

/**
 * Legacy helper returning a single unambiguous guest or null.
 */
export function lookupGuest(query: string): GuestProfile | null {
  const result = lookupGuests(query);
  return result.status === 'found' ? result.guest : null;
}
