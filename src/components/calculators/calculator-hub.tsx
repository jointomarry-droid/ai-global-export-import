"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles, Grid2X2 } from "lucide-react";
import { CALCULATORS, CALCULATOR_ICONS, CALC_CATEGORIES, getCalculator } from "./registry";
import { cn } from "@/lib/utils";

export function CalculatorHub({ initialId }: { initialId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeId = searchParams.get("calc") ?? initialId;
  const active = getCalculator(activeId) ?? CALCULATORS[0]!;
  const ActiveComponent = active.component;

  const select = (id: string) => {
    router.push(`/tools/calculators?calc=${id}`, { scroll: false });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-28 lg:h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-1">
        <div className="card p-4">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Grid2X2 className="h-3.5 w-3.5" /> {CALCULATORS.length} Calculators
          </p>
          {CALC_CATEGORIES.map((cat) => (
            <div key={cat} className="mb-3">
              <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">{cat}</p>
              <div className="space-y-0.5">
                {CALCULATORS.filter((c) => c.category === cat).map((c) => {
                  const Icon = CALCULATOR_ICONS[c.id];
                  const isActive = c.id === active.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => select(c.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors",
                        isActive
                          ? "bg-brand-600 text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
                      )}
                    >
                      <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-white" : "text-slate-400")} />
                      <span className="truncate">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Active calculator */}
      <div className="min-w-0">
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-50 to-trade-50 px-4 py-3 text-sm text-slate-600 dark:from-slate-900 dark:to-slate-900 dark:text-slate-300">
          <Sparkles className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
          <span>
            <strong className="text-slate-900 dark:text-white">{active.name}</strong> — {active.description}. Results update live as you type.
          </span>
        </div>
        <ActiveComponent />
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          <strong>AI trade note:</strong> These calculators use industry-standard formulas and live reference rates (updated daily). Always confirm final costs with your freight forwarder and customs broker — every shipment is unique.
        </div>
      </div>
    </div>
  );
}
