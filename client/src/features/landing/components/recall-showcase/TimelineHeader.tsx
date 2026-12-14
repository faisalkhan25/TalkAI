"use client";

import { Flow } from "@/components/motion/Flow";

interface TimelineHeaderProps {
  strength: number;
  isMastered: boolean;
}

export function TimelineHeader({ strength, isMastered }: TimelineHeaderProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <div
        className="flex items-center gap-2 text-[12px] font-medium"
        style={{ color: "var(--text-secondary)" }}
      >
        <span className="pulse-ring relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        <span>Timed recall schedule</span>
      </div>

      <div
        className="flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
          color: "var(--text-secondary)",
        }}
      >
        <span>Retention</span>
        <span
          style={{
            color: isMastered ? "#10B981" : "var(--text-primary)",
          }}
        >
          <Flow
            value={strength}
            format={(v) => `${v}%`}
            className="font-semibold tabular-nums"
          />
        </span>
      </div>
    </div>
  );
}

