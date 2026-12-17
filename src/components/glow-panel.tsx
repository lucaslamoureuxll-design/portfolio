import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Conteneur des cartes de contenu.
 * (L'ancienne lueur qui suivait le curseur a été retirée avec le thème « affiche ».)
 */
export function GlowPanel({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  radius?: number;
}) {
  return (
    <div className={cn("block", className)} style={style}>
      {children}
    </div>
  );
}
