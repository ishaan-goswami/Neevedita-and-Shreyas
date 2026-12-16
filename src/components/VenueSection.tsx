import React from 'react';
import { weddingConfig } from '../weddingConfig';
import { MandalaDivider } from './MandalaDivider';
import { Hotel, Navigation, Sparkles, ExternalLink, CheckCircle2 } from 'lucide-react';

interface VenueSectionProps {
  invitedEventIds: string[];
  onRsvpClick?: () => void;
}

export const VenueSection: React.FC<VenueSectionProps> = ({
  invitedEventIds,
  onRsvpClick,
}) => {
  const { venuesList, venueOverview } = weddingConfig;

  const hasGarba = invitedEventIds.includes('garba');
  const hasVidhi = invitedEventIds.includes('vidhi');
  const hasLagna = invitedEventIds.includes('lagna');
  const hasReception = invitedEventIds.includes('reception');

  const visibleVenues = [
    ...(hasGarba ? [venuesList[0]] : []),
    ...(hasVidhi ? [venuesList[1]] : []),
    ...(hasLagna || hasReception
      ? [
          hasLagna && hasReception
            ? venuesList[2]
            : hasLagna
            ? {
                ...venuesList[2],
                role: 'Vivah Samkara',
                infoLines: ['May 30th', 'Vivah Samkara: 8am - 1pm', 'Breakfast and lunch will be served.'],
              }
            : {
                ...venuesList[2],
                role: 'Mocktail Hour & Reception',
                infoLines: ['May 30th', 'Mocktail Hour & Reception: 6pm onwards', 'Join us for dinner.'],
              },
        ]
      : []),
  ];

  const showHolidayInn = hasGarba || hasVidhi;
  const showEvergreen = hasLagna || hasReception;

  const venueGridClass =
    visibleVenues.length === 1
      ? 'grid grid-cols-1 max-w-md mx-auto gap-6 mb-10'
      : visibleVenues.length === 2
      ? 'grid md:grid-cols-2 max-w-3xl mx-auto gap-6 mb-10'
      : 'grid md:grid-cols-3 gap-6 mb-10';

  return (
    <section
      id="overview"
      className="py-10 sm:py-14 px-5 sm:px-8 bg-ivory-100/75 rounded-3xl border border-gold/35 shadow-sm relative scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold mb-2">
            Atlanta, Georgia Venues & Travel
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal font-normal">
            Celebration Venues & Directions
          </h2>
          <MandalaDivider className="my-5" />
          <p className="text-sm sm:text-base text-charcoal-light font-serif italic">
            "We look forward to welcoming you to our wedding celebrations in Greater Atlanta."
          </p>
        </div>

        {/* Personalized Celebration Venues Grid */}
        {visibleVenues.length > 0 && (
          <div className={venueGridClass}>
            {visibleVenues.map((v, i) => (
              <div
                key={i}
                className="bg-ivory-50 rounded-2xl border border-gold/35 shadow-xs hover:border-gold/70 transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-sandstone/60 border border-gold/30 text-maroon text-[10px] font-semibold uppercase tracking-wider mb-3">
                    {v.role}
                  </span>

                  <h3 className="text-xl font-serif text-charcoal font-normal mb-2">
                    {v.name}
                  </h3>

                  <p className="text-xs text-gold-dark font-serif italic mb-3">
                    {v.address}
                  </p>

                  {v.infoLines && v.infoLines.length > 0 ? (
                    <div className="text-sm text-charcoal-light font-sans mb-5 leading-relaxed space-y-1">
                      {v.infoLines.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  ) : (
                    v.note && (
                      <p className="text-sm text-charcoal-light font-sans mb-5 leading-relaxed">
                        {v.note}
                      </p>
                    )
                  )}
                </div>

                <a
                  href={v.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-ivory-100 hover:bg-gold-light/30 border border-gold/40 text-xs text-charcoal font-medium transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-maroon" />
                  <span>Google Maps</span>
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Accommodations & Guest Info Card */}
        {(showHolidayInn || showEvergreen) && (
          <div className="bg-ivory-50 rounded-2xl border border-gold/40 p-6 sm:p-8 shadow-xs">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-sandstone/60 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Hotel className="w-5 h-5 text-maroon" />
              </div>
              <div className="space-y-3 flex-1">
                <h4 className="font-serif text-lg font-semibold text-charcoal flex items-center space-x-1.5">
                  <span>Guest Accommodations & Stay</span>
                  <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                </h4>
                <div className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed space-y-1">
                  <p className="font-semibold text-charcoal">Suggested lodging:</p>
                  {showHolidayInn && (
                    <p>
                      For Friday &amp; Saturday AM celebrations in Cumming/Duluth: Holiday Inn
                      Express (with wedding group rate)
                    </p>
                  )}
                  {showEvergreen && (
                    <p>
                      For Saturday PM &amp; Sunday&apos;s Vivah Samkara &amp; Reception: Atlanta
                      Evergreen Lakeside Resort
                    </p>
                  )}
                </div>

                <div
                  className={
                    showHolidayInn && showEvergreen
                      ? 'grid sm:grid-cols-2 gap-3 pt-1'
                      : 'grid grid-cols-1 max-w-md gap-3 pt-1'
                  }
                >
                  {showHolidayInn && (
                    <a
                      href={venueOverview.holidayInnUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-ivory-100/80 hover:bg-gold-light/25 border border-gold/35 transition-colors flex items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-dark block">
                          May 28 – 29 • Group Rate (Code: GOSWAMI WEDDING)
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-semibold text-charcoal block">
                          {venueOverview.holidayInnName}
                        </span>
                        <span className="text-[11px] text-charcoal-light block">
                          {venueOverview.holidayInnAddress}
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-maroon flex-shrink-0" />
                    </a>
                  )}

                  {showEvergreen && (
                    <a
                      href={venueOverview.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-ivory-100/80 hover:bg-gold-light/25 border border-gold/35 transition-colors flex items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-dark block">
                          May 30 • Wedding &amp; Reception Venue
                        </span>
                        <span className="text-xs sm:text-sm font-serif font-semibold text-charcoal block">
                          {venueOverview.name}
                        </span>
                        <span className="text-[11px] text-charcoal-light block">
                          {venueOverview.fullAddress}
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-maroon flex-shrink-0" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RSVP Action Button at the bottom of Event/Venue Overview */}
        {onRsvpClick && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={onRsvpClick}
              className="inline-flex items-center justify-center space-x-2 px-10 py-3.5 rounded-full bg-maroon hover:bg-maroon-dark text-ivory-50 font-semibold text-xs sm:text-sm tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-200 border border-gold/40"
            >
              <CheckCircle2 className="w-4 h-4 text-gold-light" />
              <span>RSVP</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
