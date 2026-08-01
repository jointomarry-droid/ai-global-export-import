import Link from "next/link";
import { Globe2, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Youtube } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      {/* CTA strip */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <div className="container-x flex flex-col items-center justify-between gap-6 py-12 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Ready to grow your global trade?</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Join 2M+ businesses sourcing and selling across 120+ countries.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/auth/register" className="btn-primary">Get Started Free</Link>
            <Link href="/contact" className="btn-outline">Talk to Trade Expert</Link>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-3 lg:grid-cols-6">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
              <Globe2 className="h-6 w-6" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              AIGlobal<span className="text-brand-600 dark:text-brand-400">Trade</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            The enterprise B2B platform connecting exporters, importers, manufacturers, and buyers worldwide with
            AI-powered search, verified suppliers, and secure trade tools.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Twitter, label: "Twitter" },
              { icon: Linkedin, label: "LinkedIn" },
              { icon: Instagram, label: "Instagram" },
              { icon: Youtube, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-slate-600 transition-colors hover:bg-brand-600 hover:text-white dark:bg-slate-800 dark:text-slate-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Marketplace</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
            <li><Link href="/products" className="hover:text-brand-600 dark:hover:text-brand-400">All Products</Link></li>
            <li><Link href="/suppliers" className="hover:text-brand-600 dark:hover:text-brand-400">Verified Suppliers</Link></li>
            <li><Link href="/products/new" className="hover:text-brand-600 dark:hover:text-brand-400">Post Product</Link></li>
            <li><Link href="/rfq" className="hover:text-brand-600 dark:hover:text-brand-400">Buying Requests</Link></li>
            <li><Link href="/rfq/new" className="hover:text-brand-600 dark:hover:text-brand-400">Post RFQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Tools</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
            <li><Link href="/tools/calculators" className="hover:text-brand-600 dark:hover:text-brand-400">Trade Calculators</Link></li>
            <li><Link href="/tools/ai-search" className="hover:text-brand-600 dark:hover:text-brand-400">AI Search Assistant</Link></li>
            <li><Link href="/tools/seo" className="hover:text-brand-600 dark:hover:text-brand-400">AI SEO Analyzer</Link></li>
            <li><Link href="/incoterms" className="hover:text-brand-600 dark:hover:text-brand-400">Incoterms Guide</Link></li>
            <li><Link href="/logistics" className="hover:text-brand-600 dark:hover:text-brand-400">Logistics Services</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Resources</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
            <li><Link href="/knowledge" className="hover:text-brand-600 dark:hover:text-brand-400">Knowledge Center</Link></li>
            <li><Link href="/insights" className="hover:text-brand-600 dark:hover:text-brand-400">Market Insights</Link></li>
            <li><Link href="/countries" className="hover:text-brand-600 dark:hover:text-brand-400">Country Directory</Link></li>
            <li><Link href="/about" className="hover:text-brand-600 dark:hover:text-brand-400">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-brand-600 dark:hover:text-brand-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              Global Trade Center, One World Trade Plaza, New York, USA
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <a href="mailto:hello@aiglobal-trade.com" className="hover:text-brand-600 dark:hover:text-brand-400">hello@aiglobal-trade.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
              <a href="tel:+18005551234" className="hover:text-brand-600 dark:hover:text-brand-400">+1 (800) 555-1234</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 dark:text-slate-400 md:flex-row">
          <p>© {year} AIGlobal Export & Import. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Terms of Service</Link>
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-600 dark:hover:text-brand-400">Cookie Policy</Link>
            <Link href="/ads.txt" className="hover:text-brand-600 dark:hover:text-brand-400">AdSense</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
