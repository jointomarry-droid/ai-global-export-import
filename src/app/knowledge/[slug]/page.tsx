export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buildMetadata, articleSchema, breadcrumbSchema, renderJsonLd } from "@/lib/seo";
import { Breadcrumbs, Badge } from "@/components/ui";
import { parseJsonArray } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/knowledge/${post.slug}`,
    keywords: parseJsonArray<string>(post.tags),
    type: "article",
    publishedTime: post.publishedAt.toISOString(),
  });
}

export default async function KnowledgeArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) notFound();

  const tags = parseJsonArray<string>(post.tags);
  const related = await prisma.blogPost.findMany({
    where: { category: post.category, id: { not: post.id } },
    take: 3,
  });

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd([
        articleSchema({ title: post.title, slug: post.slug, excerpt: post.excerpt, author: post.author, published: post.publishedAt.toISOString() }),
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Knowledge", url: "/knowledge" },
          { name: post.title, url: `/knowledge/${post.slug}` },
        ]),
      ]) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Knowledge Center", href: "/knowledge" }, { label: post.category }]} />

      <article className="mx-auto max-w-3xl">
        <Badge className="mb-4">{post.category}</Badge>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4" /> {post.author}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" /> {post.publishedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {post.readingTime} min read</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="badge-slate"><Tag className="h-3 w-3" /> {t}</span>
          ))}
        </div>

        <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{post.excerpt}</p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{post.content}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            This is a preview excerpt. Full guides are available to registered members. Sign up free to access the complete
            article, downloadable checklists and expert templates.
          </p>
          <Link href="/auth/register" className="btn-primary mt-4">Read Full Guide Free</Link>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link href="/knowledge" className="btn-ghost !px-0"><ArrowLeft className="h-4 w-4" /> All articles</Link>
          <Badge variant="accent">Knowledge Center</Badge>
        </div>
      </article>

      {related.length > 0 && (
        <div className="mx-auto mt-12 max-w-3xl">
          <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Related Articles</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} href={`/knowledge/${r.slug}`} className="card-hover p-4">
                <Badge className="mb-2">{r.category}</Badge>
                <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
