"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "General Inquiry", message: "" });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: `[${form.subject}]\n${form.message}` }),
      });
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  if (status === "done") {
    return (
      <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-trade-100 text-trade-600 dark:bg-trade-950 dark:text-trade-400">
          <Check className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Message Sent!</h2>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          Thank you for reaching out. Our team will respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2">
      <div>
        <label className="label">Full Name *</label>
        <input required value={form.name} onChange={update("name")} className="input" placeholder="Jane Doe" />
      </div>
      <div>
        <label className="label">Work Email *</label>
        <input required type="email" value={form.email} onChange={update("email")} className="input" placeholder="you@company.com" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Subject</label>
        <select value={form.subject} onChange={update("subject")} className="select">
          {["General Inquiry", "Sales", "Supplier Support", "Buyer Support", "Partnerships", "Press & Media"].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label">Message *</label>
        <textarea required rows={5} value={form.message} onChange={update("message")} className="input resize-none" placeholder="How can we help?" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full !py-3">
          <Send className="h-4 w-4" /> {status === "loading" ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
