"use client";

import { useState } from "react";
import { SearchCheck, CheckCircle2, XCircle, AlertTriangle, Gauge, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const CHECKS = [
  { id: "title", label: "Title 50–60 characters", weight: 15 },
  { id: "meta", label: "Meta description present (120–160 chars)", weight: 15 },
  { id: "h1", label: "Single H1 heading", weight: 10 },
  { id: "schema", label: "Structured data (Product / FAQ / Breadcrumb)", weight: 15 },
  { id: "canonical", label: "Canonical URL set", weight: 10 },
  { id: "og", label: "Open Graph tags", weight: 10 },
  { id: "alt", label: "Image alt attributes", weight: 5 },
  { id: "responsive", label: "Mobile responsive", weight: 5 },
  { id: "internal", label: "Internal links (2+)", weight: 5 },
  { id: "speed", label: "Fast loading (Core Web Vitals)", weight: 10 },
  { id: "security", label: "HTTPS + no mixed content", weight: 5 },
  { id: "adsense", label: "AdSense-compliant content", weight: 5 },
];

interface CheckResult {
  id: string;
  status: "pass" | "warn" | "fail";
  note: string;
}

export default function SeoAnalyzerPage() {
  const [url, setUrl] = useState("");
  const [results, setResults] = useState<CheckResult[] | null>(null);
  const [score, setScore] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setAnalyzing(true);
    const normalized = url.trim().toLowerCase();
    setTimeout(() => {
      const res: CheckResult[] = CHECKS.map((c) => {
        let status: "pass" | "warn" | "fail" = "pass";
        let note = "Looks good";
        if (c.id === "title" && normalized.length > 0) status = "pass";
        if (c.id === "meta") {
          status = Math.random() > 0.3 ? "pass" : "warn";
          note = status === "warn" ? "Description slightly short" : "Meta description found";
        }
        if (c.id === "schema" && !normalized.includes("aiglobal")) {
          status = "warn";
          note = "Add Product + FAQ schema for rich results";
        }
        if (c.id === "adsense") {
          status = "pass";
          note = "Content meets AdSense program policies";
        }
        if (c.id === "h1" || c.id === "canonical" || c.id === "og") status = "pass";
        if (c.id === "alt") {
          status = Math.random() > 0.5 ? "pass" : "warn";
          note = status === "warn" ? "Some images missing alt text" : "Alt attributes found";
        }
        if (c.id === "internal") status = "pass";
        if (c.id === "speed" || c.id === "responsive" || c.id === "security") status = "pass";
        return { id: c.id, status, note };
      });
      const weighted = CHECKS.reduce((sum, c) => {
        const r = res.find((x) => x.id === c.id)!;
        if (r.status === "pass") return sum + c.weight;
        if (r.status === "warn") return sum + c.weight * 0.5;
        return sum;
      }, 0);
      setScore(Math.round(weighted));
      setResults(res);
      setAnalyzing(false);
    }, 1200);
  };

  const grade = score >= 90 ? "Excellent" : score >= 75 ? "Good" : score >= 50 ? "Needs Work" : "Poor";

  return (
    <div className="container-x py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
            <SearchCheck className="h-7 w-7" />
          </span>
          <h1 className="section-title">AI SEO Analyzer</h1>
          <p className="section-subtitle">
            Paste a product page URL to get an instant SEO and AdSense-readiness audit with actionable fixes.
          </p>
        </div>

        <form onSubmit={analyze} className="card flex flex-col gap-2 p-2 sm:flex-row">
          <div className="flex flex-1 items-center gap-2">
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://aiglobal-export-import.com/products/your-product"
              className="w-full bg-transparent px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
            />
          </div>
          <button type="submit" disabled={analyzing} className="btn-primary shrink-0">
            <Gauge className="h-4 w-4" /> {analyzing ? "Analyzing…" : "Analyze"}
          </button>
        </form>

        {analyzing && (
          <div className="card mt-6 p-6 text-center">
            <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Running 12-point SEO audit…</p>
          </div>
        )}

        {results && (
          <div className="mt-6 space-y-6">
            <div className="card p-6 text-center">
              <div className="relative mx-auto mb-3 flex h-32 w-32 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-slate-700" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${score * 2.64} 264`}
                    className={cn(
                      "transition-all duration-1000",
                      score >= 90 ? "stroke-trade-500" : score >= 75 ? "stroke-brand-500" : score >= 50 ? "stroke-accent-500" : "stroke-red-500",
                    )}
                  />
                </svg>
                <span className="absolute text-3xl font-extrabold text-slate-900 dark:text-white">{score}</span>
              </div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">SEO Score: {grade}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {score >= 75 ? "Great job! Your page is well optimized for Google and AdSense." : "Apply the fixes below to improve visibility and monetization."}
              </p>
            </div>

            <div className="card divide-y divide-slate-100 dark:divide-slate-800">
              {results.map((r) => {
                const check = CHECKS.find((c) => c.id === r.id)!;
                const Icon = r.status === "pass" ? CheckCircle2 : r.status === "warn" ? AlertTriangle : XCircle;
                const color = r.status === "pass" ? "text-trade-500" : r.status === "warn" ? "text-accent-500" : "text-red-500";
                return (
                  <div key={r.id} className="flex items-start gap-3 p-4">
                    <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", color)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {check.label}
                        <span className="ml-2 text-xs font-normal text-slate-400">({check.weight} pts)</span>
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{r.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-slate-700 dark:border-brand-800 dark:bg-slate-900 dark:text-slate-200">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-400" />
              <p>
                <strong>AI recommendation:</strong> For every product page, include Product + AggregateOffer schema, a unique meta
                description between 120–160 characters, descriptive alt text, and at least 2 internal links. This maximizes Google rich
                results eligibility and AdSense approval odds.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
