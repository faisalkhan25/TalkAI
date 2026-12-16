"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RECALL_CYCLE_INTERVAL_MS,
  RECALL_STAGES,
} from "../constants/recallStages";
import type { RecallStage } from "../types";

interface UseRecallCycleResult {
  activeIndex: number;
  activeStage: RecallStage;
  selectStep: (index: number) => void;
}

export function useRecallCycle(): UseRecallCycleResult {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleTick, setCycleTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % RECALL_STAGES.length);
    }, RECALL_CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [cycleTick]);

  const selectStep = useCallback((index: number) => {
    setActiveIndex(index);
    setCycleTick((prev) => prev + 1);
  }, []);

  return {
    activeIndex,
    activeStage: RECALL_STAGES[activeIndex],
    selectStep,
  };
}

