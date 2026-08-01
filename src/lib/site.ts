export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    description: "Discover verified products from around the world",
  },
  {
    label: "Suppliers",
    href: "/suppliers",
    description: "Find verified exporters, manufacturers and trading companies",
    children: [
      { label: "All Suppliers", href: "/suppliers" },
      { label: "Manufacturers", href: "/suppliers?type=manufacturer" },
      { label: "Verified Suppliers", href: "/suppliers?verified=true" },
      { label: "Country Directory", href: "/countries" },
    ],
  },
  {
    label: "Sourcing",
    href: "/rfq",
    description: "Post buying requests and receive quotes",
    children: [
      { label: "RFQs & Buying Requests", href: "/rfq" },
      { label: "Post a Request", href: "/rfq/new" },
      { label: "Sell Your Product", href: "/products/new" },
    ],
  },
  {
    label: "Tools",
    href: "/tools",
    description: "AI-powered trade calculators and search",
    children: [
      { label: "AI Trade Calculators", href: "/tools/calculators" },
      { label: "AI Search Assistant", href: "/tools/ai-search" },
      { label: "AI SEO Analyzer", href: "/tools/seo" },
      { label: "Incoterms Guide", href: "/incoterms" },
    ],
  },
  {
    label: "Resources",
    href: "/knowledge",
    description: "Trade guides, insights and market intelligence",
    children: [
      { label: "Knowledge Center", href: "/knowledge" },
      { label: "Market Insights", href: "/insights" },
      { label: "Logistics Services", href: "/logistics" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const FEATURED_CATEGORIES = [
  "consumer-electronics",
  "agriculture-food",
  "apparel-textiles",
  "industrial-machinery",
  "renewable-energy",
  "beauty-personal-care",
];

export const COMPARE_KEY = "agi-compare-list";
export const SAVED_KEY = "agi-saved-items";
export const CURRENCY_KEY = "agi-currency";
