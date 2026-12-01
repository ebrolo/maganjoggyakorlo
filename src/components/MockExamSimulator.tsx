"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import type { ExamQuestion, TopicId } from "@/data/types";
import { getDeGtkGrade, type MistakeItem } from "@/hooks/useStudyProgress";

interface MockExamSimulatorProps {
  activeTopic: TopicId | "all";
  examQuestions: ExamQuestion[];
  mistakes: MistakeItem[];
  forceMistakeTab?: boolean;
  onClearForceMistakeTab?: () => void;
  onCorrect: (id: string, xp?: number, resolveMistake?: boolean) => void;
  onMistake: (item?: MistakeItem) => void;
  onExamFinished: (pct: number) => void;
}

const EXAM_SIZE = 25;
const EXAM_SECONDS = 25 * 60;

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MockExamSimulator({
  activeTopic,
  examQuestions,
  mistakes,
  forceMistakeTab,
  onClearForceMistakeTab,
  onCorrect,
  onMistake,
  onExamFinished,
}: MockExamSimulatorProps) {
  const [subMode, setSubMode] = useState<"exam" | "mistakes">("exam");

  useEffect(() => {
    if (forceMistakeTab) {
      setSubMode("mistakes");
      onClearForceMistakeTab?.();
    }
  }, [forceMistakeTab, onClearForceMistakeTab]);

  // --- MOCK EXAM STATE ---
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examDeck, setExamDeck] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_SECONDS);

  const startNewExam = () => {
    const pool =
      activeTopic === "all"
        ? examQuestions
        : examQuestions.filter((q) => q.topicId === activeTopic);
    const source = pool.length >= 10 ? pool : examQuestions;
    const picked = shuffleArray(source).slice(0, Math.min(EXAM_SIZE, source.length));
    setExamDeck(picked);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(EXAM_SECONDS);
    setExamSubmitted(false);
    setExamStarted(true);
  };

  const submitExam = useCallback(() => {
    if (examSubmitted || examDeck.length === 0) return;
    setExamSubmitted(true);

    let hits = 0;
    examDeck.forEach((q) => {
      const ans = answers[q.id];
      if (ans === q.correctIndex) {
        hits++;
        onCorrect(`exam:${q.id}`, 10);
      } else {
        onMistake({
          id: `exam:${q.id}`,
          topicId: q.topicId,
          sourceLabel: "Próba-ZH",
          prompt: q.question,
          options: q.options,
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation,
        });
      }
    });

    const pct = Math.round((hits / examDeck.length) * 100);
    onExamFinished(pct);
  }, [examSubmitted, examDeck, answers, onCorrect, onMistake, onExamFinished]);

  // Countdown timer
  useEffect(() => {
    if (!examStarted || examSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examStarted, examSubmitted]);

  useEffect(() => {
    if (examStarted && !examSubmitted && secondsLeft === 0) {
      submitExam();
    }
  }, [secondsLeft, examStarted, examSubmitted, submitExam]);

  const examScore = useMemo(() => {
    if (!examSubmitted || examDeck.length === 0) return null;
    const hits = examDeck.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((hits / examDeck.length) * 100);
    return { hits, total: examDeck.length, pct, gradeInfo: getDeGtkGrade(pct) };
  }, [examSubmitted, examDeck, answers]);

  // --- MISTAKE GRINDER STATE ---
  const [mistakeChosen, setMistakeChosen] = useState<string | null>(null);
  const currentMistake = mistakes[0];

  const handleAnswerMistake = (opt: string) => {
    if (!currentMistake || mistakeChosen) return;
    setMistakeChosen(opt);
  };

  const advanceMistake = () => {
    if (!currentMistake || !mistakeChosen) return;
    if (mistakeChosen === currentMistake.correctAnswer) {
      onCorrect(currentMistake.id, 20, true);
    } else {
      // Re-queue at end / keep in mistakes
      onMistake(currentMistake);
    }
    setMistakeChosen(null);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const activeExamQ = examDeck[currentIdx];

  return (
    <div className="space-y-4">
      {/* Sub-mode Toggle */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubMode("exam")}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subMode === "exam" ? "var(--accent)" : "var(--bg-elevated)",
              color: subMode === "exam" ? "#fff" : "var(--text-primary)",
              borderColor: subMode === "exam" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <Award className="h-4 w-4" />
            25 kérdéses Éles ZH-Szimulátor
          </button>
          <button
            type="button"
            onClick={() => {
              setSubMode("mistakes");
              setMistakeChosen(null);
            }}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subMode === "mistakes" ? "var(--amber)" : "var(--bg-elevated)",
              color: subMode === "mistakes" ? "#fff" : "var(--text-primary)",
              borderColor: subMode === "mistakes" ? "var(--amber)" : "var(--border-subtle)",
            }}
          >
            <Flame className="h-4 w-4" />
            Hibadaráló ({mistakes.length} javítandó)
          </button>
        </div>

        {/* DE GTK Official Grade Scale Pill */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold" style={{ color: "var(--text-muted)" }}>
          <span>DE GTK ponthatárok (1. ea):</span>
          <span className="rounded px-1.5 py-0.5" style={{ background: "var(--bg-elevated)" }}>
            51% = 2
          </span>
          <span className="rounded px-1.5 py-0.5" style={{ background: "var(--bg-elevated)" }}>
            63% = 3
          </span>
          <span className="rounded px-1.5 py-0.5" style={{ background: "var(--bg-elevated)" }}>
            76% = 4
          </span>
          <span
            className="rounded px-1.5 py-0.5 font-bold"
            style={{ background: "var(--emerald-soft)", color: "var(--emerald)" }}
          >
            89%+ = 5 (Jeles)
          </span>
        </div>
      </div>

      {/* === SUBMODE A: MOCK EXAM === */}
      {subMode === "exam" && (
        <div
          className="rounded-2xl border p-4 sm:p-6"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
        >
          {!examStarted ? (
            <div className="py-8 text-center">
              <div
                className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
              >
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold sm:text-xl">
                Jegymegajánló Próba-ZH (Dr. Törő Emese ponthatárokkal)
              </h3>
              <p
                className="mx-auto mt-2 max-w-xl text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Véletlenszerűen sorsolt 25 húzós vizsgakérdés 25 perces időkerettel. A végén megkapod a hivatalos DE GTK érdemjegyet, és minden elrontott kérdés részletes magyarázatával együtt bekerül a Hibadarálóba.
              </p>
              <button
                type="button"
                onClick={startNewExam}
                className="pressable mt-5 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
                style={{ background: "var(--accent)" }}
              >
                <Play className="h-4 w-4" />
                Próba-ZH indítása most
              </button>
            </div>
          ) : !examSubmitted && activeExamQ ? (
            <div>
              {/* Exam Top Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                    style={{ background: "var(--bg-elevated)" }}
                  >
                    Kérdés {currentIdx + 1} / {examDeck.length}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Megválaszolva: {Object.keys(answers).length}/{examDeck.length}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold"
                    style={{
                      background: secondsLeft < 180 ? "var(--rose-soft)" : "var(--bg-elevated)",
                      borderColor: secondsLeft < 180 ? "var(--rose)" : "var(--border-subtle)",
                      color: secondsLeft < 180 ? "var(--rose)" : "var(--text-primary)",
                    }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {formatTime(secondsLeft)}
                  </span>

                  <button
                    type="button"
                    onClick={submitExam}
                    className="pressable rounded-xl px-3.5 py-1.5 text-xs font-bold text-white"
                    style={{ background: "var(--emerald)" }}
                  >
                    ZH beadása &amp; Kiértékelés
                  </button>
                </div>
              </div>

              {/* Question Number Jump Strip */}
              <div className="mb-4 flex gap-1 overflow-x-auto pb-1">
                {examDeck.map((q, idx) => {
                  const answered = typeof answers[q.id] === "number";
                  const isCurr = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className="pressable h-8 w-8 shrink-0 rounded-lg border font-mono text-xs font-bold"
                      style={{
                        background: isCurr
                          ? "var(--accent)"
                          : answered
                            ? "var(--accent-soft)"
                            : "var(--bg-elevated)",
                        color: isCurr
                          ? "#fff"
                          : answered
                            ? "var(--accent-text)"
                            : "var(--text-muted)",
                        borderColor: isCurr ? "var(--accent)" : "var(--border-subtle)",
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Question Box */}
              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
              >
                <p className="text-sm font-bold leading-relaxed sm:text-base">
                  {activeExamQ.question}
                </p>
              </div>

              {/* Choices */}
              <div className="mt-4 grid gap-2.5">
                {activeExamQ.options.map((opt, idx) => {
                  const selected = answers[activeExamQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [activeExamQ.id]: idx }));
                        if (currentIdx + 1 < examDeck.length) {
                          setTimeout(() => setCurrentIdx((i) => Math.min(examDeck.length - 1, i + 1)), 140);
                        }
                      }}
                      className="pressable hover-lift flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs font-medium sm:text-sm"
                      style={{
                        background: selected ? "var(--accent-soft)" : "var(--bg-elevated)",
                        borderColor: selected ? "var(--accent)" : "var(--border-subtle)",
                        color: selected ? "var(--accent-text)" : "var(--text-primary)",
                      }}
                    >
                      <span
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold"
                        style={{ borderColor: selected ? "var(--accent)" : "var(--border-strong)" }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            examScore && (
              <div className="space-y-5">
                {/* Score Banner */}
                <div
                  className="rounded-2xl border p-5 text-center"
                  style={{
                    background: "var(--bg-elevated)",
                    borderColor: examScore.gradeInfo.colorVar,
                  }}
                >
                  <div className="font-mono text-3xl font-black sm:text-4xl" style={{ color: examScore.gradeInfo.colorVar }}>
                    {examScore.pct}% — {examScore.gradeInfo.label}
                  </div>
                  <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {examScore.hits} / {examScore.total} helyes válasz •{" "}
                    {examScore.pct >= 89
                      ? "Megajánlott JELES szint! 🔥"
                      : examScore.pct >= 51
                        ? `Még ${89 - examScore.pct}% kell a megajánlott 5-öshöz — nézd át lent a hibákat!`
                        : "Pörgesd végig a lenti magyarázatokat és a Hibadarálót, gyorsan felmegy 80%+ fölé!"}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={startNewExam}
                      className="pressable inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white sm:text-sm"
                      style={{ background: "var(--accent)" }}
                    >
                      <RotateCcw className="h-4 w-4" />
                      Új 25 kérdéses Próba-ZH
                    </button>
                    {mistakes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSubMode("mistakes")}
                        className="pressable inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold sm:text-sm"
                        style={{
                          background: "var(--amber-soft)",
                          borderColor: "var(--amber)",
                          color: "var(--amber)",
                        }}
                      >
                        <AlertTriangle className="h-4 w-4" />
                        Hibák kijavítása ({mistakes.length} db)
                      </button>
                    )}
                  </div>
                </div>

                {/* Detailed Review */}
                <div className="space-y-3">
                  {examDeck.map((q, idx) => {
                    const userAns = answers[q.id];
                    const isRight = userAns === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border p-4 text-xs sm:text-sm"
                        style={{
                          background: isRight ? "var(--emerald-soft)" : "var(--rose-soft)",
                          borderColor: isRight ? "var(--emerald)" : "var(--rose)",
                        }}
                      >
                        <div className="font-bold">
                          {idx + 1}. {isRight ? "✓ " : "✗ "}
                          {q.question}
                        </div>
                        {!isRight && (
                          <div className="mt-1.5">
                            <span style={{ color: "var(--rose)" }}>
                              A te válaszod:{" "}
                              {typeof userAns === "number" ? q.options[userAns] : "(Nem válaszoltál)"}
                            </span>
                            {" • "}
                            <strong style={{ color: "var(--emerald)" }}>
                              Helyes: {q.options[q.correctIndex]}
                            </strong>
                          </div>
                        )}
                        <p className="mt-1.5 opacity-90">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>
      )}

      {/* === SUBMODE B: MISTAKE GRINDER (HIBADARÁLÓ) === */}
      {subMode === "mistakes" && (
        <div
          className="rounded-2xl border p-4 sm:p-6"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
        >
          {!currentMistake ? (
            <div className="py-10 text-center">
              <div
                className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: "var(--emerald-soft)", color: "var(--emerald)" }}
              >
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold">0 javítandó hiba — tiszta a lapod!</h3>
              <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                Bármelyik játékmódban hibázol, ide kerül be automatikusan, hogy a ZH előtt célzottan kijavíthasd.
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  className="rounded-lg px-2.5 py-1 text-xs font-bold"
                  style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                >
                  Forrás: {currentMistake.sourceLabel}
                </span>
                <span className="font-mono text-xs font-bold" style={{ color: "var(--text-muted)" }}>
                  Még {mistakes.length} db hátra
                </span>
              </div>

              <div
                className="rounded-xl border p-4 text-sm font-bold leading-relaxed sm:text-base"
                style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
              >
                {currentMistake.prompt}
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {currentMistake.options.map((opt) => {
                  const isSelected = mistakeChosen === opt;
                  const isCorrect = opt === currentMistake.correctAnswer;
                  let bg = "var(--bg-elevated)";
                  let border = "var(--border-subtle)";

                  if (mistakeChosen) {
                    if (isCorrect) {
                      bg = "var(--emerald-soft)";
                      border = "var(--emerald)";
                    } else if (isSelected && !isCorrect) {
                      bg = "var(--rose-soft)";
                      border = "var(--rose)";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(mistakeChosen)}
                      onClick={() => handleAnswerMistake(opt)}
                      className="pressable hover-lift rounded-xl border p-3.5 text-left text-xs font-semibold sm:text-sm"
                      style={{ background: bg, borderColor: border }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {mistakeChosen && (
                <div
                  className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
                  style={{
                    background:
                      mistakeChosen === currentMistake.correctAnswer
                        ? "var(--emerald-soft)"
                        : "var(--rose-soft)",
                    borderColor:
                      mistakeChosen === currentMistake.correctAnswer
                        ? "var(--emerald)"
                        : "var(--rose)",
                  }}
                >
                  <p className="text-xs sm:text-sm">
                    <strong>
                      {mistakeChosen === currentMistake.correctAnswer
                        ? "✓ Kijavítva (kikerül a hibalistából)! "
                        : `✗ Még marad a listában! Helyes: ${currentMistake.correctAnswer}. `}
                    </strong>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="hidden h-3.5 w-3.5" />
                      {currentMistake.explanation}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={advanceMistake}
                    className="pressable shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-white sm:text-sm"
                    style={{ background: "var(--accent)" }}
                  >
                    Tovább →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
