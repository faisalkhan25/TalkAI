"use client";

import { BorderBeam } from "border-beam";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { RecallStage } from "../../types";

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

  return (
    <div className="relative">
      {/* Rail node sits outside BorderBeam so overflow: hidden never clips it */}
      <span
        aria-hidden="true"
        className="absolute -left-7 top-4 flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-200"
        style={{
          backgroundColor: isReached
            ? stage.isMastered && isActive
              ? "#10B981"
              : "var(--curve-active)"
            : "var(--card-bg)",
          borderColor: isReached ? "transparent" : "var(--card-border)",
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: isReached
              ? "var(--dot-stroke)"
              : "var(--text-muted)",
          }}
        />
      </span>

      {/* Travelling border beam around the active day card */}
      <BorderBeam
        size="md"
        colorVariant="ocean"
        theme={isDark ? "dark" : "light"}
        active={isActive && !reduceMotion}
        strength={1}
        className="rounded-2xl transition-shadow duration-200"
        style={{
          boxShadow: isActive ? "0 8px 24px -12px rgba(0,0,0,0.14)" : "none",
        }}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-expanded={isActive}
          className="block min-h-[44px] w-full cursor-pointer rounded-2xl border px-3.5 py-3 text-left transition-colors duration-200 sm:px-4"
          style={{
            backgroundColor: isActive
              ? "var(--card-bg)"
              : "color-mix(in srgb, var(--card-bg) 55%, transparent)",
            borderColor: isActive ? "var(--card-border)" : "var(--panel-border)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
              <span
                className="shrink-0 text-[13px] font-medium tabular-nums"
                style={{
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {stage.dayLabel}
              </span>
              <span
                className="text-[12px]"
                style={{ color: "var(--text-muted)" }}
              >
                {stage.tag}
              </span>
            </div>

            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11.5px] font-medium ${
                isActive
                  ? stage.badgeTone === "amber"
                    ? "bg-amber-500/15 text-amber-500"
                    : "bg-emerald-500/15 text-emerald-500"
                  : ""
              }`}
              style={
                isActive
                  ? undefined
                  : {
                      color: isPast
                        ? "var(--text-secondary)"
                        : "var(--text-muted)",
                    }
              }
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
                className="overflow-hidden"
              >
                <div className="pt-2.5">
                  <p
                    className="text-[14.5px] font-semibold tracking-[-0.015em]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {stage.title}
                  </p>
                  <p
                    className="mt-1.5 rounded-xl border p-2.5 text-[12.5px] leading-[1.45]"
                    style={{
                      backgroundColor: "var(--answer-bg)",
                      borderColor: "var(--answer-border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {stage.answer}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 text-[12px]">
                    <span className="min-w-0" style={{ color: "var(--text-muted)" }}>
                      {stage.chipText}
                    </span>
                    <span
                      className="shrink-0 whitespace-nowrap rounded-lg px-2 py-0.5 font-medium"
                      style={{
                        backgroundColor: "var(--tag-bg)",
                        color: "var(--tag-fg)",
                      }}
                    >
                      {stage.nextReturn}
                    </span>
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
