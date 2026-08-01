"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe mount flag
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  const toggle = () => setTheme(isDark ? "light" : "dark");

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border transition-colors duration-300",
        "border-slate-300 bg-slate-100 hover:border-brand-400",
        "dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500",
      )}
    >
      {/* Two-tone track labels */}
      <span
        className={cn(
          "pointer-events-none absolute left-2.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-opacity",
          isDark ? "text-slate-400 opacity-100" : "text-slate-400 opacity-100",
        )}
      >
        <Sun className="h-3.5 w-3.5 text-accent-500" />
        <span className="hidden sm:inline">{isDark ? "Light" : "Light"}</span>
      </span>
      <span
        className={cn(
          "pointer-events-none absolute right-2.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
          "text-slate-400",
        )}
      >
        <Moon className="h-3.5 w-3.5 text-brand-300" />
        <span className="hidden sm:inline">Dark</span>
      </span>

      {/* Sliding knob with sun/moon icon */}
      <span
        className={cn(
          "relative z-10 inline-block h-7 w-7 transform rounded-full shadow-md transition-transform duration-300 ease-in-out",
          "bg-gradient-to-br from-amber-300 to-orange-500",
          "dark:from-indigo-400 dark:to-slate-600",
          isDark ? "translate-x-[calc(100%+1.25rem)]" : "translate-x-1.5",
        )}
      >
        {mounted ? (
          isDark ? (
            <Moon className="absolute inset-0 m-auto h-4 w-4 text-slate-100 transition-opacity duration-300" />
          ) : (
            <Sun className="absolute inset-0 m-auto h-4 w-4 text-white transition-opacity duration-300" />
          )
        ) : null}
      </span>
    </button>
  );
}
