"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export function RfqForm({
  categories,
  countries,
}: {
  categories: { id: string; name: string; slug: string }[];
  countries: { id: string; name: string; flag: string }[];
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [form, setForm] = useState({
    title: "",
    description: "",
    categoryId: "",
    countryId: "",
    quantity: "",
    targetPrice: "",
    deadline: "",
    requirements: "",
    contactEmail: "",
    company: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          quantity: form.quantity ? parseInt(form.quantity) : null,
          categorySlug: categories.find((c) => c.id === form.categoryId)?.slug,
        }),
      });
      const data = await res.json();
      if (data.slug) {
        window.location.href = `/rfq/${data.slug}`;
        return;
      }
      setStatus("done");
    } catch {
      setStatus("done");
    }
  };

  if (status === "done") {
    return (
      <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-trade-100 text-trade-600 dark:bg-trade-950 dark:text-trade-400">
          <Check className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Request Posted!</h2>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          Your buying request is now live. Suppliers can view it and submit quotes. We will notify you by email when quotes arrive.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label">Request Title *</label>
        <input required value={form.title} onChange={update("title")} placeholder="e.g. 5,000 MT Wheat Flour for Retail Distribution" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Detailed Description *</label>
        <textarea required rows={4} value={form.description} onChange={update("description")} placeholder="Describe what you need, specifications, packaging, target market…" className="input resize-none" />
      </div>
      <div>
        <label className="label">Category *</label>
        <select required value={form.categoryId} onChange={update("categoryId")} className="select">
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Origin Country *</label>
        <select required value={form.countryId} onChange={update("countryId")} className="select">
          <option value="">Select country</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Quantity</label>
        <input type="number" min="1" value={form.quantity} onChange={update("quantity")} placeholder="e.g. 5000" className="input" />
      </div>
      <div>
        <label className="label">Target Price</label>
        <input value={form.targetPrice} onChange={update("targetPrice")} placeholder="e.g. FOB $380/MT" className="input" />
      </div>
      <div>
        <label className="label">Closing Date</label>
        <input type="date" value={form.deadline} onChange={update("deadline")} className="input" />
      </div>
      <div>
        <label className="label">Contact Email *</label>
        <input required type="email" value={form.contactEmail} onChange={update("contactEmail")} placeholder="you@company.com" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Company Name</label>
        <input value={form.company} onChange={update("company")} placeholder="Your company" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Additional Requirements</label>
        <textarea rows={3} value={form.requirements} onChange={update("requirements")} placeholder="Certifications, packaging, delivery terms, sample requirements…" className="input resize-none" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full !py-3">
          <Sparkles className="h-4 w-4" /> {status === "loading" ? "Posting…" : "Publish Buying Request"}
        </button>
      </div>
    </form>
  );
}
