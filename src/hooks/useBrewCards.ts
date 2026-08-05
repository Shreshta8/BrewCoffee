import { useState, useEffect, useCallback } from 'react';
import { ALL_BREW_CARDS } from '../data/brewCardsData';
import { BrewCard } from '../types/brewCards';

const STORAGE_KEY = 'brew_sanctuary_collected_cards';

export function useBrewCards() {
  const [unlockedCardIds, setUnlockedCardIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse brew cards from storage', e);
    }
    // Default welcome card
    return ['card-01'];
  });

  const [toastCard, setToastCard] = useState<BrewCard | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedCardIds));
    } catch (e) {
      console.error('Failed to save brew cards', e);
    }
  }, [unlockedCardIds]);

  // Unlock a card quietly with toast
  const unlockCard = useCallback(
    (cardId: string, showToast = true) => {
      setUnlockedCardIds((prev) => {
        if (prev.includes(cardId)) return prev;
        const newIds = [...prev, cardId];
        const foundCard = ALL_BREW_CARDS.find((c) => c.id === cardId);
        if (foundCard && showToast) {
          setToastCard(foundCard);
        }
        return newIds;
      });
    },
    []
  );

  // Trigger by section quietly
  const triggerBySection = useCallback(
    (sectionId: string) => {
      const matchingCards = ALL_BREW_CARDS.filter(
        (c) => c.triggerSectionId === sectionId && !unlockedCardIds.includes(c.id)
      );
      if (matchingCards.length > 0) {
        unlockCard(matchingCards[0].id, true);
      }
    },
    [unlockedCardIds, unlockCard]
  );

  // Draw card feature (picks locked card or returns random)
  const drawCard = useCallback((): BrewCard | null => {
    const lockedCards = ALL_BREW_CARDS.filter((c) => !unlockedCardIds.includes(c.id));
    if (lockedCards.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * lockedCards.length);
    const cardToUnlock = lockedCards[randomIndex];
    unlockCard(cardToUnlock.id, false); // Don't show toast while drawing inside archive
    return cardToUnlock;
  }, [unlockedCardIds, unlockCard]);

  const closeToast = useCallback(() => {
    setToastCard(null);
  }, []);

  return {
    unlockedCardIds,
    toastCard,
    archiveOpen,
    setArchiveOpen,
    unlockCard,
    triggerBySection,
    drawCard,
    closeToast,
    totalCardsCount: ALL_BREW_CARDS.length,
    unlockedCount: unlockedCardIds.length,
  };
}
