"use client";

import { Flow } from "@/shared/components/ui/Flow";
import { cn } from "@/shared/lib/cn";
import styles from "./TimelineHeader.module.css";

interface TimelineHeaderProps {
  strength: number;
  isMastered: boolean;
}

export function TimelineHeader({ strength, isMastered }: TimelineHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.statusLabel}>
        <span className={styles.pulseDot} />
        <span>Timed recall schedule</span>
      </div>

      <div className={styles.retentionPill}>
        <span>Retention</span>
        <span
          className={cn(
            styles.retentionValue,
            isMastered && styles.retentionValueMastered,
          )}
        >
          <Flow
            value={strength}
            format={(v) => `${v}%`}
            className={styles.retentionFlow}
          />
        </span>
      </div>
    </div>
  );
}
