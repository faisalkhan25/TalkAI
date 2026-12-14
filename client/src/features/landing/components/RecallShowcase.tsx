"use client";

import { motion, useReducedMotion } from "motion/react";
import { RECALL_STAGES } from "../constants/recallStages";
import { useRecallCycle } from "../hooks/useRecallCycle";
import { TimelineHeader } from "./recall-showcase/TimelineHeader";
import { TimelineStageRow } from "./recall-showcase/TimelineStageRow";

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
    <div className="min-w-0 lg:col-span-7">
      <div
        className="relative overflow-hidden rounded-[26px] border p-4 transition-colors duration-200 sm:p-5"
        style={{
          backgroundColor: "var(--panel-bg)",
          borderColor: "var(--panel-border)",
        }}
      >
        <TimelineHeader
          strength={activeStage.strength}
          isMastered={activeStage.isMastered}
        />

        {/* Vertical spaced-repetition schedule rail */}
        <div className="relative pl-7">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[9px] top-5 w-[2px] rounded-full"
            style={{ backgroundColor: "var(--curve-track)" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-[9px] top-5 w-[2px] origin-top rounded-full"
            style={{
              backgroundColor: activeStage.isMastered
                ? "#10B981"
                : "var(--curve-active)",
            }}
            animate={{ height: `calc(${progressPercent}% - 20px)` }}
            transition={reduceMotion ? { duration: 0 } : RAIL_SPRING}
          />

          <div className="space-y-2.5">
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
