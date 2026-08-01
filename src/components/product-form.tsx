"use client";

import { useState } from "react";
import { Check, Boxes } from "lucide-react";

export function ProductForm({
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
    priceMin: "",
    priceMax: "",
    currency: "USD",
    unit: "piece",
    moq: "",
    tags: "",
    companyName: "",
    contactEmail: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          priceMin: parseFloat(form.priceMin),
          priceMax: parseFloat(form.priceMax),
          moq: parseInt(form.moq) || 1,
        }),
      });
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
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Product Submitted!</h2>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          Our team will review your listing shortly. Once approved, your product will be visible to buyers worldwide.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-5 p-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label">Product Title *</label>
        <input required value={form.title} onChange={update("title")} placeholder="e.g. Premium Basmati Rice 1121" className="input" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Description *</label>
        <textarea required rows={4} value={form.description} onChange={update("description")} placeholder="Describe your product, materials, features, packaging…" className="input resize-none" />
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
        <label className="label">Min Price (FOB) *</label>
        <input required type="number" min="0" step="0.01" value={form.priceMin} onChange={update("priceMin")} className="input" placeholder="e.g. 950" />
      </div>
      <div>
        <label className="label">Max Price (FOB) *</label>
        <input required type="number" min="0" step="0.01" value={form.priceMax} onChange={update("priceMax")} className="input" placeholder="e.g. 1250" />
      </div>
      <div>
        <label className="label">Currency</label>
        <select value={form.currency} onChange={update("currency")} className="select">
          {["USD", "EUR", "GBP", "CNY", "INR", "JPY"].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">Unit</label>
        <select value={form.unit} onChange={update("unit")} className="select">
          {["piece", "pair", "set", "box", "kg", "MT", "m2", "liter", "carton"].map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label">MOQ (Minimum Order Quantity) *</label>
        <input required type="number" min="1" value={form.moq} onChange={update("moq")} className="input" placeholder="e.g. 500" />
      </div>
      <div>
        <label className="label">Tags (comma separated)</label>
        <input value={form.tags} onChange={update("tags")} placeholder="e.g. Premium, Long Grain" className="input" />
      </div>
      <div>
        <label className="label">Company Name *</label>
        <input required value={form.companyName} onChange={update("companyName")} className="input" placeholder="Your company" />
      </div>
      <div>
        <label className="label">Contact Email *</label>
        <input required type="email" value={form.contactEmail} onChange={update("contactEmail")} className="input" placeholder="you@company.com" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full !py-3">
          <Boxes className="h-4 w-4" /> {status === "loading" ? "Submitting…" : "List Product"}
        </button>
      </div>
    </form>
  );
}
