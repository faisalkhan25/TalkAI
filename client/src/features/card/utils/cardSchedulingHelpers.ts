import { DEMO_TODAY_ISO } from "@/demo-data";
import type {
  DueStatusBadge,
  Flashcard,
  SolvedProgressStats,
} from "../types";

export function getTodayIsoDate(): string {
  return DEMO_TODAY_ISO;
}

export function addDaysToIsoDate(baseIso: string, days: number): string {
  const [year, month, day] = baseIso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

export function isCardDue(
  card: Flashcard,
  todayIso = getTodayIsoDate(),
): boolean {
  return !card.isSolved && card.dueDate <= todayIso;
}

export function isCardOverdue(
  card: Flashcard,
  todayIso = getTodayIsoDate(),
): boolean {
  return !card.isSolved && card.dueDate < todayIso;
}

export function getDirectCards(
  cards: Flashcard[],
  deckId: string | null,
): Flashcard[] {
  return cards.filter((card) => card.deckId === deckId);
}

export function getSolvedProgressStats(cards: Flashcard[]): SolvedProgressStats {
  const todayIso = getTodayIsoDate();
  let solvedCount = 0;
  let masteredCount = 0;
  let reviewingCount = 0;
  let dueCount = 0;

  for (const card of cards) {
    if (card.isSolved) {
      solvedCount += 1;
      if (card.recallState === "mastered") {
        masteredCount += 1;
      } else {
        reviewingCount += 1;
      }
    } else if (isCardDue(card, todayIso)) {
      dueCount += 1;
    } else {
      reviewingCount += 1;
    }
  }

  return {
    totalCards: cards.length,
    solvedCount,
    masteredCount,
    reviewingCount,
    dueCount,
  };
}

export function formatDueStatus(
  card: Flashcard,
  todayIso = getTodayIsoDate(),
): DueStatusBadge {
  if (card.isSolved) {
    return { label: "Solved", tone: "solved" };
  }

  const today = new Date(`${todayIso}T00:00:00`);
  const due = new Date(`${card.dueDate}T00:00:00`);
  const diffDays = Math.round(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) {
    return { label: `Overdue ${Math.abs(diffDays)}d`, tone: "overdue" };
  }
  if (diffDays === 0) {
    return { label: "Due today", tone: "today" };
  }
  return { label: `Due in ${diffDays}d`, tone: "upcoming" };
}
