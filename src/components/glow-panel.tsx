import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Conteneur des cartes de contenu.
 * (L'ancienne lueur qui suivait le curseur a été retirée avec le thème « affiche ».)
 */
export function GlowPanel({ children, className }: { children: ReactNode; className?: string; radius?: number }) {
  return <div className={cn("block", className)}>{children}</div>;
}
