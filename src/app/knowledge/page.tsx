export const dynamic = "force-dynamic";

import Link from "next/link";
import { BookOpen, FileText, ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Knowledge Center",
  description: "Expert guides on Incoterms, sourcing, payments, shipping and market intelligence for international importers and exporters.",
  path: "/knowledge",
  keywords: ["trade guides", "export import knowledge", "sourcing tips"],
});

export default async function KnowledgePage() {
  const posts = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } });
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Knowledge Center" }]} />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title">Knowledge Center</h1>
          <p className="section-subtitle">Learn the ins and outs of international trade — from first inquiry to final delivery.</p>
        </div>
        <span className="badge-primary !px-3 !py-1.5"><BookOpen className="h-3.5 w-3.5" /> {posts.length} articles</span>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Badge key={cat} className="!px-3 !py-1.5">{cat}</Badge>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/knowledge/${post.slug}`} className="card-hover group overflow-hidden">
            <div className="flex h-32 items-center justify-center bg-gradient-to-br from-brand-600 to-trade-500">
              <FileText className="h-12 w-12 text-white/80" />
            </div>
            <div className="p-5">
              <div className="mb-2 flex items-center justify-between">
                <Badge>{post.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3 w-3" /> {post.readingTime} min
                </span>
              </div>
              <h2 className="line-clamp-2 font-bold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm text-slate-500 dark:text-slate-400">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-400">{post.author}</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 dark:text-brand-400 transition-all">
                  Read <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
