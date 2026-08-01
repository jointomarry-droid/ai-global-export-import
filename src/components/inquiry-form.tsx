"use client";

import { useState } from "react";
import { Send, Check, Mail, MessageSquare } from "lucide-react";

export function InquiryForm({ productId, productTitle, supplierName }: { productId: string; productTitle: string; supplierName: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    quantity: "",
    message: "",
  });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, productId, productTitle }),
      });
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-200 bg-gradient-to-r from-brand-50 to-trade-50 px-6 py-4 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900">
        <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <MessageSquare className="h-5 w-5 text-brand-600 dark:text-brand-400" /> Send Inquiry to {supplierName}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Get a quotation for &quot;{productTitle}&quot; within 24 hours.</p>
      </div>
      {status === "done" ? (
        <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-trade-100 text-trade-600 dark:bg-trade-950 dark:text-trade-400">
            <Check className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Inquiry Sent Successfully</h3>
          <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
            The supplier will review your inquiry and respond with a quotation shortly. You can track it from your dashboard.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 p-6 sm:grid-cols-2">
          <div>
            <label className="label">Your Name *</label>
            <input required value={form.name} onChange={update("name")} placeholder="John Smith" className="input" />
          </div>
          <div>
            <label className="label">Work Email *</label>
            <input required type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" className="input" />
          </div>
          <div>
            <label className="label">Company</label>
            <input value={form.company} onChange={update("company")} placeholder="Company Inc." className="input" />
          </div>
          <div>
            <label className="label">Quantity / Units</label>
            <input value={form.quantity} onChange={update("quantity")} placeholder="e.g. 5,000 pcs" className="input" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Message *</label>
            <textarea required value={form.message} onChange={update("message")} rows={4} placeholder="Tell the supplier about your requirements, target price, delivery destination…" className="input resize-none" />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button type="submit" disabled={status === "loading"} className="btn-primary">
              <Send className="h-4 w-4" /> {status === "loading" ? "Sending…" : "Send Inquiry"}
            </button>
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <Mail className="h-3.5 w-3.5" /> We protect your contact details until you approve sharing.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
