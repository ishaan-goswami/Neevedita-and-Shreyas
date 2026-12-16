export type DietaryRestrictionOption = 'none' | 'vegan' | 'no-og' | 'gluten-free' | 'other';

export interface MemberDietaryInfo {
  memberName: string;
  dietaryOption: DietaryRestrictionOption;
  dietaryOther?: string;
  hasAllergies: 'yes' | 'no' | '';
  allergyDetails?: string;
}

export interface GuestRsvpRecord {
  id: string;
  guestId?: string; // Unique GuestProfile ID so duplicate full names never collide
  guestName: string; // Primary guest who submitted/responded
  guestEmail?: string; // Single confirmation email address per RSVP submission
  familyId?: string; // Grouping key (e.g. 'goswami-immediate')
  familyGroupName?: string; // Display name for the family unit
  familyMembers?: string[]; // Names of all members in the family (with placeholder names resolved)
  placeholderNames?: Record<string, string>; // Custom entered names keyed by placeholder guestId
  guestCount: number; // Total headcount for this party
  eventResponses: Record<string, 'yes' | 'no'>; // High-level response per event
  memberResponses?: Record<string, Record<string, 'yes' | 'no'>>; // Member-specific responses: { [memberId]: { [eventId]: 'yes' | 'no' } }
  eventAttendees?: Record<string, string[]>; // Names of attending members per event
  eventDeclines?: Record<string, string[]>; // Names of declining members per event
  memberDietary?: Record<string, MemberDietaryInfo>; // Per-guest dietary restrictions & allergies
  dietaryPreference?: string; // Formatted summary string for quick display
  dietaryOption?: DietaryRestrictionOption;
  dietaryOther?: string;
  hasAllergies?: 'yes' | 'no';
  allergyDetails?: string;
  blessingMessage?: string;
  submittedAt: string;
}

export const RSVP_STORAGE_KEY = 'neevedita_shreyas_wedding_rsvps_v2';
