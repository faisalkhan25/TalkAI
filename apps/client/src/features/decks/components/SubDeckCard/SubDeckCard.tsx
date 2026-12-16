"use client";

import { IconChevronRightFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { Flow } from "@/shared/components/ui/Flow";
import { surfaceStyles } from "@/shared/components/ui/Surface";
import { cn } from "@/shared/lib/cn";
import type { Deck, DeckStats } from "../../types";
import { DeckIcon } from "../DeckIcon";
import styles from "./SubDeckCard.module.css";

interface SubDeckCardProps {
  deck: Deck;
  stats: DeckStats;
  isDark: boolean;
  onOpenDeck: (deckId: string) => void;
}

export function SubDeckCard({
  deck,
  stats,
  isDark,
  onOpenDeck,
}: SubDeckCardProps) {
  const solvedRatio =
    stats.totalCardCount > 0
      ? Math.round((stats.solvedCardCount / stats.totalCardCount) * 100)
      : 0;

  return (
    <button
      type="button"
      onClick={() => onOpenDeck(deck.id)}
      className={cn(
        surfaceStyles.surface,
        surfaceStyles.interactive,
        styles.card,
      )}
    >
      <div>
        <div className={styles.headerRow}>
          <div className={styles.titleGroup}>
            <DeckIcon
              icon={deck.icon}
              accent={deck.accent}
              isDark={isDark}
              size={18}
            />
            <h3 className={styles.name}>{deck.name}</h3>
          </div>

          <div className={styles.trailingGroup}>
            {stats.dueCardCount > 0 && (
              <span className={styles.dueBadge}>
                <Flow value={stats.dueCardCount} /> due
              </span>
            )}
            <IconChevronRightFillDuo18
              size={14}
              aria-hidden="true"
              className={styles.chevron}
            />
          </div>
        </div>

        <p className={styles.description}>{deck.description}</p>
      </div>

      <div className={styles.footer}>
        <div className={styles.statsRow}>
          <span>
            {stats.subDeckCount > 0 ? (
              <>
                <Flow value={stats.subDeckCount} />{" "}
                {stats.subDeckCount === 1 ? "sub-deck" : "sub-decks"} ·{" "}
              </>
            ) : null}
            <Flow value={stats.totalCardCount} />{" "}
            {stats.totalCardCount === 1 ? "card" : "cards"}
          </span>
          <span>
            <Flow value={solvedRatio} />%
          </span>
        </div>

        <div className={styles.progressTrack}>
          <div
            className={cn(
              styles.progressFill,
              solvedRatio === 100 && styles.progressFillComplete,
            )}
            style={{ width: `${solvedRatio}%` }}
          />
        </div>
      </div>
    </button>
  );
}
