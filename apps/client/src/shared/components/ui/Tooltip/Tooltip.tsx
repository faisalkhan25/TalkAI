"use client";

import type { ComponentProps } from "react";
import {
  Tooltip,
  TooltipContent as UiSdkTooltipContent,
  TooltipTrigger,
} from "@ui-sdk/react/tooltip";
import { cn } from "@/shared/lib/cn";
import tooltipStyles from "./Tooltip.module.css";

export type TooltipContentProps = ComponentProps<typeof UiSdkTooltipContent>;

export function TooltipContent({ className, ...props }: TooltipContentProps) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(tooltipStyles.content, className(state))
      : cn(tooltipStyles.content, className);

  return <UiSdkTooltipContent {...props} className={mergedClassName} />;
}

export { Tooltip, TooltipTrigger, tooltipStyles };
