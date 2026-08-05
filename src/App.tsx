import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SignatureCoffee } from './components/SignatureCoffee';
import { BuildYourCoffee } from './components/BuildYourCoffee';
import { SpecialBrews } from './components/SpecialBrews';
import { MemoryWall } from './components/MemoryWall';
import { PolaroidGallery } from './components/PolaroidGallery';
import { LocationSection } from './components/LocationSection';
import { FooterSection } from './components/FooterSection';
import { BrewRitualNav } from './components/BrewRitualNav';
import { ReservationModal } from './components/ReservationModal';
import { BrewCardToast } from './components/BrewCardToast';
import { BrewCardCollectorFAB } from './components/BrewCardCollectorFAB';
import { BrewDrawDeckModal } from './components/BrewDrawDeckModal';
import { BrewCollectorModal } from './components/BrewCollectorModal';
import { CoffeeSteamCursor } from './components/CoffeeSteamCursor';
import { ClickEspressoSurprise } from './components/ClickEspressoSurprise';
import { useBrewCards } from './hooks/useBrewCards';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [drawDeckOpen, setDrawDeckOpen] = useState(false);
  const [collectionModalOpen, setCollectionModalOpen] = useState(false);
  const [selectedCustomDrinkName, setSelectedCustomDrinkName] = useState<string | undefined>(undefined);

  const {
    unlockedCardIds,
    toastCard,
    unlockCard,
    triggerBySection,
    drawCard,
    closeToast,
    totalCardsCount,
    unlockedCount,
  } = useBrewCards();

  // Scroll listener to update scroll progress percentage (0 - 100%)
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const currentProgress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section observer to unlock cards quietly without interrupting scroll
  useEffect(() => {
    const sectionIds = ['about', 'signature', 'customizer', 'special', 'memory'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            triggerBySection(id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [triggerBySection]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    triggerBySection(id);
  };

  const handleSelectDrinkToCustomize = (drinkName: string) => {
    setSelectedCustomDrinkName(drinkName);
    scrollToSection('customizer');
    unlockCard('card-03'); // Yirgacheffe Flower Bed
  };

  const handleOpenReservation = () => {
    setReservationOpen(true);
    unlockCard('card-11'); // The Sanctuary Table card
  };

  const handleSaveCustomization = () => {
    unlockCard('card-04'); // Golden Ratio card
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#1B1B1B] font-sans selection:bg-[#B98A46] selection:text-white relative">
      {/* Top Header Navigation */}
      <HeaderNav
        onOpenReservation={handleOpenReservation}
        onOpenJournal={() => setDrawDeckOpen(true)}
        unlockedCount={unlockedCount}
        totalCards={totalCardsCount}
        activeStage={
          scrollProgress >= 95
            ? 'Enjoy'
            : scrollProgress >= 60
            ? 'Pouring'
            : scrollProgress >= 25
            ? 'Brewing'
            : 'Grinding'
        }
      />

      {/* Hero Section */}
      <HeroSection
        onExploreMenu={() => scrollToSection('signature')}
        onCustomizer={() => scrollToSection('customizer')}
        onOpenReservation={handleOpenReservation}
      />

      {/* About Section */}
      <AboutSection />

      {/* Signature Coffee Section */}
      <SignatureCoffee onSelectDrinkToCustomize={handleSelectDrinkToCustomize} />

      {/* Build Your Coffee Customizer Section */}
      <BuildYourCoffee
        initialDrinkName={selectedCustomDrinkName}
        onSaveCustomization={handleSaveCustomization}
      />

      {/* Special Reserve Brews */}
      <SpecialBrews />

      {/* Coffee Memory Wall */}
      <MemoryWall />

      {/* Polaroid Gallery */}
      <PolaroidGallery />

      {/* Location & Map Section */}
      <LocationSection onOpenReservation={handleOpenReservation} />

      {/* Footer Section */}
      <FooterSection
        onOpenReservation={handleOpenReservation}
        onCustomizer={() => scrollToSection('customizer')}
      />

      {/* Permanent Fixed Right Side "The Brew Ritual" Storytelling Navigation */}
      <BrewRitualNav />

      {/* Sanctuary Table Reservation Modal */}
      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />

      {/* PERSISTENT FLOATING BREW CARD COLLECTOR BUTTON */}
      <BrewCardCollectorFAB
        unlockedCount={unlockedCount}
        totalCards={totalCardsCount}
        onClick={() => setDrawDeckOpen(true)}
      />

      {/* CARD DECK & DRAW CARD MODAL */}
      <BrewDrawDeckModal
        isOpen={drawDeckOpen}
        onClose={() => setDrawDeckOpen(false)}
        unlockedCardIds={unlockedCardIds}
        onDrawCard={drawCard}
        onOpenCollection={() => setCollectionModalOpen(true)}
      />

      {/* COMPLETE BREW CARD COLLECTOR GALLERY */}
      <BrewCollectorModal
        isOpen={collectionModalOpen}
        onClose={() => setCollectionModalOpen(false)}
        unlockedCardIds={unlockedCardIds}
      />

      {/* SMALL NON-INTRUSIVE UNLOCKED TOAST NOTIFICATION */}
      <BrewCardToast
        card={toastCard}
        onClose={closeToast}
        onOpenCollector={() => setDrawDeckOpen(true)}
      />

      {/* LUXURY COFFEE STEAM CURSOR INTERACTION */}
      <CoffeeSteamCursor />

      {/* SPONTANEOUS CLICK ESPRESSO SURPRISE */}
      <ClickEspressoSurprise />
    </div>
  );
}
