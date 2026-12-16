"use client";

import { useState, type FormEvent } from "react";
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
import { Button, buttonStyles } from "@/shared/components/ui/Button";
import {
  Dialog,
  DialogActions,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  dialogStyles,
} from "@/shared/components/ui/Dialog";
import { cn } from "@/shared/lib/cn";
import type { UploadCardsInput } from "../../types";
import styles from "./CreateCardUploadDialog.module.css";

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
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <div>
            <DialogTitle>Create card</DialogTitle>
            <DialogDescription>
              {currentDeck
                ? `Cards will be added inside ${currentDeck.name}.`
                : "Cards will be added to Root."}
            </DialogDescription>
          </div>
          <DialogClose
            aria-label="Close dialog"
            className={dialogStyles.closeIconButton}
          >
            <IconXmarkFillDuo18 size={16} aria-hidden="true" />
          </DialogClose>
        </DialogHeader>

        <form onSubmit={handleSubmit} className={styles.form}>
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
                setRejectionMessage(
                  `You can upload up to ${MAX_FILES} files at once.`,
                );
              } else {
                setRejectionMessage(
                  "Upload a photo, screenshot, PDF, Word doc, Markdown, or text file.",
                );
              }
            }}
          >
            <FileInputDropzone
              pasteTarget={open ? "document" : undefined}
              className={styles.dropzone}
            >
              <span
                className={styles.dropzoneIcon}
                style={{ color: getAccentIconColor("blue", isDark) }}
              >
                <IconInboxArrowDownFillDuo18 size={20} aria-hidden="true" />
              </span>

              <p className={styles.dropzoneTitle}>
                Upload a photo, screenshot, or document
              </p>
              <p className={styles.dropzoneSubtitle}>
                Drop files here, paste a screenshot, or pick from your device.
              </p>

              <FileInputTrigger
                className={cn(buttonStyles.soft, styles.chooseButton)}
              >
                Choose file
              </FileInputTrigger>

              <p className={styles.formatsHint}>
                PNG, JPG, WEBP, PDF, DOCX, TXT, MD · up to 15 MB
              </p>
            </FileInputDropzone>

            {rejectionMessage && (
              <p role="alert" className={styles.errorMessage}>
                {rejectionMessage}
              </p>
            )}

            {files.length > 0 && (
              <FileInputList
                aria-label="Selected files"
                className={styles.fileList}
              >
                <FileInputItem className={styles.fileItem}>
                  {({ file }) => {
                    const isImage = file.type.startsWith("image/");
                    return (
                      <div className={styles.fileCard}>
                        <div className={styles.fileMeta}>
                          <span
                            className={styles.fileIcon}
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
                          <div className={styles.fileTextWrap}>
                            <p className={styles.fileName}>{file.name}</p>
                            <p className={styles.fileSize}>
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>

                        <FileInputItemRemove
                          aria-label={`Remove ${file.name}`}
                          className={styles.removeButton}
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

          <DialogActions className={styles.actions}>
            <DialogClose
              className={cn(buttonStyles.soft, dialogStyles.actionButton)}
            >
              Cancel
            </DialogClose>
            <Button
              type="submit"
              variant="primary"
              disabled={files.length === 0}
              className={cn(
                dialogStyles.actionButton,
                dialogStyles.actionSubmit,
              )}
            >
              {files.length > 1
                ? `Create from ${files.length} files`
                : "Create card"}
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
