"use client";

import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@/components/icons";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Changer de thème"
      title="Changer de thème"
      className="glass-press flex size-9 items-center justify-center rounded-full border-[1.5px] border-ink bg-surface text-foreground hover:bg-green hover:text-[#111]"
    >
      {/* Les deux icônes sont rendues, le CSS choisit : pas de décalage à l'hydratation. */}
      <SunIcon className="hidden size-[17px] dark:block" />
      <MoonIcon className="size-[17px] dark:hidden" />
    </button>
  );
}
