/**
 * Project Deck — d'après le composant d'Aakash Mehra.
 *
 * Un paquet de cartes distribué au défilement : chaque carte montre un projet en grand.
 * La suivante monte depuis le bas, penchée et floue, puis se pose bien nette au centre ;
 * celles du dessous reculent et s'assombrissent. Le coin bas-droit de chaque carte est
 * découpé pour accueillir le bouton : nom du projet + lien vers sa fiche.
 *
 * Avec « réduire les animations », les cartes apparaissent simplement à leur tour.
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type DeckProject = {
  name: string;
  /** Une phrase pour les lecteurs d'écran : ce qu'est le projet. */
  summary: string;
  /** Lien interne (fiche projet) ou externe. */
  url: string;
  /** Texte court affiché sous le nom (ex. technologies). */
  display?: string;
  image?: string;
  /** "cover" remplit la carte ; "contain" montre l'image entière (affiches en portrait). */
  fit?: "cover" | "contain";
  /** Couleur de la pastille flèche. */
  accent?: string;
};

const isExternal = (url: string) => /^https?:\/\//.test(url);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects: DeckProject[];
  /** Fond de la page ; le coin découpé qui accueille le bouton en est rempli. */
  ground?: string;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({ projects, ground = "var(--background)", className, children }: ProjectDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  // Lissage léger, sans rebond : suit la molette de près.
  const progress = useSpring(scrollYProgress, { stiffness: 520, damping: 56, mass: 0.3 });

  return (
    <MotionConfig reducedMotion="user">
      {/* Un écran de défilement par carte ; la scène reste épinglée pendant la distribution. */}
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        // Un demi-écran de défilement par carte : le paquet se feuillette vite.
        style={{ height: `calc(100svh + ${Math.max(0, count - 1) * STEP}svh)` }}
        aria-label="Projets"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-start justify-items-center overflow-hidden px-4 pt-16 pb-4 sm:pt-[4.5rem] [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card key={p.url} p={p} i={i} count={count} progress={progress} still={reduce} ground={ground} />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const STEP = 50; // hauteur de défilement (en svh) pour poser une carte
const ENTER = 0.72; // part de l'écran de chaque carte consacrée à son arrivée

/** Avancement de la carte `j` (0 sous la fenêtre, 1 posée) pour la progression `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function Card({
  p,
  i,
  count,
  progress,
  still,
  ground,
}: {
  p: DeckProject;
  i: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  ground: string;
}) {
  // Nombre (continu) de cartes posées par-dessus celle-ci.
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`);
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5);
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const dim = useTransform(progress, (v) => above(v) * 0.15);
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"));

  return (
    <motion.article
      aria-label={`${p.name} : ${p.summary}`}
      className="col-start-1 row-start-1 w-[min(100%,calc(72svh*16/9),1200px)] origin-[50%_25%] will-change-transform [backface-visibility:hidden] max-sm:w-full"
      style={{ zIndex: i + 1, ...(still ? { y: stillY } : { y, rotateX, scale }) }}
    >
      <div
        className="relative overflow-hidden rounded-[24px] border-[1.5px] border-ink shadow-[0_24px_40px_-24px_rgba(10,12,20,0.45)]"
        style={{ background: ground }}
      >
        <div
          className={cn(
            "relative aspect-[16/9] w-full max-sm:aspect-[4/5]",
            p.fit === "contain" && "bg-[#111]",
          )}
        >
          {p.image ? (
            <Image
              src={p.image}
              alt=""
              fill
              priority={i < 2}
              sizes="(min-width: 1280px) 1280px, 100vw"
              className={cn(p.fit === "contain" ? "object-contain" : "object-cover object-top")}
            />
          ) : (
            <div className="display grid h-full place-items-center bg-green p-8 text-center text-4xl text-[#111] sm:text-6xl">
              {p.name}
            </div>
          )}
        </div>
        <Visit p={p} ground={ground} />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0A0C14]" style={{ opacity: still ? 0 : dim }} />
      </div>
    </motion.article>
  );
}

/** Le bouton, logé dans un coin découpé de la carte. */
function Visit({ p, ground }: { p: DeckProject; ground: string }) {
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} style={{ fill: ground }} />
    </svg>
  );
  const external = isExternal(p.url);
  const content = (
    <>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-[15px] font-extrabold tracking-[-0.015em] sm:text-[19px]">{p.name}</span>
        {p.display && (
          <span className="truncate text-[12px] font-semibold text-muted underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[14px]">
            {p.display}
          </span>
        )}
      </span>
      <span
        className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-[#111] text-[#111] transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 sm:size-[52px]"
        style={{ background: p.accent ?? "var(--green)" }}
      >
        <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.4} />
      </span>
    </>
  );
  const className =
    "group flex max-w-[78vw] items-center gap-4 rounded-tl-[20px] py-3 pr-1 pl-5 text-foreground outline-none sm:max-w-none sm:gap-5 sm:py-4 sm:pl-7";

  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      {external ? (
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Voir ${p.name} (nouvel onglet)`}
          className={className}
          style={{ background: ground }}
        >
          {content}
        </a>
      ) : (
        <Link href={p.url} aria-label={`Voir le projet ${p.name}`} className={className} style={{ background: ground }}>
          {content}
        </Link>
      )}
    </div>
  );
}
