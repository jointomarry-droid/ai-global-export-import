export const dynamic = "force-dynamic";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";
import { RfqForm } from "@/components/rfq-form";

export const metadata = buildMetadata({
  title: "Post a Buying Request / RFQ",
  description:
    "Post a free RFQ or buying request and receive quotations from verified suppliers worldwide within 24 hours.",
  path: "/rfq/new",
  keywords: ["post RFQ", "buying request", "get quotes"],
});

export default async function NewRfqPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  const countries = await prisma.country.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "RFQs", href: "/rfq" }, { label: "Post Request" }]} />

      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
            <Sparkles className="h-7 w-7" />
          </span>
          <h1 className="section-title">Post a Buying Request</h1>
          <p className="section-subtitle">
            Free to post. Verified suppliers respond with quotes, usually within 24 hours.
          </p>
        </div>
        <RfqForm categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))} countries={countries.map((c) => ({ id: c.id, name: c.name, flag: c.flag ?? "" }))} />
        <p className="mt-6 text-center text-xs text-slate-400">
          By posting you agree to our{" "}
          <Link href="#" className="text-brand-600 hover:underline dark:text-brand-400">Terms of Service</Link>.
          Looking to sell instead?{" "}
          <Link href="/products/new" className="text-brand-600 hover:underline dark:text-brand-400">Post your product</Link>.
        </p>
      </div>
    </div>
  );
}
