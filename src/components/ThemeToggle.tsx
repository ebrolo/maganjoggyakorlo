"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [renderedDark, setRenderedDark] = useState<boolean>(false);

  useEffect(() => {
    const sync = () => {
      const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
      const stored = meta?.content ?? "light dark";
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (stored === "dark") setRenderedDark(true);
      else if (stored === "light") setRenderedDark(false);
      else setRenderedDark(systemDark);
    };

    sync();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleScheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
    if (!meta) return;

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const targetDark = !renderedDark;
    const targetScheme = targetDark ? "dark" : "light";

    // Per modern-web-guidance (dark-mode-toggle): if target matches current system preference, remove stored override
    try {
      if (targetDark === systemDark) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", targetScheme);
        meta.content = targetScheme;
      }
    } catch {
      meta.content = targetScheme;
    }

    setRenderedDark(targetDark);
  };

  return (
    <button
      type="button"
      onClick={toggleScheme}
      aria-label={renderedDark ? "Váltás világos témára" : "Váltás sötét témára"}
      className="pressable inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold"
      style={{
        background: "var(--bg-elevated)",
        borderColor: "var(--border-subtle)",
        color: "var(--text-primary)",
      }}
    >
      {renderedDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="hidden sm:inline">{renderedDark ? "Világos" : "Sötét"}</span>
    </button>
  );
}
