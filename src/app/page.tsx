"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Flame,
  Gavel,
  Layers,
  RotateCcw,
  Table2,
  TextCursorInput,
  Trophy,
} from "lucide-react";
import { documentChallenges, legalCases } from "@/data/casesData";
import {
  cheatCards,
  clozeQuestions,
  comparisonRows,
  examQuestions,
  orderingChallenges,
  sorterDecks,
  topicsMeta,
} from "@/data/arcadeData";
import type { TopicId } from "@/data/types";
import { getDeGtkGrade, useStudyProgress } from "@/hooks/useStudyProgress";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CheatSheetModal } from "@/components/CheatSheetModal";
import { CaseJudgeArena } from "@/components/CaseJudgeArena";
import { BucketSorterGame } from "@/components/BucketSorterGame";
import { CompanyMatrixGame } from "@/components/CompanyMatrixGame";
import { ClozeAndOrderArena } from "@/components/ClozeAndOrderArena";
import { MockExamSimulator } from "@/components/MockExamSimulator";

type ArenaTab = "jogesetek" | "szortirozo" | "matrix" | "szam-duell" | "proba-zh";

export default function HomePage() {
  const {
    xp,
    streak,
    bestStreak,
    masteredIds,
    mistakes,
    bestExamScorePct,
    recordCorrect,
    recordMistake,
    recordExamResult,
    resetProgress,
  } = useStudyProgress();

  const [activeTab, setActiveTab] = useState<ArenaTab>("jogesetek");
  const [activeTopic, setActiveTopic] = useState<TopicId | "all">("all");
  const [cheatOpen, setCheatOpen] = useState(false);
  const [forceMistakeTab, setForceMistakeTab] = useState(false);

  // Global keyboard shortcut: 'H' opens/closes CheatSheetModal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.key.toLowerCase() === "h" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setCheatOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Compute topic mastery stats
  const topicStats = useMemo(() => {
    const map: Record<TopicId, { done: number; total: number }> = {
      jogalanyok: { done: 0, total: 0 },
      vallalkozok: { done: 0, total: 0 },
      "gt-alapitas": { done: 0, total: 0 },
      "gt-szervezet": { done: 0, total: 0 },
      "kkt-bt": { done: 0, total: 0 },
      "kft-rt": { done: 0, total: 0 },
      megszunes: { done: 0, total: 0 },
    };

    legalCases.forEach((c) => {
      map[c.topicId].total += 1;
      if (masteredIds.includes(`case:${c.id}`)) map[c.topicId].done += 1;
    });
    documentChallenges.forEach((d) => {
      d.clauses.forEach((cl) => {
        map[d.topicId].total += 1;
        if (masteredIds.includes(`clause:${d.id}:${cl.id}`)) map[d.topicId].done += 1;
      });
    });
    sorterDecks.forEach((dk) => {
      dk.cards.forEach((card) => {
        map[dk.topicId].total += 1;
        if (masteredIds.includes(`sorter:${dk.id}:${card.id}`)) map[dk.topicId].done += 1;
      });
    });
    clozeQuestions.forEach((q) => {
      map[q.topicId].total += 1;
      if (masteredIds.includes(`cloze:${q.id}`)) map[q.topicId].done += 1;
    });

    return map;
  }, [masteredIds]);

  const totalProgressPct = useMemo(() => {
    const vals = Object.values(topicStats);
    const done = vals.reduce((acc, v) => acc + v.done, 0);
    const total = vals.reduce((acc, v) => acc + v.total, 0);
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }, [topicStats]);

  const TABS: { id: ArenaTab; label: string; shortBadge: string; icon: React.ReactNode }[] = [
    {
      id: "jogesetek",
      label: "1. Jogeset-Bíró & Okirat-Hibavadász",
      shortBadge: `${legalCases.length + documentChallenges.length} eset`,
      icon: <Gavel className="h-4 w-4" />,
    },
    {
      id: "szortirozo",
      label: "2. Villám-Szortírozó",
      shortBadge: `${sorterDecks.reduce((a, d) => a + d.cards.length, 0)} kártya`,
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: "matrix",
      label: "3. Társasági Mátrix (Kkt–Rt)",
      shortBadge: `${comparisonRows.length}×5`,
      icon: <Table2 className="h-4 w-4" />,
    },
    {
      id: "szam-duell",
      label: "4. Határidők, Mondatok & Sorrend",
      shortBadge: `${clozeQuestions.length + orderingChallenges.length} db`,
      icon: <TextCursorInput className="h-4 w-4" />,
    },
    {
      id: "proba-zh",
      label: "5. Éles Próba-ZH & Hibadaráló",
      shortBadge: mistakes.length > 0 ? `⚠️ ${mistakes.length} hiba` : "25 kérdés",
      icon: <Award className="h-4 w-4" />,
    },
  ];

  const bestGrade = bestExamScorePct !== null ? getDeGtkGrade(bestExamScorePct) : null;

  return (
    <div id="home" className="min-h-dvh flex flex-col">
      {/* Sticky Top HUD (GPU-safe sticky header) */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          background: "color-mix(in oklab, var(--bg-surface) 88%, transparent)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-6">
          {/* Brand & Readiness */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-black text-white"
              style={{ background: "var(--accent)" }}
            >
              §
            </div>
            <div>
              <h1 className="text-sm font-extrabold leading-tight sm:text-base">
                Gazdasági Magánjog — ZH Arcade
              </h1>
              <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                DE GTK • Dr. Törő Emese teljes diasor • Készültség:{" "}
                <strong style={{ color: "var(--accent-text)" }}>{totalProgressPct}%</strong>
              </p>
            </div>
          </div>

          {/* Live Stats & Quick Actions */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Streak */}
            <div
              title={`Legjobb széria: ${bestStreak}`}
              className="inline-flex h-9 items-center gap-1 rounded-xl border px-2.5 font-mono text-xs font-bold"
              style={{
                background: streak >= 3 ? "var(--amber-soft)" : "var(--bg-elevated)",
                borderColor: streak >= 3 ? "var(--amber)" : "var(--border-subtle)",
                color: streak >= 3 ? "var(--amber)" : "var(--text-primary)",
              }}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{streak}</span>
            </div>

            {/* XP */}
            <div
              className="inline-flex h-9 items-center gap-1 rounded-xl border px-2.5 font-mono text-xs font-bold"
              style={{
                background: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <Trophy className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              <span>{xp} XP</span>
            </div>

            {/* Best Exam Badge */}
            {bestGrade && (
              <div
                className="hidden h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold md:inline-flex"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: bestGrade.colorVar,
                  color: bestGrade.colorVar,
                }}
              >
                Próba-ZH: {bestExamScorePct}% ({bestGrade.grade})
              </div>
            )}

            {/* Mistake Quick Jump */}
            {mistakes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab("proba-zh");
                  setForceMistakeTab(true);
                }}
                className="pressable inline-flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold"
                style={{
                  background: "var(--rose-soft)",
                  borderColor: "var(--rose)",
                  color: "var(--rose)",
                }}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{mistakes.length} hiba</span>
              </button>
            )}

            {/* Cheat Sheet Modal Trigger */}
            <button
              type="button"
              onClick={() => setCheatOpen(true)}
              className="pressable inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold"
              style={{
                background: "var(--accent-soft)",
                borderColor: "var(--accent)",
                color: "var(--accent-text)",
              }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Puska</span>
              <kbd className="hidden rounded border px-1 text-[10px] sm:inline" style={{ borderColor: "var(--accent)" }}>
                H
              </kbd>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main id="collection" className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-3.5 py-4 sm:px-6 sm:py-6">
        {/* Topic Filter Strip with Per-Topic Mastery */}
        <section aria-label="Témakör szűrő">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Szűrés témakörre (vagy gyakorolj vegyesen):
            </span>
            {xp > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Biztosan nullázod az eddigi XP-t és haladást?")) {
                    resetProgress();
                  }
                }}
                className="inline-flex items-center gap-1 text-[11px] hover:underline"
                style={{ color: "var(--text-muted)" }}
              >
                <RotateCcw className="h-3 w-3" />
                Haladás nullázása
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1.5">
            <button
              type="button"
              onClick={() => setActiveTopic("all")}
              className="pressable shrink-0 rounded-xl border px-3 py-2 text-left text-xs font-bold"
              style={{
                background: activeTopic === "all" ? "var(--accent)" : "var(--bg-surface)",
                color: activeTopic === "all" ? "#fff" : "var(--text-primary)",
                borderColor: activeTopic === "all" ? "var(--accent)" : "var(--border-subtle)",
              }}
            >
              <div>🎯 Összes témakör</div>
              <div className="mt-0.5 text-[11px] opacity-80">Teljes ZH-anyag ({totalProgressPct}%)</div>
            </button>

            {topicsMeta.map((topic) => {
              const st = topicStats[topic.id];
              const pct = st.total > 0 ? Math.round((st.done / st.total) * 100) : 0;
              const isSelected = activeTopic === topic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveTopic(topic.id)}
                  className="pressable shrink-0 rounded-xl border px-3 py-2 text-left text-xs"
                  style={{
                    background: isSelected ? "var(--accent)" : "var(--bg-surface)",
                    color: isSelected ? "#fff" : "var(--text-primary)",
                    borderColor: isSelected ? "var(--accent)" : "var(--border-subtle)",
                    minWidth: "148px",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 font-bold">
                    <span>{topic.shortTitle}</span>
                    <span className="font-mono text-[11px] opacity-85">{pct}%</span>
                  </div>
                  <div className="mt-0.5 text-[10px] opacity-75">{topic.lectureRef}</div>
                  <div
                    className="mt-1.5 h-1 w-full overflow-hidden rounded-full"
                    style={{
                      background: isSelected ? "rgba(255,255,255,0.28)" : "var(--bg-elevated)",
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: isSelected ? "#fff" : "var(--emerald)",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Accessible Single-Row Scrollable Game Mode Tabs (modern-web-guidance: tabs) */}
        <div
          role="tablist"
          aria-label="Gyakorló játékmódok"
          className="flex gap-1 overflow-x-auto rounded-2xl border p-1.5"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={(e) => {
                  setActiveTab(tab.id);
                  e.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }}
                className="pressable flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold sm:text-sm"
                style={{
                  background: selected ? "var(--accent-soft)" : "transparent",
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className="rounded-md px-1.5 py-0.5 font-mono text-[11px]"
                  style={{
                    background: "var(--bg-elevated)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {tab.shortBadge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Game Panel */}
        <div role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
          {activeTab === "jogesetek" && (
            <CaseJudgeArena
              activeTopic={activeTopic}
              documentChallenges={documentChallenges}
              legalCases={legalCases}
              masteredIds={masteredIds}
              onCorrect={recordCorrect}
              onMistake={recordMistake}
            />
          )}

          {activeTab === "szortirozo" && (
            <BucketSorterGame
              activeTopic={activeTopic}
              decks={sorterDecks}
              masteredIds={masteredIds}
              onCorrect={recordCorrect}
              onMistake={recordMistake}
            />
          )}

          {activeTab === "matrix" && (
            <CompanyMatrixGame
              rows={comparisonRows}
              onCorrect={recordCorrect}
              onMistake={recordMistake}
            />
          )}

          {activeTab === "szam-duell" && (
            <ClozeAndOrderArena
              activeTopic={activeTopic}
              clozeQuestions={clozeQuestions}
              orderingChallenges={orderingChallenges}
              masteredIds={masteredIds}
              onCorrect={recordCorrect}
              onMistake={recordMistake}
            />
          )}

          {activeTab === "proba-zh" && (
            <MockExamSimulator
              activeTopic={activeTopic}
              examQuestions={examQuestions}
              mistakes={mistakes}
              forceMistakeTab={forceMistakeTab}
              onClearForceMistakeTab={() => setForceMistakeTab(false)}
              onCorrect={recordCorrect}
              onMistake={recordMistake}
              onExamFinished={recordExamResult}
            />
          )}
        </div>
      </main>

      {/* Cheat Sheet Native Dialog Modal */}
      <CheatSheetModal
        open={cheatOpen}
        onClose={() => setCheatOpen(false)}
        initialTopic={activeTopic}
        cheatCards={cheatCards}
        topicsMeta={topicsMeta}
      />

      {/* Footer (Global Rule 11 compliant) */}
      <footer
        id="contact"
        className="mt-8 border-t py-5 text-center text-xs"
        style={{
          background: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
          color: "var(--text-muted)",
        }}
      >
        <div className="mx-auto max-w-6xl space-y-1.5 px-4">
          <p>
            © {new Date().getFullYear()}{" "}
            <a
              href="https://ebrolo.hu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:underline"
              style={{ color: "var(--accent-text)" }}
            >
              E-Brolo
            </a>
            . Minden jog fenntartva. • Sok sikert a holnapi Gazdasági Magánjog ZH-hoz!
          </p>
          <p className="text-[11px] opacity-80">
            Ez a weboldal bemutató célú mintaweboldal, amelyet az E-Brolo fejlesztett. / This is a preview demonstration website developed by E-Brolo.
          </p>
        </div>
      </footer>
    </div>
  );
}
