import Link from "next/link";
import { Ship, Plane, TrainFront, Truck, Warehouse, ShieldCheck, ArrowRight, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Logistics Services",
  description: "End-to-end global logistics: sea freight, air freight, rail, trucking, warehousing and customs brokerage with Incoterms support.",
  path: "/logistics",
  keywords: ["logistics", "freight", "shipping", "customs brokerage", "warehousing"],
});

export default function LogisticsPage() {
  const services = [
    { icon: Ship, title: "Sea Freight", desc: "FCL & LCL to every major port. Full-container or consolidated options.", features: ["FCL 20'/40'", "LCL consolidation", "Port-to-port or door"] },
    { icon: Plane, title: "Air Freight", desc: "Express and economy air cargo for urgent, high-value shipments.", features: ["Next-day express", "Charter options", "Temperature control"] },
    { icon: TrainFront, title: "Rail Freight", desc: "Cost-effective overland China–Europe corridor shipping.", features: ["China–Europe block trains", "Fixed schedules", "Customs-clear transit"] },
    { icon: Truck, title: "Road / Trucking", desc: "Domestic and cross-border road transport in 40+ countries.", features: ["FTL & LTL", "Cross-border routes", "Live tracking"] },
    { icon: Warehouse, title: "Warehousing", desc: "Consolidation and distribution hubs in key trade regions.", features: ["Bonded storage", "Pick & pack", "Inventory visibility"] },
    { icon: ShieldCheck, title: "Customs Brokerage", desc: "HS-code classification, duty optimization and full documentation.", features: ["HS classification", "Duty optimization", "Compliance audits"] },
  ];

  const hubs = ["Shanghai", "Singapore", "Rotterdam", "Hamburg", "Dubai", "Los Angeles", "Hamburg", "Jebel Ali"];

  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Logistics Services" }]} />

      <div className="mb-10 max-w-3xl">
        <h1 className="section-title">Global Logistics Services</h1>
        <p className="section-subtitle">
          Move goods anywhere in the world with our network of vetted freight forwarders, customs brokers and warehouses.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, desc, features }) => (
          <div key={title} className="card-hover p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-trade-500 text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="card mt-10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <MapPin className="h-5 w-5 text-brand-600 dark:text-brand-400" /> Global Hubs
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {hubs.join(" · ")} and 90+ more locations worldwide.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/rfq/new" className="btn-primary">Get a Freight Quote</Link>
            <Link href="/tools/calculators?calc=freight" className="btn-outline">
              Freight Calculator <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
