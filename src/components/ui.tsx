import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Package } from "lucide-react";
import { cn } from "@/lib/utils";

export function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("container-x py-16 md:py-20", className)}>{children}</section>;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-4", center && "flex-col items-center text-center")}>
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">{eyebrow}</p>
        )}
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50" />}
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-brand-600 dark:hover:text-brand-400">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Badge({
  children,
  variant = "primary",
  className,
}: {
  children: ReactNode;
  variant?: "primary" | "success" | "accent" | "danger" | "slate";
  className?: string;
}) {
  return <span className={cn(`badge-${variant}`, className)}>{children}</span>;
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-sm", className)} aria-label={`${rating} out of 5 stars`}>
      <span className="text-accent-500">{rating >= 4.5 ? "★★★★★" : rating >= 3.5 ? "★★★★" : rating >= 2.5 ? "★★★" : rating >= 1.5 ? "★★" : "★"}</span>
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{rating.toFixed(1)}</span>
    </span>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
        <Package className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
