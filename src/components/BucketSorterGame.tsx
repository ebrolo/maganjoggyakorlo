"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Layers, RotateCcw, Sparkles, Zap } from "lucide-react";
import type { SorterDeck, TopicId } from "@/data/types";
import type { MistakeItem } from "@/hooks/useStudyProgress";
import { taskPrimers } from "@/data/taskPrimers";
import { TaskPrimerBox } from "@/components/TaskPrimerBox";

interface BucketSorterGameProps {
  activeTopic: TopicId | "all";
  decks: SorterDeck[];
  masteredIds: string[];
  onCorrect: (id: string, xp?: number) => void;
  onMistake: (item?: MistakeItem) => void;
}

export function BucketSorterGame({
  activeTopic,
  decks,
  masteredIds,
  onCorrect,
  onMistake,
}: BucketSorterGameProps) {
  const filteredDecks = useMemo(() => {
    const list =
      activeTopic === "all" ? decks : decks.filter((d) => d.topicId === activeTopic);
    return list.length > 0 ? list : decks;
  }, [decks, activeTopic]);

  const [selectedDeckId, setSelectedDeckId] = useState<string>(filteredDecks[0]?.id ?? "");
  const currentDeck =
    filteredDecks.find((d) => d.id === selectedDeckId) ?? filteredDecks[0];

  const [cardIdx, setCardIdx] = useState(0);
  const [chosenBucketId, setChosenBucketId] = useState<string | null>(null);
  const [deckHits, setDeckHits] = useState(0);
  const [deckFinished, setDeckFinished] = useState(false);

  useEffect(() => {
    if (currentDeck && currentDeck.id !== selectedDeckId) {
      setSelectedDeckId(currentDeck.id);
      setCardIdx(0);
      setChosenBucketId(null);
      setDeckHits(0);
      setDeckFinished(false);
    }
  }, [currentDeck, selectedDeckId]);

  const selectDeck = (deckId: string) => {
    setSelectedDeckId(deckId);
    setCardIdx(0);
    setChosenBucketId(null);
    setDeckHits(0);
    setDeckFinished(false);
  };

  const currentCard = currentDeck?.cards[cardIdx];

  const handlePickBucket = useCallback(
    (bucketId: string) => {
      if (!currentDeck || !currentCard || chosenBucketId || deckFinished) return;
      setChosenBucketId(bucketId);

      const isHit = bucketId === currentCard.correctBucketId;
      const correctBucket = currentDeck.buckets.find(
        (b) => b.id === currentCard.correctBucketId
      );

      if (isHit) {
        setDeckHits((h) => h + 1);
        onCorrect(`sorter:${currentDeck.id}:${currentCard.id}`, 12);
      } else {
        onMistake({
          id: `sorter:${currentDeck.id}:${currentCard.id}`,
          topicId: currentDeck.topicId,
          sourceLabel: `Villám-Szortírozó (${currentDeck.title})`,
          prompt: `${currentCard.prompt}${currentCard.subtext ? ` (${currentCard.subtext})` : ""}`,
          options: currentDeck.buckets.map((b) => b.label),
          correctAnswer: correctBucket?.label ?? "",
          explanation: currentCard.explanation,
        });
      }
    },
    [currentDeck, currentCard, chosenBucketId, deckFinished, onCorrect, onMistake]
  );

  const handleNextCard = useCallback(() => {
    if (!currentDeck || !chosenBucketId) return;
    if (cardIdx + 1 >= currentDeck.cards.length) {
      setDeckFinished(true);
      onCorrect(`deck:${currentDeck.id}`, 25);
    } else {
      setCardIdx((i) => i + 1);
      setChosenBucketId(null);
    }
  }, [currentDeck, chosenBucketId, cardIdx, onCorrect]);

  // Keyboard 1..4 to pick bucket, Space/Enter for next card (no animation delay per Emil Kowalski rule!)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (document.querySelector("dialog[open]")) return;

      if (!chosenBucketId && currentDeck && !deckFinished) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentDeck.buckets.length) {
          e.preventDefault();
          handlePickBucket(currentDeck.buckets[num - 1].id);
        }
      } else if (chosenBucketId && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        handleNextCard();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [chosenBucketId, currentDeck, deckFinished, handlePickBucket, handleNextCard]);

  if (!currentDeck) return null;

  return (
    <div className="space-y-4">
      {/* Deck Selector */}
      <div
        className="rounded-2xl border p-3.5"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            Válassz kártyapaklit ({filteredDecks.length} pakli)
          </span>
          <span className="hidden sm:inline">Billentyű: 1–{currentDeck.buckets.length} választás, Space = tovább</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {filteredDecks.map((deck) => {
            const active = deck.id === currentDeck.id;
            const done = masteredIds.includes(`deck:${deck.id}`);
            return (
              <button
                key={deck.id}
                type="button"
                onClick={() => selectDeck(deck.id)}
                className="pressable inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold sm:text-sm"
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
                {done && <CheckCircle2 className="h-3.5 w-3.5" style={{ color: active ? "#fff" : "var(--emerald)" }} />}
                <span>{deck.title}</span>
                <span className="opacity-75">({deck.cards.length})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Arena */}
      <div
        className="rounded-2xl border p-4 sm:p-6"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        {/* Pre-Deck Concise Study Primer */}
        <TaskPrimerBox primer={taskPrimers[currentDeck.id]} />

        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
            {currentDeck.description}
          </p>
          <span
            className="shrink-0 rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
            style={{ background: "var(--bg-elevated)" }}
          >
            {deckFinished ? currentDeck.cards.length : cardIdx + 1} / {currentDeck.cards.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div
          className="mb-5 h-2 w-full overflow-hidden rounded-full"
          style={{ background: "var(--bg-elevated)" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${
                ((deckFinished ? currentDeck.cards.length : cardIdx + (chosenBucketId ? 1 : 0)) /
                  currentDeck.cards.length) *
                100
              }%`,
              background: "var(--accent)",
              transition: "width 180ms var(--ease-out)",
            }}
          />
        </div>

        {deckFinished ? (
          <div className="py-6 text-center">
            <div
              className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{ background: "var(--emerald-soft)", color: "var(--emerald)" }}
            >
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold sm:text-xl">
              Pakli teljesítve: {deckHits} / {currentDeck.cards.length} hibátlan elsőre!
            </h3>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              Ami nem ment elsőre, automatikusan bekerült a Hibadarálóba.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => selectDeck(currentDeck.id)}
                className="pressable inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <RotateCcw className="h-4 w-4" />
                Pakli újrakezdése
              </button>
              {filteredDecks.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredDecks.findIndex((d) => d.id === currentDeck.id);
                    const next = filteredDecks[(idx + 1) % filteredDecks.length];
                    selectDeck(next.id);
                  }}
                  className="pressable inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                  style={{ background: "var(--accent)" }}
                >
                  Következő pakli →
                </button>
              )}
            </div>
          </div>
        ) : (
          currentCard && (
            <>
              {/* Center Card */}
              <div
                className="rounded-2xl border p-5 text-center sm:p-7"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                }}
              >
                {currentCard.isOriginalSlide && (
                  <span
                    className="mb-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                  >
                    <Sparkles className="h-3 w-3" />
                    Előadás-példa
                  </span>
                )}
                <h3 className="text-base font-bold sm:text-xl">{currentCard.prompt}</h3>
                {currentCard.subtext && (
                  <p className="mt-1.5 text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                    {currentCard.subtext}
                  </p>
                )}
              </div>

              {/* Buckets */}
              <div
                className={`mt-4 grid gap-2.5 ${
                  currentDeck.buckets.length === 2
                    ? "sm:grid-cols-2"
                    : currentDeck.buckets.length === 3
                      ? "sm:grid-cols-3"
                      : "sm:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {currentDeck.buckets.map((bucket, idx) => {
                  const isChosen = chosenBucketId === bucket.id;
                  const isCorrect = bucket.id === currentCard.correctBucketId;

                  let bg = "var(--bg-elevated)";
                  let border = "var(--border-subtle)";
                  let textCol = "var(--text-primary)";

                  if (chosenBucketId) {
                    if (isCorrect) {
                      bg = "var(--emerald-soft)";
                      border = "var(--emerald)";
                      textCol = "var(--emerald)";
                    } else if (isChosen && !isCorrect) {
                      bg = "var(--rose-soft)";
                      border = "var(--rose)";
                      textCol = "var(--rose)";
                    }
                  }

                  return (
                    <button
                      key={bucket.id}
                      type="button"
                      disabled={Boolean(chosenBucketId)}
                      onClick={() => handlePickBucket(bucket.id)}
                      className="pressable hover-lift flex flex-col justify-between rounded-xl border p-3.5 text-left"
                      style={{ background: bg, borderColor: border, color: textCol }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold sm:text-base">{bucket.label}</span>
                        <kbd
                          className="rounded border px-1.5 py-0.5 font-mono text-[11px]"
                          style={{ borderColor: border }}
                        >
                          {idx + 1}
                        </kbd>
                      </div>
                      <span
                        className="mt-1 text-xs opacity-80"
                        style={{ color: chosenBucketId ? textCol : "var(--text-muted)" }}
                      >
                        {bucket.shortHint}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation + Next */}
              {chosenBucketId && (
                <div
                  className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center"
                  style={{
                    background:
                      chosenBucketId === currentCard.correctBucketId
                        ? "var(--emerald-soft)"
                        : "var(--rose-soft)",
                    borderColor:
                      chosenBucketId === currentCard.correctBucketId
                        ? "var(--emerald)"
                        : "var(--rose)",
                  }}
                >
                  <p className="text-xs sm:text-sm">
                    <strong>
                      {chosenBucketId === currentCard.correctBucketId
                        ? "✓ Pontos! "
                        : "✗ Figyelj a csapdára! "}
                    </strong>
                    {currentCard.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="pressable shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-white sm:text-sm"
                    style={{ background: "var(--accent)" }}
                  >
                    Következő kártya (Space) →
                  </button>
                </div>
              )}
            </>
          )
        )}
      </div>
    </div>
  );
}
