"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  if (pathname === "/design-directions") return null;

  function toggleTheme() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("yato-notes-theme", nextTheme);
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={theme === "dark"}
      suppressHydrationWarning
      className="fixed bottom-4 right-4 z-40 rotate-[-1deg] border-2 border-[var(--line)] bg-[var(--card)] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[var(--ink)] shadow-[3px_3px_0_var(--shadow)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)] active:translate-y-0 sm:bottom-6 sm:right-6"
    >
      {theme === "dark" ? "☼ Light paper" : "● Dark ink"}
    </button>
  );
}
