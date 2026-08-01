import Link from "next/link";
import { Calculator as CalculatorIcon, ArrowRight, Sparkles } from "lucide-react";
import { buildMetadata, faqSchema, renderJsonLd } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";
import { CALCULATORS, CALC_CATEGORIES } from "@/components/calculators/registry";
import { CalculatorHub } from "@/components/calculators/calculator-hub";

export const metadata = buildMetadata({
  title: "AI Trade Calculators",
  description:
    "24 free trade calculators: landed cost, CIF/FOB, freight, customs duty, currency conversion, MOQ, profit margin, EMI and unit converters. Built for global importers and exporters.",
  path: "/tools/calculators",
  keywords: ["trade calculator", "landed cost", "CIF FOB calculator", "freight calculator", "duty calculator"],
});

const FAQS = [
  { question: "How is landed cost calculated?", answer: "Landed cost = product price + freight + insurance + customs duty + taxes + port handling + inland delivery. Use our Landed Cost calculator to model any scenario." },
  { question: "What is the difference between FOB and CIF?", answer: "FOB transfers risk when goods are loaded on the vessel; the buyer pays freight. CIF means the seller pays cost, insurance and freight to the destination port." },
  { question: "What is MOQ and how do I set it?", answer: "MOQ (Minimum Order Quantity) is the smallest order a supplier accepts. Our MOQ & Break-Even calculator finds the quantity where fixed costs are recovered." },
];

export default async function CalculatorsPage({
  searchParams,
}: {
  searchParams: Promise<{ calc?: string }>;
}) {
  const { calc } = await searchParams;
  const initial = calc && CALCULATORS.some((c) => c.id === calc) ? calc : "landed-cost";

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(faqSchema(FAQS)) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Calculators" }]} />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="accent" className="mb-3"><Sparkles className="h-3 w-3" /> AI Tool Suite</Badge>
          <h1 className="section-title">Trade Calculators</h1>
          <p className="section-subtitle">
            {CALCULATORS.length} calculators covering every stage of the trade lifecycle — free, instant, accurate.
          </p>
        </div>
        <Link href="/tools/ai-search" className="btn-outline">
          AI Search Assistant <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <CalculatorHub initialId={initial} />

      {/* Category cards */}
      <div className="mt-14">
        <h2 className="mb-5 text-lg font-bold text-slate-900 dark:text-white">Browse by Category</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CALC_CATEGORIES.map((cat) => {
            const items = CALCULATORS.filter((c) => c.category === cat);
            return (
              <Link key={cat} href={`/tools/calculators?calc=${items[0]?.id}`} className="card-hover p-4">
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <CalculatorIcon className="h-4 w-4" />
                </div>
                <p className="font-bold text-slate-900 dark:text-white">{cat}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{items.length} calculators</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
