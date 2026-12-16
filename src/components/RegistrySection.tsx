import React, { useState } from 'react';
import { MandalaDivider } from './MandalaDivider';
import {
  Gift,
  ExternalLink,
  Copy,
  Check,
  Mail
} from 'lucide-react';

const VENMO_USERNAME = 'Neevi-Goswami';
const ZELLE_EMAIL = 'neevigoswami@gmail.com';

export const RegistrySection: React.FC = () => {
  const [copiedVenmo, setCopiedVenmo] = useState(false);
  const [copiedZelle, setCopiedZelle] = useState(false);

  const buildVenmoUrl = () => {
    const params = new URLSearchParams({
      txn: 'pay',
      note: 'Neevedita & Shreyas Wedding Blessing',
    });
    return `https://venmo.com/${VENMO_USERNAME}?${params.toString()}`;
  };

  const handleCopyVenmo = async () => {
    try {
      await navigator.clipboard.writeText(`@${VENMO_USERNAME}`);
      setCopiedVenmo(true);
      setTimeout(() => setCopiedVenmo(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleCopyZelle = async () => {
    try {
      await navigator.clipboard.writeText(ZELLE_EMAIL);
      setCopiedZelle(true);
      setTimeout(() => setCopiedZelle(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <section id="registry" className="py-16 sm:py-24 px-4 bg-ivory-100/70 relative border-t border-gold/20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold mb-2">
            Gifts &amp; Blessings
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal font-normal">
            Wedding Registry
          </h2>
          <MandalaDivider className="my-5" />
          <p className="text-sm sm:text-base text-charcoal-light font-serif leading-relaxed">
            Your presence is the biggest gift! If you would like to bring a gift, we kindly ask
            for <strong className="text-charcoal font-semibold">no boxed gifts</strong> please. If
            you would like to gift online, see below:
          </p>
        </div>

        {/* Venmo & Zelle Options */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Venmo Card */}
          <div className="bg-ivory-50 rounded-2xl border-2 border-gold/40 p-6 sm:p-8 shadow-sm text-center flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sandstone/50 border border-gold/30 text-maroon text-[11px] font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" />
                <span>Venmo</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal">
                Send a Blessing via Venmo
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-light font-serif">
                Send directly to <span className="font-semibold text-charcoal">@{VENMO_USERNAME}</span>.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <a
                href={buildVenmoUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-[#008CFF] hover:bg-[#0074D4] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all"
              >
                <span className="w-5 h-5 rounded-full bg-white text-[#008CFF] font-black text-xs flex items-center justify-center italic leading-none">
                  V
                </span>
                <span>Pay @{VENMO_USERNAME}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90" />
              </a>

              <button
                type="button"
                onClick={handleCopyVenmo}
                className="w-full inline-flex items-center justify-center space-x-1.5 px-5 py-3 rounded-full bg-ivory-100 hover:bg-ivory-200 border border-gold/40 text-xs text-charcoal font-medium tracking-wider uppercase transition-colors"
              >
                {copiedVenmo ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied @{VENMO_USERNAME}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gold-dark" />
                    <span>Copy Venmo Handle</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Zelle Card */}
          <div className="bg-ivory-50 rounded-2xl border-2 border-gold/40 p-6 sm:p-8 shadow-sm text-center flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sandstone/50 border border-gold/30 text-maroon text-[11px] font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" />
                <span>Zelle</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal">
                Send a Blessing via Zelle
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-light font-serif">
                Send in your banking app&apos;s Zelle to{' '}
                <span className="font-semibold text-charcoal break-all">{ZELLE_EMAIL}</span>.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-full bg-[#6D1ED4] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md">
                <Mail className="w-4 h-4 opacity-90 flex-shrink-0" />
                <span className="truncate">{ZELLE_EMAIL}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyZelle}
                className="w-full inline-flex items-center justify-center space-x-1.5 px-5 py-3 rounded-full bg-ivory-100 hover:bg-ivory-200 border border-gold/40 text-xs text-charcoal font-medium tracking-wider uppercase transition-colors"
              >
                {copiedZelle ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied {ZELLE_EMAIL}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gold-dark" />
                    <span>Copy Zelle Email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
