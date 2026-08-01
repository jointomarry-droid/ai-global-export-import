export const dynamic = "force-dynamic";

import Link from "next/link";
import {
  Search,
  Sparkles,
  Globe2,
  ShieldCheck,
  Handshake,
  Truck,
  Calculator,
  ArrowRight,
  Star,
  FileText,
  TrendingUp,
  Package,
  Building2,
  Scale,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseJsonArray, ProductDetail, SupplierDetail } from "@/lib/data";
import { buildMetadata, faqSchema, renderJsonLd } from "@/lib/seo";
import { ProductCard, SupplierCard } from "@/components/cards";
import { Section, SectionHeader, Badge } from "@/components/ui";
import { CategoryIcon } from "@/components/category-icon";
import { HeroSearch } from "@/components/hero-search";
import { Counter } from "@/components/counter";

export const metadata = buildMetadata({
  title: "AIGlobal Export & Import | Global B2B Trade Platform",
  description:
    "The enterprise B2B platform connecting exporters, importers, manufacturers, suppliers and buyers in 120+ countries. Discover verified products, post RFQs, compare quotes and grow your global trade with AI-powered tools.",
  path: "/",
});

const CATEGORY_ICONS: Record<string, string> = {
  "agriculture-food": "Wheat",
  "apparel-textiles": "Shirt",
  "automobiles-parts": "Car",
  "beauty-personal-care": "Sparkles",
  "building-construction": "Building2",
  "chemicals": "FlaskConical",
  "consumer-electronics": "Smartphone",
  "electrical-equipment": "Zap",
  "energy-environment": "Sun",
  "furniture": "Armchair",
  "gifts-crafts": "Gift",
  "health-medical": "HeartPulse",
  "home-garden": "Home",
  "industrial-machinery": "Cog",
  "lighting": "Lightbulb",
  "luggage-bags": "Briefcase",
  "minerals-metallurgy": "Mountain",
  "office-school-supplies": "School",
  "packaging-printing": "Package",
  "pharmaceuticals": "Pill",
  "plastic-rubber": "Box",
  "renewable-energy": "Leaf",
  "security-protection": "Shield",
  "sports-entertainment": "Dumbbell",
  "tools-hardware": "Wrench",
  "toys-hobbies": "Gamepad2",
};

export default async function HomePage() {
  const [categories, products, suppliers, rfqs, countries, blogPosts] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      take: 12,
      include: { category: true, supplier: true, country: true },
    }),
    prisma.supplier.findMany({
      take: 8,
      include: { country: true },
    }),
    prisma.rfq.findMany({
      take: 6,
      include: { category: true, country: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.country.findMany({ orderBy: { name: "asc" }, take: 12 }),
    prisma.blogPost.findMany({ take: 3, orderBy: { publishedAt: "desc" } }),
  ]);

  const productsDetail: ProductDetail[] = products.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    description: p.description,
    categoryId: p.categoryId,
    countryId: p.countryId,
    priceMin: p.priceMin,
    priceMax: p.priceMax,
    currency: p.currency,
    unit: p.unit,
    moq: p.moq,
    stock: p.stock,
    rating: p.rating,
    featured: p.featured,
    inStock: p.inStock,
    createdAt: p.createdAt,
    tags: parseJsonArray<string>(p.tags),
    certifications: parseJsonArray<string>(p.certifications),
    keywords: p.keywords,
    category: p.category ? { name: p.category.name, slug: p.category.slug } : null,
    supplier: p.supplier
      ? { name: p.supplier.name, slug: p.supplier.slug, verified: p.supplier.verified, rating: p.supplier.rating, type: p.supplier.type, location: p.supplier.location }
      : null,
    country: p.country ? { name: p.country.name, code: p.country.code, flag: p.country.flag } : null,
  }));

  const suppliersDetail: SupplierDetail[] = suppliers.map((s) => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    type: s.type,
    verified: s.verified,
    rating: s.rating,
    reviewCount: s.reviewCount,
    established: s.established,
    employees: s.employees,
    logo: s.logo,
    location: s.location,
    description: s.description,
    minOrder: s.minOrder,
    responseTime: s.responseTime,
    specialties: parseJsonArray<string>(s.specialties),
    certifications: parseJsonArray<string>(s.certifications),
    mainProducts: parseJsonArray<string>(s.mainProducts),
    country: s.country ? { name: s.country.name, code: s.country.code, flag: s.country.flag } : null,
  }));

  const faq = [
    { question: "What is AIGlobal Export & Import?", answer: "AIGlobal is an enterprise B2B trade platform connecting exporters, importers, manufacturers, suppliers and buyers across 120+ countries with AI-powered search, verified suppliers and digital trade tools." },
    { question: "Is it free to join?", answer: "Yes. Buyers can register free, post RFQs, compare quotes and contact verified suppliers. Suppliers can list products with flexible paid plans for extra visibility." },
    { question: "How are suppliers verified?", answer: "Suppliers undergo business license checks, on-site audits, trade record reviews and buyer feedback scoring. Verified suppliers display a green shield badge." },
    { question: "Can I calculate shipping and customs costs?", answer: "Absolutely. Our AI Trade Calculator suite covers CIF/FOB pricing, landed cost, freight, duties, currency conversion and MOQ planning." },
    { question: "Does AIGlobal handle payments?", answer: "We recommend secure payment methods including L/C and escrow, and provide trade finance resources through our logistics and services partners." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: renderJsonLd(faqSchema(faq)) }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20" />
          <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-trade-400/15 blur-3xl dark:bg-trade-500/10" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl" />
        </div>
        <div className="container-x flex flex-col items-center pb-16 pt-16 text-center md:pt-24">
          <Badge variant="accent" className="mb-6 !px-4 !py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered Global Trade Platform 2026
          </Badge>
          <h1 className="text-balance max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            Source &amp; Sell Worldwide with <span className="gradient-text">AI-Powered Trade</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Connect with 48,000+ verified exporters, manufacturers and buyers in 120+ countries. Search
            intelligently, negotiate confidently, and grow your global business with one platform.
          </p>
          <div className="mt-8 w-full max-w-3xl">
            <HeroSearch />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            {["Verified suppliers", "Secure RFQs", "AI trade tools", "Multi-currency"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-trade-500" /> {t}
              </span>
            ))}
          </div>
          <div className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Package, value: "2.1M+", label: "Products Listed" },
              { icon: Building2, value: "48K+", label: "Verified Suppliers" },
              { icon: Globe2, value: "120+", label: "Countries" },
              { icon: Handshake, value: "380K+", label: "Deals Completed" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="card flex flex-col items-center gap-1 px-3 py-4">
                <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">{value}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker marquee */}
      <div className="border-y border-slate-200 bg-slate-50 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex overflow-hidden">
          <div className="flex min-w-full shrink-0 animate-marquee items-center gap-12 pr-12">
            {["USD ▲0.42%", "EUR ▲0.18%", "CNY ▼0.05%", "Oil $78.4/bbl", "BDI 1,842", "Gold $2,415/oz", "LCL 40' FOB: HK$2,180", "Freight Ex Shanghai: $1,950", "Trade Volume +12.6% YoY", "New 3,204 suppliers this week"].map((t) => (
              <span key={t} className="whitespace-nowrap text-sm font-medium text-slate-500 dark:text-slate-400">{t}</span>
            ))}
          </div>
          <div className="flex min-w-full shrink-0 animate-marquee items-center gap-12 pr-12" aria-hidden="true">
            {["USD ▲0.42%", "EUR ▲0.18%", "CNY ▼0.05%", "Oil $78.4/bbl", "BDI 1,842", "Gold $2,415/oz", "LCL 40' FOB: HK$2,180", "Freight Ex Shanghai: $1,950", "Trade Volume +12.6% YoY", "New 3,204 suppliers this week"].map((t) => (
              <span key={t} className="whitespace-nowrap text-sm font-medium text-slate-500 dark:text-slate-400">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <Section>
        <SectionHeader
          eyebrow="Explore by Category"
          title="Shop 26 Product Categories"
          subtitle="From electronics to agriculture, discover quality products sourced globally."
          action={<Link href="/products" className="btn-outline">All Products <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.slice(0, 20).map((cat) => {
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="card-hover group flex flex-col items-center gap-3 p-5 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-trade-50 text-brand-600 transition-transform group-hover:scale-110 dark:from-brand-950 dark:to-trade-950 dark:text-brand-400">
                  <CategoryIcon name={CATEGORY_ICONS[cat.slug] ?? cat.name} className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold leading-tight text-slate-800 dark:text-slate-100">{cat.name}</span>
              </Link>
            );
          })}
          <Link href="/products" className="card-hover flex flex-col items-center justify-center gap-2 p-5 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
              <ArrowRight className="h-6 w-6" />
            </span>
            <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">View All</span>
          </Link>
        </div>
      </Section>

      {/* AI SEARCH PROMO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-trade-600 text-white">
        <div className="container-x flex flex-col items-center gap-8 py-16 text-center md:py-20">
          <Badge className="!bg-white/15 !text-white">New: AI Search Assistant</Badge>
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ask in plain English. Get trade-ready answers.
          </h2>
          <p className="max-w-2xl text-lg text-white/80">
            &ldquo;Find verified solar panel suppliers under $120 with low MOQ&rdquo; — our AI parses intent, applies 8+ trade filters
            and ranks the strongest matches instantly.
          </p>
          <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
            {[
              { icon: Search, title: "Smart Search", desc: "Natural language + synonym understanding" },
              { icon: Calculator, title: "Instant Calculators", desc: "CIF, landed cost, freight, duty & more" },
              { icon: TrendingUp, title: "Trade Signals", desc: "AI summaries and price insights" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                <Icon className="mb-3 h-7 w-7" />
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/tools/ai-search" className="btn-accent">
              <Sparkles className="h-4 w-4" /> Try AI Search
            </Link>
            <Link href="/tools/calculators" className="btn !bg-white/15 !text-white hover:!bg-white/25">
              Explore 24 Calculators
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <Section>
        <SectionHeader
          eyebrow="Handpicked for You"
          title="Featured Products"
          subtitle="Trending products from verified suppliers with competitive FOB pricing."
          action={<Link href="/products" className="btn-outline">View All Products <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productsDetail.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="bg-slate-50 py-16 md:py-20 dark:bg-slate-900/50">
        <SectionHeader eyebrow="Simple Workflow" title="How AIGlobal Works" center />
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { step: "01", icon: Search, title: "Search & Discover", desc: "Use AI search or browse categories to find products and verified suppliers." },
            { step: "02", icon: FileText, title: "Post RFQ or Inquire", desc: "Send buying requests, post RFQs, or contact suppliers directly with templates." },
            { step: "03", icon: Scale, title: "Compare Quotes", desc: "Receive and compare quotations side-by-side across price, delivery and terms." },
            { step: "04", icon: Truck, title: "Ship with Confidence", desc: "Leverage logistics services, Incoterms guidance and documentation support." },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div key={step} className="card-hover relative overflow-hidden p-6">
              <span className="absolute -right-2 -top-4 text-6xl font-black text-slate-100 dark:text-slate-800">{step}</span>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* VERIFIED SUPPLIERS */}
      <Section>
        <SectionHeader
          eyebrow="Trusted Partners"
          title="Featured Verified Suppliers"
          subtitle="Businesses that passed our 12-point verification and audit process."
          action={<Link href="/suppliers" className="btn-outline">All Suppliers <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {suppliersDetail.slice(0, 4).map((s) => (
            <SupplierCard key={s.id} supplier={s} />
          ))}
        </div>
      </Section>

      {/* LIVE BUYING REQUESTS */}
      <Section className="bg-gradient-to-br from-slate-50 to-brand-50 py-16 dark:from-slate-900 dark:to-slate-900">
        <SectionHeader
          eyebrow="Live Demand"
          title="Latest Buying Requests & RFQs"
          subtitle="Real sourcing needs from global buyers. Suppliers respond with quotes directly."
          action={<Link href="/rfq" className="btn-outline">All RFQs <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rfqs.map((rfq) => (
            <Link key={rfq.id} href={`/rfq/${rfq.slug}`} className="card-hover group p-5">
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="danger">RFQ</Badge>
                <span className="text-xs text-slate-400">{rfq.country.flag} {rfq.country.name}</span>
              </div>
              <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                {rfq.title}
              </h3>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {rfq.category.name} · Qty: {rfq.quantity ? rfq.quantity.toLocaleString() : "Negotiable"}
              </p>
              {rfq.targetPrice && (
                <p className="mt-2 inline-flex items-center gap-1 rounded-lg bg-trade-50 px-2 py-1 text-xs font-semibold text-trade-700 dark:bg-trade-950 dark:text-trade-300">
                  <TrendingUp className="h-3 w-3" /> Target: {rfq.targetPrice}
                </p>
              )}
            </Link>
          ))}
        </div>
      </Section>

      {/* AI CALCULATORS BANNER */}
      <Section className="!py-0">
        <div className="card-hover relative overflow-hidden p-8 md:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/10 blur-2xl" />
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <Badge variant="accent" className="mb-3"><Sparkles className="h-3 w-3" /> AI Tools</Badge>
              <h2 className="section-title">24 Trade Calculators, Zero Guessing</h2>
              <p className="section-subtitle">
                Landed cost, CIF/FOB, freight, customs duty, currency conversion, MOQ planning, EMI and more —
                built by trade finance experts and powered for speed.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Landed Cost", "Currency", "CIF/FOB", "Freight", "Customs Duty", "MOQ", "Profit Margin", "EMI"].map((t) => (
                  <span key={t} className="badge-slate !px-3 !py-1.5">{t}</span>
                ))}
              </div>
            </div>
            <Link href="/tools/calculators" className="btn-primary shrink-0 !px-6 !py-3">
              <Calculator className="h-5 w-5" /> Launch Calculators
            </Link>
          </div>
        </div>
      </Section>

      {/* COUNTRIES */}
      <Section>
        <SectionHeader
          eyebrow="Global Network"
          title="Trade with 120+ Countries"
          subtitle="Explore sourcing destinations, their strengths and market conditions."
          action={<Link href="/countries" className="btn-outline">Country Directory <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {countries.map((c) => (
            <Link
              key={c.id}
              href={`/countries/${c.code.toLowerCase()}`}
              className="card-hover flex items-center gap-3 p-4"
            >
              <span className="text-2xl">{c.flag}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{c.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{c.region}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* KNOWLEDGE CENTER */}
      <Section className="bg-slate-50 py-16 dark:bg-slate-900/50">
        <SectionHeader
          eyebrow="Learn & Grow"
          title="From the Knowledge Center"
          subtitle="Expert guides on Incoterms, sourcing, payments and shipping."
          action={<Link href="/knowledge" className="btn-outline">All Articles <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/knowledge/${post.slug}`} className="card-hover group overflow-hidden">
              <div className="flex h-28 items-center justify-center bg-gradient-to-br from-brand-600 to-trade-500 p-4">
                <FileText className="h-10 w-10 text-white/80" />
              </div>
              <div className="p-5">
                <Badge className="mb-2">{post.category}</Badge>
                <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{post.excerpt}</p>
                <p className="mt-3 text-xs text-slate-400">{post.readingTime} min read</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <SectionHeader eyebrow="Trusted Worldwide" title="What Global Traders Say" center />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "Maria Gonzalez", role: "Procurement Director, Madrid", quote: "We found a verified solar supplier in 48 hours. The AI search saved us weeks of emailing and we negotiated a 14% better landed cost.", flag: "🇪🇸" },
            { name: "David Chen", role: "CEO, Melbourne Import Co.", quote: "Posting an RFQ brought in 9 quotes overnight. The compare tool made choosing the right partner completely transparent.", flag: "🇦🇺" },
            { name: "Fatima Al-Sayed", role: "Founder, Dubai Retail Group", quote: "AIGlobal's calculators and Incoterms guide made our first FOB to DDP shipment effortless. Documentation support was a lifesaver.", flag: "🇦🇪" },
          ].map((t) => (
            <div key={t.name} className="card p-6">
              <div className="mb-3 flex text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-trade-500 text-lg">{t.flag}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* STATS */}
      <section className="border-y border-slate-200 bg-slate-900 text-white dark:border-slate-800">
        <div className="container-x grid grid-cols-2 gap-8 py-14 text-center md:grid-cols-4">
          {[
            { icon: Package, value: 2_100_000, suffix: "+", label: "Products Listed" },
            { icon: Building2, value: 48_000, suffix: "+", label: "Verified Suppliers" },
            { icon: Globe2, value: 120, suffix: "+", label: "Trading Countries" },
            { icon: Handshake, value: 380_000, suffix: "+", label: "Deals Completed" },
          ].map(({ icon: Icon, value, suffix, label }) => (
            <div key={label}>
              <Icon className="mx-auto mb-2 h-6 w-6 text-trade-400" />
              <div className="text-3xl font-extrabold">
                <Counter value={value} />{suffix}
              </div>
              <div className="mt-1 text-sm text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <Section className="text-center">
        <h2 className="text-balance mx-auto max-w-2xl text-3xl font-extrabold text-slate-900 dark:text-white">
          Start Your Global Trade Journey Today
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500 dark:text-slate-400">
          Join 2M+ businesses. It takes less than 2 minutes to register — and your first RFQ is free.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/auth/register" className="btn-primary !px-6 !py-3">Create Free Account</Link>
          <Link href="/rfq/new" className="btn-outline !px-6 !py-3">Post a Buying Request</Link>
        </div>
      </Section>
    </>
  );
}
