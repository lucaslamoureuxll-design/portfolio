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
  "glass-press flex size-8 items-center justify-center rounded-full border-[1.5px] border-ink bg-surface text-foreground hover:bg-green hover:text-[#111]";

function SearchButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      aria-label="Recherche rapide (Ctrl + K)"
      title="Recherche rapide (Ctrl + K)"
      className={iconButton}
    >
      <SearchIcon className="size-[15px]" />
    </button>
  );
}

export function Header({ label, resume }: { label: string; resume?: string }) {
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

  // Le menu se cache quand on défile vers le bas et revient quand on remonte,
  // quand la souris approche du haut de l'écran ou quand on y navigue au clavier.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 80) setHidden(false);
        else if (y > lastY + 6) setHidden(true);
        else if (y < lastY - 6) setHidden(false);
        lastY = y;
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.clientY < 90) setHidden(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  const isHidden = hidden && !open;

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-40 px-3 pt-2.5 transition-transform duration-300 ease-out sm:px-6 sm:pt-3 ${
        isHidden ? "-translate-y-[130%]" : ""
      }`}
    >
      <div className="mx-auto flex h-11 max-w-5xl items-center justify-between gap-3 rounded-full border-[1.5px] border-ink bg-surface/95 pr-1.5 pl-3 shadow-[2px_2px_0_var(--ink-border)]">
        <Link
          href="/"
          className="min-w-0 truncate pl-2 text-xs font-extrabold tracking-tight uppercase hover:text-accent"
          onClick={() => setOpen(false)}
        >
          {label}
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`glass-press inline-flex items-center gap-1 rounded-full border-[1.5px] px-3 py-0.5 text-[13px] font-bold ${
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
              className="glass-press hidden h-8 items-center rounded-full border-[1.5px] border-ink bg-foreground px-3.5 text-[13px] font-bold text-background hover:bg-green hover:text-[#111] lg:inline-flex"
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
            {open ? <CloseIcon className="size-[18px]" /> : <MenuIcon className="size-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="menu-sheet fixed inset-x-0 top-[3.75rem] bottom-0 z-40 overflow-y-auto border-t-[1.5px] border-ink bg-background px-5 pt-6 pb-10 md:hidden"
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
