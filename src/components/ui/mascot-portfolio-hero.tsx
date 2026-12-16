"use client"

import * as React from "react"
import Link from "next/link"

/* ------------------------------------------------------------------ types */

export type MascotPortfolioHeroProps = {
  /**
   * Height of the hero. Must be a definite length — the poster is fitted to
   * this box, so a percentage collapses to 0px unless every ancestor up to
   * `<html>` has a real height. Never pass `"100%"`.
   */
  height?: string
  /** Floor for the height, so the headline stays legible. */
  minHeight?: string

  /* ---- top rule ---- */
  index?: string
  discipline?: string
  tagline?: string
  collection?: [string, string]
  reel?: [string, string]

  /* ---- headline ---- */
  year?: string
  initials?: string
  badge?: string
  line2?: string
  /** Third headline line. Its last letter gets the looping swash. */
  line3?: string
  word?: string
  verticalTag?: string
  bracketed?: string
  /** Read by screen readers and search engines in place of the poster lines. */
  headingLabel?: string

  /* ---- pill and services ---- */
  seekingLabel?: string
  seeking?: string
  href?: string
  services?: string[]
  /** Short lines listed under the pill (e.g. availability dates). */
  notes?: string[]
  /** Small heading above the notes. */
  notesTitle?: string

  /* ---- the character ---- */
  greetings?: string[]
  characterLabel?: string
  skin?: string
  /** Main hair colour; `hairDark` / `hairLight` shade the strands and tips. */
  hair?: string
  hairDark?: string
  hairLight?: string
  /** Hoodie colour. */
  shirt?: string
  /** T-shirt worn under the open hoodie. */
  tee?: string

  /* ---- palette ---- */
  accent?: string
  paper?: string
  ink?: string
  className?: string
}

const SANS_STACK = 'var(--font-geist-sans),"Inter","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif'
const DISPLAY_STACK =
  'var(--font-archivo-black),"Archivo Black","Arial Black","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif'

/* The character's sheet. Every coordinate in the figure lives in this box. */
const CW = 600
const CH = 720

/* --------------------------------------------------------------- the gaze */

// #region gaze

/** Where the pointer is, relative to the head, soft-saturated in (-1, 1). */
export function aim(px: number, py: number, cx: number, cy: number, rx: number, ry: number) {
  const sat = (v: number) => v / Math.sqrt(1 + v * v)
  return [sat((px - cx) / rx), sat((py - cy) / ry)]
}

/** Frame-rate-independent easing of `cur` towards `target`. */
export function approach(cur: number, target: number, dt: number, rate: number) {
  return target + (cur - target) * Math.exp(-rate * dt)
}

const BUST =
  "M28 676 C40 640 104 604 206 588 L394 588 C496 604 560 640 572 676 C580 702 566 720 540 720 L60 720 C34 720 20 702 28 676 Z"

/** How far each layer moves for a gaze of (x, y). */
export function pose(x: number, y: number, near: number) {
  return {
    body: { dx: x * 4, dy: 0 },
    head: { dx: x * 10, dy: y * 7, rot: x * 4 },
    ears: { dx: -x * 7, dy: -y * 3, lead: 1 + x * 0.16, trail: 1 - x * 0.16 },
    hair: { dx: x * 13, dy: y * 4 },
    fringe: { dx: x * 18, dy: y * 7 },
    blush: { dx: x * 20, dy: y * 14 },
    face: { dx: x * 28, dy: y * (y < 0 ? 11 : 20) },
    nose: { dx: x * 10, dy: y * 7 },
    eyes: { dx: x * 4, dy: y * 4, scale: 1 + near * 0.14 },
    brows: { dx: x * 3, dy: y * 2 + Math.min(0, y) * 3 - near * 9 },
  }
}

/** Blink envelope: 1 is open, dips towards 0.08 across a 150ms blink. */
export function blink(since: number) {
  const d = 0.15
  if (since < 0 || since > d) return 1
  return 1 - Math.sin((Math.PI * since) / d) * 0.92
}

// #endregion

/* ------------------------------------------------------------- the room */

type Seg = [number, number, number, number]

/** A one-point-perspective room in a 1000x1000 box stretched to fill the hero. */
function room(): { back: Seg[]; rays: Seg[]; depth: string[] } {
  const x0 = 95
  const x1 = 905
  const y0 = 85
  const y1 = 865
  const vx = (x0 + x1) / 2
  const vy = (y0 + y1) / 2
  const cols = 14
  const rows = 11
  const back: Seg[] = []
  const rays: Seg[] = []
  const out = (x: number, y: number): Seg => {
    const dx = x - vx
    const dy = y - vy
    const tx = dx > 0 ? (1000 - x) / dx : dx < 0 ? -x / dx : Infinity
    const ty = dy > 0 ? (1000 - y) / dy : dy < 0 ? -y / dy : Infinity
    const t = Math.min(tx, ty)
    return [x, y, x + dx * t, y + dy * t]
  }
  for (let i = 0; i <= cols; i++) {
    const x = x0 + ((x1 - x0) * i) / cols
    back.push([x, y0, x, y1])
    rays.push(out(x, y0), out(x, y1))
  }
  for (let j = 0; j <= rows; j++) {
    const y = y0 + ((y1 - y0) * j) / rows
    back.push([x0, y, x1, y])
    rays.push(out(x0, y), out(x1, y))
  }
  const depth = [1.07, 1.16, 1.28, 1.45, 1.7].map((s) => {
    const l = vx + (x0 - vx) * s
    const r = vx + (x1 - vx) * s
    const t = vy + (y0 - vy) * s
    const b = vy + (y1 - vy) * s
    return "M" + l + " " + t + "H" + r + "V" + b + "H" + l + "Z"
  })
  return { back, rays, depth }
}

const ROOM = room()


/* ----------------------------------------------------------------- styles */

const CSS = `
.mph-root{position:relative;width:100%;overflow:hidden;isolation:isolate;background:transparent;color:var(--mph-ink);container:mph / size;font-family:var(--mph-sans);-webkit-font-smoothing:antialiased;}
.mph-root::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--mph-paper);-webkit-mask-image:linear-gradient(to bottom,#000 72%,transparent);mask-image:linear-gradient(to bottom,#000 72%,transparent);pointer-events:none;}
.mph-room{position:absolute;inset:0;width:100%;height:100%;display:block;color:var(--mph-ink);pointer-events:none;-webkit-mask-image:linear-gradient(to bottom,#000 70%,transparent 98%);mask-image:linear-gradient(to bottom,#000 70%,transparent 98%);}
.mph-room line,.mph-room path{vector-effect:non-scaling-stroke;}
.mph-stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100cqw,177.78cqh);aspect-ratio:16/9;container:mphs / inline-size;}

.mph-top{position:absolute;left:4.6%;right:4.6%;top:4.4%;display:grid;grid-template-columns:auto auto 1fr auto auto;align-items:center;column-gap:2.4cqw;font-size:1.05cqw;font-weight:800;line-height:1.1;text-transform:uppercase;letter-spacing:.02em;}
.mph-index{display:inline-flex;align-items:center;gap:.9em;border:.12cqw solid var(--mph-ink);border-radius:999px;padding:.12em .9em .12em .12em;font-size:.72em;}
.mph-index b{background:var(--mph-accent);color:var(--mph-ink);border-radius:999px;padding:.3em 1.2em;font-weight:800;}
.mph-tagline{font-size:1.18em;font-weight:900;margin-left:1cqw;}
.mph-brace{grid-column:4;font-size:1.3em;font-weight:700;letter-spacing:.04em;margin-right:2.6cqw;}
.mph-reel{grid-column:5;display:flex;align-items:center;gap:.8em;font-size:.8em;text-align:right;}
.mph-reel i{display:block;width:1.9em;height:1.9em;border-radius:50%;background:var(--mph-accent);border:.12cqw solid var(--mph-ink);flex:none;}

.mph-h1{position:absolute;left:8.8%;top:17.5%;margin:0;font-family:var(--mph-display);font-weight:900;font-size:6.2cqw;line-height:.93;letter-spacing:-.045em;text-transform:uppercase;color:var(--mph-ink);}
.mph-line{display:block;width:max-content;white-space:nowrap;position:relative;}
.mph-ch{display:inline-block;transition:transform .35s cubic-bezier(.3,1.6,.5,1),color .2s;}
.mph-ch:hover{transform:translateY(-.08em) rotate(-4deg);color:var(--mph-accent);}
.mph-arrow{display:inline-block;width:.6em;height:.6em;margin:0 .06em 0 .1em;vertical-align:-.02em;}
.mph-arrow path{stroke:currentColor;stroke-width:15;fill:none;stroke-linecap:square;}
.mph-badge{position:absolute;top:-.02em;left:calc(100% + .55em);font-family:var(--mph-sans);font-size:.17em;font-weight:800;letter-spacing:0;line-height:1;text-transform:none;white-space:nowrap;color:var(--mph-ink);text-decoration:none;border:.13cqw solid var(--mph-ink);border-radius:50%;padding:.75em 1.15em;transform:rotate(-9deg);transition:background .25s,transform .4s cubic-bezier(.3,1.6,.5,1);cursor:default;}
.mph-badge sup{font-size:.7em;margin-left:.1em;}
.mph-badge:hover,.mph-badge:focus-visible{background:var(--mph-accent);transform:rotate(6deg) scale(1.08);outline:none;}
.mph-swash{position:relative;display:inline-block;}
.mph-swash svg{position:absolute;left:-.95em;top:.3em;width:2.55em;height:.72em;overflow:visible;pointer-events:none;}
.mph-swash path{fill:none;stroke:var(--mph-ink);stroke-width:.2cqw;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;animation:mph-draw 1.6s .5s cubic-bezier(.6,0,.2,1) both;}
.mph-h1:hover .mph-swash path{animation:mph-draw 1.1s cubic-bezier(.6,0,.2,1) both;}
.mph-l4{font-size:1.2em;letter-spacing:-.02em;margin-top:.04em;}
.mph-vtag{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:-.02em;margin:0 .1em 0 .06em;width:.2em;}
.mph-vtag span{display:block;background:var(--mph-ink);color:var(--mph-paper);writing-mode:vertical-rl;font-family:var(--mph-sans);font-size:.105em;font-weight:800;letter-spacing:.12em;padding:.55em 0;text-align:center;}
.mph-vtag i{display:block;height:.34em;background:repeating-linear-gradient(to bottom,var(--mph-ink) 0 .02em,transparent .02em .045em);}
.mph-bracket{position:relative;display:inline-block;padding:0 .08em;}
.mph-bracket svg{position:absolute;left:-.02em;right:-.02em;top:-.1em;bottom:-.12em;width:calc(100% + .04em);height:calc(100% + .22em);overflow:visible;}
.mph-bracket path{fill:none;stroke:var(--mph-ink);stroke-width:.62cqw;stroke-linecap:butt;transition:transform .45s cubic-bezier(.3,1.6,.5,1);}
.mph-bracket:hover .mph-arc-t{transform:translateY(-10px);}
.mph-bracket:hover .mph-arc-b{transform:translateY(10px);}
.mph-star{display:inline-block;font-size:.66em;vertical-align:.5em;margin-left:.02em;transition:transform .6s cubic-bezier(.3,1.6,.5,1);}
.mph-l4:hover .mph-star{transform:rotate(180deg) scale(1.2);}

.mph-cta{position:absolute;z-index:2;left:8.8%;top:69.5%;display:flex;flex-direction:column;align-items:center;gap:1.15cqw;}
.mph-pill{position:relative;display:flex;align-items:stretch;font-size:1.72cqw;font-weight:800;line-height:1;}
.mph-pill-a{position:relative;z-index:1;background:#fff;color:#111;border:.16cqw solid var(--mph-ink);border-radius:999px;padding:.72em 1.25em;}
.mph-pill-b{display:inline-flex;align-items:center;gap:.5em;margin-left:-1.4em;padding:.72em 3.4em .72em 3.1em;background:var(--mph-accent);color:#111;border:.16cqw solid var(--mph-ink);border-radius:0 999px 999px 0;text-decoration:none;transition:background .25s,color .25s,padding .35s cubic-bezier(.3,1.4,.5,1);}
.mph-pill-b em{font-style:normal;display:inline-block;width:0;overflow:hidden;opacity:0;transition:width .35s,opacity .25s;}
.mph-pill-b:hover,.mph-pill-b:focus-visible{background:var(--mph-ink);color:var(--mph-paper);padding-right:2.4em;outline:none;}
.mph-pill-b:hover em,.mph-pill-b:focus-visible em{width:1em;opacity:1;}

.mph-flower{position:absolute;left:38.6%;top:62.5%;width:7.2%;aspect-ratio:1;animation:mph-float 5s ease-in-out infinite;cursor:default;}
.mph-flower svg{display:block;width:100%;height:100%;overflow:visible;transition:transform .5s cubic-bezier(.3,1.8,.5,1);}
.mph-flower:hover svg{transform:scale(1.14) rotate(-6deg);}
.mph-flower .win{fill:#fff;stroke:#111;stroke-width:3;}
.mph-flower .bar{fill:var(--mph-accent);stroke:#111;stroke-width:3;}
.mph-flower .dot{fill:#fff;stroke:#111;stroke-width:1.6;}
.mph-flower .code{fill:none;stroke:#111;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;}
.mph-flower .cursor{fill:#111;stroke:#fff;stroke-width:2.5;stroke-linejoin:round;}
.mph-curl{position:absolute;left:50.6%;top:48.5%;width:5.6%;aspect-ratio:1;overflow:visible;pointer-events:none;}
.mph-curl path{fill:none;stroke:var(--mph-ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;animation:mph-draw 1.4s 1s cubic-bezier(.6,0,.2,1) both;}

.mph-notes{margin:0;text-align:center;font-size:1.12cqw;font-weight:700;line-height:1.4;}
.mph-notes p{margin:0 0 .25em;font-size:.78em;font-weight:900;letter-spacing:.14em;text-transform:uppercase;}
.mph-notes ul{margin:0;padding:0;list-style:none;}
.mph-services{display:flex;justify-content:center;gap:3.2cqw;margin:0;padding:0;list-style:none;font-size:1.3cqw;font-weight:800;}
.mph-services li{position:relative;cursor:default;padding-bottom:.25em;}
.mph-services li::after{content:"";position:absolute;left:0;right:0;bottom:0;height:.18em;background:var(--mph-accent);transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.6,0,.2,1);}
.mph-services li:hover::after{transform:scaleX(1);}

.mph-rule{position:absolute;width:0;border-left:.1cqw solid var(--mph-ink);}
.mph-rule::after{content:"";position:absolute;bottom:0;left:-.1cqw;width:1.1cqw;border-top:.1cqw solid var(--mph-ink);transform:rotate(28deg);transform-origin:left;}
.mph-rule-l{left:3.7%;top:23%;height:13%;}
.mph-rule-r{left:94.8%;top:66%;height:13%;}

.mph-char{position:absolute;left:55.5%;bottom:3.5%;width:40.5%;aspect-ratio:600/720;padding:0;margin:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:40% 40% 8% 8%;}
.mph-char:focus-visible{outline:.2cqw dashed var(--mph-ink);outline-offset:.4cqw;}
.mph-char svg{display:block;width:100%;height:100%;overflow:visible;}
.mph-fringe{transform-box:fill-box;transform-origin:50% 0;}
.mph-happy .mph-fringe{animation:mph-bounce .8s cubic-bezier(.3,1.6,.5,1);}
.mph-bubble{position:absolute;left:-4%;top:6%;max-width:46%;background:#fff;color:#111;border:.16cqw solid var(--mph-ink);border-radius:1.4em 1.4em 1.4em .2em;padding:.8em 1.1em;font-size:1.3cqw;font-weight:800;line-height:1.2;text-align:left;box-shadow:.35cqw .35cqw 0 var(--mph-accent);transform-origin:0 100%;transform:scale(0) rotate(-8deg);opacity:0;transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .2s;pointer-events:none;}
.mph-bubble[data-on="true"]{transform:scale(1) rotate(-4deg);opacity:1;}

@keyframes mph-draw{from{stroke-dashoffset:1;}to{stroke-dashoffset:0;}}
@keyframes mph-float{0%,100%{transform:translateY(0) rotate(8deg);}50%{transform:translateY(-6%) rotate(2deg);}}
@keyframes mph-bounce{0%{transform:translateY(0) scaleY(1);}30%{transform:translateY(-6%) scaleY(1.06);}60%{transform:translateY(3%) scaleY(.97);}100%{transform:translateY(0) scaleY(1);}}

@container mph (orientation: portrait){
.mph-stage{top:0;transform:translateX(-50%);width:min(100cqw,56.25cqh);height:100cqh;aspect-ratio:auto;}
.mph-top{top:5cqw;left:6%;right:6%;grid-template-columns:auto 1fr auto;font-size:2.5cqw;}
.mph-tagline,.mph-brace{display:none;}
.mph-reel{grid-column:3;}
.mph-h1{left:7%;top:17cqw;font-size:10.6cqw;}
.mph-badge{left:calc(100% + .3em);top:-.1em;font-size:.15em;white-space:normal;width:8.5em;text-align:center;line-height:1.15;border-radius:46%;padding:.7em .9em;}
.mph-cta{left:7%;right:7%;top:63cqw;gap:2.4cqw;}
.mph-pill{font-size:3.5cqw;}
.mph-notes{font-size:2.9cqw;}
.mph-flower{left:auto;right:3%;top:60cqw;width:12%;}
.mph-curl{left:auto;right:4%;top:46cqw;width:11%;}
.mph-services{flex-wrap:wrap;gap:1.6cqw 5cqw;font-size:3cqw;}
.mph-rule-l{left:3%;top:22cqw;height:12cqw;}
.mph-rule-r{left:95%;top:auto;bottom:40cqw;height:12cqw;}
.mph-char{left:18%;width:64%;bottom:1.5%;}
.mph-bubble{font-size:3cqw;left:-8%;top:2%;max-width:52%;}
}

@media (prefers-reduced-motion: reduce){
.mph-root *,.mph-root *::after{animation:none!important;transition:none!important;}
}
`

/* ------------------------------------------------------------- component */

type Layers = Partial<
  Record<
    "body" | "head" | "earL" | "earR" | "hair" | "fringe" | "blush" | "face" | "nose" | "eyes" | "brows",
    SVGGElement | null
  >
>

const DEFAULT_SERVICES = ["Brand design", "Logo design", "Interface design", "IP character design"]
const DEFAULT_GREETINGS = ["Hi there!", "Let's make something bold.", "Psst — I'm open to work.", "Okay, you can stop poking me :)"]

export default function MascotPortfolioHero({
  height = "100svh",
  minHeight = "440px",
  index = "08/01",
  discipline = "Visual design",
  tagline = "Make it helpful",
  collection = ["Selected", "Works"],
  reel = ["Sample reels @ 2026", "Visual design"],
  year = "2026",
  initials = "UI",
  badge = "Hire me",
  line2 = "Portfolio",
  line3 = "Design",
  word = "Work",
  verticalTag = "Visual",
  bracketed = "S",
  headingLabel,
  seekingLabel = "Seeking*",
  seeking = "UI / Graphic",
  href,
  services = DEFAULT_SERVICES,
  notes = [],
  notesTitle,
  greetings = DEFAULT_GREETINGS,
  characterLabel = "Say hi to the character",
  skin = "#f7cfb0",
  hair = "#6e4326",
  hairDark = "#3c2414",
  hairLight = "#c4935a",
  shirt = "#9c9ba0",
  tee = "#f4f2ee",
  accent = "#5fb57a",
  paper = "#ebebea",
  ink = "#111111",
  className,
}: MascotPortfolioHeroProps) {
  // Gradient and filter ids are global: make them unique per hero.
  const uid = React.useId().replace(/:/g, "")
  const id = (n: string) => n + uid
  const u = (n: string) => "url(#" + id(n) + ")"

  const rootRef = React.useRef<HTMLDivElement>(null)
  const charRef = React.useRef<HTMLButtonElement>(null)
  // Calques de la figure, renseignés par les ref callbacks et lus par la boucle d'animation.
  const [layers] = React.useState<Layers>(() => ({}))
  const set = (k: keyof Layers) => (el: SVGGElement | null) => {
    layers[k] = el
  }

  const [happy, setHappy] = React.useState(false)
  const [said, setSaid] = React.useState(-1)
  const happyTimer = React.useRef<number | undefined>(undefined)

  const poke = () => {
    setSaid((n) => (n + 1) % Math.max(1, greetings.length))
    setHappy(true)
    window.clearTimeout(happyTimer.current)
    happyTimer.current = window.setTimeout(() => setHappy(false), 2200)
  }
  React.useEffect(() => () => window.clearTimeout(happyTimer.current), [])

  /* The loop writes straight to the SVG: no React re-render at 60fps. */
  React.useEffect(() => {
    const root = rootRef.current
    const char = charRef.current
    if (!root || !char) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let still = mq.matches
    const onMq = () => (still = mq.matches)
    mq.addEventListener("change", onMq)

    let px = 0
    let py = 0
    let lastMove = -1e9
    let gx = 0
    let gy = 0
    let near = 0
    let prev = -1
    let nextBlink = 0
    let blinkAt = -1e9
    let raf = 0
    let visible = true

    const onMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      lastMove = performance.now()
    }
    const onLeave = () => (lastMove = -1e9)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("blur", onLeave)

    const tr = (dx: number, dy: number) => "translate(" + dx.toFixed(2) + " " + dy.toFixed(2) + ")"
    const L = layers

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (prev < 0) {
        prev = now
        nextBlink = now + 1800
      }
      const dt = Math.min(0.05, (now - prev) / 1000)
      prev = now

      const r = char.getBoundingClientRect()
      const cx = r.left + r.width * 0.5
      const cy = r.top + r.height * 0.48
      let tx = 0
      let ty = 0
      let tn = 0
      const idle = now - lastMove > 3500
      if (!idle) {
        const reach = Math.max(innerWidth, innerHeight)
        ;[tx, ty] = aim(px, py, cx, cy, reach * 0.3, reach * 0.26)
        const dist = Math.hypot(px - cx, py - cy)
        tn = Math.max(0, 1 - dist / (r.width * 0.45))
      } else if (!still) {
        // Nobody is there: look around the room on its own.
        const t = now / 1000
        tx = Math.sin(t * 0.45) * 0.55 + Math.sin(t * 1.1) * 0.1
        ty = Math.sin(t * 0.31 + 1) * 0.25
      }

      const rate = still ? 30 : 7
      gx = approach(gx, tx, dt, rate)
      gy = approach(gy, ty, dt, rate)
      near = approach(near, tn, dt, 8)
      const p = pose(gx, gy, near)
      const breathe = still ? 0 : Math.sin(now / 620) * 1.6

      if (!still && now > nextBlink) {
        blinkAt = now
        nextBlink = now + (Math.random() < 0.2 ? 260 : 2200 + Math.random() * 3200)
      }
      const open = still ? 1 : blink((now - blinkAt) / 1000)

      L.body?.setAttribute("transform", tr(p.body.dx, p.body.dy + breathe * 0.4))
      L.head?.setAttribute(
        "transform",
        tr(p.head.dx, p.head.dy + breathe) + " rotate(" + p.head.rot.toFixed(2) + " 300 560)",
      )
      L.earL?.setAttribute("transform", tr(p.ears.dx, p.ears.dy) + " translate(138 380) scale(" + p.ears.lead.toFixed(3) + " 1) translate(-138 -380)")
      L.earR?.setAttribute("transform", tr(p.ears.dx, p.ears.dy) + " translate(462 380) scale(" + p.ears.trail.toFixed(3) + " 1) translate(-462 -380)")
      L.hair?.setAttribute("transform", tr(p.hair.dx, p.hair.dy))
      L.fringe?.setAttribute("transform", tr(p.fringe.dx, p.fringe.dy))
      L.blush?.setAttribute("transform", tr(p.blush.dx, p.blush.dy))
      L.face?.setAttribute("transform", tr(p.face.dx, p.face.dy))
      L.nose?.setAttribute("transform", tr(p.nose.dx, p.nose.dy))
      L.brows?.setAttribute("transform", tr(p.brows.dx, p.brows.dy))
      L.eyes?.setAttribute(
        "transform",
        tr(p.eyes.dx, p.eyes.dy) +
          " translate(300 350) scale(" + p.eyes.scale.toFixed(3) + " " + (p.eyes.scale * open).toFixed(3) + ") translate(-300 -350)",
      )
    }
    raf = requestAnimationFrame(frame)

    // Offscreen, the loop keeps its slot but does no work.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      prev = performance.now()
    })
    io.observe(root)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mq.removeEventListener("change", onMq)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("blur", onLeave)
    }
  }, [layers])

  const chars = (s: string) =>
    Array.from(s).map((c, i) => (
      <span key={i} className="mph-ch">
        {c === " " ? "\u00a0" : c}
      </span>
    ))

  const l3 = Array.from(line3)
  const l3Head = l3.slice(0, -1).join("")
  const l3Tail = l3[l3.length - 1] ?? ""
  const greeting = said >= 0 ? greetings[said % greetings.length] : greetings[0]

  const vars = {
    "--mph-accent": accent,
    "--mph-paper": paper,
    "--mph-ink": ink,
    "--mph-sans": SANS_STACK,
    "--mph-display": DISPLAY_STACK,
    height,
    minHeight,
  } as React.CSSProperties

  const pillInner = (
    <>
      {seeking}
      <em aria-hidden="true">→</em>
    </>
  )

  const badgeInner = (
    <>
      {badge}
      <sup>®</sup>
    </>
  )

  return (
    <div ref={rootRef} className={"mph-root" + (className ? " " + className : "")} style={vars}>
      <style>{CSS}</style>

      <svg className="mph-room" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.13">
          {ROOM.back.map((s, i) => (
            <line key={"b" + i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
          ))}
          {ROOM.rays.map((s, i) => (
            <line key={"r" + i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
          ))}
          {ROOM.depth.map((d, i) => (
            <path key={"d" + i} d={d} />
          ))}
        </g>
      </svg>

      <div className="mph-stage">
        <div className="mph-top">
          <span className="mph-index">
            <b>{index}</b>
            {discipline}
          </span>
          <span className="mph-tagline">{tagline}</span>
          <span className="mph-brace">
            {"{"}
            {collection[0]}/{collection[1]}
            {"}"}
          </span>
          <span className="mph-reel">
            <i aria-hidden="true" />
            <span>
              {reel[0]}
              <br />
              {reel[1]}
            </span>
          </span>
        </div>

        <span className="mph-rule mph-rule-l" aria-hidden="true" />
        <span className="mph-rule mph-rule-r" aria-hidden="true" />

        <h1 className="mph-h1">
          <span className="sr-only">
            {headingLabel ?? [year, initials, line2, line3, word + bracketed].join(" ")}
          </span>
          <span className="mph-line" aria-hidden="true">
            {chars(year)}
            <svg className="mph-arrow" viewBox="0 0 100 100">
              <path d="M14 14 L84 84 M84 30 V84 H30" />
            </svg>
            {chars(initials)}
            <span className="mph-badge">{badgeInner}</span>
          </span>
          <span className="mph-line" aria-hidden="true">
            {chars(line2)}
          </span>
          <span className="mph-line" aria-hidden="true">
            {chars(l3Head)}
            <span className="mph-swash">
              <span className="mph-ch">{l3Tail}</span>
              <svg viewBox="0 0 255 72" preserveAspectRatio="none">
                <path pathLength={1} d="M6 44 C40 18 150 4 222 14 C262 20 258 48 214 58 C150 72 60 70 30 60 C10 53 20 40 60 34" />
              </svg>
            </span>
          </span>
          <span className="mph-line mph-l4" aria-hidden="true">
            {chars(word)}
            <span className="mph-vtag">
              <span>{verticalTag}</span>
              <i />
            </span>
            <span className="mph-bracket">
              <svg viewBox="0 0 100 120" preserveAspectRatio="none">
                <path className="mph-arc-t" vectorEffect="non-scaling-stroke" d="M4 16 Q50 -8 96 16" />
                <path className="mph-arc-b" vectorEffect="non-scaling-stroke" d="M4 104 Q50 128 96 104" />
              </svg>
              {bracketed}
            </span>
            <span className="mph-star">*</span>
          </span>
        </h1>

        <svg className="mph-curl" viewBox="0 0 100 100" aria-hidden="true">
          <path pathLength={1} d="M92 8 C70 6 52 22 58 40 C63 56 84 52 80 36 C76 22 50 30 40 48 C32 62 26 74 16 84 M14 66 L14 86 L34 86" />
        </svg>

        <div className="mph-cta">
        <div className="mph-pill">
          <span className="mph-pill-a">{seekingLabel}</span>
          {href ? (
            <Link className="mph-pill-b" href={href}>
              {pillInner}
            </Link>
          ) : (
            <span className="mph-pill-b" tabIndex={0}>
              {pillInner}
            </span>
          )}
        </div>

        {notes.length > 0 && (
          <div className="mph-notes">
            {notesTitle && <p>{notesTitle}</p>}
            <ul>
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        )}

        <ul className="mph-services">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        </div>

        {/* Fenêtre de navigateur avec balise de code et curseur : le web, cœur du BUT MMI. */}
        <div className="mph-flower" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <rect className="win" x="10" y="20" width="100" height="78" rx="12" />
            <path className="bar" d="M10 32 Q10 20 22 20 H98 Q110 20 110 32 V40 H10 Z" />
            <circle className="dot" cx="23" cy="30" r="3.6" />
            <circle className="dot" cx="34" cy="30" r="3.6" />
            <circle className="dot" cx="45" cy="30" r="3.6" />
            <path className="code" d="M40 56 L28 68 L40 80 M80 56 L92 68 L80 80 M66 52 L54 84" />
            <path className="cursor" d="M84 78 L84 112 L92 104 L98 116 L104 113 L98 101 L109 101 Z" />
          </svg>
        </div>


        <button
          ref={charRef}
          type="button"
          className={"mph-char" + (happy ? " mph-happy" : "")}
          onClick={poke}
          aria-label={characterLabel}
        >
          <svg viewBox={"0 0 " + CW + " " + CH} aria-hidden="true">
            <defs>
              <radialGradient id={id("shade")} cx="46%" cy="40%" r="62%">
                <stop offset="0.55" stopColor="#7a2e14" stopOpacity="0" />
                <stop offset="1" stopColor="#7a2e14" stopOpacity="0.34" />
              </radialGradient>
              <radialGradient id={id("hi")} cx="36%" cy="30%" r="42%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={id("blush")}>
                <stop offset="0" stopColor="#ff6f6f" stopOpacity="0.55" />
                <stop offset="1" stopColor="#ff6f6f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={id("knit")} cx="38%" cy="22%" r="80%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#000" stopOpacity="0.35" />
              </radialGradient>
              <radialGradient id={id("eye")} cx="40%" cy="35%" r="70%">
                <stop offset="0" stopColor="#3a3a3c" />
                <stop offset="1" stopColor="#050505" />
              </radialGradient>
              <radialGradient id={id("nose")} cx="42%" cy="36%" r="66%">
                <stop offset="0" stopColor="#ff9c82" stopOpacity="0.18" />
                <stop offset="1" stopColor="#b8583a" stopOpacity="0.42" />
              </radialGradient>
              <linearGradient id={id("neck")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6b2a14" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#6b2a14" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id={id("cloth")} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
                <stop offset="1" stopColor="#000" stopOpacity="0.3" />
              </linearGradient>
              <filter id={id("fuzz")} x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <clipPath id={id("mouth")}>
                <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" />
              </clipPath>
              <clipPath id={id("bust")}>
                <path d={BUST} />
              </clipPath>
            </defs>

            <ellipse cx="300" cy="736" rx="240" ry="14" fill="#000" opacity="0.1" />

            <g ref={set("body")}>
              <path d={BUST} style={{ fill: shirt }} />
              <path d={BUST} fill={u("cloth")} />
              <g clipPath={u("bust")}>
                {/* white tee under the open hoodie */}
                <path d="M232 590 Q300 640 368 590 L392 604 L346 720 L254 720 L208 604 Z" fill={tee} />
                <path d="M232 590 Q300 640 368 590 L392 604 L346 720 L254 720 L208 604 Z" fill={u("cloth")} opacity="0.5" />
                {/* hoodie fronts, zipper and seams */}
                <path d="M120 720 C140 660 178 618 214 600 L262 720 Z M480 720 C460 660 422 618 386 600 L338 720 Z" style={{ fill: shirt }} />
                <path d="M214 600 L262 720 M386 600 L338 720" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="4" />
                <path d="M219 612 L262 718 M381 612 L338 718" fill="none" stroke="#55545a" strokeWidth="4" strokeDasharray="3 4" />
                <path d="M130 700 Q150 660 176 640 M470 700 Q450 660 424 640" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="4" strokeLinecap="round" />
              </g>
              {/* neck and tee collar */}
              <path d="M246 500 L354 500 L360 600 Q300 624 240 600 Z" fill={skin} />
              <path d="M246 500 L354 500 L360 600 Q300 624 240 600 Z" fill={u("neck")} />
              <path d="M232 590 Q300 640 368 590" fill="none" stroke="#d8d3c9" strokeWidth="9" strokeLinecap="round" />
              {/* hood bunched around the neck */}
              <path d="M168 622 C168 574 204 548 246 556 L240 596 C214 596 190 606 168 622 Z" style={{ fill: shirt }} />
              <path d="M432 622 C432 574 396 548 354 556 L360 596 C386 596 410 606 432 622 Z" style={{ fill: shirt }} />
              <path d="M168 622 C168 574 204 548 246 556 L240 596 C214 596 190 606 168 622 Z M432 622 C432 574 396 548 354 556 L360 596 C386 596 410 606 432 622 Z" fill="#000" opacity="0.12" stroke="#000" strokeOpacity="0.3" strokeWidth="2.5" />
              <path d="M184 600 C196 578 216 566 238 566 M416 600 C404 578 384 566 362 566" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
              {/* drawstrings */}
              <path d="M238 604 Q232 640 236 676 M362 604 Q368 640 364 676" fill="none" stroke="#ecebe7" strokeWidth="6" strokeLinecap="round" />
              <rect x="231" y="672" width="10" height="18" rx="3" fill="#6d6c72" />
              <rect x="359" y="672" width="10" height="18" rx="3" fill="#6d6c72" />
            </g>

            <g ref={set("head")}>
              <g ref={set("earL")}>
                <ellipse cx="138" cy="380" rx="46" ry="60" fill={skin} />
                <ellipse cx="138" cy="380" rx="46" ry="60" fill={u("shade")} />
                <path d="M150 348 Q118 360 124 392 Q130 416 150 414" fill="none" stroke="#a24c2e" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="136" cy="392" rx="24" ry="22" fill={u("blush")} />
              </g>
              <g ref={set("earR")}>
                <ellipse cx="462" cy="380" rx="46" ry="60" fill={skin} />
                <ellipse cx="462" cy="380" rx="46" ry="60" fill={u("shade")} />
                <path d="M450 348 Q482 360 476 392 Q470 416 450 414" fill="none" stroke="#a24c2e" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="464" cy="392" rx="24" ry="22" fill={u("blush")} />
              </g>

              <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={skin} />
              <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={u("shade")} />
              <path d="M300 150 C402 150 470 226 470 348 C470 472 396 562 300 562 C204 562 130 472 130 348 C130 226 198 150 300 150 Z" fill={u("hi")} />

              <g ref={set("blush")}>
                <ellipse cx="190" cy="430" rx={happy ? 50 : 44} ry={happy ? 34 : 30} fill={u("blush")} />
                <ellipse cx="410" cy="430" rx={happy ? 50 : 44} ry={happy ? 34 : 30} fill={u("blush")} />
              </g>

              <g ref={set("face")}>
                <g ref={set("brows")}>
                  <path d={happy ? "M198 292 Q230 270 264 286" : "M198 300 Q230 282 264 294"} fill="none" stroke="#3b2518" strokeWidth="22" strokeLinecap="round" />
                  <path d={happy ? "M336 286 Q370 270 402 292" : "M336 294 Q370 282 402 300"} fill="none" stroke="#3b2518" strokeWidth="22" strokeLinecap="round" />
                </g>

                <g ref={set("eyes")}>
                  {happy ? (
                    <>
                      <path d="M214 356 Q240 324 266 356" fill="none" stroke="#111" strokeWidth="13" strokeLinecap="round" />
                      <path d="M334 356 Q360 324 386 356" fill="none" stroke="#111" strokeWidth="13" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <ellipse cx="240" cy="350" rx="25" ry="31" fill={u("eye")} />
                      <circle cx="231" cy="336" r="8.5" fill="#fff" />
                      <circle cx="250" cy="361" r="3.5" fill="#fff" opacity="0.8" />
                      <ellipse cx="360" cy="350" rx="25" ry="31" fill={u("eye")} />
                      <circle cx="351" cy="336" r="8.5" fill="#fff" />
                      <circle cx="370" cy="361" r="3.5" fill="#fff" opacity="0.8" />
                    </>
                  )}
                </g>

                <circle cx="206" cy="418" r="4.5" fill="#6b3f2a" opacity="0.85" />
                <circle cx="404" cy="466" r="3.5" fill="#6b3f2a" opacity="0.8" />
                <circle cx="352" cy="540" r="3" fill="#6b3f2a" opacity="0.7" />

                <g transform={happy ? "translate(300 440) scale(1.06 1.12) translate(-300 -440)" : undefined}>
                  <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" fill="#3d0f0f" />
                  <g clipPath={u("mouth")}>
                    <ellipse cx="300" cy="530" rx="46" ry="22" fill="#d9575a" />
                    <path d="M210 436 Q300 456 390 436 L390 474 Q300 490 210 474 Z" fill="#fff" />
                    <path d="M236 516 Q300 500 364 516 L364 540 L236 540 Z" fill="#f3efe9" />
                    <path d="M262 452 V484 M300 456 V488 M338 452 V484" stroke="#000" strokeOpacity="0.08" strokeWidth="2" />
                  </g>
                  <path d="M218 440 Q300 458 382 440 Q376 524 300 530 Q224 524 218 440 Z" fill="none" stroke="#8a3524" strokeOpacity="0.45" strokeWidth="3" />
                  <path d="M208 432 Q212 442 220 446 M392 432 Q388 442 380 446" fill="none" stroke="#a24c2e" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
                </g>

                <g ref={set("nose")}>
                  <ellipse cx="300" cy="414" rx="28" ry="12" fill="#6b2a14" opacity="0.14" />
                  <ellipse cx="300" cy="398" rx="29" ry="26" fill={skin} />
                  <ellipse cx="300" cy="398" rx="29" ry="26" fill={u("nose")} />
                  <ellipse cx="291" cy="387" rx="10" ry="8" fill="#fff" opacity="0.45" />
                </g>
              </g>

              <g ref={set("hair")}>
                <g filter={u("fuzz")}>
                  {/* messy spikes on top */}
                  <path d="M160 180 Q136 130 140 100 Q172 116 194 134 Q188 90 206 62 Q228 92 248 112 Q256 70 284 46 Q294 80 304 104 Q326 66 358 52 Q358 86 362 110 Q390 82 424 74 Q416 106 408 130 Q438 120 466 122 Q452 154 444 180 Z" fill={hair} />
                  <path d="M206 62 Q214 90 226 104 Q220 84 206 62 Z M284 46 Q284 76 292 92 Q292 66 284 46 Z M358 52 Q350 78 352 96 Q356 72 358 52 Z M424 74 Q404 92 396 108 Q412 88 424 74 Z M140 100 Q156 112 170 120 Q154 106 140 100 Z M466 122 Q446 130 434 140 Q452 132 466 122 Z" fill="none" stroke={hairLight} strokeOpacity="0.9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                  {/* main mass, shorter on the sides */}
                  <path d="M122 336 C106 236 146 136 222 106 C268 88 336 88 382 106 C456 136 496 236 478 336 C470 304 460 282 446 262 C400 212 200 212 154 262 C140 282 130 304 122 336 Z" fill={hair} />
                  <path d="M122 336 C106 236 146 136 222 106 C268 88 336 88 382 106 C456 136 496 236 478 336 C470 304 460 282 446 262 C400 212 200 212 154 262 C140 282 130 304 122 336 Z" fill={u("knit")} />
                  <path d="M150 232 Q156 284 132 322 M450 232 Q444 284 468 322 M188 150 Q204 132 236 122 M330 118 Q372 124 404 148" fill="none" stroke={hairDark} strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
                  <path d="M246 128 Q272 116 300 118 M168 200 Q178 176 196 162" fill="none" stroke={hairLight} strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
                </g>
                <g ref={set("fringe")}>
                  <g className="mph-fringe" filter={u("fuzz")}>
                    {/* fringe falling forward over the forehead */}
                    <path d="M150 256 C170 192 240 164 300 164 C362 164 432 192 452 256 Q446 262 430 270 Q422 252 412 238 Q404 258 388 266 Q382 244 372 228 Q364 252 346 262 Q342 240 334 224 Q322 250 302 258 Q300 236 294 220 Q282 248 262 256 Q262 234 256 222 Q244 246 224 254 Q226 232 220 222 Q208 246 188 252 Q192 236 188 228 Q176 246 158 250 Z" fill={hair} />
                    <path d="M150 256 C170 192 240 164 300 164 C362 164 432 192 452 256 Q446 262 430 270 Q422 252 412 238 Q404 258 388 266 Q382 244 372 228 Q364 252 346 262 Q342 240 334 224 Q322 250 302 258 Q300 236 294 220 Q282 248 262 256 Q262 234 256 222 Q244 246 224 254 Q226 232 220 222 Q208 246 188 252 Q192 236 188 228 Q176 246 158 250 Z" fill={u("knit")} opacity="0.7" />
                    <path d="M236 196 Q232 230 222 250 M290 186 Q290 224 280 250 M346 188 Q346 226 336 254 M402 204 Q406 236 404 258" fill="none" stroke={hairDark} strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
                    <path d="M226 238 Q222 246 220 250 M300 238 Q298 248 296 254 M372 240 Q368 250 364 256 M426 252 Q428 260 428 266" fill="none" stroke={hairLight} strokeOpacity="0.85" strokeWidth="6" strokeLinecap="round" />
                  </g>
                </g>
              </g>
            </g>
          </svg>
          <span className="mph-bubble" data-on={happy ? "true" : "false"} aria-live="polite">
            {greeting}
          </span>
        </button>
      </div>
    </div>
  )
}
