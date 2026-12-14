"use client";

import { useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { BorderBeam } from "border-beam";
import { useReducedMotion } from "motion/react";
import {
  IconCalendarFillDuo18,
  IconRefresh2FillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { Flashcard, ReviewIntervalOption } from "../types";
import { formatDueStatus } from "../utils/cardSchedulingHelpers";

const INTERVAL_BUTTONS: Array<{
  value: ReviewIntervalOption;
  label: string;
  tone: "again" | "hard" | "good" | "easy";
  beamColor: "sunset" | "ocean" | "colorful";
}> = [
  { value: "10m", label: "10min", tone: "again", beamColor: "sunset" },
  { value: "2d", label: "2 day", tone: "hard", beamColor: "sunset" },
  { value: "10d", label: "10 day", tone: "good", beamColor: "ocean" },
  { value: "21d", label: "21 day", tone: "easy", beamColor: "colorful" },
];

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

  const badgeColors = (() => {
    switch (status.tone) {
      case "overdue":
        return {
          bg: isDark ? "rgba(239, 68, 68, 0.14)" : "rgba(220, 38, 38, 0.09)",
          fg: isDark ? "#f87171" : "#b91c1c",
        };
      case "today":
        return {
          bg: isDark ? "rgba(245, 158, 11, 0.14)" : "rgba(217, 119, 6, 0.1)",
          fg: isDark ? "#fbbf24" : "#b45309",
        };
      case "solved":
        return {
          bg: isDark ? "rgba(16, 185, 129, 0.14)" : "rgba(5, 150, 105, 0.1)",
          fg: isDark ? "#34d399" : "#047857",
        };
      case "upcoming":
      default:
        return {
          bg: "var(--tag-bg)",
          fg: "var(--tag-fg)",
        };
    }
  })();

  const getIntervalTextColor = (tone: "again" | "hard" | "good" | "easy") => {
    switch (tone) {
      case "again":
        return isDark ? "#f87171" : "#b91c1c";
      case "hard":
        return isDark ? "#fbbf24" : "#b45309";
      case "good":
        return isDark ? "#60a5fa" : "#1d4ed8";
      case "easy":
        return isDark ? "#34d399" : "#047857";
    }
  };

  return (
    <article className="flip-card-scene aspect-square w-full">
      <div
        data-flipped={isRevealed ? "true" : "false"}
        className="flip-card-body rounded-[18px]"
      >
        {/* Front face: Question */}
        <button
          type="button"
          tabIndex={isRevealed ? -1 : 0}
          aria-hidden={isRevealed}
          aria-label={`${card.question}. Flip to reveal answer.`}
          onClick={() => onToggleReveal(card.id)}
          className="flip-card-face flip-card-front flex cursor-pointer flex-col justify-between p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <div className="flex w-full items-center justify-between gap-1.5">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums"
              style={{ backgroundColor: badgeColors.bg, color: badgeColors.fg }}
            >
              <IconCalendarFillDuo18 size={11} aria-hidden="true" />
              {status.label}
            </span>

            <span
              className="text-[11px] font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              Q
            </span>
          </div>

          <p
            className="my-auto w-full overflow-y-auto py-2 text-[14px] font-medium leading-[1.42] tracking-[-0.01em]"
            style={{ color: "var(--text-primary)" }}
          >
            {card.question}
          </p>

          <div
            className="flex w-full items-center justify-between text-[11.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="tabular-nums">{card.dueDate}</span>
            <span className="inline-flex items-center gap-1 font-medium">
              <IconRefresh2FillDuo18 size={11} aria-hidden="true" />
              Flip
            </span>
          </div>
        </button>

        {/* Back face: Answer + Spaced Repetition Intervals (siblings, never nested buttons) */}
        <div
          aria-hidden={!isRevealed}
          className="flip-card-face flip-card-back flex flex-col justify-between p-4"
        >
          <button
            type="button"
            tabIndex={isRevealed ? 0 : -1}
            aria-label={`Answer for: ${card.question}. Flip back to question.`}
            onClick={() => onToggleReveal(card.id)}
            className="flex min-h-0 flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <div className="flex w-full shrink-0 items-center justify-between gap-1.5">
              <span
                className="text-[11px] font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Answer
              </span>

              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                <IconRefresh2FillDuo18 size={11} aria-hidden="true" />
                Flip
              </span>
            </div>

            <p
              className="my-auto w-full overflow-y-auto py-2 text-[13px] leading-[1.5]"
              style={{ color: "var(--text-secondary)" }}
            >
              {card.answer}
            </p>
          </button>

          <div
            className="grid shrink-0 grid-cols-4 gap-1.5 pt-2"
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
                  className="w-full"
                >
                  <Button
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
                    className="btn-soft flex h-8 w-full cursor-pointer items-center justify-center rounded-[7px] px-1 text-[11px] font-medium whitespace-nowrap tabular-nums transition-colors"
                    style={{ color: getIntervalTextColor(option.tone) }}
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
