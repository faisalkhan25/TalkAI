export interface RecallStage {
  readonly id: string;
  readonly dayLabel: string;
  readonly chipText: string;
  readonly tag: string;
  readonly badgeText: string;
  readonly badgeTone: "amber" | "emerald" | "mastered";
  readonly title: string;
  readonly answer: string;
  readonly strength: number;
  readonly isMastered: boolean;
  readonly nextReturn: string;
}

export interface GhostCardSpec {
  readonly id: number;
  readonly hasAccent: boolean;
  readonly lineWidthClass: string;
}

export interface RecallRhythmStep {
  readonly label: string;
  readonly dotOpacityClass?: string;
  readonly isFinal?: boolean;
}
