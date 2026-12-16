"use client";

import { useState, type FormEvent } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { IconXmarkFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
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
import { Input, Textarea } from "@/shared/components/ui/Input";
import { cn } from "@/shared/lib/cn";
import type { CreateDeckInput, Deck, DeckAccentHue } from "../../types";
import { getAccentIconColor } from "../../utils/deckHierarchyHelpers";
import styles from "./CreateDeckDialog.module.css";

const ACCENT_OPTIONS: DeckAccentHue[] = [
  "blue",
  "green",
  "orange",
  "violet",
  "red",
  "cyan",
];

interface CreateDeckDialogProps {
  open: boolean;
  currentDeck: Deck | null;
  isDark: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateDeck: (input: CreateDeckInput) => void;
}

export function CreateDeckDialog({
  open,
  currentDeck,
  isDark,
  onOpenChange,
  onCreateDeck,
}: CreateDeckDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [accent, setAccent] = useState<DeckAccentHue>("blue");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;

    onCreateDeck({
      name,
      description,
      parentId: currentDeck?.id ?? null,
      accent,
    });
    setName("");
    setDescription("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <div>
            <DialogTitle>Create deck</DialogTitle>
            <DialogDescription>
              {currentDeck
                ? `Added inside ${currentDeck.name}.`
                : "Added to Root."}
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
          <Field className={styles.field}>
            <FieldLabel className={styles.label}>Deck name</FieldLabel>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Distributed Consensus"
              required
            />
          </Field>

          <Field className={styles.field}>
            <FieldLabel className={styles.label}>Short note</FieldLabel>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="e.g. Raft, Paxos, quorum writes, and leader election."
            />
          </Field>

          <div className={styles.field}>
            <span className={styles.label}>Icon colour</span>
            <div className={styles.accentRow}>
              {ACCENT_OPTIONS.map((hue) => {
                const isSelected = accent === hue;
                return (
                  <button
                    key={hue}
                    type="button"
                    aria-label={`Select ${hue} icon colour`}
                    aria-pressed={isSelected}
                    onClick={() => setAccent(hue)}
                    className={cn(
                      styles.accentButton,
                      isSelected && styles.accentButtonSelected,
                    )}
                  >
                    <span
                      className={styles.accentDot}
                      style={{
                        backgroundColor: getAccentIconColor(hue, isDark),
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <DialogActions className={styles.actions}>
            <DialogClose
              className={cn(buttonStyles.soft, dialogStyles.actionButton)}
            >
              Cancel
            </DialogClose>
            <Button
              type="submit"
              variant="primary"
              disabled={!name.trim()}
              className={cn(
                dialogStyles.actionButton,
                dialogStyles.actionSubmit,
              )}
            >
              Create deck
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
