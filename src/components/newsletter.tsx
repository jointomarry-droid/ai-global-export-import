"use client";

import { useState } from "react";
import { Send, Check, Mail } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setStatus("loading");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  return (
    <section className="border-y border-slate-200 bg-gradient-to-br from-brand-50 via-white to-trade-50 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
      <div className="container-x flex flex-col items-center gap-6 py-14 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Trade Insights Newsletter</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Get weekly market trends, sourcing tips, and new supplier alerts. No spam, ever.
            </p>
          </div>
        </div>
        {status === "done" ? (
          <div className="badge-success !px-4 !py-3 text-sm">
            <Check className="h-4 w-4" /> Subscribed! Welcome aboard.
          </div>
        ) : (
          <form onSubmit={submit} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="input"
            />
            <button type="submit" disabled={status === "loading"} className="btn-primary shrink-0">
              <Send className="h-4 w-4" />
              {status === "loading" ? "Subscribing…" : "Subscribe"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
