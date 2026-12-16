"use client";

import type { ComponentProps } from "react";
import { Button as UiSdkButton } from "@ui-sdk/react/button";
import { cn } from "@/shared/lib/cn";
import buttonStyles from "./Button.module.css";

export type ButtonVariant = "primary" | "soft" | "unstyled";

export interface ButtonProps extends ComponentProps<typeof UiSdkButton> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "unstyled",
  className,
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? buttonStyles.primary
      : variant === "soft"
        ? buttonStyles.soft
        : undefined;

  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(variantClass, className(state))
      : cn(variantClass, className);

  return <UiSdkButton {...props} className={mergedClassName} />;
}

export { buttonStyles };
