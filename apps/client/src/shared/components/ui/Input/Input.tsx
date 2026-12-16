"use client";

import type { ComponentProps } from "react";
import { Input as UiSdkInput } from "@ui-sdk/react/input";
import { Textarea as UiSdkTextarea } from "@ui-sdk/react/textarea";
import { cn } from "@/shared/lib/cn";
import inputStyles from "./Input.module.css";

export type InputProps = ComponentProps<typeof UiSdkInput>;
export type TextareaProps = ComponentProps<typeof UiSdkTextarea>;

export function Input({ className, ...props }: InputProps) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(inputStyles.fieldControl, className(state))
      : cn(inputStyles.fieldControl, className);

  return <UiSdkInput {...props} className={mergedClassName} />;
}

export function Textarea({ className, ...props }: TextareaProps) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(inputStyles.fieldControl, inputStyles.textarea, className(state))
      : cn(inputStyles.fieldControl, inputStyles.textarea, className);

  return <UiSdkTextarea {...props} className={mergedClassName} />;
}

export { inputStyles };
