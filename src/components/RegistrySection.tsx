import React, { useState } from 'react';
import { MandalaDivider } from './MandalaDivider';
import {
  Gift,
  Plane,
  Home,
  Heart,
  ExternalLink,
  Copy,
  Check,
  Clock
} from 'lucide-react';

const VENMO_USERNAME = 'Neevi-Goswami';

type FundOption = {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  status: string;
};

export const RegistrySection: React.FC = () => {
  const [selectedFund, setSelectedFund] = useState<string>('Honeymoon Fund');
  const [selectedAmount, setSelectedAmount] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const funds: FundOption[] = [
    {
      id: 'Honeymoon Fund',
      label: 'Honeymoon Fund',
      description: 'Help Neevedita & Shreyas celebrate their first adventure as newlyweds.',
      icon: <Plane className="w-5 h-5 text-maroon" />,
      status: 'Coming Soon',
    },
    {
      id: 'Future Home Fund',
      label: 'Future Home Fund',
      description: 'Contribute toward building their cozy future home together.',
      icon: <Home className="w-5 h-5 text-gold-dark" />,
      status: 'Coming Soon',
    },
  ];

  const presetAmounts = ['51', '101', '151', '251'];
  const activeAmount = customAmount.trim() || selectedAmount;

  const buildVenmoUrl = () => {
    const params = new URLSearchParams({
      txn: 'pay',
      note: `Neevedita & Shreyas Wedding — ${selectedFund}`,
    });
    if (activeAmount && !Number.isNaN(Number(activeAmount)) && Number(activeAmount) > 0) {
      params.set('amount', Number(activeAmount).toString());
    }
    return `https://venmo.com/${VENMO_USERNAME}?${params.toString()}`;
  };

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(`@${VENMO_USERNAME}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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

        {/* Pending Fund Cards (Coming Soon) */}
        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          {funds.map((fund) => {
            const isSelected = selectedFund === fund.id;
            return (
              <button
                key={fund.id}
                type="button"
                onClick={() => setSelectedFund(fund.id)}
                className={`text-left rounded-2xl border p-6 transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-ivory-50 border-gold shadow-md ring-1 ring-gold/30'
                    : 'bg-ivory-50/80 border-gold/35 hover:border-gold/70 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-full bg-sandstone/60 border border-gold/30 flex items-center justify-center">
                      {fund.icon}
                    </div>
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-ivory-200 border border-gold/30 text-[10px] uppercase tracking-wider font-semibold text-gold-dark">
                      <Clock className="w-3 h-3" />
                      <span>{fund.status}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-charcoal font-medium mb-1">
                    {fund.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed">
                    {fund.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gold/20 flex items-center justify-between text-xs">
                  <span className={isSelected ? 'text-maroon font-semibold' : 'text-charcoal-light'}>
                    {isSelected ? 'Selected for Venmo note' : 'Click to select for Venmo note'}
                  </span>
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      isSelected ? 'text-maroon fill-maroon' : 'text-gold/50'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Venmo Gift Experiment Card */}
        <div className="bg-ivory-50 rounded-2xl border-2 border-gold/40 p-6 sm:p-8 shadow-sm max-w-2xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sandstone/50 border border-gold/30 text-maroon text-[11px] font-semibold uppercase tracking-wider">
            <Gift className="w-3.5 h-3.5" />
            <span>Online Gifting • Coming Soon &amp; Venmo Preview</span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal font-normal">
              Send a Blessing via Venmo
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-light font-serif mt-1">
              Full fund links are coming soon. In the meantime, you can send directly to{' '}
              <span className="font-semibold text-charcoal">@{VENMO_USERNAME}</span>.
            </p>
          </div>

          {/* Optional Auspicious Amount Selector */}
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-gold-dark">
              Optional Amount (or enter inside Venmo)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {presetAmounts.map((amt) => {
                const isActive = selectedAmount === amt && !customAmount;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setCustomAmount('');
                      setSelectedAmount(isActive ? '' : amt);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      isActive
                        ? 'bg-maroon text-ivory-50 border-maroon shadow-xs'
                        : 'bg-ivory-100 text-charcoal border-gold/35 hover:border-gold'
                    }`}
                  >
                    ${amt}
                  </button>
                );
              })}

              <div className="relative">
                <span className="absolute left-3 top-1.5 text-xs text-charcoal-light font-semibold">
                  $
                </span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={customAmount}
                  onChange={(e) => {
                    setSelectedAmount('');
                    setCustomAmount(e.target.value);
                  }}
                  placeholder="Other"
                  aria-label="Custom Venmo amount"
                  className="w-24 pl-6 pr-2.5 py-1.5 rounded-full bg-ivory-100 border border-gold/35 focus:border-gold focus:outline-none text-xs text-charcoal"
                />
              </div>
            </div>
          </div>

          {/* Primary Venmo Button + Copy Handle Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <a
              href={buildVenmoUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-full bg-[#008CFF] hover:bg-[#0074D4] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all"
            >
              {/* Crisp Venmo-style V badge */}
              <span className="w-5 h-5 rounded-full bg-white text-[#008CFF] font-black text-xs flex items-center justify-center italic leading-none">
                V
              </span>
              <span>
                Pay @{VENMO_USERNAME} on Venmo
                {activeAmount ? ` ($${activeAmount})` : ''}
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" />
            </a>

            <button
              type="button"
              onClick={handleCopyHandle}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-3.5 rounded-full bg-ivory-100 hover:bg-ivory-200 border border-gold/40 text-xs text-charcoal font-medium tracking-wider uppercase transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied @{VENMO_USERNAME}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold-dark" />
                  <span>Copy Handle</span>
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-charcoal-light font-serif italic">
            Pre-fills Venmo note with &ldquo;{selectedFund}&rdquo;. Works with the Venmo app on
            mobile or Venmo.com on desktop.
          </p>
        </div>
      </div>
    </section>
  );
};
