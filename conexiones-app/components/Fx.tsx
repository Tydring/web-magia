"use client";

/**
 * Client-side motion and SVG thread ("el hilo") controller for the Conexiones landing page.
 *
 * Architecture:
 * - Signature animation: a continuous red SVG thread (`#hilo-svg`) measured directly
 *   against the live page layout. It hangs in long vertical bezier curves (no sharp
 *   corners), threads through the three `[data-hilo-node]` points in `#experiencia`,
 *   and uses a calculated `stroke-dasharray` mask so it appears to pass behind any text
 *   or media element it crosses.
 * - Scroll drawing: a `<clipPath>` rectangle (`#hilo-clip-rect`) expands smoothly as
 *   the visitor scrolls, leaving `stroke-dasharray` dedicated strictly to element cuts.
 * - Quiet motion layer: masked hero line reveals (`[data-line-inner]`), 24px section
 *   rises (`[data-reveal]` / `[data-rc]`), and subtle 1.05 -> 1.0 poster settles (`[data-zoom]`).
 * - Accessibility: when `prefers-reduced-motion: reduce` is active, all content is
 *   immediately visible and the thread renders static while still recomputing on resize
 *   so it never overlaps text.
 */

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* -------------------------------------------------------------------------- */
/* Thread geometry tuning constants                                           */
/* -------------------------------------------------------------------------- */

/** Clearance (px) around content boxes when choosing which margin the thread hangs in. */
const CLEAR = 10;

/**
 * Padding (px) around content boxes when cutting the thread behind elements.
 * Must stay smaller than `CLEAR` so mobile side margins (~24px) do not wipe out
 * the entire vertical run.
 */
const CUT_PAD = 8;

/** Minimum visible dash length (px); shorter fragments are discarded as visual noise. */
const MIN_RUN = 30;

/** Sampling step (px) along the SVG path when detecting intersections with content boxes. */
const SAMPLE = 6;

/** Minimum vertical drop (px) required per 1px of horizontal travel to prevent sharp elbows. */
const SWEEP = 1.9;

/** Floor for any lateral bezier transition height (px). */
const MIN_SWEEP = 96;

/** Responsive outer margin (px) keeping the thread off the raw viewport edge. */
const edgeInset = (W: number) => Math.max(8, Math.min(26, W * 0.018));

type Box = { t: number; b: number; l: number; r: number };
type Pt = { x: number; y: number };

/* -------------------------------------------------------------------------- */
/* DOM measurement helpers                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Returns an element's final resting bounding box in document coordinates,
 * undoing any active GSAP translate/scale transform on animated ancestors
 * (`[data-rc]`, `[data-line-inner]`, `[data-zoom]`). Without this, the thread
 * would measure elements mid-animation and drift out of alignment after reveal.
 */
function settledBounds(el: HTMLElement): Box {
  const r = el.getBoundingClientRect();
  const box = { t: r.top + window.scrollY, b: r.bottom + window.scrollY, l: r.left, r: r.right };
  const moved = el.closest<HTMLElement>("[data-rc], [data-line-inner], [data-zoom]");
  if (!moved) return box;
  const tr = getComputedStyle(moved).transform;
  if (!tr || tr === "none") return box;
  let m: DOMMatrixReadOnly;
  try {
    m = new DOMMatrixReadOnly(tr);
  } catch {
    return box;
  }
  // Invert scale around the animated ancestor's resting center point.
  const mr = moved.getBoundingClientRect();
  const cx = mr.left + mr.width / 2 - m.e;
  const cy = mr.top + window.scrollY + mr.height / 2 - m.f;
  const undo = (v: number, c: number, k: number) => (Math.abs(k) < 0.001 ? v : c + (v - c) / k);
  return {
    t: undo(box.t - m.f, cy, m.d),
    b: undo(box.b - m.f, cy, m.d),
    l: undo(box.l - m.e, cx, m.a),
    r: undo(box.r - m.e, cx, m.a),
  };
}

/** Collects resting bounding boxes for all foreground content the thread should avoid or pass behind. */
function contentBoxes(): Box[] {
  const sel =
    "main h1, main h2, main h3, main p, main dl, main a, main img, main video, main blockquote, main iframe, footer p, footer nav";
  const out: Box[] = [];
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    // Hero background artwork is decorative; the thread is allowed over it.
    if (el.tagName === "IMG" && el.closest("#hero")) return;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    out.push(settledBounds(el));
  });
  return out;
}

const inflate = (b: Box, p: number): Box => ({ t: b.t - p, b: b.b + p, l: b.l - p, r: b.r + p });

/** Returns sorted center coordinates of `[data-hilo-node]` knots in `#experiencia`. */
function nodePoints(): Pt[] {
  const out: Pt[] = [];
  document.querySelectorAll<HTMLElement>("[data-hilo-node]").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width < 1 && rect.height < 1) return;
    const b = settledBounds(el);
    out.push({ x: (b.l + b.r) / 2, y: (b.t + b.b) / 2 });
  });
  return out.sort((a, b) => a.y - b.y);
}

/** Rounds coordinates to 0.1px to keep SVG path strings compact. */
const round1 = (n: number) => Math.round(n * 10) / 10;

/* -------------------------------------------------------------------------- */
/* Thread path generation and behind-content cut masking                      */
/* -------------------------------------------------------------------------- */

/** Finds the free horizontal corridor to the right of content within vertical range [y1, y2]. */
function bandRight(y1: number, y2: number, boxes: Box[], W: number): [number, number] {
  let maxR = 0;
  for (const b of boxes) if (b.b > y1 && b.t < y2) maxR = Math.max(maxR, b.r);
  const edge = edgeInset(W);
  const hi = W - edge;
  const lo = Math.min(maxR + 2, hi);
  return lo < hi ? [lo, hi] : [hi, hi];
}

/** Finds the free horizontal corridor to the left of content within vertical range [y1, y2]. */
function bandLeft(y1: number, y2: number, boxes: Box[], W: number): [number, number] {
  let minL = W;
  for (const b of boxes) if (b.b > y1 && b.t < y2) minL = Math.min(minL, b.l);
  const lo = edgeInset(W);
  const hi = Math.max(minL - 2, lo);
  return lo < hi ? [lo, hi] : [lo, lo];
}

/** Computes minimum vertical drop needed for a smooth horizontal transition of `dx` pixels. */
const sweep = (dx: number) => Math.max(MIN_SWEEP, Math.abs(dx) * SWEEP);

/**
 * Converts waypoints into an SVG path string using cubic beziers with vertical tangents.
 * Control handles are 45% of each segment's vertical span (< 50%), guaranteeing handles
 * never cross and the curve never kinks or loops back on itself.
 */
function smooth(pts: Pt[]): string {
  let d = `M ${round1(pts[0].x)} ${round1(pts[0].y)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (Math.abs(b.x - a.x) < 0.4) {
      d += ` L ${round1(b.x)} ${round1(b.y)}`;
      continue;
    }
    const h = (b.y - a.y) * 0.45;
    d += ` C ${round1(a.x)} ${round1(a.y + h)}, ${round1(b.x)} ${round1(b.y - h)}, ${round1(b.x)} ${round1(b.y)}`;
  }
  return d;
}

/**
 * Measures the current document layout and constructs the full-page thread path
 * plus inflated content cut boxes. Returns `null` if the document is not measurable yet.
 */
function buildPath(): { d: string; cuts: Box[]; w: number; h: number } | null {
  const H = document.documentElement.scrollHeight;
  const W = document.documentElement.clientWidth;
  if (!H || !W) return null;

  const hero = document.getElementById("hero");
  const footer = document.querySelector("footer");
  const fromY = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
  const toY = footer ? footer.getBoundingClientRect().top + window.scrollY : H;

  const raw = contentBoxes();
  const boxes = raw.map((b) => inflate(b, CLEAR));
  const nodes = nodePoints();
  const mid = W / 2;
  const startY = fromY + 28;
  const endY = toY - 8;
  if (endY - startY < 240) return null;

  const hangSpot = (y1: number, y2: number, side: "R" | "L", toward: number) => {
    const [lo, hi] = side === "R" ? bandRight(y1, y2, boxes, W) : bandLeft(y1, y2, boxes, W);
    const amp = Math.min(9, Math.max(0, (hi - lo) / 2 - 2));
    const base = Math.min(Math.max(toward, lo + amp), hi - amp);
    return { base, amp };
  };

  const pickSide = (y1: number, y2: number, toward: number) => {
    const left = hangSpot(y1, y2, "L", toward);
    const right = hangSpot(y1, y2, "R", toward);
    return Math.abs(left.base - toward) <= Math.abs(right.base - toward) ? left : right;
  };

  const pts: Pt[] = [{ x: mid, y: startY }];
  const at = () => pts[pts.length - 1];
  const push = (x: number, y: number) => pts.push({ x, y: Math.max(y, at().y + 8) });

  /** Appends a gently swaying vertical descent down to `yEnd`. */
  const hangTo = (yEnd: number, x: number, amp: number) => {
    const span = yEnd - at().y;
    if (span <= 24) return;
    const segs = Math.max(1, Math.round(span / 620));
    const step = span / segs;
    const from = at().y;
    for (let i = 1; i <= segs; i++) {
      push(i === segs ? x : x + (i % 2 === 1 ? amp : -amp), from + step * i);
    }
  };

  // Reserve vertical space for the closing inward curve above the footer.
  const inwardDx = W * 0.06;
  const tailY = endY - sweep(inwardDx);

  const chanX = nodes.length ? nodes[0].x : mid;
  const knotTop = nodes.length ? nodes[0].y : 0;
  const knotBottom = nodes.length ? nodes[nodes.length - 1].y : 0;

  // Only thread through `#experiencia` knots when there is room for smooth entry and exit curves.
  const threading =
    nodes.length > 0 &&
    knotTop - startY > sweep(chanX - mid) &&
    tailY - knotBottom > MIN_SWEEP;

  if (threading) {
    // Curve cleanly from hero center into the reserved `#experiencia` channel, drop taut through knots.
    push(chanX, startY + sweep(chanX - mid));
    hangTo(knotTop, chanX, 0);
    for (const n of nodes) push(n.x, n.y);
    // After the knots, drift into the nearest open margin for the lower sections.
    const spot = pickSide(knotBottom, tailY, chanX);
    push(spot.base, knotBottom + sweep(spot.base - chanX));
    hangTo(tailY, spot.base, spot.amp);
  } else {
    const spot = pickSide(startY, tailY, mid);
    push(spot.base, startY + sweep(spot.base - mid));
    hangTo(tailY, spot.base, spot.amp);
  }

  push(at().x < mid ? at().x + inwardDx : at().x - inwardDx, endY);
  return { d: smooth(pts), cuts: raw.map((b) => inflate(b, CUT_PAD)), w: W, h: H };
}

/**
 * Samples the rendered SVG path every `SAMPLE` pixels and builds a `stroke-dasharray`
 * pattern that hides segments overlapping any content box. Using a dash pattern keeps
 * the geometry to a handful of cubic beziers (cheap to repaint under blur on mobile).
 */
function cutPattern(path: SVGPathElement, cuts: Box[]): { dash: string; offset: number } {
  const none = { dash: "none", offset: 0 };
  const total = path.getTotalLength();
  if (!total) return none;

  const vis: [number, number][] = [];
  let start: number | null = 0;
  for (let s = 0; s <= total; s += SAMPLE) {
    const p = path.getPointAtLength(s);
    const covered = cuts.some((b) => p.y > b.t && p.y < b.b && p.x > b.l && p.x < b.r);
    if (covered) {
      if (start !== null) vis.push([start, s]);
      start = null;
    } else if (start === null) {
      start = s;
    }
  }
  if (start !== null) vis.push([start, total]);

  const keep = vis.filter(([a, b]) => b - a >= MIN_RUN);
  const drawn = keep.reduce((n, [a, b]) => n + (b - a), 0);
  // Fall back to an uncut thread if narrow viewports hide over 70% of the path.
  if (!keep.length || drawn < total * 0.3) return none;

  const parts: number[] = [];
  keep.forEach(([a, b], i) => {
    if (i > 0) parts.push(a - keep[i - 1][1]); // hidden gap
    parts.push(b - a); // visible run
  });
  // Trailing gap longer than the full path prevents the dash pattern from repeating.
  parts.push(total);
  return { dash: parts.map(round1).join(" "), offset: -keep[0][0] };
}

let lastPathSignature = "";

/**
 * Recomputes and writes the SVG path, viewBox, and cut mask to `#hilo-svg`.
 * Returns `true` when the path changed (signaling ScrollTrigger to refresh).
 */
function applyPath(): boolean {
  const res = buildPath();
  const svg = document.getElementById("hilo-svg") as SVGSVGElement | null;
  if (!res || !svg) return false;
  if (res.d === lastPathSignature) return false;
  lastPathSignature = res.d;

  // 1:1 pixel viewBox ensures stroke widths and dash lengths map directly to CSS pixels.
  svg.setAttribute("viewBox", `0 0 ${res.w} ${res.h}`);
  const paths = [...document.querySelectorAll<SVGPathElement>("path.hilo-main")];
  paths.forEach((p) => {
    p.setAttribute("d", res.d);
    p.removeAttribute("vector-effect");
  });

  const pat = paths.length ? cutPattern(paths[0], res.cuts) : { dash: "none", offset: 0 };
  paths.forEach((p) => {
    p.setAttribute("stroke-dasharray", pat.dash);
    p.setAttribute("stroke-dashoffset", String(round1(pat.offset)));
  });

  // Default to fully visible; the scroll listener shrinks and animates height when motion is on.
  const clip = document.getElementById("hilo-clip-rect");
  if (clip) {
    clip.setAttribute("width", String(res.w));
    clip.setAttribute("height", String(res.h));
  }
  return true;
}

/* -------------------------------------------------------------------------- */
/* React lifecycle wrapper                                                    */
/* -------------------------------------------------------------------------- */

export default function Fx() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reset cache on mount (important for React StrictMode double-invocation in dev).
    lastPathSignature = "";
    applyPath();

    if (reduced) {
      gsap.set("[data-line-inner]", { yPercent: 0, opacity: 1 });
      gsap.set("[data-rc]", { opacity: 1, y: 0 });
      gsap.set(".hilo-punto", { opacity: 1 });
      const onStatic = () => applyPath();
      window.addEventListener("resize", onStatic);
      window.addEventListener("load", onStatic);
      const ro = new ResizeObserver(onStatic);
      ro.observe(document.body);
      return () => {
        window.removeEventListener("resize", onStatic);
        window.removeEventListener("load", onStatic);
        ro.disconnect();
      };
    }

    gsap.registerPlugin(ScrollTrigger);

    let drawMain = () => {};

    const ctx = gsap.context(() => {
      // 1. Hero typography: masked upward reveal with 80ms stagger.
      gsap.set("[data-line-inner]", { yPercent: 110 });
      gsap.to("[data-line-inner]", {
        yPercent: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.15,
      });

      // 2. Hero thread beat: draws beneath the main title once headlines settle.
      const heroPath = document.querySelector<SVGPathElement>("#hilo-hero-path");
      if (heroPath) {
        const len = heroPath.getTotalLength();
        gsap.set(heroPath, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(heroPath, { strokeDashoffset: 0, duration: 2, ease: "expo.inOut", delay: 1.15 });
      }

      // 3. Full-page thread: scrubbed clip rectangle leading slightly ahead of scroll position.
      let mainST: ScrollTrigger | null = null;
      drawMain = () => {
        mainST?.kill();
        mainST = null;
        const clip = document.getElementById("hilo-clip-rect");
        if (!clip) return;
        clip.setAttribute("height", "0");
        const head = { y: 0 };
        const setY = gsap.quickTo(head, "y", {
          duration: 0.45,
          ease: "power2.out",
          onUpdate: () => clip.setAttribute("height", String(Math.max(0, Math.round(head.y)))),
        });
        const update = () => setY(window.scrollY + window.innerHeight * 0.62);
        update();
        mainST = ScrollTrigger.create({
          trigger: document.documentElement,
          start: 0,
          end: "max",
          onUpdate: update,
          onRefresh: update,
        });
      };
      drawMain();

      // 4. Experience section knots fade in as the thread reaches them.
      gsap.set(".hilo-punto", { opacity: 0 });
      gsap.to(".hilo-punto", {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: "#experiencia",
          start: "top 65%",
          end: "center 55%",
          scrub: 0.8,
        },
      });

      // 5. Quiet layer: staggered 24px upward section reveals (play once).
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((sec) => {
        const kids = sec.querySelectorAll("[data-rc]");
        if (!kids.length) return;
        gsap.set(kids, { opacity: 0, y: 24 });
        gsap.to(kids, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: sec, start: "top 70%", once: true },
        });
      });

      // 6. Quiet layer: poster gently settles from 1.05x to 1x on entry.
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.05 },
          {
            scale: 1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: img, start: "top 80%", once: true },
          }
        );
      });
    });

    // Re-measure when web fonts, images, or viewport dimensions shift document height.
    let debounceTimer: ReturnType<typeof setTimeout>;
    const recompute = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (applyPath()) {
          drawMain();
          ScrollTrigger.refresh();
        }
      }, 150);
    };

    window.addEventListener("resize", recompute);
    window.addEventListener("load", recompute);
    const ro = new ResizeObserver(recompute);
    ro.observe(document.body);

    return () => {
      clearTimeout(debounceTimer);
      window.removeEventListener("resize", recompute);
      window.removeEventListener("load", recompute);
      ro.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}
