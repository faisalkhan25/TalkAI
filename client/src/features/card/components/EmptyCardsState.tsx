"use client";

import { Button } from "@ui-sdk/react/button";
import { IconSquarePlusFillDuo18 } from "nucleo-ui-essential-fill-duo-18";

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
    <div className="dashboard-surface flex flex-col items-start rounded-[16px] p-6">
      <p
        className="text-[15px] font-semibold tracking-[-0.015em]"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </p>
      <p
        className="mt-1 max-w-md text-[13.5px]"
        style={{ color: "var(--text-secondary)" }}
      >
        {description}
      </p>

      <div className="mt-4">
        <Button
          onClick={onCreateCard}
          className="btn-primary inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] px-3.5 text-[13px] font-medium"
        >
          <IconSquarePlusFillDuo18 size={15} aria-hidden="true" />
          Create card
        </Button>
      </div>
    </div>
  );
}
