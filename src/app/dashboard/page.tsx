"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, FileText, Scale, Bookmark, MessageSquare, Settings, LogOut,
  Building2, ShieldCheck,
} from "lucide-react";
import { useSaved } from "@/hooks/use-compare";
import { useCompare } from "@/hooks/use-compare";
import { cn } from "@/lib/utils";

interface User {
  name: string;
  email: string;
  role: string;
  company?: string;
}

const NAV = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: FileText, label: "My RFQs" },
  { icon: Scale, label: "Compare List" },
  { icon: Bookmark, label: "Saved Items" },
  { icon: MessageSquare, label: "Inquiries" },
  { icon: Settings, label: "Settings" },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const { saved } = useSaved();
  const { compareList } = useCompare();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("agi-user");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe session restore
      if (stored) setUser(JSON.parse(stored));
    } catch {
      /* ignore */
    }
  }, []);

  if (!user) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-semibold text-slate-900 dark:text-white">You need to sign in first</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Sign in to access your trade dashboard.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/auth/login" className="btn-primary">Sign In</Link>
          <Link href="/auth/register" className="btn-outline">Create Account</Link>
        </div>
      </div>
    );
  }

  const stats = [
    { icon: FileText, label: "Active RFQs", value: "3", accent: "from-brand-500 to-brand-600" },
    { icon: Scale, label: "Products Comparing", value: String(compareList.length), accent: "from-trade-500 to-trade-600" },
    { icon: Bookmark, label: "Saved Products", value: String(saved.products.length), accent: "from-accent-500 to-orange-500" },
    { icon: Building2, label: "Saved Suppliers", value: String(saved.suppliers.length), accent: "from-violet-500 to-fuchsia-500" },
  ];

  return (
    <div className="container-x py-8">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="card h-fit p-3 lg:sticky lg:top-28">
          <div className="mb-4 flex items-center gap-3 border-b border-slate-200 p-3 dark:border-slate-700">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-trade-500 text-base font-bold text-white">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
          </div>
          <nav className="space-y-1">
            {NAV.map(({ icon: Icon, label, active }) => (
              <a
                key={label}
                href="#"
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                )}
              >
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
          </nav>
          <div className="mt-4 space-y-1 border-t border-slate-200 pt-3 dark:border-slate-700">
            <Link href="/auth/login" className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50">
              <LogOut className="h-4 w-4" /> Sign Out
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="section-title !text-2xl">Welcome back, {user.name.split(" ")[0]}</h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Here is what is happening with your trade activities today.
              </p>
            </div>
            <Link href="/rfq/new" className="btn-primary">Post New RFQ</Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map(({ icon: Icon, label, value, accent }) => (
              <div key={label} className="card-hover p-4">
                <div className={cn("mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white", accent)}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent RFQs */}
            <div className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <FileText className="h-4 w-4 text-brand-600 dark:text-brand-400" /> My Recent RFQs
                </h2>
                <Link href="/rfq" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">View all</Link>
              </div>
              <div className="space-y-3">
                {[
                  { title: "Solar Panel 550W - 20,000 Pieces", status: "2 quotes", time: "2d ago" },
                  { title: "5,000 MT Wheat Flour", status: "4 quotes", time: "5d ago" },
                  { title: "500,000 Disposable Masks", status: "Open", time: "1w ago" },
                ].map((r) => (
                  <Link key={r.title} href="/rfq" className="flex items-center justify-between rounded-lg bg-slate-50 p-3 transition-colors hover:bg-brand-50 dark:bg-slate-800 dark:hover:bg-slate-700">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{r.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{r.time}</p>
                    </div>
                    <span className="badge-success shrink-0">{r.status}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Saved products */}
            <div className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <Bookmark className="h-4 w-4 text-accent-500" /> Saved Products
                </h2>
                <Link href="/products" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">Discover</Link>
              </div>
              {saved.products.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  No saved products yet. Tap the bookmark icon on any product to save it here.
                </div>
              ) : (
                <div className="space-y-2">
                  {saved.products.map((id) => (
                    <p key={id} className="truncate rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {id}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Verification status */}
          <div className="card flex flex-wrap items-center justify-between gap-4 bg-gradient-to-br from-brand-50 to-trade-50 p-5 dark:from-slate-900 dark:to-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-trade-600 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Supplier Verification</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Submit your business documents to get the verified badge.</p>
              </div>
            </div>
            <button className="btn-primary">Start Verification</button>
          </div>
        </div>
      </div>
    </div>
  );
}
