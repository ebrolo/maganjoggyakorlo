"use client";

import { useId, useMemo, useState } from "react";
import { AlertTriangle, Check, Eye, Gamepad2, RotateCcw, Table2 } from "lucide-react";
import type { CompanyFormKey, ComparisonRow } from "@/data/types";
import type { MistakeItem } from "@/hooks/useStudyProgress";

interface CompanyMatrixGameProps {
  rows: ComparisonRow[];
  onCorrect: (id: string, xp?: number) => void;
  onMistake: (item?: MistakeItem) => void;
}

const COMPANY_COLS: { key: CompanyFormKey; label: string; badge: string }[] = [
  { key: "kkt", label: "Kkt.", badge: "Személyegyesítő" },
  { key: "bt", label: "Bt.", badge: "Személyegyesítő" },
  { key: "kft", label: "Kft.", badge: "Hibrid / Tőke" },
  { key: "zrt", label: "Zrt.", badge: "Tőkeegyesítő" },
  { key: "nyrt", label: "Nyrt.", badge: "Tőzsdei Tőke" },
];

export function CompanyMatrixGame({ rows, onCorrect, onMistake }: CompanyMatrixGameProps) {
  const captionId = useId();
  const [mode, setMode] = useState<"quiz" | "study">("quiz");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [blankRate, setBlankRate] = useState<number>(0.45);
  const [seed, setSeed] = useState<number>(1);

  // Selected blank cell for picker
  const [activeCellKey, setActiveCellKey] = useState<string | null>(null);
  const [solvedCells, setSolvedCells] = useState<Record<string, boolean>>({});
  const [wrongFlashKey, setWrongFlashKey] = useState<string | null>(null);

  const visibleRows = useMemo(() => {
    if (categoryFilter === "all") return rows;
    return rows.filter((r) => r.category === categoryFilter);
  }, [rows, categoryFilter]);

  // Deterministic pseudo-random blank cells per seed + blankRate
  const blankCellSet = useMemo(() => {
    const set = new Set<string>();
    rows.forEach((row, rIdx) => {
      COMPANY_COLS.forEach((col, cIdx) => {
        const hash = ((rIdx + 1) * 31 + (cIdx + 3) * 17 + seed * 13) % 100;
        if (hash < blankRate * 100) {
          set.add(`${row.id}:${col.key}`);
        }
      });
    });
    return set;
  }, [rows, blankRate, seed]);

  // Options for currently selected blank cell (correct answer + 3 smart distractors from same row or neighboring rows)
  const pickerOptions = useMemo(() => {
    if (!activeCellKey) return [];
    const [rowId, colKey] = activeCellKey.split(":") as [string, CompanyFormKey];
    const targetRow = rows.find((r) => r.id === rowId);
    if (!targetRow) return [];

    const correctText = targetRow.quizValues[colKey];
    const pool = new Set<string>();

    // First take distinct values from the same row (e.g. Kkt vs Kft vs Nyrt for the same aspect!)
    COMPANY_COLS.forEach((c) => {
      const val = targetRow.quizValues[c.key];
      if (val !== correctText) pool.add(val);
    });

    // Pad from other rows in same category if needed
    rows
      .filter((r) => r.category === targetRow.category && r.id !== targetRow.id)
      .forEach((r) => {
        COMPANY_COLS.forEach((c) => {
          if (pool.size < 6 && r.quizValues[c.key] !== correctText) {
            pool.add(r.quizValues[c.key]);
          }
        });
      });

    // Pad from any row if still < 3 distractors
    rows.forEach((r) => {
      COMPANY_COLS.forEach((c) => {
        if (pool.size < 3 && r.quizValues[c.key] !== correctText) {
          pool.add(r.quizValues[c.key]);
        }
      });
    });

    const distractors = Array.from(pool).slice(0, 3);
    const all = [correctText, ...distractors];
    // Deterministic shuffle
    return all.sort((a, b) => a.localeCompare(b, "hu"));
  }, [activeCellKey, rows]);

  const handleChooseOption = (chosen: string) => {
    if (!activeCellKey) return;
    const [rowId, colKey] = activeCellKey.split(":") as [string, CompanyFormKey];
    const row = rows.find((r) => r.id === rowId);
    const colMeta = COMPANY_COLS.find((c) => c.key === colKey);
    if (!row || !colMeta) return;

    const correct = row.quizValues[colKey];
    if (chosen === correct) {
      setSolvedCells((prev) => ({ ...prev, [activeCellKey]: true }));
      setActiveCellKey(null);
      onCorrect(`matrix:${activeCellKey}`, 12);
    } else {
      setWrongFlashKey(activeCellKey);
      setTimeout(() => setWrongFlashKey(null), 500);
      onMistake({
        id: `matrix:${activeCellKey}`,
        topicId: colKey === "kkt" || colKey === "bt" ? "kkt-bt" : "kft-rt",
        sourceLabel: `Társasági Mátrix (${colMeta.label} – ${row.aspect})`,
        prompt: `${colMeta.label} esetén mi a szabály erre: „${row.aspect}”?`,
        options: pickerOptions,
        correctAnswer: correct,
        explanation: `${colMeta.label} — ${row.aspect}: ${row.values[colKey]}${
          row.trapNote ? ` (Csapda: ${row.trapNote})` : ""
        }`,
      });
    }
  };

  const resetBoard = (newRate?: number) => {
    if (typeof newRate === "number") setBlankRate(newRate);
    setSeed((s) => s + 1);
    setSolvedCells({});
    setActiveCellKey(null);
  };

  const totalVisibleBlanks = useMemo(() => {
    let count = 0;
    visibleRows.forEach((r) => {
      COMPANY_COLS.forEach((c) => {
        if (blankCellSet.has(`${r.id}:${c.key}`)) count++;
      });
    });
    return count;
  }, [visibleRows, blankCellSet]);

  const solvedVisibleBlanks = useMemo(() => {
    let count = 0;
    visibleRows.forEach((r) => {
      COMPANY_COLS.forEach((c) => {
        const k = `${r.id}:${c.key}`;
        if (blankCellSet.has(k) && solvedCells[k]) count++;
      });
    });
    return count;
  }, [visibleRows, blankCellSet, solvedCells]);

  const activeCellInfo = useMemo(() => {
    if (!activeCellKey) return null;
    const [rowId, colKey] = activeCellKey.split(":") as [string, CompanyFormKey];
    const row = rows.find((r) => r.id === rowId);
    const col = COMPANY_COLS.find((c) => c.key === colKey);
    return row && col ? { row, col } : null;
  }, [activeCellKey, rows]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("quiz")}
            className="pressable inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: mode === "quiz" ? "var(--accent)" : "var(--bg-elevated)",
              color: mode === "quiz" ? "#fff" : "var(--text-primary)",
              borderColor: mode === "quiz" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <Gamepad2 className="h-4 w-4" />
            Játék mód ({solvedVisibleBlanks}/{totalVisibleBlanks} cella kész)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("study");
              setActiveCellKey(null);
            }}
            className="pressable inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold sm:text-sm"
            style={{
              background: mode === "study" ? "var(--accent)" : "var(--bg-elevated)",
              color: mode === "study" ? "#fff" : "var(--text-primary)",
              borderColor: mode === "study" ? "var(--accent)" : "var(--border-subtle)",
            }}
          >
            <Eye className="h-4 w-4" />
            Teljes összehasonlító táblázat
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === "quiz" && (
            <>
              {[
                { label: "Könnyű (35%)", rate: 0.35 },
                { label: "ZH-szint (60%)", rate: 0.6 },
                { label: "Vaktérkép (100%)", rate: 1 },
              ].map((lvl) => (
                <button
                  key={lvl.rate}
                  type="button"
                  onClick={() => resetBoard(lvl.rate)}
                  className="pressable rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
                  style={{
                    background: blankRate === lvl.rate ? "var(--accent-soft)" : "var(--bg-elevated)",
                    borderColor: blankRate === lvl.rate ? "var(--accent)" : "var(--border-subtle)",
                    color: blankRate === lvl.rate ? "var(--accent-text)" : "var(--text-secondary)",
                  }}
                >
                  {lvl.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => resetBoard()}
                aria-label="Új cellák keverése"
                className="pressable inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Újrakeverés
              </button>
            </>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {[
          { id: "all", label: "Összes szempont" },
          { id: "alapitas", label: "Alapítás & Tagok" },
          { id: "felelosseg", label: "Felelősség" },
          { id: "toke", label: "Tőke & Apport" },
          { id: "tagsag", label: "Átruházás & Kilépés" },
          { id: "szervezet", label: "Szervezet & VTV" },
        ].map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className="pressable shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold"
              style={{
                background: active ? "var(--accent)" : "var(--bg-surface)",
                color: active ? "#fff" : "var(--text-secondary)",
                borderColor: active ? "var(--accent)" : "var(--border-subtle)",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Active Tile Picker Bar when a blank cell is clicked */}
      {mode === "quiz" && activeCellInfo && (
        <div
          className="rounded-2xl border p-4 shadow-lg"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--accent)",
          }}
        >
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="text-xs font-bold sm:text-sm">
              🎯 Válaszd ki a helyes elemet:{" "}
              <span style={{ color: "var(--accent-text)" }}>
                {activeCellInfo.col.label} — {activeCellInfo.row.aspect}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveCellKey(null)}
              className="text-xs underline"
              style={{ color: "var(--text-muted)" }}
            >
              Mégse
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {pickerOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleChooseOption(opt)}
                className="pressable hover-lift rounded-xl border p-3 text-left text-xs font-semibold sm:text-sm"
                style={{
                  background: "var(--bg-elevated)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Responsive Semantic Table (modern-web-guidance: responsive-table) */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="matrix-table-wrapper"
        data-lenis-prevent
      >
        <table className="matrix-table text-left text-xs sm:text-sm">
          <caption id={captionId} className="sr-only">
            Gazdasági társaságok összehasonlító mátrixa (Kkt., Bt., Kft., Zrt., Nyrt.)
          </caption>
          <thead>
            <tr style={{ background: "var(--bg-elevated)" }}>
              <th
                scope="col"
                className="border-b border-r p-3 font-bold"
                style={{ borderColor: "var(--border-subtle)", minWidth: "170px" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Table2 className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  Szempont (11–12. ea)
                </span>
              </th>
              {COMPANY_COLS.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="border-b p-3 font-bold"
                  style={{ borderColor: "var(--border-subtle)", minWidth: "155px" }}
                >
                  <div className="text-sm font-extrabold">{col.label}</div>
                  <div className="text-[11px] font-normal" style={{ color: "var(--text-muted)" }}>
                    {col.badge}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id}>
                <th
                  scope="row"
                  className="border-b border-r p-3 align-top font-bold"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div>{row.aspect}</div>
                  {mode === "study" && row.trapNote && (
                    <div
                      className="mt-1.5 inline-flex items-start gap-1 rounded-md px-2 py-1 text-[11px] font-medium leading-tight"
                      style={{ background: "var(--amber-soft)", color: "var(--amber)" }}
                    >
                      <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                      <span>{row.trapNote}</span>
                    </div>
                  )}
                </th>

                {COMPANY_COLS.map((col) => {
                  const cellKey = `${row.id}:${col.key}`;
                  const isBlank = mode === "quiz" && blankCellSet.has(cellKey);
                  const isSolved = Boolean(solvedCells[cellKey]);
                  const isSelected = activeCellKey === cellKey;
                  const isWrongFlash = wrongFlashKey === cellKey;

                  return (
                    <td
                      key={col.key}
                      data-col-label={`${col.label}:`}
                      className="border-b p-2.5 align-top"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      {!isBlank ? (
                        <span className="leading-snug">
                          {mode === "study" ? row.values[col.key] : row.quizValues[col.key]}
                        </span>
                      ) : isSolved ? (
                        <div
                          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-semibold"
                          style={{
                            background: "var(--emerald-soft)",
                            borderColor: "var(--emerald)",
                            color: "var(--emerald)",
                          }}
                        >
                          <Check className="h-3.5 w-3.5 shrink-0" />
                          <span>{row.quizValues[col.key]}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveCellKey(cellKey)}
                          className="pressable w-full rounded-xl border border-dashed px-3 py-2 text-center text-xs font-bold"
                          style={{
                            background: isWrongFlash
                              ? "var(--rose-soft)"
                              : isSelected
                                ? "var(--accent-soft)"
                                : "var(--bg-elevated)",
                            borderColor: isWrongFlash
                              ? "var(--rose)"
                              : isSelected
                                ? "var(--accent)"
                                : "var(--border-strong)",
                            color: isWrongFlash
                              ? "var(--rose)"
                              : isSelected
                                ? "var(--accent-text)"
                                : "var(--text-muted)",
                          }}
                        >
                          {isSelected ? "Válassz fent ↑" : "? Kattints ide"}
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
