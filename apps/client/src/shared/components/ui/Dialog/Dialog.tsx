"use client";

import type { ComponentProps, HTMLAttributes } from "react";
import {
  Dialog,
  DialogBackdrop as UiSdkDialogBackdrop,
  DialogClose,
  DialogContent as UiSdkDialogContent,
  DialogDescription as UiSdkDialogDescription,
  DialogTitle as UiSdkDialogTitle,
} from "@ui-sdk/react/dialog";
import { cn } from "@/shared/lib/cn";
import dialogStyles from "./Dialog.module.css";

export function DialogBackdrop({
  className,
  ...props
}: ComponentProps<typeof UiSdkDialogBackdrop>) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(dialogStyles.backdrop, className(state))
      : cn(dialogStyles.backdrop, className);

  return <UiSdkDialogBackdrop {...props} className={mergedClassName} />;
}

export function DialogContent({
  className,
  ...props
}: ComponentProps<typeof UiSdkDialogContent>) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(dialogStyles.content, className(state))
      : cn(dialogStyles.content, className);

  return <UiSdkDialogContent {...props} className={mergedClassName} />;
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof UiSdkDialogTitle>) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(dialogStyles.title, className(state))
      : cn(dialogStyles.title, className);

  return <UiSdkDialogTitle {...props} className={mergedClassName} />;
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof UiSdkDialogDescription>) {
  const mergedClassName =
    typeof className === "function"
      ? (state: Parameters<typeof className>[0]) =>
          cn(dialogStyles.description, className(state))
      : cn(dialogStyles.description, className);

  return <UiSdkDialogDescription {...props} className={mergedClassName} />;
}

export function DialogHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn(dialogStyles.header, className)} />;
}

export function DialogActions({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn(dialogStyles.actions, className)} />;
}

export { Dialog, DialogClose, dialogStyles };
