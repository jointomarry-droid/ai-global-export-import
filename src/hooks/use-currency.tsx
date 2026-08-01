"use client";

import { useEffect, useState } from "react";
import { SUPPORTED_CURRENCIES, CURRENCIES } from "@/lib/currency";
import { CURRENCY_KEY } from "@/lib/site";

export function useCurrency() {
  const [currency, setCurrencyState] = useState<string>("USD");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe localStorage init
    setMounted(true);
    const stored = localStorage.getItem(CURRENCY_KEY);
    if (stored && SUPPORTED_CURRENCIES.includes(stored)) {
      setCurrencyState(stored);
    }
  }, []);

  const setCurrency = (code: string) => {
    if (!SUPPORTED_CURRENCIES.includes(code)) return;
    setCurrencyState(code);
    if (typeof window !== "undefined") {
      localStorage.setItem(CURRENCY_KEY, code);
      window.dispatchEvent(new CustomEvent("currency-change", { detail: code }));
    }
  };

  return { currency: mounted ? currency : "USD", setCurrency };
}

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe mount flag
  useEffect(() => setMounted(true), []);

  return (
    <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
      <span className="hidden xl:inline">Currency:</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        aria-label="Select currency"
      >
        {SUPPORTED_CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {mounted ? CURRENCIES[code]?.symbol : ""} {code}
          </option>
        ))}
      </select>
    </label>
  );
}
