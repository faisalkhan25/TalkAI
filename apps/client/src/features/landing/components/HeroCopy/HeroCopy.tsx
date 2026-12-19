import Link from "next/link";
import { Fragment } from "react";
import { buttonStyles } from "@/shared/components/ui/Button";
import { cn } from "@/shared/lib/cn";
import { RECALL_RHYTHM_STEPS } from "../../constants/recallStages";
import type { RecallDotOpacity } from "../../types";
import styles from "./HeroCopy.module.css";

const DOT_OPACITY_CLASS: Record<RecallDotOpacity, string> = {
  medium: styles.dotMedium,
  low: styles.dotLow,
};

export function HeroCopy() {
  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>
        Remember what
        <br />
        you learn, for good.
      </h1>

      <p className={styles.description}>
        TalkAI brings back key ideas right before they fade, turning quick notes
        into lasting memory through timed repetition.
      </p>

      <div className={styles.ctaRow}>
        <Link
          href="/register"
          className={cn(buttonStyles.soft, styles.ctaButton)}
        >
          Start remembering
        </Link>
      </div>

      {/* Timed recall rhythm strip */}
      <div className={styles.rhythmSection}>
        <div className={styles.rhythmLabel}>Timed recall rhythm</div>
        <div className={styles.rhythmSteps}>
          {RECALL_RHYTHM_STEPS.map((step, index) => (
            <Fragment key={step.label}>
              {index > 0 && (
                <span aria-hidden="true" className={styles.rhythmArrow}>
                  →
                </span>
              )}
              <span className={cn(styles.step, step.isFinal && styles.stepFinal)}>
                <span
                  className={cn(
                    styles.stepDot,
                    step.isFinal
                      ? styles.stepDotFinal
                      : step.dotOpacity && DOT_OPACITY_CLASS[step.dotOpacity],
                  )}
                />
                {step.label}
              </span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
