"use client";

import { useEffect, useState } from "react";
import { BookOpenCheck, Eye, EyeOff } from "lucide-react";
import type { TaskPrimer } from "@/data/taskPrimers";

interface TaskPrimerBoxProps {
  primer?: TaskPrimer;
}

const PRIMER_PREF_KEY = "gazd-maganjog-primer-open-v1";

export function TaskPrimerBox({ primer }: TaskPrimerBoxProps) {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PRIMER_PREF_KEY);
      if (saved === "closed") setIsOpen(false);
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleOpen = () => {
    const next = !isOpen;
    setIsOpen(next);
    try {
      localStorage.setItem(PRIMER_PREF_KEY, next ? "open" : "closed");
    } catch {
      // Ignore storage error
    }
  };

  if (!primer) return null;

  return (
    <div
      className="mb-4 rounded-xl border p-3.5 sm:p-4"
      style={{
        background: "var(--accent-soft)",
        borderColor: "var(--accent)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
            style={{ color: "var(--accent-text)" }}
          >
            <BookOpenCheck className="h-4 w-4 shrink-0" />
            Tananyag Gyorstalpaló: {primer.heading}
          </span>
          <span
            className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {primer.lectureTag}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleOpen}
          className="pressable inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-secondary)",
          }}
        >
          {isOpen ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>Elrejtés (Vizsgamód)</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>Gyorstalpaló mutatása</span>
            </>
          )}
        </button>
      </div>

      {isOpen && (
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {primer.bullets.map((b, idx) => (
            <li
              key={idx}
              className="rounded-lg border p-2.5 text-xs leading-snug sm:text-[13px]"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <strong style={{ color: "var(--accent-text)" }}>• {b.label}: </strong>
              <span>{b.rule}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
