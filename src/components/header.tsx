"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Globe2,
  Menu,
  X,
  Search,
  ChevronDown,
  Scale,
  User,
  Building2,
  Sparkles,
} from "lucide-react";
import { NAV_ITEMS } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { CurrencySelector } from "@/hooks/use-currency";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const router = useRouter();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/85">
      {/* Top utility bar */}
      <div className="border-b border-slate-200/60 bg-gradient-to-r from-brand-600 via-brand-500 to-trade-600 text-white dark:border-slate-800">
        <div className="container-x flex h-9 items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5" /> Trusted by 120+ countries
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" /> 48,000+ verified suppliers
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/tools/calculators" className="hover:text-accent-200">Calculators</Link>
            <span className="opacity-40">|</span>
            <Link href="/logistics" className="hover:text-accent-200">Logistics</Link>
            <span className="opacity-40">|</span>
            <Link href="/contact" className="hover:text-accent-200">Help</Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container-x flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-trade-500 text-white shadow-md shadow-brand-500/25">
            <Globe2 className="h-6 w-6" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              AIGlobal<span className="text-brand-600 dark:text-brand-400">Trade</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Export & Import Platform
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <div key={item.href} className="relative" onMouseEnter={() => setOpenDropdown(item.href)} onMouseLeave={() => setOpenDropdown(null)}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-brand-300",
                )}
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>
              {item.children && openDropdown === item.href && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="card w-72 overflow-hidden p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-brand-300"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <form onSubmit={submitSearch} className="relative hidden xl:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 2M+ products…"
              className="input w-56 rounded-full py-2 pl-9 pr-4"
            />
          </form>

          <CurrencySelector />
          <ThemeToggle />

          <button
            onClick={() => router.push("/products?sort=price_asc")}
            className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 md:inline-flex"
            title="Compare products"
          >
            <Scale className="h-4 w-4" /> Compare
          </button>

          <Link href="/rfq/new" className="btn-primary hidden !rounded-full md:inline-flex">
            <Sparkles className="h-4 w-4" /> Post RFQ
          </Link>

          <Link href="/auth/login" aria-label="Account" className="btn-outline !rounded-full !p-2.5">
            <User className="h-4 w-4" />
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="btn-ghost !rounded-full !p-2.5 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="container-x space-y-1 py-4">
            <form onSubmit={submitSearch} className="relative mb-3">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, suppliers…"
                className="input rounded-full py-2.5 pl-9 pr-4"
              />
            </form>
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-6 py-2 text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <Link href="/rfq/new" onClick={() => setMobileOpen(false)} className="btn-primary flex-1">
                <Sparkles className="h-4 w-4" /> Post RFQ
              </Link>
              <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="btn-outline flex-1">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
