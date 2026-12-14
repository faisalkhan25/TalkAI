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
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";
import { IconXmarkFillDuo18 } from "nucleo-ui-essential-fill-duo-18";
import type { CreateDeckInput, Deck, DeckAccentHue } from "../types";
import { getAccentIconColor } from "../utils/deckHierarchyHelpers";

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
      <DialogBackdrop className="dashboard-dialog-backdrop" />
      <DialogContent className="dashboard-dialog-content">
        <div className="flex items-start justify-between gap-4">
          <div>
            <DialogTitle
              className="text-[17px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--text-primary)" }}
            >
              Create deck
            </DialogTitle>
            <DialogDescription
              className="mt-1 text-[13px]"
              style={{ color: "var(--text-secondary)" }}
            >
              {currentDeck
                ? `Added inside ${currentDeck.name}.`
                : "Added to Root."}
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
          <Field className="space-y-1.5">
            <FieldLabel
              className="block text-[12.5px] font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Deck name
            </FieldLabel>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Distributed Consensus"
              required
              className="dashboard-input"
            />
          </Field>

          <Field className="space-y-1.5">
            <FieldLabel
              className="block text-[12.5px] font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Short note
            </FieldLabel>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="e.g. Raft, Paxos, quorum writes, and leader election."
              className="dashboard-input resize-none"
            />
          </Field>

          <div className="space-y-1.5">
            <span
              className="block text-[12.5px] font-medium"
              style={{ color: "var(--text-primary)" }}
            >
              Icon colour
            </span>
            <div className="flex items-center gap-2">
              {ACCENT_OPTIONS.map((hue) => {
                const isSelected = accent === hue;
                return (
                  <button
                    key={hue}
                    type="button"
                    aria-label={`Select ${hue} icon colour`}
                    aria-pressed={isSelected}
                    onClick={() => setAccent(hue)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-transform active:scale-95"
                    style={{
                      boxShadow: isSelected
                        ? "0 0 0 2px var(--text-primary)"
                        : "0 0 0 1px var(--card-border)",
                    }}
                  >
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: getAccentIconColor(hue, isDark) }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <DialogClose className="btn-soft h-9 cursor-pointer rounded-[10px] px-3.5 text-[13.5px] font-medium">
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={!name.trim()}
              className="btn-primary h-9 cursor-pointer rounded-[10px] px-4 text-[13.5px] font-medium disabled:cursor-not-allowed disabled:opacity-45"
            >
              Create deck
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
