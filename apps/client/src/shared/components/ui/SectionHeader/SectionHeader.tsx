"use client";

import { Flow } from "../Flow";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  id: string;
  title: string;
  count: number;
}

export function SectionHeader({ id, title, count }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      <span className={styles.count}>
        <Flow value={count} />
      </span>
    </div>
  );
}
