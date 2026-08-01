"use client";

import { useState } from "react";
import { Globe2, LogIn, UserPlus, Eye, EyeOff } from "lucide-react";

export function AuthCard({
  mode,
  onSwitch,
  onSubmit,
  error,
}: {
  mode: "login" | "register";
  onSwitch: (mode: "login" | "register") => void;
  onSubmit: (values: Record<string, string>) => void;
  error?: string;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ role: "buyer" });

  const update = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  return (
    <div className="card p-6 sm:p-8">
      <div className="mb-6 flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            onClick={() => onSwitch(m)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition-colors ${
              mode === m ? "bg-white text-brand-700 shadow-sm dark:bg-slate-900 dark:text-brand-300" : "text-slate-500"
            }`}
          >
            {m === "login" ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            {m === "login" ? "Sign In" : "Register"}
          </button>
        ))}
      </div>

      <h1 className="text-xl font-bold text-slate-900 dark:text-white">
        {mode === "login" ? "Welcome back" : "Create your free account"}
      </h1>
      <p className="mb-6 mt-1 text-sm text-slate-500 dark:text-slate-400">
        {mode === "login" ? "Sign in to manage your trade activities." : "Join 2M+ businesses trading worldwide."}
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(values);
        }}
        className="space-y-4"
      >
        {mode === "register" && (
          <>
            <div>
              <label className="label">Full Name *</label>
              <input required value={values.name ?? ""} onChange={update("name")} className="input" placeholder="Jane Smith" />
            </div>
            <div>
              <label className="label">Company</label>
              <input value={values.company ?? ""} onChange={update("company")} className="input" placeholder="Your company" />
            </div>
            <div>
              <label className="label">I am a *</label>
              <select value={values.role} onChange={update("role")} className="select">
                <option value="buyer">Buyer / Importer</option>
                <option value="supplier">Supplier / Exporter</option>
                <option value="trader">Trading Company</option>
                <option value="logistics">Logistics Provider</option>
              </select>
            </div>
          </>
        )}

        <div>
          <label className="label">Email *</label>
          <input required type="email" value={values.email ?? ""} onChange={update("email")} className="input" placeholder="you@company.com" />
        </div>
        <div>
          <label className="label">Password *</label>
          <div className="relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              value={values.password ?? ""}
              onChange={update("password")}
              className="input pr-10"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-label="Toggle password">
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {mode === "register" && (
          <div>
            <label className="label">Confirm Password *</label>
            <input required type="password" value={values.confirm ?? ""} onChange={update("confirm")} className="input" placeholder="••••••••" />
          </div>
        )}

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">{error}</p>}

        <button type="submit" className="btn-primary w-full !py-3">
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <div className="mt-6 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        OR CONTINUE WITH
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="btn-outline">
          <Globe2 className="h-4 w-4" /> Google
        </button>
        <button className="btn-outline">
          <Globe2 className="h-4 w-4" /> LinkedIn
        </button>
      </div>
    </div>
  );
}
