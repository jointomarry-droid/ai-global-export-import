export const dynamic = "force-dynamic";

import Link from "next/link";
import { Globe2, Users, Banknote, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Country Directory",
  description: "Explore global sourcing destinations: country profiles, trade strengths, population, currency and supplier networks for international importers and exporters.",
  path: "/countries",
  keywords: ["country directory", "sourcing countries", "global trade"],
});

export default async function CountriesPage() {
  const countries = await prisma.country.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { suppliers: true, products: true } } },
  });

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Countries" }]} />

      <div className="mb-8 max-w-2xl">
        <h1 className="section-title">Global Country Directory</h1>
        <p className="section-subtitle">
          Sourcing intelligence for {countries.length} major trade partners — market size, currency and active supplier networks.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((c) => (
          <Link key={c.id} href={`/countries/${c.code.toLowerCase()}`} className="card-hover group p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-3xl">{c.flag}</span>
              <ArrowRight className="h-5 w-5 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-brand-500" />
            </div>
            <h2 className="font-bold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">{c.name}</h2>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{c.region}</p>
            <p className="mt-3 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{c.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="badge-slate"><Users className="h-3 w-3" /> {c.population}</span>
              <span className="badge-slate"><Banknote className="h-3 w-3" /> {c.currency}</span>
              <span className="badge-slate"><Globe2 className="h-3 w-3" /> {c._count.suppliers} suppliers</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
