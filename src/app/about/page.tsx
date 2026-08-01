import Link from "next/link";
import { Globe2, ShieldCheck, Handshake, LineChart, Target, HeartHandshake } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";

export const metadata = buildMetadata({
  title: "About Us",
  description: "AIGlobal Export & Import is an enterprise B2B trade platform connecting exporters, importers, manufacturers and buyers across 120+ countries.",
  path: "/about",
  keywords: ["about us", "AIGlobal", "B2B platform"],
});

export default function AboutPage() {
  const values = [
    { icon: ShieldCheck, title: "Trust & Verification", desc: "Every verified supplier passes a 12-point audit including license checks, trade records and buyer feedback." },
    { icon: LineChart, title: "Data-Driven Trade", desc: "AI-powered search, live market data and analytics help you make smarter sourcing decisions." },
    { icon: Handshake, title: "Global Connectivity", desc: "One platform bridging buyers and suppliers across 120+ countries and every major trade lane." },
    { icon: HeartHandshake, title: "Fair & Transparent", desc: "Clear pricing, secure payment guidance and honest matchmaking — no dark patterns, ever." },
  ];

  const stats = [
    { icon: Globe2, value: "120+", label: "Countries served" },
    { icon: ShieldCheck, value: "48K+", label: "Verified suppliers" },
    { icon: Target, value: "2.1M+", label: "Products listed" },
    { icon: Handshake, value: "380K+", label: "Deals completed" },
  ];

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <div className="mx-auto max-w-3xl text-center">
        <h1 className="section-title">Connecting the World&apos;s Traders</h1>
        <p className="section-subtitle mx-auto max-w-2xl">
          AIGlobal Export &amp; Import is the enterprise B2B platform where exporters, importers, manufacturers,
          suppliers and logistics providers meet to build global trade — powered by AI.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="card-hover p-6 text-center">
            <Icon className="mx-auto mb-3 h-7 w-7 text-brand-600 dark:text-brand-400" />
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {values.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card-hover flex gap-4 p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-14 bg-gradient-to-br from-brand-700 to-trade-600 p-8 text-center text-white md:p-12">
        <h2 className="text-2xl font-extrabold md:text-3xl">Join the global trade network</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Whether you are sourcing your first product or scaling exports across continents, AIGlobal gives you the tools to trade with confidence.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/auth/register" className="btn-accent">Create Free Account</Link>
          <Link href="/contact" className="btn !bg-white/15 !text-white hover:!bg-white/25">Talk to Us</Link>
        </div>
      </div>
    </div>
  );
}
