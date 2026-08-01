import Link from "next/link";
import { TrendingUp, BarChart3, Newspaper, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Market Insights",
  description: "Trade statistics, commodity trends and market intelligence for global importers and exporters.",
  path: "/insights",
  keywords: ["market insights", "trade data", "commodity trends"],
});

const NEWS = [
  { title: "Global container rates ease 8% as capacity returns", cat: "Freight", tag: "Sea", trend: "+4.2%" },
  { title: "Solar component demand up 23% in emerging markets", cat: "Renewables", tag: "Demand", trend: "+23%" },
  { title: "EU updates import duties on steel products", cat: "Tariffs", tag: "Policy", trend: "Changed" },
  { title: "India's textile exports hit record $44B", cat: "Textiles", tag: "Exports", trend: "+18%" },
];

export default function InsightsPage() {
  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Market Insights" }]} />

      <div className="mb-10 max-w-3xl">
        <h1 className="section-title">Market Insights</h1>
        <p className="section-subtitle">
          Daily trade intelligence: freight rates, commodity moves, tariffs and sourcing trends analyzed for traders like you.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card-hover p-5 md:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <BarChart3 className="h-5 w-5 text-brand-600 dark:text-brand-400" /> Freight Rate Index
            </h2>
            <Badge variant="success">Updated today</Badge>
          </div>
          <div className="flex h-48 items-end gap-2">
            {[42, 55, 48, 62, 58, 70, 65, 78, 74, 85, 80, 92, 88, 96].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-600 to-trade-400 transition-all hover:opacity-80" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-xs text-slate-400">
            <span>W1</span><span>W4</span><span>W8</span><span>W12</span><span>W16</span><span>W20</span><span>Now</span>
          </div>
        </div>

        <div className="card-hover p-5">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <TrendingUp className="h-5 w-5 text-trade-500" /> Commodity Snapshot
          </h2>
          <div className="space-y-3">
            {[
              { name: "Crude Oil", price: "$78.40", change: "+0.6%" },
              { name: "Copper", price: "$4.21/lb", change: "+1.2%" },
              { name: "Soybeans", price: "$11.05/bu", change: "-0.4%" },
              { name: "Aluminum", price: "$2,310/MT", change: "+0.8%" },
            ].map((c) => (
              <div key={c.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{c.name}</span>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{c.price}</p>
                  <p className={`text-xs ${c.change.startsWith("+") ? "text-trade-500" : "text-red-500"}`}>{c.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <Newspaper className="h-5 w-5 text-brand-600 dark:text-brand-400" /> Latest Trade Headlines
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {NEWS.map((n) => (
            <div key={n.title} className="card-hover p-5">
              <div className="mb-2 flex items-center gap-2">
                <Badge>{n.cat}</Badge>
                <span className="badge-accent">{n.trend}</span>
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{n.title}</h3>
              <Link href="/insights" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400">
                Read analysis <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
