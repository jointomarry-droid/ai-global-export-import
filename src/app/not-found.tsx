import Link from "next/link";
import { Globe2, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-600 to-trade-500 text-white shadow-xl">
        <Globe2 className="h-10 w-10" />
      </span>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-500 dark:text-slate-400">
        The page you are looking for may have moved, or the product may no longer be listed. Try searching instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <Link href="/products" className="btn-outline">
          <Search className="h-4 w-4" /> Browse Products
        </Link>
      </div>
    </div>
  );
}
