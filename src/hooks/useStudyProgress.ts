"use client";

import { useCallback, useEffect, useState } from "react";
import type { TopicId } from "@/data/types";

export interface MistakeItem {
  id: string;
  topicId: TopicId;
  sourceLabel: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface StoredProgress {
  xp: number;
  streak: number;
  bestStreak: number;
  masteredIds: string[];
  mistakes: MistakeItem[];
  bestExamScorePct: number | null;
}

const STORAGE_KEY = "gazd-maganjog-zh-progress-v1";

const DEFAULT_STATE: StoredProgress = {
  xp: 0,
  streak: 0,
  bestStreak: 0,
  masteredIds: [],
  mistakes: [],
  bestExamScorePct: null,
};

export function getDeGtkGrade(pct: number): {
  grade: 1 | 2 | 3 | 4 | 5;
  label: string;
  colorVar: string;
} {
  if (pct >= 89) return { grade: 5, label: "Jeles (5)", colorVar: "var(--emerald)" };
  if (pct >= 76) return { grade: 4, label: "Jó (4)", colorVar: "var(--emerald)" };
  if (pct >= 63) return { grade: 3, label: "Közepes (3)", colorVar: "var(--accent)" };
  if (pct >= 51) return { grade: 2, label: "Elégséges (2)", colorVar: "var(--amber)" };
  return { grade: 1, label: "Elégtelen (1)", colorVar: "var(--rose)" };
}

export function useStudyProgress() {
  const [state, setState] = useState<StoredProgress>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProgress>;
        setState({
          xp: typeof parsed.xp === "number" ? parsed.xp : 0,
          streak: typeof parsed.streak === "number" ? parsed.streak : 0,
          bestStreak: typeof parsed.bestStreak === "number" ? parsed.bestStreak : 0,
          masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
          mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
          bestExamScorePct:
            typeof parsed.bestExamScorePct === "number" ? parsed.bestExamScorePct : null,
        });
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((updater: (prev: StoredProgress) => StoredProgress) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const recordCorrect = useCallback(
    (itemId: string, baseXp = 15, resolveMistake = false) => {
      persist((prev) => {
        const nextStreak = prev.streak + 1;
        const streakBonus = Math.min(20, Math.floor(nextStreak / 3) * 5);
        const alreadyMastered = prev.masteredIds.includes(itemId);
        return {
          ...prev,
          xp: prev.xp + baseXp + streakBonus,
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
          masteredIds: alreadyMastered ? prev.masteredIds : [...prev.masteredIds, itemId],
          mistakes: resolveMistake
            ? prev.mistakes.filter((m) => m.id !== itemId)
            : prev.mistakes,
        };
      });
    },
    [persist]
  );

  const recordMistake = useCallback(
    (mistake?: MistakeItem) => {
      persist((prev) => {
        let nextMistakes = prev.mistakes;
        if (mistake) {
          const filtered = prev.mistakes.filter((m) => m.id !== mistake.id);
          nextMistakes = [mistake, ...filtered].slice(0, 60);
        }
        return {
          ...prev,
          streak: 0,
          mistakes: nextMistakes,
        };
      });
    },
    [persist]
  );

  const recordExamResult = useCallback(
    (pct: number) => {
      persist((prev) => ({
        ...prev,
        xp: prev.xp + Math.round(pct * 2),
        bestExamScorePct:
          prev.bestExamScorePct === null ? pct : Math.max(prev.bestExamScorePct, pct),
      }));
    },
    [persist]
  );

  const resetProgress = useCallback(() => {
    persist(() => DEFAULT_STATE);
  }, [persist]);

  return {
    ...state,
    hydrated,
    recordCorrect,
    recordMistake,
    recordExamResult,
    resetProgress,
  };
}
