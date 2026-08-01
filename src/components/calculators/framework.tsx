"use client";

import type { ReactNode } from "react";
import { Calculator, RotateCcw } from "lucide-react";

export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  step = "0.01",
  min = "0",
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  step?: string;
  min?: string;
  suffix?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <input
          type="number"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? "0"}
          className="input pr-12"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="select">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export function ResultRow({ label, value, highlight }: { label: string; value: ReactNode; highlight?: boolean }) {
  return (
    <div className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${highlight ? "bg-brand-50 dark:bg-brand-950/60" : "bg-slate-50 dark:bg-slate-800/50"}`}>
      <span className="text-sm text-slate-600 dark:text-slate-300">{label}</span>
      <span className={`font-bold ${highlight ? "text-brand-700 dark:text-brand-300" : "text-slate-900 dark:text-white"}`}>
        {value}
      </span>
    </div>
  );
}

export function CalcShell({
  icon,
  title,
  description,
  children,
  onReset,
  footer,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
  onReset?: () => void;
  footer?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
              {icon ?? <Calculator className="h-5 w-5" />}
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{description}</p>
            </div>
          </div>
          {onReset && (
            <button onClick={onReset} className="btn-ghost !p-2" title="Reset" aria-label="Reset calculator">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="card grid gap-4 p-5">{children}</div>
        {footer}
      </div>
    </div>
  );
}

export function ResultPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card p-5">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function parseNum(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

export function fmt(n: number, currency?: string): string {
  if (currency) {
    const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", JPY: "¥", CNY: "¥", INR: "₹" };
    const sym = symbols[currency] ?? "$";
    return `${sym}${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  }
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
