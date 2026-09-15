"use client";

import { useEffect, useState } from "react";
import { selectMostVisible } from "./active-section";

type DocumentWithViewTransitions = Document & {
  startViewTransition?: (callback: () => void) => void;
};

export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const ratios: Record<string, number> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios[entry.target.id] = entry.intersectionRatio;
        }
        const best = selectMostVisible(ratios);
        if (!best || best === activeId) return;

        const doc = document as DocumentWithViewTransitions;
        if (doc.startViewTransition) {
          doc.startViewTransition(() => setActiveId(best));
        } else {
          setActiveId(best);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [ids, activeId]);

  return activeId;
}
