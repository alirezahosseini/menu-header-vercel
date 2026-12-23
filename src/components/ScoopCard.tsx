import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Physical corner that holds the badge. Callers pick it per direction (see useLang().dir). */
export type ScoopCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
type Geometry = { badge: number; gap: number; fillet: number; radius: number };

/**
 * Card outline with one corner cut by a notch that is concentric with a round badge:
 * notch radius = badge radius + gap, so the gap is even all the way round. Where the notch meets
 * the straight edges, a fillet (tangent to both) rounds the point.
 *
 * Built for the top-left corner, then mirrored; each mirror flips the arc sweep.
 */
export function scoopPath(w: number, h: number, corner: ScoopCorner, { badge, gap, fillet: f, radius: r }: Geometry): string {
  const c = badge / 2; // the badge sits flush in the corner, so its centre is (c, c)
  const R = c + gap;
  // Fillet circle: touches the edge (centre at depth f) and the notch circle from outside (distance R + f)
  const e = c + Math.sqrt((R + f) ** 2 - (c - f) ** 2);
  const k = R / (R + f);
  const near = c + (f - c) * k;
  const far = c + (e - c) * k;

  const flipX = corner.endsWith("right");
  const flipY = corner.startsWith("bottom");
  const p = (x: number, y: number) => `${(flipX ? w - x : x).toFixed(2)} ${(flipY ? h - y : y).toFixed(2)}`;
  const out = flipX !== flipY ? 0 : 1; // convex corners
  const arc = (rad: number, sweep: number, x: number, y: number) => `A${rad} ${rad} 0 0 ${sweep} ${p(x, y)}`;

  return [
    `M${p(e, 0)}`,
    `L${p(w - r, 0)}`, arc(r, out, w, r),
    `L${p(w, h - r)}`, arc(r, out, w - r, h),
    `L${p(r, h)}`, arc(r, out, 0, h - r),
    `L${p(0, e)}`, arc(f, out, near, far),
    arc(R, 1 - out, far, near),
    arc(f, out, e, 0),
    "Z",
  ].join("");
}

/**
 * Surface with a scoop corner. Geometry comes from CSS custom properties, so a class or a media
 * query can change it: --scoop-badge, --scoop-gap, --scoop-fillet, --scoop-radius (see index.css).
 */
export function ScoopCard({ corner, badge, className = "", children }: { corner: ScoopCorner; badge: ReactNode; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [d, setD] = useState("");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => {
      const cs = getComputedStyle(el);
      const v = (name: string) => parseFloat(cs.getPropertyValue(name)) || 0;
      const { offsetWidth: w, offsetHeight: h } = el;
      if (w && h) setD(scoopPath(w, h, corner, { badge: v("--scoop-badge"), gap: v("--scoop-gap"), fillet: v("--scoop-fillet"), radius: v("--scoop-radius") }));
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [corner]);

  return (
    <div ref={ref} data-corner={corner} className={`scoop ${className}`}>
      <svg aria-hidden="true" className="scoop-surface">
        <path d={d} />
      </svg>
      {children}
      <span aria-hidden="true" className="scoop-badge">
        {badge}
      </span>
    </div>
  );
}
