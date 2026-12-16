import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GuestLookupSection } from './components/GuestLookupSection';
import { FaqSection } from './components/FaqSection';
import { RegistrySection } from './components/RegistrySection';
import { Footer } from './components/Footer';
import { HostPortal } from './components/HostPortal';
import { FloatingPetals } from './components/FloatingPetals';
import { Flower } from 'lucide-react';

export function App() {
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [isHostPortalOpen, setIsHostPortalOpen] = useState(false);
  const [hasActiveGuest, setHasActiveGuest] = useState(false);

  // Sync with #host hash in URL
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#host') {
        setIsHostPortalOpen(true);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleCloseHostPortal = () => {
    setIsHostPortalOpen(false);
    if (window.location.hash === '#host') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-charcoal font-sans relative selection:bg-gold-light selection:text-maroon">
      {/* Ambient Floating Marigold & Rose Petals */}
      <FloatingPetals count={12} enabled={petalsEnabled} />

      {/* Top Navigation */}
      <Navbar
        onOpenHostPortal={() => setIsHostPortalOpen(true)}
        hasActiveGuest={hasActiveGuest}
      />

      {/* Main Content */}
      <main>
        {/* Welcome & Auspicious Invocation Hero */}
        <Hero hasActiveGuest={hasActiveGuest} />

        {/* Core Guest Invitation, Personalized Venues & Event Finder Portal */}
        <GuestLookupSection onActiveGuestChange={setHasActiveGuest} />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Registry & Online Gifting (Venmo Preview) */}
        <RegistrySection />
      </main>

      {/* Footer */}
      <Footer onOpenHostPortal={() => setIsHostPortalOpen(true)} />

      {/* Private Host Portal Overlay (PIN: 0000) */}
      {isHostPortalOpen && (
        <HostPortal onClose={handleCloseHostPortal} />
      )}

      {/* Floating Flowers Toggle */}
      <button
        onClick={() => setPetalsEnabled(!petalsEnabled)}
        type="button"
        title={petalsEnabled ? "Disable falling flowers" : "Enable falling flowers"}
        className="fixed bottom-6 left-6 z-40 p-2.5 rounded-full bg-ivory-50/90 hover:bg-ivory-200 border border-gold/40 shadow-md text-gold-dark hover:text-maroon transition-all duration-200 text-xs flex items-center space-x-1"
      >
        <Flower className={`w-4 h-4 ${petalsEnabled ? 'text-amber-500' : 'text-charcoal/40'}`} />
        <span className="hidden sm:inline text-[11px] font-serif uppercase tracking-wider">
          {petalsEnabled ? 'Flowers On' : 'Flowers Off'}
        </span>
      </button>
    </div>
  );
}

export default App;
