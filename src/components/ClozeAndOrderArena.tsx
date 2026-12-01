"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  Check,
  ChevronRight,
  Hash,
  ListOrdered,
  RotateCcw,
  Sparkles,
  TextCursorInput,
} from "lucide-react";
import type { ClozeQuestion, OrderingChallenge, TopicId } from "@/data/types";
import type { MistakeItem } from "@/hooks/useStudyProgress";

interface ClozeAndOrderArenaProps {
  activeTopic: TopicId | "all";
  clozeQuestions: ClozeQuestion[];
  orderingChallenges: OrderingChallenge[];
  masteredIds: string[];
  onCorrect: (id: string, xp?: number) => void;
  onMistake: (item?: MistakeItem) => void;
}

export function ClozeAndOrderArena({
  activeTopic,
  clozeQuestions,
  orderingChallenges,
  masteredIds,
  onCorrect,
  onMistake,
}: ClozeAndOrderArenaProps) {
  const [subTab, setSubTab] = useState<"cloze" | "order">("cloze");
  const [catFilter, setCatFilter] = useState<"all" | "mondat" | "szam-hatarido" | "szotobbseg">(
    "all"
  );

  // --- CLOZE LOGIC ---
  const filteredCloze = useMemo(() => {
    const byTopic =
      activeTopic === "all"
        ? clozeQuestions
        : clozeQuestions.filter((q) => q.topicId === activeTopic);
    const base = byTopic.length > 0 ? byTopic : clozeQuestions;
    if (catFilter === "all") return base;
    const byCat = base.filter((q) => q.category === catFilter);
    return byCat.length > 0 ? byCat : base;
  }, [clozeQuestions, activeTopic, catFilter]);

  const [qIdx, setQIdx] = useState(0);
  const safeQIdx = filteredCloze.length > 0 ? qIdx % filteredCloze.length : 0;
  const currentQ = filteredCloze[safeQIdx];
  const [chosenOpt, setChosenOpt] = useState<string | null>(null);

  const pickOption = useCallback(
    (opt: string) => {
      if (!currentQ || chosenOpt) return;
      setChosenOpt(opt);
      if (opt === currentQ.correctAnswer) {
        onCorrect(`cloze:${currentQ.id}`, 15);
      } else {
        onMistake({
          id: `cloze:${currentQ.id}`,
          topicId: currentQ.topicId,
          sourceLabel: "Mondatkiegészítő / Szám-Duell",
          prompt: currentQ.sentence,
          options: currentQ.options,
          correctAnswer: currentQ.correctAnswer,
          explanation: currentQ.explanation,
        });
      }
    },
    [currentQ, chosenOpt, onCorrect, onMistake]
  );

  const nextCloze = useCallback(() => {
    setQIdx((i) => (i + 1) % Math.max(1, filteredCloze.length));
    setChosenOpt(null);
  }, [filteredCloze.length]);

  useEffect(() => {
    if (subTab !== "cloze") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (document.querySelector("dialog[open]")) return;

      if (!chosenOpt && currentQ) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQ.options.length) {
          e.preventDefault();
          pickOption(currentQ.options[num - 1]);
        }
      } else if (chosenOpt && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        nextCloze();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [subTab, chosenOpt, currentQ, pickOption, nextCloze]);

  // --- ORDERING PUZZLE LOGIC (Click-to-assemble in order!) ---
  const [orderIdx, setOrderIdx] = useState(0);
  const currentOrder = orderingChallenges[orderIdx % Math.max(1, orderingChallenges.length)];

  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [wrongOrderId, setWrongOrderId] = useState<string | null>(null);

  // Shuffled pool for current ordering challenge
  const shuffledPool = useMemo(() => {
    if (!currentOrder) return [];
    return currentOrder.itemsInCorrectOrder.toSorted((a, b) =>
      a.label.localeCompare(b.label, "hu")
    );
  }, [currentOrder]);

  const handlePickNextStep = (itemId: string) => {
    if (!currentOrder) return;
    const expectedNext = currentOrder.itemsInCorrectOrder[pickedIds.length];
    if (!expectedNext) return;

    if (itemId === expectedNext.id) {
      const nextList = [...pickedIds, itemId];
      setPickedIds(nextList);
      if (nextList.length === currentOrder.itemsInCorrectOrder.length) {
        onCorrect(`order:${currentOrder.id}`, 35);
      }
    } else {
      setWrongOrderId(itemId);
      setTimeout(() => setWrongOrderId(null), 550);
      onMistake({
        id: `order:${currentOrder.id}:${pickedIds.length + 1}`,
        topicId: currentOrder.topicId,
        sourceLabel: `Sorrend-Kirakó (${currentOrder.title})`,
        prompt: `${currentOrder.title} — Mi következik a(z) ${pickedIds.length + 1}. helyen?`,
        options: currentOrder.itemsInCorrectOrder.slice(0, 4).map((i) => i.label),
        correctAnswer: expectedNext.label,
        explanation: currentOrder.explanation,
      });
    }
  };

  const renderClozeSentence = (sentence: string) => {
    const parts = sentence.split("___");
    if (parts.length === 1) return <span>{sentence}</span>;
    return (
      <>
        {parts.map((part, idx) => (
          <span key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <span
                className="mx-1 inline-block rounded-lg border px-2.5 py-0.5 font-mono font-bold"
                style={{
                  background: chosenOpt
                    ? chosenOpt === currentQ.correctAnswer
                      ? "var(--emerald-soft)"
                      : "var(--rose-soft)"
                    : "var(--accent-soft)",
                  borderColor: chosenOpt
                    ? chosenOpt === currentQ.correctAnswer
                      ? "var(--emerald)"
                      : "var(--rose)"
                    : "var(--accent)",
                  color: chosenOpt
                    ? chosenOpt === currentQ.correctAnswer
                      ? "var(--emerald)"
                      : "var(--rose)"
                    : "var(--accent-text)",
                }}
              >
                {chosenOpt ? currentQ.correctAnswer : " ? ? ? "}
              </span>
            )}
          </span>
        ))}
      </>
    );
  };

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
            onClick={() => setSubTab("cloze")}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subTab === "cloze" ? "var(--accent)" : "var(--bg-elevated)",
              color: subTab === "cloze" ? "#fff" : "var(--text-primary)",
              borderColor: subTab === "cloze" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <TextCursorInput className="h-4 w-4" />
            Mondatkiegészítő &amp; Határidő Duell ({filteredCloze.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("order")}
            className="pressable inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: subTab === "order" ? "var(--accent)" : "var(--bg-elevated)",
              color: subTab === "order" ? "#fff" : "var(--text-primary)",
              borderColor: subTab === "order" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <ListOrdered className="h-4 w-4" />
            Sorrend-Kirakó (Hitelezői sorrend &amp; Eljárások) ({orderingChallenges.length})
          </button>
        </div>

        {subTab === "cloze" && (
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "Mind" },
              { id: "szam-hatarido", label: "Számok & Határidők" },
              { id: "mondat", label: "Hiányos mondatok" },
              { id: "szotobbseg", label: "Szótöbbségek" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCatFilter(c.id as typeof catFilter);
                  setQIdx(0);
                  setChosenOpt(null);
                }}
                className="pressable rounded-lg border px-2.5 py-1 text-xs font-semibold"
                style={{
                  background: catFilter === c.id ? "var(--accent-soft)" : "var(--bg-elevated)",
                  borderColor: catFilter === c.id ? "var(--accent)" : "var(--border-subtle)",
                  color: catFilter === c.id ? "var(--accent-text)" : "var(--text-secondary)",
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* === SUBTAB A: CLOZE & NUMBERS === */}
      {subTab === "cloze" && currentQ && (
        <div
          className="rounded-2xl border p-4 sm:p-6"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                style={{ background: "var(--bg-elevated)" }}
              >
                <Hash className="h-3.5 w-3.5" />
                {safeQIdx + 1} / {filteredCloze.length}
              </span>
              {currentQ.isOriginalSlide && (
                <span
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold"
                  style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  5. ea eredeti kiegészítős feladat
                </span>
              )}
            </div>
            <span className="hidden text-xs sm:inline" style={{ color: "var(--text-muted)" }}>
              Billentyűk: 1–4 válasz, Space = következő
            </span>
          </div>

          <div
            className="rounded-2xl border p-5 text-base leading-relaxed sm:p-6 sm:text-lg"
            style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
          >
            {renderClozeSentence(currentQ.sentence)}
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {currentQ.options.map((opt, idx) => {
              const isSelected = chosenOpt === opt;
              const isCorrect = opt === currentQ.correctAnswer;

              let bg = "var(--bg-elevated)";
              let border = "var(--border-subtle)";
              let col = "var(--text-primary)";

              if (chosenOpt) {
                if (isCorrect) {
                  bg = "var(--emerald-soft)";
                  border = "var(--emerald)";
                  col = "var(--emerald)";
                } else if (isSelected && !isCorrect) {
                  bg = "var(--rose-soft)";
                  border = "var(--rose)";
                  col = "var(--rose)";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(chosenOpt)}
                  onClick={() => pickOption(opt)}
                  className="pressable hover-lift flex items-center justify-between gap-2 rounded-xl border p-3.5 text-left text-sm font-semibold"
                  style={{ background: bg, borderColor: border, color: col }}
                >
                  <span>{opt}</span>
                  <kbd
                    className="shrink-0 rounded border px-1.5 py-0.5 font-mono text-[11px]"
                    style={{ borderColor: border }}
                  >
                    {idx + 1}
                  </kbd>
                </button>
              );
            })}
          </div>

          {chosenOpt && (
            <div
              className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
              style={{
                background:
                  chosenOpt === currentQ.correctAnswer
                    ? "var(--emerald-soft)"
                    : "var(--rose-soft)",
                borderColor:
                  chosenOpt === currentQ.correctAnswer ? "var(--emerald)" : "var(--rose)",
              }}
            >
              <p className="text-xs sm:text-sm">
                <strong>
                  {chosenOpt === currentQ.correctAnswer ? "✓ Helyes! " : "✗ Pontos válasz: "}
                </strong>
                {chosenOpt !== currentQ.correctAnswer && (
                  <strong className="underline">{currentQ.correctAnswer}. </strong>
                )}
                {currentQ.explanation}
              </p>
              <button
                type="button"
                onClick={nextCloze}
                className="pressable inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white sm:text-sm"
                style={{ background: "var(--accent)" }}
              >
                Következő (Space)
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* === SUBTAB B: ORDERING CHALLENGES === */}
      {subTab === "order" && currentOrder && (
        <div
          className="rounded-2xl border p-4 sm:p-6"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {orderingChallenges.map((ch, idx) => {
              const active = idx === orderIdx % orderingChallenges.length;
              const done = masteredIds.includes(`order:${ch.id}`);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setOrderIdx(idx);
                    setPickedIds([]);
                  }}
                  className="pressable inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold"
                  style={{
                    background: active ? "var(--accent)" : "var(--bg-elevated)",
                    color: active ? "#fff" : "var(--text-primary)",
                    borderColor: active
                      ? "var(--accent)"
                      : done
                        ? "var(--emerald)"
                        : "var(--border-subtle)",
                  }}
                >
                  {done && <Check className="h-3.5 w-3.5" />}
                  #{idx + 1}: {ch.title}
                </button>
              );
            })}
          </div>

          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold sm:text-lg">{currentOrder.title}</h3>
              <p className="mt-0.5 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                {currentOrder.instruction} —{" "}
                <strong>
                  Kattints a lenti kártyákra szigorúan az 1. helytől a(z){" "}
                  {currentOrder.itemsInCorrectOrder.length}. helyig!
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPickedIds([])}
              className="pressable inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold"
              style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Újra
            </button>
          </div>

          {/* Assembled Slots */}
          <div className="mb-5 space-y-2">
            {currentOrder.itemsInCorrectOrder.map((step, idx) => {
              const isPlaced = pickedIds.includes(step.id);
              const isCurrentSlot = idx === pickedIds.length;
              return (
                <div
                  key={step.id}
                  className="flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm"
                  style={{
                    background: isPlaced
                      ? "var(--emerald-soft)"
                      : isCurrentSlot
                        ? "var(--accent-soft)"
                        : "var(--bg-elevated)",
                    borderColor: isPlaced
                      ? "var(--emerald)"
                      : isCurrentSlot
                        ? "var(--accent)"
                        : "var(--border-subtle)",
                  }}
                >
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                    style={{
                      background: isPlaced ? "var(--emerald)" : "var(--bg-surface)",
                      color: isPlaced ? "#fff" : "var(--text-primary)",
                    }}
                  >
                    {idx + 1}.
                  </span>
                  {isPlaced ? (
                    <div>
                      <span className="font-bold">{step.label}</span>
                      <span className="ml-2 opacity-80">— {step.detail}</span>
                    </div>
                  ) : (
                    <span style={{ color: isCurrentSlot ? "var(--accent-text)" : "var(--text-muted)" }}>
                      {isCurrentSlot
                        ? "← Kattints lent arra az elemre, ami ide kerül!"
                        : "Várakozó hely..."}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Remaining Clickable Pool */}
          {pickedIds.length < currentOrder.itemsInCorrectOrder.length ? (
            <div>
              <div
                className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: "var(--text-muted)" }}
              >
                <ArrowDownUp className="h-3.5 w-3.5" />
                Választható elemek (még {currentOrder.itemsInCorrectOrder.length - pickedIds.length} db):
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {shuffledPool
                  .filter((item) => !pickedIds.includes(item.id))
                  .map((item) => {
                    const isWrong = wrongOrderId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handlePickNextStep(item.id)}
                        className="pressable hover-lift rounded-xl border p-3 text-left text-xs font-semibold sm:text-sm"
                        style={{
                          background: isWrong ? "var(--rose-soft)" : "var(--bg-elevated)",
                          borderColor: isWrong ? "var(--rose)" : "var(--border-strong)",
                          color: isWrong ? "var(--rose)" : "var(--text-primary)",
                        }}
                      >
                        <div className="font-bold">{item.label}</div>
                        <div className="mt-0.5 text-xs opacity-75">{item.detail}</div>
                      </button>
                    );
                  })}
              </div>
            </div>
          ) : (
            <div
              className="flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
              style={{
                background: "var(--emerald-soft)",
                borderColor: "var(--emerald)",
              }}
            >
              <p className="text-xs sm:text-sm">
                <strong>🏆 Hibátlan sorrend!</strong> {currentOrder.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderIdx((i) => (i + 1) % orderingChallenges.length);
                  setPickedIds([]);
                }}
                className="pressable shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-white sm:text-sm"
                style={{ background: "var(--accent)" }}
              >
                Következő sorrend-kirakó →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
