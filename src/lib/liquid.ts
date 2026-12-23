/** Physical corner that holds the badge. Callers pick it per direction (see useLang().dir). */
export type ScoopCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type Geometry = { badge: number; gap: number; fillet: number; radius: number };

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

/** The round badge at rest, as a subpath of the same shape. */
export function badgePath(w: number, h: number, corner: ScoopCorner, { badge }: Geometry): string {
  const c = badge / 2;
  const x = corner.endsWith("right") ? w - c : c;
  const y = corner.startsWith("bottom") ? h - c : c;
  return `M${x - c} ${y}a${c} ${c} 0 1 0 ${badge} 0a${c} ${c} 0 1 0 ${-badge} 0Z`;
}

const CELL = 2; // px; contour points are interpolated, so curves stay smooth

/**
 * The card and its badge as two drops of one liquid.
 *
 * Both are signed distance fields. A smooth minimum joins them: `blend` (px) is how far they
 * attract each other, `pull` (px) how far the badge has moved towards the card. The outline is the
 * zero line of the joined field, traced with marching squares, so a neck forms, widens and tears
 * like a real drop. Only a small window around the corner is traced; the rest is straight edges.
 */
export function liquidPath(w: number, h: number, corner: ScoopCorner, g: Geometry, blend: number, pull: number): string {
  const { badge, gap, fillet: f, radius: r } = g;
  const c = badge / 2;
  const reach = c + gap + f; // circle on which the notch's fillet centres lie
  const e = c + Math.sqrt(reach ** 2 - (c - f) ** 2);
  const b = c + pull * Math.SQRT1_2;
  const size = Math.ceil((e + 6) / CELL) * CELL;

  // Distance to the notched card = distance to its core (inset by the fillet radius) minus that radius
  const card = (x: number, y: number) => {
    const dc = Math.hypot(x - c, y - c) || 1e-6;
    const inset = Math.min(x - f, y - f, dc - reach);
    if (inset >= 0) return -inset - f;
    let d = Math.min(Math.hypot(x - f, y - Math.max(y, e)), Math.hypot(x - Math.max(x, e), y - f));
    const qx = c + ((x - c) / dc) * reach;
    const qy = c + ((y - c) / dc) * reach;
    if (qx >= f && qy >= f) d = Math.min(d, Math.abs(dc - reach));
    return d - f;
  };
  const field = (x: number, y: number) => {
    const d1 = card(x, y);
    const d2 = Math.hypot(x - b, y - b) - c;
    const m = Math.max(blend - Math.abs(d1 - d2), 0);
    const joined = Math.min(d1, d2) - (blend > 0 ? (m * m) / (4 * blend) : 0);
    // never bulges past the card's own rounded corner
    const box = x < r && y < r ? Math.hypot(x - r, y - r) - r : Math.max(-x, -y);
    return Math.max(joined, box);
  };

  const n = size / CELL + 1; // cells start one step outside the card
  const at = (i: number) => (i - 1) * CELL;
  const v = new Float64Array((n + 1) * (n + 1));
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) v[j * (n + 1) + i] = field(at(i), at(j));

  type Pt = { x: number; y: number };
  const next = new Map<number, { to: number; p: Pt }>();
  const targets = new Set<number>();
  const ends = new Map<number, Pt>();
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const o = j * (n + 1) + i;
      const [tl, tr, br, bl] = [v[o], v[o + 1], v[o + n + 2], v[o + n + 1]];
      const code = (tl < 0 ? 8 : 0) | (tr < 0 ? 4 : 0) | (br < 0 ? 2 : 0) | (bl < 0 ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const lerp = (p: number, q: number) => (p / (p - q)) * CELL;
      const T = { k: o * 2, p: { x: at(i) + lerp(tl, tr), y: at(j) } };
      const B = { k: (o + n + 1) * 2, p: { x: at(i) + lerp(bl, br), y: at(j + 1) } };
      const L = { k: o * 2 + 1, p: { x: at(i), y: at(j) + lerp(tl, bl) } };
      const R = { k: (o + 1) * 2 + 1, p: { x: at(i + 1), y: at(j) + lerp(tr, br) } };
      // Segments run with the liquid on the same side, so they chain head to tail
      const add = (s: typeof T, t: typeof T) => { next.set(s.k, { to: t.k, p: s.p }); targets.add(t.k); ends.set(t.k, t.p); };
      switch (code) {
        case 1: add(L, B); break;
        case 2: add(B, R); break;
        case 3: add(L, R); break;
        case 4: add(R, T); break;
        case 5: add(L, T); add(R, B); break;
        case 6: add(B, T); break;
        case 7: add(L, T); break;
        case 8: add(T, L); break;
        case 9: add(T, B); break;
        case 10: add(T, R); add(B, L); break;
        case 11: add(T, R); break;
        case 12: add(R, L); break;
        case 13: add(R, B); break;
        case 14: add(B, L); break;
      }
    }
  }

  const flipX = corner.endsWith("right");
  const flipY = corner.startsWith("bottom");
  const p = (x: number, y: number) => `${(flipX ? w - x : x).toFixed(2)} ${(flipY ? h - y : y).toFixed(2)}`;
  const follow = (start: number) => {
    const pts: Pt[] = [];
    let k = start;
    for (let s = next.get(k); s; s = next.get(k)) {
      pts.push(s.p);
      next.delete(k);
      k = s.to;
    }
    const last = ends.get(k);
    if (k !== start && last) pts.push(last);
    return pts;
  };
  // Quadratic curves through the midpoints: the traced points become one smooth line
  const mid = (a: Pt, q: Pt) => p((a.x + q.x) / 2, (a.y + q.y) / 2);
  const line = (pts: Pt[]) =>
    pts.length < 3
      ? pts.map((q) => `L${p(q.x, q.y)}`).join("")
      : `L${p(pts[0].x, pts[0].y)}${pts.slice(1, -1).map((q, i) => `Q${p(q.x, q.y)} ${mid(q, pts[i + 2])}`).join("")}L${p(pts.at(-1)!.x, pts.at(-1)!.y)}`;
  const ring = (pts: Pt[]) => `M${mid(pts.at(-1)!, pts[0])}${pts.map((q, i) => `Q${p(q.x, q.y)} ${mid(q, pts[(i + 1) % pts.length])}`).join("")}Z`;

  // The open line is the card's own edge; any closed ones are the badge while it is still apart
  const open = [...next.keys()].find((k) => !targets.has(k));
  let edge = open === undefined ? [] : follow(open);
  if (edge.length && edge[0].x > edge[0].y) edge = edge.reverse(); // from the side edge to the top edge
  let d = "";
  const out = flipX !== flipY ? 0 : 1;
  const arc = (x: number, y: number) => `A${r} ${r} 0 0 ${out} ${p(x, y)}`;
  d += `M${p(size, 0)}L${p(w - r, 0)}${arc(w, r)}L${p(w, h - r)}${arc(w - r, h)}L${p(r, h)}${arc(0, h - r)}L${p(0, size)}${line(edge)}Z`;
  while (next.size) {
    const loop = follow(next.keys().next().value!);
    if (loop.length > 2) d += ring(loop);
  }
  return d;
}
