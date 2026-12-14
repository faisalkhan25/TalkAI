import type {
  GhostCardSpec,
  RecallRhythmStep,
  RecallStage,
} from "../types";

export const RECALL_CYCLE_INTERVAL_MS = 2800;

export const RECALL_STAGES: readonly RecallStage[] = [
  {
    id: "day-1",
    dayLabel: "Day 1",
    chipText: "Repetition #1 · First recall check-in",
    tag: "Concept · Rep 1 of 4",
    badgeText: "Recalling…",
    badgeTone: "amber",
    title: "Why does active recall beat re-reading?",
    answer:
      "Pulling an idea out of memory forces your brain to rebuild it, making the memory trace noticeably stronger.",
    strength: 45,
    isMastered: false,
    nextReturn: "Returns on Day 3",
  },
  {
    id: "day-3",
    dayLabel: "Day 3",
    chipText: "Repetition #2 · Back right before it fades",
    tag: "Concept · Rep 2 of 4",
    badgeText: "✓ Recalled faster",
    badgeTone: "emerald",
    title: "Why does active recall beat re-reading?",
    answer:
      "Right as the forgetting curve dips, TalkAI resurfaces the prompt so your brain resets retention back to 100%.",
    strength: 72,
    isMastered: false,
    nextReturn: "Returns on Day 7",
  },
  {
    id: "day-7",
    dayLabel: "Day 7",
    chipText: "Repetition #3 · Spacing widens automatically",
    tag: "Concept · Rep 3 of 4",
    badgeText: "✓ Instant recall",
    badgeTone: "emerald",
    title: "Why does active recall beat re-reading?",
    answer:
      "Each successful repeat flattens the forgetting curve, so fewer reviews are needed to keep it sharp.",
    strength: 91,
    isMastered: false,
    nextReturn: "Returns on Day 21",
  },
  {
    id: "day-21",
    dayLabel: "Day 21",
    chipText: "Repetition #4 · Locked into long-term memory",
    tag: "Concept · Mastered",
    badgeText: "★ Long-term memory",
    badgeTone: "mastered",
    title: "Why does active recall beat re-reading?",
    answer:
      "Retained effortlessly. TalkAI moves on to your next learning topic and only checks back when needed.",
    strength: 99,
    isMastered: true,
    nextReturn: "Retained · Next in 60d",
  },
];

export const RECALL_RHYTHM_STEPS: readonly RecallRhythmStep[] = [
  { label: "Day 1" },
  { label: "Day 3", dotOpacityClass: "opacity-70" },
  { label: "Day 7", dotOpacityClass: "opacity-45" },
  { label: "Retained", isFinal: true },
];

const LINE_WIDTH_CLASSES = ["w-4/5", "w-3/5", "w-11/12"] as const;

export const BACKGROUND_GHOST_CARDS: readonly GhostCardSpec[] = Array.from(
  { length: 84 },
  (_, index) => ({
    id: index,
    hasAccent: index % 5 === 0 || index % 7 === 2,
    lineWidthClass: LINE_WIDTH_CLASSES[index % LINE_WIDTH_CLASSES.length],
  }),
);
