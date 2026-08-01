export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { buildMetadata, faqSchema, renderJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Incoterms 2026 Guide",
  description: "The complete guide to Incoterms 2026: EXW, FCA, FOB, CIF, DAP, DDP and more. Understand who pays what and who takes risk at every stage of your shipment.",
  path: "/incoterms",
  keywords: ["Incoterms", "EXW", "FOB", "CIF", "DDP", "shipping terms"],
});

const FAQS = [
  { question: "What are Incoterms?", answer: "Incoterms are internationally recognized rules (ICC Incoterms) that define buyer and seller responsibilities for delivery, cost, risk and documentation in trade transactions." },
  { question: "Which Incoterm should I use for a first-time container shipment?", answer: "For containerized cargo, FCA, CIP or DAP are recommended. FOB, CFR and CIF are best for non-containerized break-bulk or charter-party shipments." },
  { question: "What is the difference between DAP and DDP?", answer: "Under DAP the buyer pays import duty and clears customs. Under DDP the seller bears all costs, risks and duties until goods are delivered and import-cleared." },
];

export default async function IncotermsPage() {
  const incoterms = await prisma.incoterm.findMany({ orderBy: { code: "asc" } });

  const any = incoterms.filter((i) => ["EXW", "FCA", "CPT", "CIP", "DAP", "DPU", "DDP"].includes(i.code));
  const sea = incoterms.filter((i) => ["FAS", "FOB", "CFR", "CIF"].includes(i.code));

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(faqSchema(FAQS)) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Incoterms Guide" }]} />

      <div className="mb-10 max-w-3xl">
        <h1 className="section-title">Incoterms 2026: Complete Guide</h1>
        <p className="section-subtitle">
          The 11 Incoterms rules define exactly who arranges transport, who pays, and who carries risk. Use this
          guide with our trade calculators to quote accurately.
        </p>
      </div>

      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Rules for Any Mode of Transport</h2>
      <div className="mb-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {any.map((i) => (
          <div key={i.id} className="card-hover p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-sm font-black text-white">{i.code}</span>
              <span className="badge-slate">{i.category}</span>
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">{i.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{i.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                <p className="font-semibold text-slate-400">Risk</p>
                <p className="font-bold text-slate-800 dark:text-slate-100">{i.risk}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                <p className="font-semibold text-slate-400">Costs</p>
                <p className="font-bold text-slate-800 dark:text-slate-100">{i.cost}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Rules for Sea &amp; Inland Waterway</h2>
      <div className="mb-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {sea.map((i) => (
          <div key={i.id} className="card-hover p-5">
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-trade-600 text-sm font-black text-white">{i.code}</span>
            <h3 className="font-bold text-slate-900 dark:text-white">{i.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{i.description}</p>
            <div className="mt-4 rounded-lg bg-slate-50 p-2.5 text-xs dark:bg-slate-800">
              <p className="font-semibold text-slate-400">Risk: {i.risk}</p>
              <p className="font-bold text-slate-800 dark:text-slate-100">Costs: {i.cost}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="mb-3 font-bold text-slate-900 dark:text-white">Quick decision guide</h3>
        <ul className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-2">
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">EXW</span> — You control everything and take all risk from the factory door.</li>
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">FCA</span> — Best default for containerized shipments; clear at your premises.</li>
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">FOB</span> — Classic for break-bulk; risk transfers on board the vessel.</li>
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">CIF</span> — Seller pays freight + insurance to destination port (sea only).</li>
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">DAP</span> — Seller delivers to your door; you clear customs and pay duty.</li>
          <li className="flex gap-2"><span className="font-black text-brand-600 dark:text-brand-400">DDP</span> — Maximum seller responsibility; full door-to-door, duty paid.</li>
        </ul>
      </div>
    </div>
  );
}
