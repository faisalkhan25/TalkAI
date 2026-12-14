"use client";

import { useCallback, useMemo, useState } from "react";
import { DEMO_DECKS_HIERARCHY } from "@/demo-data";
import { useCards } from "@/features/card/hooks/useCards";
import {
  getDirectCards,
  getSolvedProgressStats,
  isCardDue,
} from "@/features/card/utils/cardSchedulingHelpers";
import type { CreateDeckInput, Deck } from "@/features/decks/types";
import {
  getChildDecks,
  getDeckBreadcrumb,
  getDueDecksSummary,
} from "@/features/decks/utils/deckHierarchyHelpers";
import type { WorkspaceFilter } from "../types";

export function useDashboardWorkspace() {
  const [decks, setDecks] = useState<Deck[]>(DEMO_DECKS_HIERARCHY);
  const {
    cards,
    revealedCardIds,
    toggleCardReveal,
    rateCard,
    createCardsFromUpload,
  } = useCards();

  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  const [filter, setFilter] = useState<WorkspaceFilter>("all");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isCreateDeckOpen, setIsCreateDeckOpen] = useState(false);
  const [isCreateCardOpen, setIsCreateCardOpen] = useState(false);

  const activeDeck = useMemo(
    () => (activeDeckId ? decks.find((d) => d.id === activeDeckId) ?? null : null),
    [decks, activeDeckId],
  );

  const parentDeck = useMemo(
    () =>
      activeDeck?.parentId
        ? decks.find((d) => d.id === activeDeck.parentId) ?? null
        : null,
    [decks, activeDeck],
  );

  const breadcrumb = useMemo(
    () => getDeckBreadcrumb(decks, activeDeckId),
    [decks, activeDeckId],
  );

  const rootDecks = useMemo(() => getChildDecks(decks, null), [decks]);

  const currentSubDecks = useMemo(
    () => getChildDecks(decks, activeDeckId),
    [decks, activeDeckId],
  );

  const currentCards = useMemo(() => {
    const direct = getDirectCards(cards, activeDeckId);
    if (filter === "due") {
      return direct.filter((card) => isCardDue(card));
    }
    return direct;
  }, [cards, activeDeckId, filter]);

  const dueDecks = useMemo(
    () => getDueDecksSummary(decks, cards),
    [decks, cards],
  );

  const progressStats = useMemo(() => getSolvedProgressStats(cards), [cards]);

  const navigateToDeck = useCallback((deckId: string | null) => {
    setActiveDeckId(deckId);
    setFilter("all");
    setIsMobileSidebarOpen(false);
  }, []);

  const createDeck = useCallback((input: CreateDeckInput) => {
    const trimmedName = input.name.trim();
    if (!trimmedName) return;

    const newDeck: Deck = {
      id: `deck-${Date.now()}`,
      name: trimmedName,
      description: input.description.trim(),
      parentId: input.parentId,
      icon: input.parentId ? "folder" : "layers",
      accent: input.accent,
      createdAt: new Date().toISOString(),
    };

    setDecks((prev) => [newDeck, ...prev]);
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setIsSidebarCollapsed((prev) => !prev);
  }, []);

  return {
    decks,
    cards,
    rootDecks,
    activeDeck,
    parentDeck,
    activeDeckId,
    breadcrumb,
    currentSubDecks,
    currentCards,
    dueDecks,
    progressStats,
    filter,
    setFilter,
    revealedCardIds,
    toggleCardReveal,
    rateCard,
    navigateToDeck,
    createDeck,
    createCardsFromUpload,
    isSidebarCollapsed,
    toggleSidebarCollapsed,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    isCreateDeckOpen,
    setIsCreateDeckOpen,
    isCreateCardOpen,
    setIsCreateCardOpen,
  };
}
