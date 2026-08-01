"use client";

import { useEffect, useState, useCallback } from "react";
import { COMPARE_KEY } from "@/lib/site";

export function useCompare() {
  const [compareList, setCompareList] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe localStorage init
    setMounted(true);
    try {
      const stored = JSON.parse(localStorage.getItem(COMPARE_KEY) ?? "[]");
      if (Array.isArray(stored)) setCompareList(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const persist = useCallback((list: string[]) => {
    setCompareList(list);
    localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("compare-change", { detail: list }));
  }, []);

  const toggleCompare = useCallback(
    (id: string) => {
      const next = compareList.includes(id) ? compareList.filter((x) => x !== id) : [...compareList, id];
      persist(next);
    },
    [compareList, persist],
  );

  const removeCompare = useCallback(
    (id: string) => persist(compareList.filter((x) => x !== id)),
    [compareList, persist],
  );

  const clearCompare = useCallback(() => persist([]), [persist]);

  const isInCompare = useCallback(
    (id: string) => compareList.includes(id),
    [compareList],
  );

  return { compareList: mounted ? compareList : [], toggleCompare, removeCompare, clearCompare, isInCompare };
}

export function useSaved() {
  const [saved, setSaved] = useState<Record<string, string[]>>({ products: [], suppliers: [] });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe localStorage init
    setMounted(true);
    try {
      const stored = JSON.parse(localStorage.getItem("agi-saved") ?? '{"products":[],"suppliers":[]}');
      setSaved(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleSave = (type: "products" | "suppliers", id: string) => {
    const list = saved[type];
    const next = {
      ...saved,
      [type]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    };
    setSaved(next);
    localStorage.setItem("agi-saved", JSON.stringify(next));
  };

  const isSaved = (type: "products" | "suppliers", id: string) => saved[type].includes(id);

  return { saved: mounted ? saved : { products: [], suppliers: [] }, toggleSave, isSaved };
}
