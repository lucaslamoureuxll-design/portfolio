"use client";

import { useEffect } from "react";

/**
 * Fait apparaître en douceur les éléments `.reveal` quand ils entrent à l'écran.
 * Fonctionne dans tous les navigateurs (IntersectionObserver) et suit les nouveaux
 * éléments ajoutés lors d'un changement de page. Sans JavaScript, ou si l'utilisateur
 * préfère réduire les animations, tout reste simplement visible (voir globals.css).
 */
export function RevealObserver() {
  useEffect(() => {
    const show = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          show.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const watch = () => document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => show.observe(el));
    watch();
    const added = new MutationObserver(watch);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      show.disconnect();
      added.disconnect();
    };
  }, []);

  return null;
}
