"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertTriangle, BookOpen, Hash, Search, X } from "lucide-react";
import type { CheatCard, TopicId, TopicMeta } from "@/data/types";

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
  initialTopic: TopicId | "all";
  cheatCards: CheatCard[];
  topicsMeta: TopicMeta[];
}

export function CheatSheetModal({
  open,
  onClose,
  initialTopic,
  cheatCards,
  topicsMeta,
}: CheatSheetModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [selectedTopic, setSelectedTopic] = useState<TopicId | "all">(initialTopic);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) {
      setSelectedTopic(initialTopic);
    }
  }, [open, initialTopic]);

  // Open / close native modal dialog cleanly
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without declarative closedby="any" support (modern-web-guidance: light-dismiss-a-dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    let handleBackdropClick: ((event: MouseEvent) => void) | null = null;
    if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          dialog.close();
        }
      };
      dialog.addEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (handleBackdropClick) {
        dialog.removeEventListener("click", handleBackdropClick);
      }
    };
  }, [onClose]);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cheatCards.filter((card) => {
      if (selectedTopic !== "all" && card.topicId !== selectedTopic) return false;
      if (!q) return true;
      const hay = [
        card.title,
        card.oneLiner,
        ...card.zhTraps,
        ...card.mustKnowNumbers.map((n) => `${n.label} ${n.value}`),
        ...card.sections.flatMap((s) => [s.heading, ...s.bullets]),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [cheatCards, selectedTopic, query]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      data-lenis-prevent
      className="m-auto w-[min(96vw,960px)] max-h-[88dvh] rounded-2xl p-0 shadow-2xl outline-none"
    >
      <div className="flex max-h-[88dvh] flex-col">
        {/* Sticky Header */}
        <div
          className="sticky top-0 z-10 flex flex-col gap-3 border-b p-4 sm:p-5"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ background: "var(--accent-soft)", color: "var(--accent)" }}
              >
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <h2 id={titleId} className="text-base font-bold sm:text-lg">
                  Villám-Puska &amp; ZH-Csapdák
                </h2>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Nulla rizsa — csak a vizsgán kérdezett szabályok, kivételek és számok (Esc vagy kattintás kívülre bezár)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Puska bezárása"
              className="pressable inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
              style={{
                borderColor: "var(--border-subtle)",
                background: "var(--bg-elevated)",
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: "var(--text-muted)" }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Keresés fogalomra (pl. apport, kültag, 3 millió, gondnokság, f.a.)..."
                className="w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                }}
              />
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              className="pressable shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold"
              style={{
                background: selectedTopic === "all" ? "var(--accent)" : "var(--bg-elevated)",
                color: selectedTopic === "all" ? "#fff" : "var(--text-secondary)",
                borderColor: selectedTopic === "all" ? "var(--accent)" : "var(--border-subtle)",
              }}
            >
              Összes ({cheatCards.length})
            </button>
            {topicsMeta.map((t) => {
              const active = selectedTopic === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopic(t.id)}
                  className="pressable shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                  style={{
                    background: active ? "var(--accent)" : "var(--bg-elevated)",
                    color: active ? "#fff" : "var(--text-secondary)",
                    borderColor: active ? "var(--accent)" : "var(--border-subtle)",
                  }}
                >
                  {t.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="space-y-5 overflow-y-auto p-4 sm:p-6">
          {filteredCards.length === 0 ? (
            <p className="py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>
              Nincs találat erre a keresésre. Próbálj rövidebb kulcsszót!
            </p>
          ) : (
            filteredCards.map((card) => (
              <article
                key={card.topicId}
                className="rounded-2xl border p-4 sm:p-5"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div className="mb-3 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
                  <h3 className="text-base font-bold sm:text-lg">{card.title}</h3>
                  <p className="mt-0.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {card.oneLiner}
                  </p>
                </div>

                {/* Key Numbers */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {card.mustKnowNumbers.map((num, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <Hash className="h-3 w-3" style={{ color: "var(--accent)" }} />
                      <span style={{ color: "var(--text-secondary)" }}>{num.label}:</span>
                      <strong className="font-mono font-bold">{num.value}</strong>
                    </span>
                  ))}
                </div>

                {/* Sections Grid */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {card.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-xl border p-3.5"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <h4
                        className="mb-2 text-xs font-bold uppercase tracking-wider"
                        style={{ color: "var(--accent-text)" }}
                      >
                        {sec.heading}
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex gap-2 leading-snug">
                            <span style={{ color: "var(--accent)" }}>•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* ZH Traps */}
                <div
                  className="mt-3.5 rounded-xl border p-3.5"
                  style={{
                    background: "var(--amber-soft)",
                    borderColor: "var(--amber)",
                  }}
                >
                  <div
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                    style={{ color: "var(--amber)" }}
                  >
                    <AlertTriangle className="h-4 w-4" />
                    Klasszikus ZH-Csapdák (Dr. Törő Emese)
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {card.zhTraps.map((trap, tIdx) => (
                      <li key={tIdx} className="flex gap-2 leading-snug">
                        <span className="font-bold" style={{ color: "var(--amber)" }}>
                          !
                        </span>
                        <span>{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
