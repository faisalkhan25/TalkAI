"use client";

import { IconSquarePlusFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import { Button } from "@/shared/components/ui/Button";
import { Surface } from "@/shared/components/ui/Surface";
import styles from "./EmptyCardsState.module.css";

interface EmptyCardsStateProps {
  title: string;
  description: string;
  onCreateCard: () => void;
}

export function EmptyCardsState({
  title,
  description,
  onCreateCard,
}: EmptyCardsStateProps) {
  return (
    <Surface className={styles.card}>
      <p className={styles.title}>{title}</p>
      <p className={styles.description}>{description}</p>

      <div className={styles.actionWrap}>
        <Button
          variant="primary"
          onClick={onCreateCard}
          className={styles.createButton}
        >
          <IconSquarePlusFillDuo18 size={15} aria-hidden="true" />
          Create card
        </Button>
      </div>
    </Surface>
  );
}
