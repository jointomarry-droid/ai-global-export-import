import type { Metadata } from "next";

export const SITE = {
  name: "AIGlobal Export & Import",
  title: "AIGlobal Export & Import | Global B2B Trade Platform",
  description:
    "The enterprise B2B platform connecting exporters, importers, manufacturers, suppliers and buyers worldwide. Discover verified products, post RFQs, compare quotes, and grow your global trade with AI-powered search.",
  url: "https://aiglobal-export-import.com",
  locale: "en_US",
  twitter: "@AIGlobalTrade",
  keywords: [
    "global trade",
    "B2B platform",
    "export import",
    "suppliers",
    "manufacturers",
    "buying requests",
    "RFQ",
    "international trade",
    "wholesale",
    "sourcing",
    "incoterms",
    "logistics",
  ],
};

interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  type?: string;
  publishedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
  image,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = title === SITE.title ? title : `${title} | ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    keywords: [...SITE.keywords, ...keywords],
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: type as "website" | "article" | "profile",
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    metadataBase: new URL(SITE.url),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.png`,
    description: SITE.description,
    sameAs: ["https://twitter.com/AIGlobalTrade"],
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@aiglobal-export-import.com",
      contactType: "customer service",
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function productSchema(p: {
  title: string;
  description: string;
  slug: string;
  priceMin: number;
  priceMax: number;
  currency: string;
  rating?: number;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.description,
    url: `${SITE.url}/products/${p.slug}`,
    ...(p.image ? { image: [p.image] } : {}),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: p.currency,
      lowPrice: p.priceMin,
      highPrice: p.priceMax,
      availability: "https://schema.org/InStock",
    },
    ...(p.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: p.rating,
            bestRating: 5,
            reviewCount: 120,
          },
        }
      : {}),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(p: {
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  published: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    url: `${SITE.url}/knowledge/${p.slug}`,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: SITE.name },
    datePublished: p.published,
    mainEntityOfPage: `${SITE.url}/knowledge/${p.slug}`,
  };
}

export function renderJsonLd(data: object | object[]): string {
  const arr = Array.isArray(data) ? data : [data];
  return arr
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`)
    .join("");
}
