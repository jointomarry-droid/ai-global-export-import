import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Get in touch with the AIGlobal Export & Import team. Sales, support, partnerships and press inquiries welcome.",
  path: "/contact",
  keywords: ["contact", "support", "AIGlobal"],
});

export default function ContactPage() {
  return (
    <div className="container-x py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="section-title">We&apos;re Here to Help</h1>
        <p className="section-subtitle">Questions about sourcing, selling or partnering? Our trade specialists reply within one business day.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {[
            { icon: Mail, title: "Email Us", lines: ["sales@aiglobal-trade.com", "support@aiglobal-trade.com"] },
            { icon: Phone, title: "Call Us", lines: ["+1 (800) 555-1234", "+86 21 6000 8899"] },
            { icon: MapPin, title: "Head Office", lines: ["Global Trade Center, One World Trade Plaza", "New York, NY 10007, USA"] },
            { icon: Clock, title: "Support Hours", lines: ["Mon–Fri: 9:00–18:00 (ET)", "24/7 online ticket support"] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="card flex gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
                {lines.map((l) => (
                  <p key={l} className="text-sm text-slate-500 dark:text-slate-400">{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
