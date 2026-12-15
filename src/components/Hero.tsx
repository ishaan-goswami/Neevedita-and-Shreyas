import React, { useState, useEffect } from 'react';
import { Calendar, ChevronDown, Search, MapPin } from 'lucide-react';
import { weddingConfig } from '../weddingConfig';
import { GaneshaEmblem } from './GaneshaEmblem';
import { DiyaLamp } from './DiyaLamp';
import { TempleSilhouette } from './TempleSilhouette';
import { MandalaDivider } from './MandalaDivider';

interface HeroProps {
  hasActiveGuest?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ hasActiveGuest = false }) => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(weddingConfig.weddingDate).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const { frontPage, couple } = weddingConfig;

  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-between pt-10 sm:pt-14 pb-0 overflow-hidden bg-gradient-to-b from-ivory-50 via-ivory-100 to-sandstone/30">
      {/* Decorative Corner Accents */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold/40 pointer-events-none" />
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gold/40 pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center flex-1 flex flex-col items-center justify-center">
        {/* Auspicious Emblem */}
        <div className="flex items-center justify-center space-x-4 mb-4">
          <DiyaLamp size={26} />
          <GaneshaEmblem size={42} />
          <DiyaLamp size={26} />
        </div>

        {/* Om, Ganesh Invocation & Auspicious Shloka */}
        <div className="space-y-3 mb-5 max-w-2xl mx-auto">
          <p className="shloka-text text-xl sm:text-2xl text-maroon font-semibold">
            {frontPage.om}
          </p>

          <div>
            <p className="shloka-text text-base sm:text-lg text-maroon font-semibold">
              {frontPage.invocationSanskrit}
            </p>
            <p className="text-xs sm:text-sm font-serif tracking-wider text-charcoal font-semibold mt-0.5">
              {frontPage.invocationEnglish}
            </p>
          </div>

          <div className="pt-1">
            <p className="shloka-text text-sm sm:text-base text-gold-dark font-medium">
              {frontPage.shlokaSanskrit}
            </p>
            <p className="text-xs sm:text-sm font-serif italic text-charcoal-light mt-0.5">
              {frontPage.shlokaEnglish}
            </p>
          </div>
        </div>

        <MandalaDivider className="my-4" />

        {/* Formal Host Invitation Greeting */}
        <div className="space-y-2 mb-5">
          <p className="text-xs sm:text-sm font-serif italic text-charcoal-light">
            {frontPage.blessingIntro}
          </p>

          <p className="text-xl sm:text-2xl font-serif text-maroon font-medium tracking-wide">
            {frontPage.hosts}
          </p>

          <p className="text-xs sm:text-sm font-serif text-charcoal-light">
            {frontPage.inviteLine}
          </p>

          <p className="text-base sm:text-xl font-serif text-charcoal font-medium">
            {frontPage.ceremonyHeadline}
          </p>
        </div>

        {/* Couple Names: Chi. Neevedita with Chi. Shreyas */}
        <div className="py-2 mb-4">
          <h1 className="flex flex-col items-center justify-center space-y-1.5 font-serif text-charcoal font-normal">
            <span className="flex items-baseline justify-center gap-2 sm:gap-3">
              <span className="text-lg sm:text-2xl text-gold-dark font-normal">
                {frontPage.bridePrefix}
              </span>
              <span className="text-4xl sm:text-6xl md:text-7xl tracking-normal hover:text-maroon transition-colors">
                {couple.bride.firstName}
              </span>
            </span>

            <span className="text-sm sm:text-base font-serif italic text-gold-deep tracking-wider py-0.5">
              with
            </span>

            <span className="flex items-baseline justify-center gap-2 sm:gap-3">
              <span className="text-lg sm:text-2xl text-gold-dark font-normal">
                {frontPage.groomPrefix}
              </span>
              <span className="text-4xl sm:text-6xl md:text-7xl tracking-normal hover:text-maroon transition-colors">
                {couple.groom.firstName}
              </span>
            </span>
          </h1>

          {/* Groom's Parents */}
          <p className="mt-3 text-base sm:text-lg font-serif text-maroon leading-snug">
            {frontPage.groomParentsLine1}
            <br />
            <span className="font-medium text-maroon">{frontPage.groomParentsLine2}</span>
          </p>

          <p className="mt-2.5 text-xs sm:text-sm font-serif italic text-gold-deep tracking-wider">
            {couple.hashtag}
          </p>
        </div>

        {/* Date & Location Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2 rounded-full bg-ivory-200/90 border border-gold/40 shadow-xs text-charcoal text-xs sm:text-sm font-medium mb-6">
          <div className="flex items-center space-x-1.5">
            <Calendar className="w-4 h-4 text-maroon" />
            <span>{weddingConfig.displayDateText}</span>
          </div>
          <span className="text-gold">•</span>
          <div className="flex items-center space-x-1 text-charcoal-light">
            <MapPin className="w-3.5 h-3.5 text-maroon" />
            <span>{weddingConfig.locationCity}</span>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="w-full max-w-sm mx-auto mb-7">
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Mins', value: timeLeft.minutes },
              { label: 'Secs', value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-ivory-50/90 backdrop-blur-sm border border-gold/35 rounded-xl p-2 sm:p-3 shadow-xs text-center"
              >
                <div className="text-xl sm:text-2xl font-serif font-bold text-maroon">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-charcoal-light mt-0.5 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Blessing & Best Wishes */}
        <div className="w-full max-w-2xl mx-auto border-t border-b border-gold/25 py-5 mb-6 space-y-4">
          <p className="text-xs sm:text-sm font-serif italic text-charcoal">
            {frontPage.closingLine}
          </p>

          <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
            {frontPage.bestWishesLabel}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 text-center">
            {frontPage.bestWishesFamilies.map((group) => (
              <div key={group.family} className="space-y-0.5">
                <p className="text-sm sm:text-base font-serif font-medium text-charcoal">
                  {group.names}
                </p>
                <p className="text-xs font-serif italic text-gold-dark">
                  {group.family}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base font-serif text-charcoal pt-1">
            {frontPage.bestWishesAdditional}
          </p>

          <p className="text-xs font-serif uppercase tracking-widest text-charcoal-light pt-1">
            {frontPage.giftNote}
          </p>
        </div>

        {/* Main CTA: RSVP HERE & Celebration Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md mx-auto mb-5">
          <a
            href="#find-events"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-maroon hover:bg-maroon-dark text-ivory-50 font-medium text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-200 border border-gold/40 text-center flex items-center justify-center space-x-2"
          >
            <Search className="w-4 h-4 text-gold-light" />
            <span>RSVP HERE</span>
          </a>
          <a
            href={hasActiveGuest ? '#overview' : '#find-events'}
            onClick={() => {
              if (!hasActiveGuest) {
                setTimeout(() => document.getElementById('guest-search-input')?.focus(), 350);
              }
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-ivory-50/80 hover:bg-ivory-200 text-charcoal hover:text-maroon font-medium text-xs sm:text-sm tracking-wider uppercase border border-gold/50 shadow-xs transition-all duration-200 text-center"
          >
            Celebration Info
          </a>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#find-events"
          className="text-gold-deep hover:text-maroon transition-colors py-1 flex flex-col items-center opacity-75 hover:opacity-100"
          aria-label="Scroll to guest invitation portal"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>

      {/* Temple Silhouette along the bottom edge */}
      <div className="w-full relative z-0 mt-2">
        <TempleSilhouette className="h-24 sm:h-32 md:h-40" opacity={0.28} />
      </div>
    </section>
  );
};
