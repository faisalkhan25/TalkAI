"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import {
  FileInput,
  FileInputDropzone,
  FileInputItem,
  FileInputItemRemove,
  FileInputList,
  FileInputTrigger,
  formatFileSize,
} from "@ui-sdk/react/file-input";
import {
  IconFileContentFillDuo18,
  IconImageSparkleFillDuo18,
  IconInboxArrowDownFillDuo18,
  IconXmarkFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { Deck } from "@/features/decks/types";
import { getAccentIconColor } from "@/features/decks/utils/deckHierarchyHelpers";
import type { UploadCardsInput } from "../types";

const ACCEPTED_TYPES = [
  "image/*",
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".md",
];

const MAX_FILE_SIZE_BYTES = 15_000_000;
const MAX_FILES = 5;

interface CreateCardUploadDialogProps {
  open: boolean;
  currentDeck: Deck | null;
  isDark: boolean;
  onOpenChange: (open: boolean) => void;
  onUploadFiles: (input: UploadCardsInput) => void;
}

export function CreateCardUploadDialog({
  open,
  currentDeck,
  isDark,
  onOpenChange,
  onUploadFiles,
}: CreateCardUploadDialogProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [rejectionMessage, setRejectionMessage] = useState<string | null>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setFiles([]);
      setRejectionMessage(null);
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (files.length === 0) return;

    onUploadFiles({
      deckId: currentDeck?.id ?? null,
      files,
    });
    setFiles([]);
    setRejectionMessage(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogBackdrop className="dashboard-dialog-backdrop" />
      <DialogContent className="dashboard-dialog-content">
        <div className="flex items-start justify-between gap-4">
          <div>
            <DialogTitle
              className="text-[17px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Create card
            </DialogTitle>
            <DialogDescription
              className="mt-1 text-[13px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {currentDeck
                ? `Cards will be added inside ${currentDeck.name}.`
                : "Cards will be added to Root."}
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Close dialog"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[var(--btn-soft-bg)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <IconXmarkFillDuo18 size={16} aria-hidden="true" />
          </DialogClose>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <FileInput
            multiple
            accept={ACCEPTED_TYPES}
            maxFiles={MAX_FILES}
            maxSize={MAX_FILE_SIZE_BYTES}
            value={files}
            onValueChange={(nextFiles) => {
              setFiles(nextFiles);
              setRejectionMessage(null);
            }}
            onReject={(rejected) => {
              const firstReason = rejected[0]?.reasons[0];
              if (firstReason === "file-too-large") {
                setRejectionMessage("Files must be 15 MB or smaller.");
              } else if (firstReason === "too-many-files") {
                setRejectionMessage(`You can upload up to ${MAX_FILES} files at once.`);
              } else {
                setRejectionMessage(
                  "Upload a photo, screenshot, PDF, Word doc, Markdown, or text file.",
                );
              }
            }}
          >
            <FileInputDropzone
              pasteTarget={open ? "document" : undefined}
              className="flex flex-col items-center rounded-[14px] px-5 py-7 text-center transition-colors"
              style={{
                backgroundColor: "var(--answer-bg)",
                boxShadow: "inset 0 0 0 1px var(--card-border)",
              }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--btn-soft-bg)",
                  color: getAccentIconColor("blue", isDark),
                }}
              >
                <IconInboxArrowDownFillDuo18 size={20} aria-hidden="true" />
              </span>

              <p
                className="mt-3 text-[14px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Upload a photo, screenshot, or document
              </p>
              <p
                className="mt-1 text-[12.5px]"
                style={{ color: "var(--text-muted)" }}
              >
                Drop files here, paste a screenshot, or pick from your device.
              </p>

              <FileInputTrigger className="btn-soft mt-4 inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] px-4 text-[13px] font-medium">
                Choose file
              </FileInputTrigger>

              <p
                className="mt-3 text-[11.5px]"
                style={{ color: "var(--text-muted)" }}
              >
                PNG, JPG, WEBP, PDF, DOCX, TXT, MD · up to 15 MB
              </p>
            </FileInputDropzone>

            {rejectionMessage && (
              <p
                role="alert"
                className="mt-2 text-[12.5px]"
                style={{ color: isDark ? "#f87171" : "#b91c1c" }}
              >
                {rejectionMessage}
              </p>
            )}

            {files.length > 0 && (
              <FileInputList
                aria-label="Selected files"
                className="mt-3 space-y-1.5"
              >
                <FileInputItem className="flex items-center justify-between gap-3 rounded-[12px] px-3 py-2">
                  {({ file }) => {
                    const isImage = file.type.startsWith("image/");
                    return (
                      <div
                        className="flex w-full items-center justify-between gap-3 rounded-[11px] px-3 py-2"
                        style={{
                          backgroundColor: "var(--answer-bg)",
                          boxShadow: "0 0 0 1px var(--card-border)",
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="shrink-0"
                            style={{
                              color: getAccentIconColor(
                                isImage ? "violet" : "orange",
                                isDark,
                              ),
                            }}
                          >
                            {isImage ? (
                              <IconImageSparkleFillDuo18
                                size={16}
                                aria-hidden="true"
                              />
                            ) : (
                              <IconFileContentFillDuo18
                                size={16}
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p
                              className="truncate text-[13px] font-medium"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {file.name}
                            </p>
                            <p
                              className="text-[11.5px] tabular-nums"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>

                        <FileInputItemRemove
                          aria-label={`Remove ${file.name}`}
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[var(--btn-soft-bg)]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          <IconXmarkFillDuo18 size={14} aria-hidden="true" />
                        </FileInputItemRemove>
                      </div>
                    );
                  }}
                </FileInputItem>
              </FileInputList>
            )}
          </FileInput>

          <div className="flex items-center justify-end gap-2 pt-1">
            <DialogClose className="btn-soft h-9 cursor-pointer rounded-[10px] px-3.5 text-[13.5px] font-medium">
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={files.length === 0}
              className="btn-primary h-9 cursor-pointer rounded-[10px] px-4 text-[13.5px] font-medium disabled:cursor-not-allowed disabled:opacity-45"
            >
              {files.length > 1 ? `Create from ${files.length} files` : "Create card"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
