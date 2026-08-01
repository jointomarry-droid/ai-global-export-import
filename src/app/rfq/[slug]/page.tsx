export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, TrendingUp, Clock, Building2, ArrowLeft, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata, breadcrumbSchema, renderJsonLd } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const rfq = await prisma.rfq.findUnique({ where: { slug }, include: { category: true, country: true } });
  if (!rfq) return {};
  return buildMetadata({
    title: rfq.title,
    description: `${rfq.title} — Buying request from ${rfq.country.name}. Quantity: ${rfq.quantity ?? "Negotiable"}, target price ${rfq.targetPrice ?? "negotiable"}. Submit your quotation on AIGlobal.`,
    path: `/rfq/${rfq.slug}`,
    keywords: [rfq.category.name, rfq.country.name, "RFQ"],
  });
}

export default async function RfqDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const rfq = await prisma.rfq.findUnique({
    where: { slug },
    include: {
      category: true,
      country: true,
      quotes: { include: { supplier: true }, orderBy: { price: "asc" } },
    },
  });
  if (!rfq) notFound();

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "RFQs", url: "/rfq" },
        { name: rfq.title, url: `/rfq/${rfq.slug}` },
      ])) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RFQs & Buying Requests", href: "/rfq" }, { label: rfq.title }]} />

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="danger">RFQ</Badge>
            <Badge>{rfq.category.name}</Badge>
            <span className="badge-slate">{rfq.country.flag} {rfq.country.name}</span>
            <Badge variant="success">Open</Badge>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">{rfq.title}</h1>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: FileText, label: "Quantity", value: rfq.quantity ? rfq.quantity.toLocaleString() : "Negotiable" },
              { icon: TrendingUp, label: "Target Price", value: rfq.targetPrice ?? "Negotiable" },
              { icon: Clock, label: "Closing", value: rfq.deadline ?? "Open" },
              { icon: Building2, label: "Buyer", value: rfq.company ?? "Private buyer" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-4 text-center">
                <Icon className="mx-auto mb-2 h-5 w-5 text-brand-600 dark:text-brand-400" />
                <p className="text-sm font-bold text-slate-900 dark:text-white">{value}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="mb-3 font-bold text-slate-900 dark:text-white">Requirements</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{rfq.requirements || rfq.description}</p>
            {rfq.description && (
              <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{rfq.description}</p>
            )}
          </div>

          {rfq.quotes.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 font-bold text-slate-900 dark:text-white">Submitted Quotes ({rfq.quotes.length})</h2>
              <div className="space-y-3">
                {rfq.quotes.map((quote) => (
                  <div key={quote.id} className="card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link href={`/suppliers/${quote.supplier.slug}`} className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
                        {quote.supplier.name}
                      </Link>
                      <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                        ${quote.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {quote.delivery && <span className="badge-slate">{quote.delivery}</span>}
                      {quote.terms && <span className="badge-slate">{quote.terms}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Link href="/rfq" className="btn-ghost mt-8 !px-0">
            <ArrowLeft className="h-4 w-4" /> Back to all RFQs
          </Link>
        </div>

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <QuoteForm rfqId={rfq.id} rfqTitle={rfq.title} rfqSlug={rfq.slug} />
          <div className="card mt-4 bg-gradient-to-br from-brand-50 to-trade-50 p-5 dark:from-slate-900 dark:to-slate-900">
            <p className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-brand-600 dark:text-brand-400" /> Pro tip
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Respond within 24 hours for a 3x higher chance of winning this order. Include certifications and delivery timeline in your quote.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
