"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { RECALL_STAGES } from "../../constants/recallStages";
import { useRecallCycle } from "../../hooks/useRecallCycle";
import { TimelineHeader } from "../TimelineHeader";
import { TimelineStageRow } from "../TimelineStageRow";
import styles from "./RecallShowcase.module.css";

const RAIL_SPRING = {
  type: "spring" as const,
  stiffness: 280,
  damping: 34,
  mass: 1,
};

interface RecallShowcaseProps {
  isDark: boolean;
}

export function RecallShowcase({ isDark }: RecallShowcaseProps) {
  const { activeIndex, activeStage, selectStep } = useRecallCycle();
  const reduceMotion = !!useReducedMotion();
  const progressPercent = (activeIndex / (RECALL_STAGES.length - 1)) * 100;

  return (
    <div className={styles.wrapper}>
      <div className={styles.panel}>
        <TimelineHeader
          strength={activeStage.strength}
          isMastered={activeStage.isMastered}
        />

        {/* Vertical spaced-repetition schedule rail */}
        <div className={styles.railContainer}>
          <div aria-hidden="true" className={styles.railTrack} />
          <motion.div
            aria-hidden="true"
            className={cn(
              styles.railProgress,
              activeStage.isMastered && styles.railProgressMastered,
            )}
            animate={{ height: `calc(${progressPercent}% - 20px)` }}
            transition={reduceMotion ? { duration: 0 } : RAIL_SPRING}
          />

          <div className={styles.stageList}>
            {RECALL_STAGES.map((stage, index) => (
              <TimelineStageRow
                key={stage.id}
                stage={stage}
                isActive={index === activeIndex}
                isPast={index < activeIndex}
                isDark={isDark}
                onSelect={() => selectStep(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
