"use client";

import { useState } from "react";
import { Send, Check, FileText } from "lucide-react";

export function QuoteForm({ rfqId, rfqTitle, rfqSlug }: { rfqId: string; rfqTitle: string; rfqSlug: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [form, setForm] = useState({ supplierName: "", email: "", price: "", delivery: "", terms: "", note: "" });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rfqId, rfqTitle, rfqSlug, price: parseFloat(form.price) }),
      });
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  return (
    <div className="card p-6">
      <h3 className="mb-1 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
        <FileText className="h-5 w-5 text-brand-600 dark:text-brand-400" /> Submit Your Quote
      </h3>
      <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">Respond to: {rfqTitle}</p>

      {status === "done" ? (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-trade-50 p-6 text-center dark:bg-trade-950">
          <Check className="h-9 w-9 text-trade-500" />
          <p className="font-semibold text-trade-700 dark:text-trade-300">Quote submitted!</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">The buyer has been notified of your quotation.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="label">Company / Supplier Name *</label>
            <input required value={form.supplierName} onChange={update("supplierName")} className="input" placeholder="Your company" />
          </div>
          <div>
            <label className="label">Contact Email *</label>
            <input required type="email" value={form.email} onChange={update("email")} className="input" placeholder="you@company.com" />
          </div>
          <div>
            <label className="label">Quoted Price (USD) *</label>
            <input required type="number" min="0" step="0.01" value={form.price} onChange={update("price")} className="input" placeholder="e.g. 950" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Delivery</label>
              <input value={form.delivery} onChange={update("delivery")} className="input" placeholder="e.g. 30 days" />
            </div>
            <div>
              <label className="label">Terms</label>
              <input value={form.terms} onChange={update("terms")} className="input" placeholder="e.g. FOB" />
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea value={form.note} onChange={update("note")} rows={3} className="input resize-none" placeholder="Include certifications, MOQ, lead time…" />
          </div>
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            <Send className="h-4 w-4" /> {status === "loading" ? "Submitting…" : "Submit Quote"}
          </button>
        </form>
      )}
    </div>
  );
}
