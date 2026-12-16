"use client";

import type { ComponentProps } from "react";
import {
  Popover,
  PopoverClose,
  PopoverContent as UiSdkPopoverContent,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { cn } from "@/shared/lib/cn";
import popoverStyles from "./Popover.module.css";

export type PopoverContentProps = ComponentProps<typeof UiSdkPopoverContent>;

export function PopoverContent({ className, ...props }: PopoverContentProps) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(popoverStyles.content, className(state))
      : cn(popoverStyles.content, className);

  return <UiSdkPopoverContent {...props} className={mergedClassName} />;
}

export { Popover, PopoverClose, PopoverTrigger, popoverStyles };
