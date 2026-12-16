"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { OPEN_PALETTE_EVENT } from "@/components/command-palette";
import { ArrowRightIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/projets", label: "Projets" },
  { href: "/parcours", label: "Parcours" },
  { href: "/contact", label: "Contact" },
];

const iconButton =
  "glass-press flex size-9 items-center justify-center rounded-full border-[1.5px] border-ink bg-surface text-foreground hover:bg-green hover:text-[#111]";

function SearchButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      aria-label="Recherche rapide (Ctrl + K)"
      title="Recherche rapide (Ctrl + K)"
      className={iconButton}
    >
      <SearchIcon className="size-[17px]" />
    </button>
  );
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Header({ label, name, resume }: { label: string; name: string; resume?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Menu mobile : fermeture avec Échap et blocage du défilement de la page derrière.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border-[1.5px] border-ink bg-surface/95 pr-2 pl-2 shadow-[3px_3px_0_var(--ink-border)]">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="display grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-green text-sm text-[#111] transition-transform duration-300 group-hover:-rotate-12"
          >
            {initialsOf(name)}
          </span>
          <span className="min-w-0 truncate text-sm font-extrabold tracking-tight uppercase">{label}</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`glass-press inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-1.5 text-sm font-bold ${
                isActive(item.href)
                  ? "border-ink bg-green text-[#111]"
                  : "border-transparent text-foreground hover:border-ink"
              }`}
            >
              <span className="text-[10px] font-extrabold opacity-60">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-press hidden h-9 items-center rounded-full border-[1.5px] border-ink bg-foreground px-4 text-sm font-bold text-background hover:bg-green hover:text-[#111] lg:inline-flex"
            >
              Mon CV
            </a>
          )}
          <SearchButton />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`${iconButton} md:hidden`}
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="menu-sheet fixed inset-x-0 top-[4.75rem] bottom-0 z-40 overflow-y-auto border-t-[1.5px] border-ink bg-background px-5 pt-6 pb-10 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV.map((item, i) => (
              <li key={item.href} className="border-b-[1.5px] border-ink">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-xs font-extrabold text-muted">0{i + 1}</span>
                    <span
                      className={`display text-[clamp(2rem,11vw,3rem)] ${isActive(item.href) ? "text-accent" : "text-foreground"}`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-ink ${
                      isActive(item.href) ? "bg-green text-[#111]" : ""
                    }`}
                  >
                    <ArrowRightIcon className="size-5 -rotate-45" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-between rounded-full border-[1.5px] border-ink bg-green py-3 pr-3 pl-6 font-extrabold text-[#111]"
            >
              Voir mon CV
              <span className="grid size-9 place-items-center rounded-full bg-[#111] text-[#ece7da]">
                <ArrowRightIcon className="size-4 -rotate-45" />
              </span>
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
