export type CardRecallState = "mastered" | "reviewing" | "due";

export type ReviewIntervalOption = "10m" | "2d" | "10d" | "21d";

export interface Flashcard {
  id: string;
  deckId: string | null;
  question: string;
  answer: string;
  dueDate: string;
  isSolved: boolean;
  recallState: CardRecallState;
  lastReviewedAt: string | null;
}

export interface CreateCardInput {
  deckId: string | null;
  question: string;
  answer: string;
  dueDate: string;
}

export interface SolvedProgressStats {
  totalCards: number;
  solvedCount: number;
  masteredCount: number;
  reviewingCount: number;
  dueCount: number;
}

export interface DueStatusBadge {
  label: string;
  tone: "overdue" | "today" | "upcoming" | "solved";
}
