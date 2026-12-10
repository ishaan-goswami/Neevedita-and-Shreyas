import React from 'react';
import { MandalaDivider } from './MandalaDivider';
import { HelpCircle, ExternalLink, Sparkles, Gift, Palette } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  icon: React.ReactNode;
  answer: React.ReactNode;
}

export const FaqSection: React.FC = () => {
  const faqs: FaqItem[] = [
    {
      id: 'outfits-us',
      question: 'Where can I buy Indian outfits in the US?',
      icon: <Sparkles className="w-4 h-4 text-gold-dark" />,
      answer: (
        <>
          A local shop will have outfits you can try on, though they may be more expensive with fewer
          options. Online options with shipping to the US include{' '}
          <a
            href="https://www.mirraw.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-maroon font-semibold underline decoration-gold/60 hover:text-maroon-dark inline-flex items-center gap-0.5"
          >
            <span>mirraw.com</span>
            <ExternalLink className="w-3 h-3 inline" />
          </a>{' '}
          and{' '}
          <a
            href="https://www.lashkaraa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-maroon font-semibold underline decoration-gold/60 hover:text-maroon-dark inline-flex items-center gap-0.5"
          >
            <span>lashkaraa.com</span>
            <ExternalLink className="w-3 h-3 inline" />
          </a>
          .
        </>
      ),
    },
    {
      id: 'gifts',
      question: 'What should I gift the couple?',
      icon: <Gift className="w-4 h-4 text-maroon" />,
      answer: (
        <>
          Your presence is the biggest gift! If you would like to bring a gift, we kindly ask for{' '}
          <strong className="text-charcoal">no boxed gifts</strong> please. Click{' '}
          <a
            href="#registry"
            className="text-maroon font-semibold underline decoration-gold/60 hover:text-maroon-dark"
          >
            here
          </a>{' '}
          for more info.
        </>
      ),
    },
    {
      id: 'colors',
      question: 'What colors should I wear?',
      icon: <Palette className="w-4 h-4 text-gold-dark" />,
      answer: (
        <>
          Please check the suggested colors and dress code for each ceremony under the{' '}
          <a
            href="#find-events"
            className="text-maroon font-semibold underline decoration-gold/60 hover:text-maroon-dark"
          >
            RSVP &amp; Events
          </a>{' '}
          tab.
        </>
      ),
    },
    {
      id: 'outshine-bride',
      question: "I don't want to outshine the bride, so what should I wear?",
      icon: <HelpCircle className="w-4 h-4 text-maroon" />,
      answer: (
        <>
          Trust me, you won&apos;t LOL — get all glammed up! It&apos;d be an insult if you
          didn&apos;t 😜
        </>
      ),
    },
  ];

  return (
    <section id="faqs" className="py-16 sm:py-24 px-4 bg-ivory-50 relative border-t border-gold/20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold mb-2">
            Guest Guide &amp; Tips
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal font-normal">
            Frequently Asked Questions
          </h2>
          <MandalaDivider className="my-5" />
          <p className="text-sm sm:text-base text-charcoal-light font-serif italic">
            Everything you need to know to prepare for the celebrations.
          </p>
        </div>

        {/* FAQ Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-ivory-100/70 rounded-2xl border border-gold/35 p-6 sm:p-7 shadow-xs hover:border-gold/70 transition-colors"
            >
              <div className="flex items-start space-x-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-ivory-50 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {faq.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-serif text-charcoal font-medium leading-snug">
                  {faq.question}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-charcoal-light font-serif leading-relaxed pl-11">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
