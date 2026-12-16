import type { ReactNode } from "react";

export function PageHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow && (
        <p className="mb-5 inline-flex items-center gap-3 rounded-full border-[1.5px] border-ink py-0.5 pr-4 pl-0.5 text-xs font-extrabold tracking-wide uppercase">
          <span className="rounded-full bg-green px-3 py-1 text-[#111]">●</span>
          {eyebrow}
        </p>
      )}
      <h1 className="display text-4xl text-balance sm:text-6xl">{title}</h1>
      {children && <p className="mt-5 text-lg text-muted text-pretty">{children}</p>}
    </div>
  );
}
