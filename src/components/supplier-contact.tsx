"use client";

import { useState } from "react";
import { Mail, Phone, Send, Check, MessageSquare } from "lucide-react";

interface SupplierContactProps {
  supplier: {
    name: string;
    email: string | null;
    phone: string | null;
    website: string | null;
    slug: string;
  };
}

export function SupplierContact({ supplier }: SupplierContactProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/contact-supplier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, supplierSlug: supplier.slug, supplierName: supplier.name }),
      });
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  return (
    <div className="card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
        <MessageSquare className="h-4 w-4 text-brand-600 dark:text-brand-400" /> Contact Supplier
      </h3>

      {status === "done" ? (
        <div className="flex flex-col items-center gap-2 rounded-xl bg-trade-50 p-5 text-center dark:bg-trade-950">
          <Check className="h-8 w-8 text-trade-500" />
          <p className="text-sm font-semibold text-trade-700 dark:text-trade-300">Message sent!</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">The supplier will get back to you shortly.</p>
        </div>
      ) : showForm ? (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="label">Your Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Full name" />
          </div>
          <div>
            <label className="label">Email *</label>
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" placeholder="you@company.com" />
          </div>
          <div>
            <label className="label">Message *</label>
            <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input resize-none" placeholder="Your requirements and quantity…" />
          </div>
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            <Send className="h-4 w-4" /> {status === "loading" ? "Sending…" : "Send Message"}
          </button>
        </form>
      ) : (
        <div className="space-y-3">
          {supplier.email && (
            <a href={`mailto:${supplier.email}`} className="flex items-center gap-2.5 rounded-lg border border-slate-200 p-3 text-sm text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:text-slate-200">
              <Mail className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <span className="truncate">{supplier.email}</span>
            </a>
          )}
          {supplier.phone && (
            <a href={`tel:${supplier.phone}`} className="flex items-center gap-2.5 rounded-lg border border-slate-200 p-3 text-sm text-slate-700 hover:border-brand-400 dark:border-slate-700 dark:text-slate-200">
              <Phone className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              {supplier.phone}
            </a>
          )}
          <button onClick={() => setShowForm(true)} className="btn-primary w-full">
            <MessageSquare className="h-4 w-4" /> Send Private Inquiry
          </button>
          <p className="text-center text-xs text-slate-400">
            Your details are only shared with this supplier.
          </p>
        </div>
      )}
    </div>
  );
}
