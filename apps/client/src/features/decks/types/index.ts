export type DeckIconKey =
  | "layers"
  | "book"
  | "bolt"
  | "folder"
  | "sparkle"
  | "tag";

export type DeckAccentHue =
  | "blue"
  | "green"
  | "orange"
  | "violet"
  | "red"
  | "cyan";

export interface Deck {
  id: string;
  name: string;
  description: string;
  parentId: string | null;
  icon: DeckIconKey;
  accent: DeckAccentHue;
  createdAt: string;
}

export interface CreateDeckInput {
  name: string;
  description: string;
  parentId: string | null;
  accent: DeckAccentHue;
}

export interface DeckStats {
  subDeckCount: number;
  directCardCount: number;
  totalCardCount: number;
  dueCardCount: number;
  solvedCardCount: number;
}

export interface DueDeckSummary {
  /** `null` represents cards living directly inside the Root Deck */
  deckId: string | null;
  deckName: string;
  parentPath: string | null;
  dueCount: number;
  overdueCount: number;
  accent: DeckAccentHue;
  icon: DeckIconKey;
}
