export const dynamic = "force-dynamic";

import Link from "next/link";
import { FileText, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";
import { RfqSearch } from "@/components/rfq-search";

export const metadata = buildMetadata({
  title: "Buying Requests & RFQs",
  description:
    "Browse live buying requests and RFQs from global buyers. Suppliers can view requirements, submit quotes and win new business.",
  path: "/rfq",
  keywords: ["RFQ", "buying requests", "tenders", "sourcing requests", "quotes"],
});

interface PageProps {
  searchParams: Promise<{ q?: string; category?: string; status?: string }>;
}

export default async function RfqPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = (params.q ?? "").trim().toLowerCase();
  const categoryId = params.category ?? "";

  const [rfqs, categories] = await Promise.all([
    prisma.rfq.findMany({
      include: { category: true, country: true, _count: { select: { quotes: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  const filtered = rfqs.filter((r) => {
    if (categoryId && r.categoryId !== categoryId) return false;
    if (q && !`${r.title} ${r.description} ${r.company}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RFQs & Buying Requests" }]} />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">Buying Requests &amp; RFQs</h1>
          <p className="section-subtitle">
            {filtered.length} open sourcing requests from global buyers ready for supplier quotes.
          </p>
        </div>
        <Link href="/rfq/new" className="btn-primary">
          <Sparkles className="h-4 w-4" /> Post Your Request
        </Link>
      </div>

      <RfqSearch categories={categories.map((c) => ({ slug: c.slug, name: c.name }))} current={{ q: params.q ?? "", category: categoryId }} />

      <div className="mt-8 space-y-4">
        {filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <FileText className="mx-auto mb-3 h-10 w-10 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-slate-900 dark:text-white">No RFQs match your filters</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try different keywords or browse all requests.</p>
          </div>
        ) : (
          filtered.map((rfq) => (
            <div key={rfq.id} className="card-hover p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="danger">RFQ</Badge>
                    <Badge>{rfq.category.name}</Badge>
                    <span className="badge-slate">{rfq.country.flag} {rfq.country.name}</span>
                    <span className="badge-success">{rfq._count.quotes} quote{rfq._count.quotes !== 1 ? "s" : ""}</span>
                  </div>
                  <Link href={`/rfq/${rfq.slug}`}>
                    <h2 className="text-lg font-bold text-slate-900 transition-colors hover:text-brand-600 dark:text-white dark:hover:text-brand-400">
                      {rfq.title}
                    </h2>
                  </Link>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{rfq.description}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" /> Qty: {rfq.quantity ? rfq.quantity.toLocaleString() : "Negotiable"}
                    </span>
                    {rfq.targetPrice && (
                      <span className="inline-flex items-center gap-1 font-semibold text-trade-600 dark:text-trade-400">
                        <TrendingUp className="h-3.5 w-3.5" /> Target: {rfq.targetPrice}
                      </span>
                    )}
                    {rfq.deadline && <span>Closes: {rfq.deadline}</span>}
                    {rfq.company && <span className="text-slate-400">{rfq.company}</span>}
                  </div>
                </div>
                <div className="shrink-0">
                  <Link href={`/rfq/${rfq.slug}`} className="btn-outline">
                    View Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
