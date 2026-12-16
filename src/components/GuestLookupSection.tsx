import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { weddingConfig, WeddingEvent } from '../weddingConfig';
import { lookupGuests, getFamilyMembers, GuestProfile } from '../guestData';
import { GuestRsvpRecord, DietaryRestrictionOption, MemberDietaryInfo, RSVP_STORAGE_KEY } from '../types/rsvp';
import {
  submitRsvpToSheet,
  fetchRsvpsFromSheet,
  saveRsvpToLocalStorage,
  findSavedRsvpRecord,
} from '../services/rsvpApi';
import { MandalaDivider } from './MandalaDivider';
import { VenueSection } from './VenueSection';
import {
  Search,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Sun,
  Flame,
  Music,
  Sparkles,
  CheckCircle2,
  XCircle,
  Send,
  Palette,
  RotateCcw,
  Heart,
  SearchX,
  Users,
  Mail
} from 'lucide-react';

interface GuestLookupSectionProps {
  onActiveGuestChange?: (hasActiveGuest: boolean) => void;
}

export const GuestLookupSection: React.FC<GuestLookupSectionProps> = ({
  onActiveGuestChange,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [activeGuest, setActiveGuest] = useState<GuestProfile | null>(null);

  useEffect(() => {
    onActiveGuestChange?.(Boolean(activeGuest));
  }, [activeGuest, onActiveGuestChange]);
  const [notFoundName, setNotFoundName] = useState<string | null>(null);
  const [requireFullNameQuery, setRequireFullNameQuery] = useState<string | null>(null);
  const [ambiguousFullMatches, setAmbiguousFullMatches] = useState<{
    query: string;
    matches: GuestProfile[];
  } | null>(null);

  // Per-member per-event responses: { [memberId]: { [eventId]: 'yes' | 'no' } }
  // Stored empty initially so guests must explicitly make their selections
  const [memberResponses, setMemberResponses] = useState<Record<string, Record<string, 'yes' | 'no'>>>({});
  const [placeholderNames, setPlaceholderNames] = useState<Record<string, string>>({});
  const [memberDietary, setMemberDietary] = useState<Record<string, MemberDietaryInfo>>({});
  const [guestEmail, setGuestEmail] = useState('');
  const [blessingMessage, setBlessingMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRsvpSubmitted, setIsRsvpSubmitted] = useState(false);
  const [emailStatusNote, setEmailStatusNote] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const activeGuestIdRef = useRef<string | null>(null);
  const hasUserEditedRef = useRef(false);

  // Family members list: active guest is positioned first (as the responding guest), followed by their family members
  const familyMembers: GuestProfile[] = activeGuest
    ? activeGuest.familyId
      ? [activeGuest, ...getFamilyMembers(activeGuest.familyId).filter((m) => m.id !== activeGuest.id)]
      : [activeGuest]
    : [];

  const placeholderMembers = familyMembers.filter((m) => m.isPlaceholder);

  const getMemberDisplayName = (member: GuestProfile) => {
    if (member.isPlaceholder) {
      const typed = placeholderNames[member.id]?.trim();
      if (typed) return typed;
    }
    return member.name;
  };

  // Dynamic invitation display title (e.g. "Ishaan Goswami & Family" or "Yogesh Goswami & Family")
  const invitationDisplayName = activeGuest
    ? familyMembers.length > 1
      ? `${activeGuest.name} & Family`
      : activeGuest.name
    : '';

  // Filter events based on active guest invitation (all 5 for family)
  const invitedEvents: WeddingEvent[] = activeGuest
    ? weddingConfig.events.filter((e) => activeGuest.invitedEventIds.includes(e.id))
    : [];

  const handleSelectMemberEventResponse = (memberId: string, eventId: string, response: 'yes' | 'no') => {
    hasUserEditedRef.current = true;
    setMemberResponses((prev) => ({
      ...prev,
      [memberId]: {
        ...(prev[memberId] || {}),
        [eventId]: response,
      },
    }));
    setValidationError(null);
  };

  const handleSelectAllMembersForEvent = (eventId: string, response: 'yes' | 'no') => {
    hasUserEditedRef.current = true;
    setMemberResponses((prev) => {
      const updated = { ...prev };
      familyMembers.forEach((m) => {
        updated[m.id] = {
          ...(updated[m.id] || {}),
          [eventId]: response,
        };
      });
      return updated;
    });
    setValidationError(null);
  };

  const handleSelectAllFamilyAllEvents = (response: 'yes' | 'no') => {
    hasUserEditedRef.current = true;
    setMemberResponses(() => {
      const updated: Record<string, Record<string, 'yes' | 'no'>> = {};
      familyMembers.forEach((m) => {
        updated[m.id] = {};
        invitedEvents.forEach((ev) => {
          updated[m.id][ev.id] = response;
        });
      });
      return updated;
    });
    setValidationError(null);
  };

  const selectMatchedGuest = (matched: GuestProfile) => {
    activeGuestIdRef.current = matched.id;
    hasUserEditedRef.current = false;
    setActiveGuest(matched);
    setNotFoundName(null);
    setRequireFullNameQuery(null);
    setAmbiguousFullMatches(null);
    setIsRsvpSubmitted(false);
    setEmailStatusNote(null);
    setValidationError(null);

    const membersForParty = matched.familyId
      ? [matched, ...getFamilyMembers(matched.familyId).filter((m) => m.id !== matched.id)]
      : [matched];

    const emptyDietary: Record<string, MemberDietaryInfo> = {};
    membersForParty.forEach((m) => {
      emptyDietary[m.id] = {
        memberName: m.name,
        dietaryOption: 'none',
        dietaryOther: '',
        hasAllergies: '',
        allergyDetails: '',
      };
    });

    const applySavedRecord = (savedRecord?: GuestRsvpRecord) => {
      if (savedRecord && savedRecord.memberResponses) {
        setMemberResponses(savedRecord.memberResponses);
        setPlaceholderNames(savedRecord.placeholderNames || {});
        setMemberDietary(savedRecord.memberDietary ? { ...emptyDietary, ...savedRecord.memberDietary } : emptyDietary);
        setGuestEmail(savedRecord.guestEmail || '');
        setBlessingMessage(savedRecord.blessingMessage || '');
      } else {
        setMemberResponses({});
        setPlaceholderNames({});
        setMemberDietary(emptyDietary);
        setGuestEmail('');
        setBlessingMessage('');
      }
    };

    // 1. Pre-load immediately from localStorage if available
    try {
      const existing: GuestRsvpRecord[] = JSON.parse(
        localStorage.getItem(RSVP_STORAGE_KEY) || '[]'
      );
      const localRecord = findSavedRsvpRecord(existing, matched.id, matched.name, matched.familyId);
      applySavedRecord(localRecord);
    } catch {
      applySavedRecord(undefined);
    }

    // 2. Also sync from Google Sheets so guests see prior RSVPs submitted on other devices
    fetchRsvpsFromSheet().then((cloudRecords) => {
      if (!cloudRecords || activeGuestIdRef.current !== matched.id || hasUserEditedRef.current) {
        return;
      }
      const cloudRecord = findSavedRsvpRecord(cloudRecords, matched.id, matched.name, matched.familyId);
      if (cloudRecord) {
        saveRsvpToLocalStorage(cloudRecord);
        applySavedRecord(cloudRecord);
      }
    });

    // Smooth scroll down to personalized results
    setTimeout(() => {
      const resultsEl = document.getElementById('invitation-results');
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleSearch = (nameToSearch?: string) => {
    const query = (nameToSearch !== undefined ? nameToSearch : searchInput).trim();
    if (!query) return;

    const result = lookupGuests(query);

    if (result.status === 'found') {
      selectMatchedGuest(result.guest);
      return;
    }

    setActiveGuest(null);
    setIsRsvpSubmitted(false);
    setValidationError(null);

    if (result.status === 'require-full-name') {
      setNotFoundName(null);
      setAmbiguousFullMatches(null);
      setRequireFullNameQuery(result.query);
      setTimeout(() => {
        document.getElementById('invitation-require-full')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else if (result.status === 'ambiguous-full-name') {
      setNotFoundName(null);
      setRequireFullNameQuery(null);
      setAmbiguousFullMatches({ query: result.query, matches: result.matches });
      setTimeout(() => {
        document.getElementById('invitation-ambiguous-full')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      // Name not found in guest list - do NOT show events
      setRequireFullNameQuery(null);
      setAmbiguousFullMatches(null);
      setNotFoundName(query);
      setTimeout(() => {
        document.getElementById('invitation-not-found')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const handleReset = () => {
    activeGuestIdRef.current = null;
    hasUserEditedRef.current = false;
    setActiveGuest(null);
    setNotFoundName(null);
    setRequireFullNameQuery(null);
    setAmbiguousFullMatches(null);
    setSearchInput('');
    setIsRsvpSubmitted(false);
    setIsSubmitting(false);
    setEmailStatusNote(null);
    setMemberResponses({});
    setPlaceholderNames({});
    setMemberDietary({});
    setGuestEmail('');
    setBlessingMessage('');
    setValidationError(null);
  };

  const updateMemberDietary = (memberId: string, memberName: string, patch: Partial<MemberDietaryInfo>) => {
    hasUserEditedRef.current = true;
    setMemberDietary((prev) => {
      const current = prev[memberId] || {
        memberName,
        dietaryOption: 'none',
        dietaryOther: '',
        hasAllergies: '',
        allergyDetails: '',
      };
      return {
        ...prev,
        [memberId]: {
          ...current,
          memberName,
          ...patch,
        },
      };
    });
    setValidationError(null);
  };

  const getEventIcon = (iconName: WeddingEvent['iconName']) => {
    switch (iconName) {
      case 'music':
        return <Music className="w-5 h-5 text-amber-600" />;
      case 'sun':
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'flame':
        return <Flame className="w-5 h-5 text-orange-600" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      default:
        return <Heart className="w-5 h-5 text-maroon" />;
    }
  };

  const createGoogleCalendarUrl = (ev: WeddingEvent) => {
    const { calendarEvent } = ev;
    const base = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const text = encodeURIComponent(calendarEvent.title);
    const details = encodeURIComponent(calendarEvent.description);
    const location = encodeURIComponent(calendarEvent.location);
    const dates = `${calendarEvent.startDate}/${calendarEvent.endDate}`;
    return `${base}&text=${text}&dates=${dates}&details=${details}&location=${location}`;
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeGuest || isSubmitting) return;

    // Verify all members have an explicit response for each invited event
    for (const ev of invitedEvents) {
      for (const m of familyMembers) {
        const resp = memberResponses[m.id]?.[ev.id];
        if (!resp) {
          setValidationError(`Please select "Yes" or "No" for ${getMemberDisplayName(m)} for ${ev.name}`);
          const firstEl = document.getElementById(`event-card-${ev.id}`);
          if (firstEl) {
            firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          return;
        }
      }
    }

    // Require full names for any Plus One / placeholder attending at least one event
    for (const m of placeholderMembers) {
      const attendingAny = invitedEvents.some((ev) => memberResponses[m.id]?.[ev.id] === 'yes');
      if (attendingAny && !placeholderNames[m.id]?.trim()) {
        setValidationError(`Please enter your guest's name for "${m.name}" above before submitting.`);
        document.getElementById('placeholder-names-card')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
        return;
      }
    }

    const dietaryOptionLabels: Record<DietaryRestrictionOption, string> = {
      none: 'None',
      vegan: 'Vegan',
      'no-og': 'No OG',
      'gluten-free': 'Gluten Free',
      other: 'Other',
    };

    const sanitizedMemberDietary: Record<string, MemberDietaryInfo> = {};
    const summaryParts: string[] = [];

    for (const m of familyMembers) {
      const displayName = getMemberDisplayName(m);
      const attendingAny = invitedEvents.some((ev) => memberResponses[m.id]?.[ev.id] === 'yes');
      const info = memberDietary[m.id] || {
        memberName: displayName,
        dietaryOption: 'none' as DietaryRestrictionOption,
        dietaryOther: '',
        hasAllergies: '' as const,
        allergyDetails: '',
      };

      if (info.dietaryOption === 'other' && !info.dietaryOther?.trim()) {
        setValidationError(`Please specify dietary restrictions for ${displayName}.`);
        return;
      }

      if (attendingAny && !info.hasAllergies) {
        setValidationError(`Please select Yes or No for food allergies for ${displayName}.`);
        return;
      }

      if (info.hasAllergies === 'yes' && !info.allergyDetails?.trim()) {
        setValidationError(`Please list food allergy details for ${displayName}.`);
        return;
      }

      sanitizedMemberDietary[m.id] = {
        memberName: displayName,
        dietaryOption: info.dietaryOption,
        dietaryOther: info.dietaryOption === 'other' ? info.dietaryOther?.trim() : undefined,
        hasAllergies: info.hasAllergies,
        allergyDetails: info.hasAllergies === 'yes' ? info.allergyDetails?.trim() : undefined,
      };

      const dietLabel =
        info.dietaryOption === 'other'
          ? `Other (${info.dietaryOther?.trim()})`
          : dietaryOptionLabels[info.dietaryOption];
      const allergyPart =
        info.hasAllergies === 'yes' ? ` | Allergies: ${info.allergyDetails?.trim()}` : '';

      if (info.dietaryOption !== 'none' || info.hasAllergies === 'yes') {
        summaryParts.push(`${displayName}: ${dietLabel}${allergyPart}`);
      }
    }

    const trimmedEmail = guestEmail.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address to finalize your RSVP.');
      return;
    }

    const eventResponses: Record<string, 'yes' | 'no'> = {};
    const eventAttendees: Record<string, string[]> = {};
    const eventDeclines: Record<string, string[]> = {};

    invitedEvents.forEach((ev) => {
      const attendees = familyMembers
        .filter((m) => memberResponses[m.id]?.[ev.id] === 'yes')
        .map((m) => getMemberDisplayName(m));
      const declines = familyMembers
        .filter((m) => memberResponses[m.id]?.[ev.id] === 'no')
        .map((m) => getMemberDisplayName(m));

      eventAttendees[ev.id] = attendees;
      eventDeclines[ev.id] = declines;
      eventResponses[ev.id] = attendees.length > 0 ? 'yes' : 'no';
    });

    const resolvedPlaceholderNames: Record<string, string> = {};
    placeholderMembers.forEach((m) => {
      const val = placeholderNames[m.id]?.trim();
      if (val) resolvedPlaceholderNames[m.id] = val;
    });

    const newRecord: GuestRsvpRecord = {
      id: `rsvp-${Date.now()}`,
      guestId: activeGuest.id,
      guestName: activeGuest.name,
      guestEmail: trimmedEmail,
      familyId: activeGuest.familyId,
      familyGroupName: invitationDisplayName,
      familyMembers: familyMembers.map((m) => getMemberDisplayName(m)),
      placeholderNames: Object.keys(resolvedPlaceholderNames).length > 0 ? resolvedPlaceholderNames : undefined,
      guestCount: familyMembers.length,
      eventResponses,
      memberResponses,
      eventAttendees,
      eventDeclines,
      memberDietary: sanitizedMemberDietary,
      dietaryPreference: summaryParts.length > 0 ? summaryParts.join('; ') : 'None',
      blessingMessage,
      submittedAt: new Date().toLocaleString(),
    };

    setIsSubmitting(true);
    setValidationError(null);

    const apiResult = await submitRsvpToSheet(newRecord);
    if (!apiResult.ok) {
      setIsSubmitting(false);
      setValidationError(
        'We had trouble saving your RSVP and sending your confirmation email. Please check your internet connection and click Submit again.'
      );
      return;
    }

    saveRsvpToLocalStorage(newRecord);

    if (apiResult.emailStatus === 'Queued') {
      setEmailStatusNote(
        `Your RSVP is saved! Because of high volume today, your confirmation email to ${trimmedEmail} has been queued and will arrive automatically.`
      );
    } else {
      setEmailStatusNote(`A confirmation email has been sent to ${trimmedEmail}.`);
    }

    setIsSubmitting(false);
    setIsRsvpSubmitted(true);
    setValidationError(null);
    try {
      confetti({
        particleCount: 130,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#7A1C1C', '#F59E0B', '#FAF8F5'],
      });
    } catch {
      // ignore
    }
  };

  return (
    <section id="find-events" className="py-16 sm:py-24 px-4 bg-ivory-50 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold mb-2">
            Atlanta, Georgia • May 30, 2027
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal font-normal">
            Find Your Invitation & Schedule
          </h2>
          <MandalaDivider className="my-5" />
          <p className="text-sm sm:text-base text-charcoal-light font-serif leading-relaxed">
            Please enter your full name below to access your ceremony schedule and RSVP for yourself and your family.
          </p>
        </div>

        {/* ================= SEARCH INPUT CARD ================= */}
        <div className="bg-ivory-100/90 rounded-2xl border border-gold/40 shadow-sm p-6 sm:p-8 max-w-2xl mx-auto mb-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="space-y-4"
          >
            <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal">
              Enter Guest Name
            </label>
            <div className="relative flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gold-dark absolute left-4 top-3.5" />
                <input
                  id="guest-search-input"
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchInput(val);
                    if (activeGuest || notFoundName || requireFullNameQuery || ambiguousFullMatches) {
                      setActiveGuest(null);
                      setNotFoundName(null);
                      setRequireFullNameQuery(null);
                      setAmbiguousFullMatches(null);
                      setIsRsvpSubmitted(false);
                      setMemberResponses({});
                      setPlaceholderNames({});
                      setMemberDietary({});
                      setGuestEmail('');
                    }
                  }}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-ivory-50 border border-gold/40 focus:border-gold focus:outline-none text-charcoal text-sm sm:text-base transition-colors shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-maroon hover:bg-maroon-dark text-ivory-50 font-medium text-xs sm:text-sm tracking-wider uppercase shadow-md transition-all border border-gold/40 flex items-center justify-center space-x-2"
              >
                <span>View My Events</span>
              </button>
            </div>
            <p className="text-[11px] text-charcoal-light font-serif">
              Please search using both your first and last name to access your family group invitation.
            </p>
          </form>
        </div>

        {/* ================= REQUIRE FIRST & LAST NAME CARD ================= */}
        {requireFullNameQuery && !activeGuest && (
          <div id="invitation-require-full" className="bg-ivory-50 rounded-2xl border border-gold/40 p-8 sm:p-10 text-center max-w-xl mx-auto shadow-sm animate-fadeIn mb-12">
            <div className="w-14 h-14 rounded-full bg-sandstone/60 border border-gold/30 text-maroon flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal mb-2">
              Please Enter First &amp; Last Name
            </h3>

            <p className="text-sm font-serif text-maroon font-medium mb-3">
              &ldquo;{requireFullNameQuery}&rdquo; looks like a single name.
            </p>

            <p className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed mb-6">
              Because multiple guests share first or last names, please enter both your first and last name in the search box above to locate your invitation.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium uppercase tracking-wider transition-colors shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-maroon" />
              <span>Clear Search</span>
            </button>
          </div>
        )}

        {/* ================= AMBIGUOUS FULL NAME DISAMBIGUATION CARD ================= */}
        {ambiguousFullMatches && !activeGuest && (
          <div id="invitation-ambiguous-full" className="bg-ivory-50 rounded-2xl border border-gold/40 p-8 sm:p-10 text-center max-w-xl mx-auto shadow-sm animate-fadeIn mb-12">
            <div className="w-14 h-14 rounded-full bg-sandstone/60 border border-gold/30 text-maroon flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal mb-2">
              Select Your Invitation
            </h3>

            <p className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed mb-6">
              We found more than one invitation matching &ldquo;{ambiguousFullMatches.query}&rdquo;. Please choose your party below:
            </p>

            <div className="space-y-3 text-left mb-6">
              {ambiguousFullMatches.matches.map((match) => {
                const otherMembers = match.familyId
                  ? getFamilyMembers(match.familyId).filter((m) => m.id !== match.id)
                  : [];
                const title = otherMembers.length > 0 ? `${match.name} & Family` : match.name;

                return (
                  <button
                    key={match.id}
                    type="button"
                    onClick={() => selectMatchedGuest(match)}
                    className="w-full p-4 rounded-xl bg-ivory-100/80 hover:bg-gold-light/25 border border-gold/40 hover:border-gold transition-all flex items-center justify-between gap-3 text-left"
                  >
                    <div>
                      <span className="font-serif font-semibold text-base text-charcoal block">
                        {title}
                      </span>
                      {otherMembers.length > 0 && (
                        <span className="text-xs text-charcoal-light block mt-0.5">
                          With {otherMembers.map((m) => m.name).join(', ')}
                        </span>
                      )}
                      {match.disambiguationHint && (
                        <span className="text-xs text-gold-dark font-serif italic block mt-0.5">
                          {match.disambiguationHint}
                        </span>
                      )}
                      {otherMembers.length === 0 && !match.disambiguationHint && (
                        <span className="text-xs text-charcoal-light block mt-0.5">
                          Individual Invitation
                        </span>
                      )}
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-maroon text-ivory-50 text-[11px] font-semibold uppercase tracking-wider flex-shrink-0">
                      Select
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium uppercase tracking-wider transition-colors shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-maroon" />
              <span>Try Another Name</span>
            </button>
          </div>
        )}

        {/* ================= NOT FOUND CARD ================= */}
        {notFoundName && !activeGuest && (
          <div id="invitation-not-found" className="bg-ivory-50 rounded-2xl border border-gold/40 p-8 sm:p-10 text-center max-w-xl mx-auto shadow-sm animate-fadeIn mb-12">
            <div className="w-14 h-14 rounded-full bg-sandstone/60 border border-gold/30 text-maroon flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-6 h-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal mb-2">
              No Invitation Found
            </h3>

            <p className="text-sm font-serif text-maroon font-medium mb-3">
              We couldn't locate an invitation for "{notFoundName}".
            </p>

            <p className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed mb-6">
              Please double-check the spelling of your name. If you believe this is an error, please reach out directly to Neevedita or Shreyas.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium uppercase tracking-wider transition-colors shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-maroon" />
              <span>Try Another Name</span>
            </button>
          </div>
        )}

        {/* ================= PERSONALIZED RESULTS CONTAINER ================= */}
        {activeGuest && (
          <div id="invitation-results" className="space-y-10 animate-fadeIn scroll-mt-24">
            {/* Guest Welcome Banner */}
            <div className="bg-gradient-to-br from-ivory-50 via-gold-light/15 to-ivory-100 rounded-2xl border-2 border-gold/50 p-6 sm:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-sandstone/60 border border-gold/30 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Invitation Confirmed</span>
                  </span>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-charcoal font-normal">
                    Welcome, {invitationDisplayName}
                  </h3>

                  <p className="text-xs sm:text-sm text-gold-dark font-serif italic mt-1">
                    {activeGuest.note || "Neevedita & Shreyas are overjoyed to celebrate our wedding ceremonies with you in Atlanta."}
                  </p>

                  {familyMembers.length > 1 && (
                    <div className="mt-3 flex items-center space-x-2 text-xs text-charcoal-light">
                      <Users className="w-4 h-4 text-maroon" />
                      <span>
                        Invitation for <strong>{invitationDisplayName}</strong> ({familyMembers.length} Guests: {familyMembers.map(getMemberDisplayName).join(', ')})
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-2 rounded-full bg-ivory-50 hover:bg-ivory-200 border border-gold/30 text-charcoal-light hover:text-maroon transition-colors"
                    title="Search another name"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Personalized Celebration Venues, Directions & Accommodations */}
            <VenueSection
              invitedEventIds={activeGuest.invitedEventIds}
              onRsvpClick={() => {
                document.getElementById('ceremony-rsvp')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
            />

            <div id="ceremony-rsvp" className="space-y-10 scroll-mt-24">
            {/* Guest Name Inputs for Plus Ones / Unnamed Guests */}
            {placeholderMembers.length > 0 && (
              <div
                id="placeholder-names-card"
                className="bg-ivory-100 rounded-2xl border-2 border-gold/45 p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-maroon block mb-1">
                    Enter Guest Name{placeholderMembers.length > 1 ? 's' : ''}
                  </span>
                  <p className="text-xs sm:text-sm text-charcoal-light font-serif">
                    Please enter the full name of your accompanying guest{placeholderMembers.length > 1 ? 's' : ''} if they will be attending (this will appear on your RSVP &amp; confirmation email).
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  {placeholderMembers.map((member) => {
                    const attendingAny = invitedEvents.some(
                      (ev) => memberResponses[member.id]?.[ev.id] === 'yes'
                    );
                    return (
                      <div key={member.id} className="space-y-1.5">
                        <label
                          htmlFor={`placeholder-name-${member.id}`}
                          className="block text-[11px] uppercase tracking-wider font-semibold text-charcoal"
                        >
                          {member.name}{' '}
                          {attendingAny && <span className="text-maroon">*</span>}
                        </label>
                        <input
                          id={`placeholder-name-${member.id}`}
                          type="text"
                          value={placeholderNames[member.id] || ''}
                          onChange={(e) => {
                            hasUserEditedRef.current = true;
                            const val = e.target.value;
                            setPlaceholderNames((prev) => ({
                              ...prev,
                              [member.id]: val,
                            }));
                            setValidationError(null);
                          }}
                          placeholder="Enter guest's full name..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-ivory-50 border border-gold/40 text-charcoal text-sm focus:border-gold focus:outline-none font-serif"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Family Group Quick-RSVP Bar */}
            {familyMembers.length > 1 && (
              <div className="bg-gradient-to-r from-ivory-100 via-gold-light/20 to-ivory-100 rounded-2xl border border-gold/40 p-5 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Users className="w-4 h-4 text-maroon" />
                      <h4 className="text-sm sm:text-base font-serif font-semibold text-charcoal">
                        RSVP for {invitationDisplayName}
                      </h4>
                    </div>
                    <p className="text-xs text-charcoal-light font-serif">
                      Responding for: {familyMembers.map(getMemberDisplayName).join(', ')}.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectAllFamilyAllEvents('yes')}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors flex items-center space-x-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>All {familyMembers.length} Attending All Events</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectAllFamilyAllEvents('no')}
                      className="px-3.5 py-2 rounded-xl bg-ivory-50 hover:bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium transition-colors"
                    >
                      <span>Decline All</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* List of Specific Events Invited To */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif text-charcoal">
                    Ceremony Schedule & In-Card RSVP
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-light font-serif">
                    Please indicate <strong>Yes (Attending)</strong> or <strong>No (Decline)</strong> for each family member under each ceremony.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {invitedEvents.map((ev) => {
                  // Calculate summary for this event
                  const eventMemberAnswers = familyMembers.map((m) => memberResponses[m.id]?.[ev.id]);
                  const allAnswered = eventMemberAnswers.every(Boolean);
                  const yesCount = eventMemberAnswers.filter((a) => a === 'yes').length;
                  const noCount = eventMemberAnswers.filter((a) => a === 'no').length;

                  return (
                    <div
                      key={ev.id}
                      id={`event-card-${ev.id}`}
                      className={`relative flex flex-col justify-between bg-ivory-50 rounded-2xl border transition-all p-6 sm:p-7 ${
                        allAnswered && yesCount > 0
                          ? 'border-emerald-600/50 shadow-md ring-1 ring-emerald-500/20'
                          : allAnswered && yesCount === 0
                          ? 'border-rose-400/50 shadow-xs opacity-80'
                          : 'border-gold/40 shadow-xs hover:border-gold'
                      }`}
                    >
                      {/* Top color strip */}
                      <div
                        className="absolute top-0 left-0 right-0 h-1.5 rounded-t-2xl"
                        style={{ backgroundColor: ev.dressCodeColorHex }}
                      />

                      <div>
                        {/* Header */}
                        <div className="flex items-center justify-between mb-3 pt-1">
                          <div className="flex items-center space-x-2.5">
                            <div className="w-9 h-9 rounded-full bg-ivory-100 border border-gold/30 flex items-center justify-center flex-shrink-0">
                              {getEventIcon(ev.iconName)}
                            </div>
                            <span className="text-xs uppercase tracking-wider text-gold-dark font-semibold">
                              {ev.subtitle}
                            </span>
                          </div>
                        </div>

                        <h4 className="text-2xl sm:text-3xl font-serif text-charcoal mb-2">
                          {ev.name}
                        </h4>

                        <p className="text-sm sm:text-base text-charcoal-light font-serif leading-relaxed mb-4">
                          {ev.description}
                        </p>

                        {/* Timings and Venue in Atlanta */}
                        <div className="space-y-2 text-xs text-charcoal py-3 border-t border-b border-gold/20 mb-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-3.5 h-3.5 text-maroon" />
                            <span className="font-medium">{ev.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-3.5 h-3.5 text-gold-dark" />
                            <span>{ev.time}</span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <MapPin className="w-3.5 h-3.5 text-maroon mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="font-medium block">{ev.venueName}</span>
                              <span className="text-charcoal-light block">{ev.address}</span>
                            </div>
                          </div>
                        </div>

                        {/* Dress Code */}
                        <div className="p-3 rounded-xl bg-ivory-100/70 border border-gold/25 mb-4 text-xs">
                          <div className="flex items-center space-x-1.5 mb-0.5">
                            <Palette className="w-3.5 h-3.5 text-gold-dark" />
                            <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-dark">
                              Suggested Attire
                            </span>
                          </div>
                          <p className="font-medium text-charcoal">{ev.dressCode}</p>
                          <p className="text-[11px] text-charcoal-light font-serif italic">{ev.dressCodeSuggestion}</p>
                        </div>

                        {/* ================= IN-CARD FAMILY RSVP SECTION ================= */}
                        <div className="p-4 rounded-xl border border-gold/30 bg-ivory-100/80 mb-4 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gold/20 pb-2.5">
                            <div>
                              <span className="text-xs uppercase tracking-wider font-semibold text-charcoal block">
                                RSVP for {ev.name}
                              </span>
                              <span className="text-[11px] font-serif">
                                {allAnswered ? (
                                  yesCount === familyMembers.length ? (
                                    <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
                                      All {familyMembers.length} Attending
                                    </span>
                                  ) : yesCount > 0 ? (
                                    <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
                                      {yesCount} Attending ({noCount} Declined)
                                    </span>
                                  ) : (
                                    <span className="text-rose-700 font-semibold inline-flex items-center gap-1">
                                      <XCircle className="w-3.5 h-3.5 text-rose-600 inline" />
                                      All Declined
                                    </span>
                                  )
                                ) : (
                                  <span className="text-amber-800 font-serif italic font-medium">
                                    * Please select Yes or No for each person
                                  </span>
                                )}
                              </span>
                            </div>

                            {/* Quick batch toggle for this ceremony */}
                            <div className="inline-flex rounded-lg p-0.5 bg-ivory-50 border border-gold/30 self-start sm:self-auto whitespace-nowrap flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => handleSelectAllMembersForEvent(ev.id, 'yes')}
                                className="px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50 rounded"
                                title="Mark all family members as attending this ceremony"
                              >
                                All Yes ({familyMembers.length})
                              </button>
                              <span className="text-gold/40 self-center">|</span>
                              <button
                                type="button"
                                onClick={() => handleSelectAllMembersForEvent(ev.id, 'no')}
                                className="px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 rounded"
                                title="Mark all family members as declining this ceremony"
                              >
                                All No
                              </button>
                            </div>
                          </div>

                          {/* Member-by-Member Rows */}
                          <div className="space-y-2 pt-1">
                            {familyMembers.map((member) => {
                              const resp = memberResponses[member.id]?.[ev.id];
                              const isMemberYes = resp === 'yes';
                              const isMemberNo = resp === 'no';
                              const isSearchingGuest = member.id === activeGuest.id;

                              return (
                                <div
                                  key={member.id}
                                  className="flex items-center justify-between gap-2 p-2 rounded-lg bg-ivory-50/90 border border-gold/20"
                                >
                                  <div>
                                    <span className="text-xs font-serif font-semibold text-charcoal block">
                                      {getMemberDisplayName(member)}
                                    </span>
                                    {isSearchingGuest && (
                                      <span className="text-[10px] text-gold-dark font-sans block">
                                        (You)
                                      </span>
                                    )}
                                    {member.isPlaceholder && (
                                      <span className="text-[10px] text-gold-dark font-sans block">
                                        ({member.name})
                                      </span>
                                    )}
                                  </div>

                                  <div className="inline-flex rounded-lg p-0.5 bg-ivory-100 border border-gold/30">
                                    <button
                                      type="button"
                                      onClick={() => handleSelectMemberEventResponse(member.id, ev.id, 'yes')}
                                      className={`px-3 py-1 rounded text-xs font-semibold flex items-center space-x-1 transition-all ${
                                        isMemberYes
                                          ? 'bg-emerald-600 text-white shadow-xs'
                                          : 'text-charcoal hover:text-emerald-700 hover:bg-emerald-50'
                                      }`}
                                    >
                                      <CheckCircle2 className="w-3 h-3" />
                                      <span>Yes</span>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleSelectMemberEventResponse(member.id, ev.id, 'no')}
                                      className={`px-3 py-1 rounded text-xs font-semibold flex items-center space-x-1 transition-all ${
                                        isMemberNo
                                          ? 'bg-rose-600 text-white shadow-xs'
                                          : 'text-charcoal hover:text-rose-700 hover:bg-rose-50'
                                      }`}
                                    >
                                      <XCircle className="w-3 h-3" />
                                      <span>No</span>
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Calendar & Map Directions buttons */}
                      <div className="flex gap-2 pt-1">
                        <a
                          href={createGoogleCalendarUrl(ev)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center space-x-1 px-3 py-2 rounded-lg bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium transition-colors"
                        >
                          <Calendar className="w-3.5 h-3.5 text-maroon" />
                          <span>Add to Calendar</span>
                        </a>
                        <a
                          href={ev.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center space-x-1 px-3 py-2 rounded-lg bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium transition-colors"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-3.5 h-3.5 text-gold-dark" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ================= CONFIRM & SUBMIT RSVP SECTION ================= */}
            <div id="guest-rsvp" className="bg-ivory-50 rounded-2xl border-2 border-gold/40 shadow-sm p-6 sm:p-10">
              {isRsvpSubmitted ? (
                <div className="text-center py-8 space-y-5 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif text-charcoal">
                    RSVP Recorded for {invitationDisplayName}!
                  </h3>
                  <p className="text-sm font-serif text-charcoal-light max-w-md mx-auto">
                    Thank you for responding on behalf of {familyMembers.map(getMemberDisplayName).join(', ')}.{' '}
                    {emailStatusNote || (
                      <>
                        Your ceremony attendance choices have been saved under{' '}
                        <span className="font-semibold text-charcoal">{guestEmail}</span>.
                      </>
                    )}{' '}
                    All event details remain available above for your reference.
                  </p>

                  <div className="pt-2 max-w-sm mx-auto">
                    <button
                      type="button"
                      onClick={() => setIsRsvpSubmitted(false)}
                      className="text-xs text-gold-dark hover:text-maroon underline font-serif block mx-auto"
                    >
                      Update response
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} className="space-y-6">
                  <div className="border-b border-gold/25 pb-4">
                    <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold mb-1">
                      Finalize Your RSVP
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal">
                      Confirm Response for {invitationDisplayName}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-light font-serif mt-1">
                      Check each guest's Yes/No choices in the ceremony cards above, then submit below by {weddingConfig.rsvp.deadline}.
                    </p>
                  </div>

                  {/* Family Members Summary Card */}
                  <div className="p-4 rounded-xl bg-ivory-100 border border-gold/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs uppercase tracking-wider font-semibold text-charcoal">
                        {invitationDisplayName} ({familyMembers.length} {familyMembers.length === 1 ? 'Guest' : 'Guests'})
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      {familyMembers.map((m) => (
                        <div key={m.id} className="p-2.5 rounded-lg bg-ivory-50 border border-gold/20 text-center">
                          <span className="font-serif font-semibold text-xs text-charcoal block">
                            {getMemberDisplayName(m)}
                          </span>
                          {m.id === activeGuest.id && (
                            <span className="text-[10px] text-gold-dark font-sans block mt-0.5">
                              (You)
                            </span>
                          )}
                          {m.isPlaceholder && !placeholderNames[m.id]?.trim() && (
                            <span className="text-[10px] text-charcoal-light font-sans block mt-0.5">
                              (Unnamed guest)
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-gold-dark font-serif italic mt-3">
                      All wedding celebrations feature traditional, 100% vegetarian culinary spreads.
                    </p>
                  </div>

                  {/* Per-Guest Dietary Restrictions & Allergies */}
                  <div className="p-4 sm:p-5 rounded-xl bg-ivory-100 border border-gold/30 space-y-4">
                    <div>
                      <span className="block text-xs uppercase tracking-wider font-semibold text-charcoal mb-1">
                        Dietary Restrictions &amp; Allergies (Per Guest)
                      </span>
                      <p className="text-[11px] sm:text-xs text-charcoal-light font-serif leading-relaxed">
                        All meals will be vegetarian at baseline. Please note any restrictions beyond vegetarian and food allergies for each guest below.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {familyMembers.map((member) => {
                        const displayName = getMemberDisplayName(member);
                        const info = memberDietary[member.id] || {
                          memberName: displayName,
                          dietaryOption: 'none' as DietaryRestrictionOption,
                          dietaryOther: '',
                          hasAllergies: '' as const,
                          allergyDetails: '',
                        };
                        const attendingAny = invitedEvents.some(
                          (ev) => memberResponses[member.id]?.[ev.id] === 'yes'
                        );

                        return (
                          <div
                            key={member.id}
                            className="p-3.5 sm:p-4 rounded-xl bg-ivory-50 border border-gold/25 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-serif font-semibold text-sm text-charcoal">
                                {displayName}
                                {member.id === activeGuest.id && (
                                  <span className="text-xs font-sans text-gold-dark font-normal ml-1.5">
                                    (You)
                                  </span>
                                )}
                              </span>
                              {!attendingAny && (
                                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-ivory-200 text-charcoal-light">
                                  No events selected yet
                                </span>
                              )}
                            </div>

                            <div className="grid sm:grid-cols-2 gap-3.5">
                              {/* Dietary Restrictions Dropdown per guest */}
                              <div className="space-y-2">
                                <label
                                  htmlFor={`dietary-select-${member.id}`}
                                  className="block text-[11px] uppercase tracking-wider font-semibold text-charcoal"
                                >
                                  Dietary Restrictions
                                </label>
                                <select
                                  id={`dietary-select-${member.id}`}
                                  value={info.dietaryOption}
                                  onChange={(e) => {
                                    const val = e.target.value as DietaryRestrictionOption;
                                    updateMemberDietary(member.id, displayName, {
                                      dietaryOption: val,
                                      dietaryOther: val !== 'other' ? '' : info.dietaryOther,
                                    });
                                  }}
                                  className="w-full px-3.5 py-2 rounded-xl bg-ivory-100/70 border border-gold/40 text-charcoal text-sm focus:border-gold focus:outline-none font-sans"
                                >
                                  <option value="none">None</option>
                                  <option value="vegan">Vegan</option>
                                  <option value="no-og">No OG</option>
                                  <option value="gluten-free">Gluten Free</option>
                                  <option value="other">Other</option>
                                </select>

                                {info.dietaryOption === 'other' && (
                                  <input
                                    type="text"
                                    value={info.dietaryOther || ''}
                                    onChange={(e) =>
                                      updateMemberDietary(member.id, displayName, {
                                        dietaryOther: e.target.value,
                                      })
                                    }
                                    placeholder={`Specify dietary restrictions for ${displayName}...`}
                                    className="w-full px-3.5 py-2 rounded-xl bg-ivory-100/70 border border-gold/40 text-charcoal text-sm focus:border-gold focus:outline-none font-serif"
                                  />
                                )}
                              </div>

                              {/* Food Allergies Y/N per guest */}
                              <div className="space-y-2">
                                <span className="block text-[11px] uppercase tracking-wider font-semibold text-charcoal">
                                  Food Allergies?
                                </span>
                                <div className="inline-flex rounded-xl p-1 bg-ivory-100/70 border border-gold/40">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateMemberDietary(member.id, displayName, {
                                        hasAllergies: 'yes',
                                      })
                                    }
                                    className={`px-5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                      info.hasAllergies === 'yes'
                                        ? 'bg-maroon text-ivory-50 shadow-xs'
                                        : 'text-charcoal hover:text-maroon hover:bg-ivory-100'
                                    }`}
                                  >
                                    Yes
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateMemberDietary(member.id, displayName, {
                                        hasAllergies: 'no',
                                        allergyDetails: '',
                                      })
                                    }
                                    className={`px-5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                      info.hasAllergies === 'no'
                                        ? 'bg-emerald-600 text-white shadow-xs'
                                        : 'text-charcoal hover:text-emerald-700 hover:bg-emerald-50'
                                    }`}
                                  >
                                    No
                                  </button>
                                </div>

                                {info.hasAllergies === 'yes' && (
                                  <input
                                    type="text"
                                    value={info.allergyDetails || ''}
                                    onChange={(e) =>
                                      updateMemberDietary(member.id, displayName, {
                                        allergyDetails: e.target.value,
                                      })
                                    }
                                    placeholder={`List food allergies for ${displayName}...`}
                                    className="w-full px-3.5 py-2 rounded-xl bg-ivory-100/70 border border-gold/40 text-charcoal text-sm focus:border-gold focus:outline-none font-serif"
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Single Confirmation Email Input */}
                  <div>
                    <label
                      htmlFor="rsvp-confirmation-email"
                      className="block text-xs uppercase tracking-wider font-semibold text-charcoal mb-2"
                    >
                      Email Address for Confirmation <span className="text-maroon">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gold-dark absolute left-3.5 top-3.5" />
                      <input
                        id="rsvp-confirmation-email"
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => {
                          hasUserEditedRef.current = true;
                          setGuestEmail(e.target.value);
                          setValidationError(null);
                        }}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ivory-100 border border-gold/30 text-charcoal text-sm focus:border-gold focus:outline-none font-sans"
                      />
                    </div>
                  </div>

                  {/* Blessings message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal mb-2">
                      Blessings & Wishes for Neevedita & Shreyas
                    </label>
                    <textarea
                      rows={3}
                      value={blessingMessage}
                      onChange={(e) => setBlessingMessage(e.target.value)}
                      placeholder="Share your warm wishes, blessings, or notes for the couple..."
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory-100 border border-gold/30 text-charcoal text-sm focus:border-gold focus:outline-none resize-none font-serif"
                    />
                  </div>

                  {/* Validation Error Banner */}
                  {validationError && (
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs sm:text-sm font-medium flex items-center space-x-2 animate-fadeIn">
                      <XCircle className="w-5 h-5 flex-shrink-0 text-rose-600" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  {/* Submit RSVP */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-maroon hover:bg-maroon-dark disabled:opacity-60 disabled:cursor-not-allowed text-ivory-50 text-xs sm:text-sm font-semibold tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-200 border border-gold/40 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4 text-gold-light" />
                    <span>
                      {isSubmitting
                        ? 'Saving RSVP & Sending Email...'
                        : familyMembers.length > 1
                        ? 'Submit Complete Family RSVP'
                        : 'Submit Complete RSVP'}
                    </span>
                  </button>
                </form>
              )}
            </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
