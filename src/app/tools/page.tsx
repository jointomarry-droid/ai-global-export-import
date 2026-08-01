import Link from "next/link";
import { Calculator, Bot, SearchCheck, ArrowRight, FileSearch, LineChart } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";

export const metadata = buildMetadata({
  title: "AI Trade Tools",
  description: "AI-powered tools for global traders: smart search assistant, 24 trade calculators and an SEO analyzer for your product pages.",
  path: "/tools",
  keywords: ["AI tools", "trade calculators", "SEO tools", "search assistant"],
});

export default function ToolsPage() {
  const tools = [
    {
      icon: Bot,
      title: "AI Search Assistant",
      desc: "Ask in natural language. Get intelligent product matches with price, country and MOQ filters applied automatically.",
      href: "/tools/ai-search",
      cta: "Launch Assistant",
      accent: "from-brand-600 to-trade-500",
    },
    {
      icon: Calculator,
      title: "24 Trade Calculators",
      desc: "Landed cost, CIF/FOB, freight, customs duty, currency, MOQ break-even, margin, EMI and unit converters.",
      href: "/tools/calculators",
      cta: "Open Calculator Suite",
      accent: "from-accent-500 to-orange-500",
    },
    {
      icon: SearchCheck,
      title: "AI SEO Analyzer",
      desc: "Audit any product page URL for SEO-readiness: titles, meta descriptions, schema markup and AdSense guidelines.",
      href: "/tools/seo",
      cta: "Analyze a URL",
      accent: "from-violet-500 to-fuchsia-500",
    },
  ];

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools" }]} />

      <div className="mb-10 text-center">
        <h1 className="section-title">AI Tools for Global Trade</h1>
        <p className="section-subtitle mx-auto max-w-2xl">
          Built to make international trade faster, cheaper and smarter — free for all registered members.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {tools.map(({ icon: Icon, title, desc, href, cta, accent }) => (
          <Link key={href} href={href} className="card-hover group flex flex-col p-6">
            <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`}>
              <Icon className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 flex-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 dark:text-brand-400 transition-all">
              {cta} <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <LineChart className="mb-3 h-6 w-6 text-brand-600 dark:text-brand-400" />
          <h3 className="font-bold text-slate-900 dark:text-white">Coming Soon</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tariff database by HS code, Incoterms optimizer, and AI freight price forecasting are in the works for 2026.
          </p>
        </div>
        <div className="card p-6">
          <FileSearch className="mb-3 h-6 w-6 text-brand-600 dark:text-brand-400" />
          <h3 className="font-bold text-slate-900 dark:text-white">Free & Unlimited</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            All core tools are free for members. No hidden fees, no credit card required.
          </p>
        </div>
      </div>
    </div>
  );
}
