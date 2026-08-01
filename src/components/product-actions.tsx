"use client";

import { useState } from "react";
import { Scale, Save, Check, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCompare } from "@/hooks/use-compare";
import { useSaved } from "@/hooks/use-compare";

export function ProductActions({ productId }: { productId: string }) {
  const { isInCompare, toggleCompare } = useCompare();
  const { isSaved, toggleSave } = useSaved();
  const [copied, setCopied] = useState(false);
  const comparing = isInCompare(productId);
  const saved = isSaved("products", productId);

  const share = async () => {
    try {
      await navigator.share({ title: document.title, url: window.location.href });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      <button
        onClick={() => toggleCompare(productId)}
        className={cn("btn !py-2.5", comparing ? "bg-brand-600 text-white" : "btn-outline")}
      >
        <Scale className="h-4 w-4" />
        {comparing ? "In Compare" : "Compare"}
      </button>
      <button
        onClick={() => toggleSave("products", productId)}
        className={cn("btn !py-2.5", saved ? "bg-accent-500 text-slate-900" : "btn-outline")}
      >
        <Save className={cn("h-4 w-4", saved && "fill-current")} />
        {saved ? "Saved" : "Save"}
      </button>
      <button onClick={share} className="btn-outline !py-2.5">
        {copied ? <Check className="h-4 w-4 text-trade-500" /> : <Share2 className="h-4 w-4" />}
        {copied ? "Copied!" : "Share"}
      </button>
    </div>
  );
}
