"use client";

import { useCallback, useState } from "react";
import { DEMO_FLASHCARDS } from "@/demo-data";
import type { UploadCardsInput } from "@/features/upload/types";
import type { Flashcard, ReviewIntervalOption } from "../types";
import {
  addDaysToIsoDate,
  getTodayIsoDate,
} from "../utils/cardSchedulingHelpers";

export function useCards() {
  const [cards, setCards] = useState<Flashcard[]>(DEMO_FLASHCARDS);
  const [revealedCardIds, setRevealedCardIds] = useState<Set<string>>(
    () => new Set(),
  );

  const toggleCardReveal = useCallback((cardId: string) => {
    setRevealedCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) {
        next.delete(cardId);
      } else {
        next.add(cardId);
      }
      return next;
    });
  }, []);

  const rateCard = useCallback(
    (cardId: string, interval: ReviewIntervalOption) => {
      const todayIso = getTodayIsoDate();
      setCards((prev) =>
        prev.map((card) => {
          if (card.id !== cardId) return card;

          if (interval === "10m") {
            return {
              ...card,
              dueDate: todayIso,
              isSolved: false,
              recallState: "due",
              lastReviewedAt: todayIso,
            };
          }

          const days = interval === "2d" ? 2 : interval === "10d" ? 10 : 21;
          return {
            ...card,
            dueDate: addDaysToIsoDate(todayIso, days),
            isSolved: true,
            recallState: interval === "21d" ? "mastered" : "reviewing",
            lastReviewedAt: todayIso,
          };
        }),
      );

      setRevealedCardIds((prev) => {
        if (!prev.has(cardId)) return prev;
        const next = new Set(prev);
        next.delete(cardId);
        return next;
      });
    },
    [],
  );

  const createCardsFromUpload = useCallback((input: UploadCardsInput) => {
    if (input.files.length === 0) return;

    const todayIso = getTodayIsoDate();
    const generated: Flashcard[] = input.files.map((file, index) => ({
      id: `card-upload-${Date.now()}-${index}`,
      deckId: input.deckId,
      question: `Key concepts extracted from ${file.name}`,
      answer:
        "Demo preview card generated from your uploaded file. Connect the backend extraction pipeline to populate real Q&A pairs.",
      dueDate: todayIso,
      isSolved: false,
      recallState: "due",
      lastReviewedAt: null,
    }));

    setCards((prev) => [...generated, ...prev]);
  }, []);

  return {
    cards,
    revealedCardIds,
    toggleCardReveal,
    rateCard,
    createCardsFromUpload,
  };
}
