import { cn } from "@/shared/lib/cn";
import { BACKGROUND_GHOST_CARDS } from "../../constants/recallStages";
import type { GhostCardLineWidth } from "../../types";
import styles from "./BackgroundCardShades.module.css";

const LINE_WIDTH_CLASS: Record<GhostCardLineWidth, string> = {
  sm: styles.lineSm,
  md: styles.lineMd,
  lg: styles.lineLg,
};

export function BackgroundCardShades() {
  return (
    <div aria-hidden="true" className={styles.field}>
      {BACKGROUND_GHOST_CARDS.map((card) => (
        <div key={card.id} className={styles.card}>
          <div className={styles.cardTop}>
            <span className={styles.shortBar} />
            <span
              className={cn(styles.dot, card.hasAccent && styles.dotAccent)}
            />
          </div>
          <div className={styles.lines}>
            <div className={cn(styles.line, LINE_WIDTH_CLASS[card.lineWidth])} />
            <div className={cn(styles.line, styles.lineSub)} />
          </div>
        </div>
      ))}
    </div>
  );
}
