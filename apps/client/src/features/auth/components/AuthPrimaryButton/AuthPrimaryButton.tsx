"use client";

import type { ComponentProps } from "react";
import { Button } from "@ui-sdk/react/button";
import { cn } from "@/shared/lib/cn";
import styles from "./AuthPrimaryButton.module.css";

export type AuthPrimaryButtonProps = ComponentProps<typeof Button>;

export function AuthPrimaryButton({
  className,
  ...props
}: AuthPrimaryButtonProps) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(styles.button, className(state))
      : cn(styles.button, className);

  return <Button {...props} className={mergedClassName} />;
}
