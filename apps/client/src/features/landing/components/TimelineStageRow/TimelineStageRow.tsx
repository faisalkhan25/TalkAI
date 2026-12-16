"use client";

import { BorderBeam } from "border-beam";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import type { RecallStage } from "../../types";
import styles from "./TimelineStageRow.module.css";

interface TimelineStageRowProps {
  stage: RecallStage;
  isActive: boolean;
  isPast: boolean;
  isDark: boolean;
  onSelect: () => void;
}

const EXPAND_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 34,
  mass: 1,
};

export function TimelineStageRow({
  stage,
  isActive,
  isPast,
  isDark,
  onSelect,
}: TimelineStageRowProps) {
  const reduceMotion = !!useReducedMotion();
  const isReached = isActive || isPast;
  const isMasteredActive = stage.isMastered && isActive;

  return (
    <div className={styles.row}>
      {/* Rail node sits outside BorderBeam so overflow: hidden never clips it */}
      <span
        aria-hidden="true"
        className={cn(
          styles.railNode,
          isReached && styles.railNodeReached,
          isMasteredActive && styles.railNodeMastered,
        )}
      >
        <span
          className={cn(styles.railDot, isReached && styles.railDotReached)}
        />
      </span>

      {/* Travelling border beam around the active day card */}
      <BorderBeam
        size="md"
        colorVariant="ocean"
        theme={isDark ? "dark" : "light"}
        active={isActive && !reduceMotion}
        strength={1}
        className={cn(styles.beam, isActive && styles.beamActive)}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-expanded={isActive}
          className={cn(styles.cardButton, isActive && styles.cardButtonActive)}
        >
          <div className={styles.topRow}>
            <div className={styles.metaGroup}>
              <span
                className={cn(
                  styles.dayLabel,
                  isActive && styles.dayLabelActive,
                )}
              >
                {stage.dayLabel}
              </span>
              <span className={styles.tag}>{stage.tag}</span>
            </div>

            <span
              className={cn(
                styles.badge,
                isActive
                  ? stage.badgeTone === "amber"
                    ? styles.badgeAmber
                    : styles.badgeEmerald
                  : isPast && styles.badgePast,
              )}
            >
              {isActive
                ? stage.badgeText
                : isPast
                  ? "Completed"
                  : "Scheduled"}
            </span>
          </div>

          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                key={stage.id}
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                }
                transition={reduceMotion ? { duration: 0 } : EXPAND_SPRING}
                className={styles.expandWrapper}
              >
                <div className={styles.expandBody}>
                  <p className={styles.stageTitle}>{stage.title}</p>
                  <p className={styles.answerBox}>{stage.answer}</p>
                  <div className={styles.footerRow}>
                    <span className={styles.chipText}>{stage.chipText}</span>
                    <span className={styles.nextReturn}>{stage.nextReturn}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </BorderBeam>
    </div>
  );
}
