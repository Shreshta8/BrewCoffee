export type RarityLevel = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

export interface BrewCard {
  id: string;
  cardNumber: string; // e.g. "#01"
  title: string;
  subtitle: string;
  rarity: RarityLevel;
  origin: string;
  brewingMethod: string;
  flavorNotes: string[];
  fact: string;
  iconName: string;
  triggerHint: string;
  triggerSectionId?: string; // e.g., 'about', 'signature', 'customizer', 'special', 'gallery', 'location'
}

export interface BrewCardRarityMeta {
  level: RarityLevel;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  glowColor: string;
  cardBg: string;
  foilGradient?: string;
}
