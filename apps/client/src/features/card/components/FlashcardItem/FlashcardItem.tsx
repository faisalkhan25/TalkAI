"use client";

import { useState } from "react";
import { BorderBeam } from "border-beam";
import { useReducedMotion } from "motion/react";
import {
  IconCalendarFillDuo18,
  IconRefresh2FillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import { Button } from "@/shared/components/ui/Button";
import { cn } from "@/shared/lib/cn";
import type {
  DueStatusBadge,
  Flashcard,
  ReviewIntervalOption,
} from "../../types";
import { formatDueStatus } from "../../utils/cardSchedulingHelpers";
import styles from "./FlashcardItem.module.css";

type IntervalTone = "again" | "hard" | "good" | "easy";

const INTERVAL_BUTTONS: Array<{
  value: ReviewIntervalOption;
  label: string;
  tone: IntervalTone;
  beamColor: "sunset" | "ocean" | "colorful";
}> = [
  { value: "10m", label: "10min", tone: "again", beamColor: "sunset" },
  { value: "2d", label: "2 day", tone: "hard", beamColor: "sunset" },
  { value: "10d", label: "10 day", tone: "good", beamColor: "ocean" },
  { value: "21d", label: "21 day", tone: "easy", beamColor: "colorful" },
];

const STATUS_TONE_CLASS: Record<DueStatusBadge["tone"], string> = {
  overdue: styles.statusOverdue,
  today: styles.statusToday,
  solved: styles.statusSolved,
  upcoming: styles.statusUpcoming,
};

const INTERVAL_TONE_CLASS: Record<IntervalTone, string> = {
  again: styles.toneAgain,
  hard: styles.toneHard,
  good: styles.toneGood,
  easy: styles.toneEasy,
};

interface FlashcardItemProps {
  card: Flashcard;
  isRevealed: boolean;
  isDark: boolean;
  onToggleReveal: (cardId: string) => void;
  onRateCard: (cardId: string, interval: ReviewIntervalOption) => void;
}

export function FlashcardItem({
  card,
  isRevealed,
  isDark,
  onToggleReveal,
  onRateCard,
}: FlashcardItemProps) {
  const [hoveredInterval, setHoveredInterval] =
    useState<ReviewIntervalOption | null>(null);
  const reduceMotion = !!useReducedMotion();
  const status = formatDueStatus(card);

  return (
    <article className={styles.scene}>
      <div
        data-flipped={isRevealed ? "true" : "false"}
        className={styles.body}
      >
        {/* Front face: Question */}
        <button
          type="button"
          tabIndex={isRevealed ? -1 : 0}
          aria-hidden={isRevealed}
          aria-label={`${card.question}. Flip to reveal answer.`}
          onClick={() => onToggleReveal(card.id)}
          className={cn(styles.face, styles.front)}
        >
          <div className={styles.frontTop}>
            <span
              className={cn(styles.statusBadge, STATUS_TONE_CLASS[status.tone])}
            >
              <IconCalendarFillDuo18 size={11} aria-hidden="true" />
              {status.label}
            </span>

            <span className={styles.faceTag}>Q</span>
          </div>

          <p className={styles.question}>{card.question}</p>

          <div className={styles.frontFooter}>
            <span className={styles.dueDate}>{card.dueDate}</span>
            <span className={styles.flipHint}>
              <IconRefresh2FillDuo18 size={11} aria-hidden="true" />
              Flip
            </span>
          </div>
        </button>

        {/* Back face: Answer + Spaced Repetition Intervals (siblings, never nested buttons) */}
        <div
          aria-hidden={!isRevealed}
          className={cn(styles.face, styles.back)}
        >
          <button
            type="button"
            tabIndex={isRevealed ? 0 : -1}
            aria-label={`Answer for: ${card.question}. Flip back to question.`}
            onClick={() => onToggleReveal(card.id)}
            className={styles.backFlipButton}
          >
            <div className={styles.backTop}>
              <span className={styles.faceTag}>Answer</span>

              <span className={styles.backFlipHint}>
                <IconRefresh2FillDuo18 size={11} aria-hidden="true" />
                Flip
              </span>
            </div>

            <p className={styles.answer}>{card.answer}</p>
          </button>

          <div
            className={styles.intervalGrid}
            onMouseLeave={() => setHoveredInterval(null)}
          >
            {INTERVAL_BUTTONS.map((option) => {
              const isFocusedOrHovered = hoveredInterval === option.value;
              const isBeamActive = isRevealed && !reduceMotion;

              return (
                <BorderBeam
                  key={option.value}
                  size="sm"
                  colorVariant={option.beamColor}
                  theme={isDark ? "dark" : "light"}
                  strength={isFocusedOrHovered ? 0.85 : 0.38}
                  active={isBeamActive}
                  className={styles.beamWrap}
                >
                  <Button
                    variant="soft"
                    tabIndex={isRevealed ? 0 : -1}
                    onMouseEnter={() => setHoveredInterval(option.value)}
                    onFocus={() => setHoveredInterval(option.value)}
                    onBlur={() =>
                      setHoveredInterval((prev) =>
                        prev === option.value ? null : prev,
                      )
                    }
                    onClick={() => {
                      setHoveredInterval(null);
                      onRateCard(card.id, option.value);
                    }}
                    className={cn(
                      styles.intervalButton,
                      INTERVAL_TONE_CLASS[option.tone],
                    )}
                  >
                    {option.label}
                  </Button>
                </BorderBeam>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
