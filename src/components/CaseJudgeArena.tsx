"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Gavel,
  Sparkles,
  X,
} from "lucide-react";
import type { DocumentInspectorChallenge, LegalCase, TopicId } from "@/data/types";
import type { MistakeItem } from "@/hooks/useStudyProgress";
import { taskPrimers } from "@/data/taskPrimers";
import { TaskPrimerBox } from "@/components/TaskPrimerBox";

interface CaseJudgeArenaProps {
  activeTopic: TopicId | "all";
  documentChallenges: DocumentInspectorChallenge[];
  legalCases: LegalCase[];
  masteredIds: string[];
  onCorrect: (id: string, xp?: number) => void;
  onMistake: (item?: MistakeItem) => void;
}

export function CaseJudgeArena({
  activeTopic,
  documentChallenges,
  legalCases,
  masteredIds,
  onCorrect,
  onMistake,
}: CaseJudgeArenaProps) {
  const [subMode, setSubMode] = useState<"cases" | "inspector">("cases");
  const [onlyOriginal, setOnlyOriginal] = useState(false);

  // --- SUBMODE A: LEGAL CASE JUDGE ---
  const filteredCases = useMemo(() => {
    return legalCases.filter((c) => {
      if (activeTopic !== "all" && c.topicId !== activeTopic) return false;
      if (onlyOriginal && !c.isOriginalSlide) return false;
      return true;
    });
  }, [legalCases, activeTopic, onlyOriginal]);

  const [caseIdx, setCaseIdx] = useState(0);
  const safeCaseIdx = filteredCases.length > 0 ? caseIdx % filteredCases.length : 0;
  const currentCase = filteredCases[safeCaseIdx];

  const [selectedVerdictId, setSelectedVerdictId] = useState<string | null>(null);
  const [selectedChipIds, setSelectedChipIds] = useState<string[]>([]);
  const [caseSubmitted, setCaseSubmitted] = useState(false);

  const resetCaseState = (nextIndex: number) => {
    setCaseIdx(nextIndex);
    setSelectedVerdictId(null);
    setSelectedChipIds([]);
    setCaseSubmitted(false);
  };

  const toggleArgumentChip = (chipId: string) => {
    if (caseSubmitted) return;
    setSelectedChipIds((prev) =>
      prev.includes(chipId) ? prev.filter((id) => id !== chipId) : [...prev, chipId]
    );
  };

  const evaluateCase = () => {
    if (!currentCase || !selectedVerdictId || caseSubmitted) return;
    setCaseSubmitted(true);

    const chosenVerdict = currentCase.verdictOptions.find((v) => v.id === selectedVerdictId);
    const correctVerdict = currentCase.verdictOptions.find((v) => v.isCorrect);
    const trueChipIds = currentCase.argumentChips.filter((c) => c.isTrue).map((c) => c.id);
    const allChipsExact =
      selectedChipIds.length === trueChipIds.length &&
      trueChipIds.every((id) => selectedChipIds.includes(id));

    if (chosenVerdict?.isCorrect && allChipsExact) {
      onCorrect(`case:${currentCase.id}`, 35);
    } else if (chosenVerdict?.isCorrect) {
      // Partial credit if verdict right, still log if missed key traps
      onCorrect(`case:${currentCase.id}`, 15);
    } else {
      onMistake({
        id: `case:${currentCase.id}`,
        topicId: currentCase.topicId,
        sourceLabel: `Jogeset: ${currentCase.title}`,
        prompt: `${currentCase.story} — ${currentCase.question}`,
        options: currentCase.verdictOptions.map((v) => v.label),
        correctAnswer: correctVerdict?.label ?? "",
        explanation: currentCase.detailedSolution,
      });
    }
  };

  // --- SUBMODE B: DOCUMENT INSPECTOR (OKIRAT-HIBAVADÁSZ) ---
  const filteredDocs = useMemo(() => {
    return documentChallenges.filter((d) => {
      if (activeTopic !== "all" && d.topicId !== activeTopic) return false;
      if (onlyOriginal && !d.isOriginalSlide) return false;
      return true;
    });
  }, [documentChallenges, activeTopic, onlyOriginal]);

  const [docIdx, setDocIdx] = useState(0);
  const safeDocIdx = filteredDocs.length > 0 ? docIdx % filteredDocs.length : 0;
  const currentDoc = filteredDocs[safeDocIdx];

  // Per-clause state: decision ("valid" | "invalid"), chosenReasonId, locked
  const [clauseDecisions, setClauseDecisions] = useState<
    Record<string, { stamp: "valid" | "invalid"; reasonId?: string; evaluated: boolean; isHit: boolean }>
  >({});

  const resetDocState = (nextIndex: number) => {
    setDocIdx(nextIndex);
    setClauseDecisions({});
  };

  const handleStampClause = (clauseId: string, stamp: "valid" | "invalid") => {
    if (!currentDoc) return;
    const clause = currentDoc.clauses.find((c) => c.id === clauseId);
    if (!clause) return;
    const existing = clauseDecisions[clauseId];
    if (existing?.evaluated) return;

    // If user stamps "valid", or if clause has no reasonOptions, evaluate immediately!
    if (stamp === "valid" || !clause.reasonOptions || clause.reasonOptions.length === 0) {
      const isHit = (stamp === "valid") === clause.isValid;
      setClauseDecisions((prev) => ({
        ...prev,
        [clauseId]: { stamp, evaluated: true, isHit },
      }));
      if (isHit) {
        onCorrect(`clause:${currentDoc.id}:${clause.id}`, 15);
      } else {
        onMistake({
          id: `clause:${currentDoc.id}:${clause.id}`,
          topicId: currentDoc.topicId,
          sourceLabel: `Okirat-Hibavadász: ${currentDoc.title}`,
          prompt: `Jogszerű-e ez a kikötés? „${clause.text}”`,
          options: ["Jogszerű (Bejegyezhető)", "Jogszabálysértő (Hibás)"],
          correctAnswer: clause.isValid ? "Jogszerű (Bejegyezhető)" : "Jogszabálysértő (Hibás)",
          explanation: clause.explanation,
        });
      }
    } else {
      // User stamped "invalid" and clause is indeed invalid (has reasonOptions) -> open reason picker!
      if (clause.isValid) {
        // Wait: clause is actually valid, so stamping "invalid" is immediately wrong!
        setClauseDecisions((prev) => ({
          ...prev,
          [clauseId]: { stamp, evaluated: true, isHit: false },
        }));
        onMistake({
          id: `clause:${currentDoc.id}:${clause.id}`,
          topicId: currentDoc.topicId,
          sourceLabel: `Okirat-Hibavadász: ${currentDoc.title}`,
          prompt: `Jogszerű-e ez a kikötés? „${clause.text}”`,
          options: ["Jogszerű (Bejegyezhető)", "Jogszabálysértő (Hibás)"],
          correctAnswer: "Jogszerű (Bejegyezhető)",
          explanation: clause.explanation,
        });
      } else {
        setClauseDecisions((prev) => ({
          ...prev,
          [clauseId]: { stamp: "invalid", evaluated: false, isHit: false },
        }));
      }
    }
  };

  const handleSelectReason = (clauseId: string, reasonId: string) => {
    if (!currentDoc) return;
    const clause = currentDoc.clauses.find((c) => c.id === clauseId);
    if (!clause || !clause.reasonOptions) return;

    const chosen = clause.reasonOptions.find((r) => r.id === reasonId);
    const correctReason = clause.reasonOptions.find((r) => r.isCorrect);
    const isHit = Boolean(chosen?.isCorrect);

    setClauseDecisions((prev) => ({
      ...prev,
      [clauseId]: { stamp: "invalid", reasonId, evaluated: true, isHit },
    }));

    if (isHit) {
      onCorrect(`clause:${currentDoc.id}:${clause.id}`, 20);
    } else {
      onMistake({
        id: `clause:${currentDoc.id}:${clause.id}`,
        topicId: currentDoc.topicId,
        sourceLabel: `Okirat-Hibavadász (${currentDoc.title})`,
        prompt: `Miért jogszabálysértő ez a pont? „${clause.text}”`,
        options: clause.reasonOptions.map((r) => r.text),
        correctAnswer: correctReason?.text ?? "",
        explanation: clause.explanation,
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubMode("cases")}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subMode === "cases" ? "var(--accent)" : "var(--bg-elevated)",
              color: subMode === "cases" ? "#fff" : "var(--text-primary)",
              borderColor: subMode === "cases" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <Gavel className="h-4 w-4" />
            Lépcsős Jogeset-Döntőbíró ({filteredCases.length})
          </button>
          <button
            type="button"
            onClick={() => setSubMode("inspector")}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subMode === "inspector" ? "var(--accent)" : "var(--bg-elevated)",
              color: subMode === "inspector" ? "#fff" : "var(--text-primary)",
              borderColor: subMode === "inspector" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <FileSearch className="h-4 w-4" />
            Okirat-Hibavadász ({filteredDocs.length})
          </button>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            checked={onlyOriginal}
            onChange={(e) => {
              setOnlyOriginal(e.target.checked);
              setCaseIdx(0);
              setDocIdx(0);
              setClauseDecisions({});
              setSelectedVerdictId(null);
              setSelectedChipIds([]);
              setCaseSubmitted(false);
            }}
            className="h-4 w-4 accent-blue-600"
          />
          <span>Csak Dr. Törő Emese előadásbeli esetei</span>
        </label>
      </div>

      {/* === RENDER SUBMODE A: LEGAL CASES === */}
      {subMode === "cases" && (
        <>
          {!currentCase ? (
            <div
              className="rounded-2xl border p-8 text-center text-sm"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            >
              Ebben a témakörben nincs ilyen szűrésű jogeset — válts „Összes témakör”-re fent!
            </div>
          ) : (
            <div
              className="rounded-2xl border p-4 sm:p-6"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            >
              {/* Top Nav & Badges */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                    style={{ background: "var(--bg-elevated)" }}
                  >
                    {safeCaseIdx + 1} / {filteredCases.length}
                  </span>
                  {currentCase.isOriginalSlide && (
                    <span
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold"
                      style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Eredeti előadás-jogeset ({currentCase.slideSource})
                    </span>
                  )}
                  {masteredIds.includes(`case:${currentCase.id}`) && (
                    <span
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold"
                      style={{ background: "var(--emerald-soft)", color: "var(--emerald)" }}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Megoldva
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      resetCaseState(
                        (safeCaseIdx - 1 + filteredCases.length) % filteredCases.length
                      )
                    }
                    aria-label="Előző jogeset"
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                    style={{
                      background: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => resetCaseState((safeCaseIdx + 1) % filteredCases.length)}
                    aria-label="Következő jogeset"
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                    style={{
                      background: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Quick Case Pills */}
              <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
                {filteredCases.map((c, idx) => {
                  const done = masteredIds.includes(`case:${c.id}`);
                  const active = idx === safeCaseIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => resetCaseState(idx)}
                      className="pressable shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        background: active
                          ? "var(--accent)"
                          : done
                            ? "var(--emerald-soft)"
                            : "var(--bg-elevated)",
                        color: active ? "#fff" : done ? "var(--emerald)" : "var(--text-secondary)",
                        borderColor: active
                          ? "var(--accent)"
                          : done
                            ? "var(--emerald)"
                            : "var(--border-subtle)",
                      }}
                    >
                      #{idx + 1} {c.isOriginalSlide ? "★" : ""}
                    </button>
                  );
                })}
              </div>

              {/* Pre-Question Concise Study Primer */}
              <TaskPrimerBox primer={taskPrimers[currentCase.id]} />

              {/* Case Story Box */}
              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
              >
                <h3 className="text-base font-bold sm:text-lg">{currentCase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">{currentCase.story}</p>
                <p
                  className="mt-3 border-t pt-3 text-sm font-bold sm:text-base"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--accent-text)" }}
                >
                  ❓ {currentCase.question}
                </p>
              </div>

              {/* Step 1: Verdict */}
              <div className="mt-5">
                <div className="mb-2.5 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  1. lépés — Hozd meg a bírói / cégbírósági fődöntést:
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentCase.verdictOptions.map((opt) => {
                    const isSelected = selectedVerdictId === opt.id;
                    let bg = "var(--bg-elevated)";
                    let border = "var(--border-subtle)";
                    let textCol = "var(--text-primary)";

                    if (caseSubmitted) {
                      if (opt.isCorrect) {
                        bg = "var(--emerald-soft)";
                        border = "var(--emerald)";
                        textCol = "var(--emerald)";
                      } else if (isSelected && !opt.isCorrect) {
                        bg = "var(--rose-soft)";
                        border = "var(--rose)";
                        textCol = "var(--rose)";
                      }
                    } else if (isSelected) {
                      bg = "var(--accent-soft)";
                      border = "var(--accent)";
                      textCol = "var(--accent-text)";
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={caseSubmitted}
                        onClick={() => setSelectedVerdictId(opt.id)}
                        className="pressable hover-lift flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm font-semibold"
                        style={{ background: bg, borderColor: border, color: textCol }}
                      >
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs"
                          style={{ borderColor: border }}
                        >
                          {caseSubmitted && opt.isCorrect
                            ? "✓"
                            : caseSubmitted && isSelected && !opt.isCorrect
                              ? "✗"
                              : isSelected
                                ? "•"
                                : ""}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Multi-Select Legal Traps / Arguments */}
              <div className="mt-5">
                <div className="mb-2.5 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                  2. lépés — {currentCase.argumentPrompt} (Több is igaz lehet — pipáld ki az összes helyes jogi érvet!)
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {currentCase.argumentChips.map((chip) => {
                    const checked = selectedChipIds.includes(chip.id);
                    let bg = "var(--bg-elevated)";
                    let border = "var(--border-subtle)";

                    if (caseSubmitted) {
                      if (chip.isTrue && checked) {
                        bg = "var(--emerald-soft)";
                        border = "var(--emerald)";
                      } else if (chip.isTrue && !checked) {
                        bg = "var(--amber-soft)";
                        border = "var(--amber)";
                      } else if (!chip.isTrue && checked) {
                        bg = "var(--rose-soft)";
                        border = "var(--rose)";
                      }
                    } else if (checked) {
                      bg = "var(--accent-soft)";
                      border = "var(--accent)";
                    }

                    return (
                      <button
                        key={chip.id}
                        type="button"
                        disabled={caseSubmitted}
                        onClick={() => toggleArgumentChip(chip.id)}
                        className="pressable flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm"
                        style={{ background: bg, borderColor: border }}
                      >
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-bold"
                          style={{ borderColor: border }}
                        >
                          {caseSubmitted
                            ? chip.isTrue
                              ? "✓"
                              : checked
                                ? "✗"
                                : ""
                            : checked
                              ? "✓"
                              : ""}
                        </span>
                        <div className="flex-1">
                          <span>{chip.text}</span>
                          {caseSubmitted && chip.isTrue && !checked && (
                            <span
                              className="ml-1.5 inline-block text-[11px] font-bold"
                              style={{ color: "var(--amber)" }}
                            >
                              (Kimaradt igaz érv!)
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action / Explanation Footer */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {!caseSubmitted ? (
                  <button
                    type="button"
                    disabled={!selectedVerdictId}
                    onClick={evaluateCase}
                    className="pressable inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-40"
                    style={{ background: "var(--accent)" }}
                  >
                    <Gavel className="h-4 w-4" />
                    Ítélet kihirdetése &amp; Ellenőrzés
                  </button>
                ) : (
                  <div className="w-full space-y-3">
                    <div
                      className="rounded-xl border p-4"
                      style={{
                        background: "var(--bg-elevated)",
                        borderColor: "var(--border-strong)",
                      }}
                    >
                      <div
                        className="mb-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: "var(--accent-text)" }}
                      >
                        ⚖️ Hivatalos Jogeset-Megoldás &amp; Indoklás
                      </div>
                      <p className="text-sm leading-relaxed">{currentCase.detailedSolution}</p>
                      <div
                        className="mt-3 rounded-lg border px-3 py-2 text-xs font-semibold"
                        style={{
                          background: "var(--amber-soft)",
                          borderColor: "var(--amber)",
                        }}
                      >
                        🔑 Jegyezd meg a ZH-ra: {currentCase.keyRule}
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => resetCaseState((safeCaseIdx + 1) % filteredCases.length)}
                        className="pressable inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                        style={{ background: "var(--accent)" }}
                      >
                        Következő jogeset
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* === RENDER SUBMODE B: DOCUMENT INSPECTOR (OKIRAT-HIBAVADÁSZ) === */}
      {subMode === "inspector" && (
        <>
          {!currentDoc ? (
            <div
              className="rounded-2xl border p-8 text-center text-sm"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            >
              Ebben a témakörben nincs Okirat-Hibavadász feladat — válts „Összes témakör”-re fent!
            </div>
          ) : (
            <div
              className="rounded-2xl border p-4 sm:p-6"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                    style={{ background: "var(--bg-elevated)" }}
                  >
                    Okirat {safeDocIdx + 1} / {filteredDocs.length}
                  </span>
                  <span
                    className="rounded-lg px-2.5 py-1 text-xs font-bold"
                    style={{ background: "var(--accent-soft)", color: "var(--accent-text)" }}
                  >
                    {currentDoc.docType}
                  </span>
                  {currentDoc.isOriginalSlide && (
                    <span
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold"
                      style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {currentDoc.slideSource}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      resetDocState((safeDocIdx - 1 + filteredDocs.length) % filteredDocs.length)
                    }
                    aria-label="Előző okirat"
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                    style={{
                      background: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => resetDocState((safeDocIdx + 1) % filteredDocs.length)}
                    aria-label="Következő okirat"
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                    style={{
                      background: "var(--bg-elevated)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Quick Document Pills */}
              <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
                {filteredDocs.map((d, idx) => {
                  const active = idx === safeDocIdx;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => resetDocState(idx)}
                      className="pressable shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        background: active ? "var(--accent)" : "var(--bg-elevated)",
                        color: active ? "#fff" : "var(--text-secondary)",
                        borderColor: active ? "var(--accent)" : "var(--border-subtle)",
                      }}
                    >
                      Okirat #{idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Pre-Document Concise Study Primer */}
              <TaskPrimerBox primer={taskPrimers[currentDoc.id]} />

              <h3 className="text-base font-bold sm:text-lg">{currentDoc.title}</h3>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                {currentDoc.intro} — <strong>Kattints minden soron a ✓ Jogszerű vagy ✗ Hibás pecsétre!</strong>
              </p>

              {/* Clauses List */}
              <div className="mt-4 space-y-3">
                {currentDoc.clauses.map((clause, idx) => {
                  const decision = clauseDecisions[clause.id];
                  const awaitingReason =
                    decision && decision.stamp === "invalid" && !decision.evaluated;

                  return (
                    <div
                      key={clause.id}
                      className="rounded-xl border p-3.5 sm:p-4"
                      style={{
                        background: decision?.evaluated
                          ? decision.isHit
                            ? "var(--emerald-soft)"
                            : "var(--rose-soft)"
                          : "var(--bg-elevated)",
                        borderColor: decision?.evaluated
                          ? decision.isHit
                            ? "var(--emerald)"
                            : "var(--rose)"
                          : awaitingReason
                            ? "var(--amber)"
                            : "var(--border-subtle)",
                      }}
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="space-y-1">
                          <span
                            className="font-mono text-xs font-bold uppercase"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {idx + 1}. pont — {clause.label}
                          </span>
                          <p className="text-sm font-medium sm:text-base">{clause.text}</p>
                        </div>

                        {!decision?.evaluated && !awaitingReason && (
                          <div className="flex shrink-0 gap-2">
                            <button
                              type="button"
                              onClick={() => handleStampClause(clause.id, "valid")}
                              className="pressable inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold"
                              style={{
                                background: "var(--bg-surface)",
                                borderColor: "var(--emerald)",
                                color: "var(--emerald)",
                              }}
                            >
                              <Check className="h-3.5 w-3.5" />
                              Jogszerű
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStampClause(clause.id, "invalid")}
                              className="pressable inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold"
                              style={{
                                background: "var(--bg-surface)",
                                borderColor: "var(--rose)",
                                color: "var(--rose)",
                              }}
                            >
                              <X className="h-3.5 w-3.5" />
                              Hibás
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Reason Picker if user correctly spotted that clause is flawed */}
                      {awaitingReason && clause.reasonOptions && (
                        <div
                          className="mt-3 rounded-xl border p-3"
                          style={{
                            background: "var(--bg-surface)",
                            borderColor: "var(--amber)",
                          }}
                        >
                          <div
                            className="mb-2 flex items-center gap-1.5 text-xs font-bold"
                            style={{ color: "var(--amber)" }}
                          >
                            <AlertCircle className="h-4 w-4" />
                            Jó szem! Most bökj rá, MIÉRT jogszabálysértő:
                          </div>
                          <div className="grid gap-2">
                            {clause.reasonOptions.map((r) => (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => handleSelectReason(clause.id, r.id)}
                                className="pressable hover-lift rounded-lg border p-2.5 text-left text-xs font-medium sm:text-sm"
                                style={{
                                  background: "var(--bg-elevated)",
                                  borderColor: "var(--border-subtle)",
                                }}
                              >
                                {r.text}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Feedback once evaluated */}
                      {decision?.evaluated && (
                        <div
                          className="mt-2.5 border-t pt-2.5 text-xs sm:text-sm"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <span className="font-bold">
                            {decision.isHit ? "✓ Találat! " : "✗ Csapda volt! "}
                            ({clause.isValid ? "Jogszerű kikötés" : "Jogszabálysértő kikötés"}):{" "}
                          </span>
                          <span>{clause.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Document Summary when all clauses inspected */}
              {currentDoc.clauses.every((c) => clauseDecisions[c.id]?.evaluated) && (
                <div
                  className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
                  style={{
                    background: "var(--accent-soft)",
                    borderColor: "var(--accent)",
                  }}
                >
                  <p className="text-xs font-semibold sm:text-sm">
                    🎯 <strong>Összegzés:</strong> {currentDoc.summaryTakeaway}
                  </p>
                  <button
                    type="button"
                    onClick={() => resetDocState((safeDocIdx + 1) % filteredDocs.length)}
                    className="pressable shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-white sm:text-sm"
                    style={{ background: "var(--accent)" }}
                  >
                    Következő okirat →
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
