/** Geometry of the history road: a winding line through the stops, and the liquid that fills it. */
export type Point = { x: number; y: number };

export const ROAD = { half: 8, stop: 24, drop: 13, lead: 44, step: 4 };

/**
 * Smooth line through the stops. Stops in one row (or one column) are joined by a gentle wave;
 * between rows the road runs to `edge` px from the side of the box and turns back.
 */
export function roadPath(stops: Point[], width: number, edge: number): string {
  const n = (v: number) => v.toFixed(1);
  const column = stops.length > 1 && Math.abs(stops[1].x - stops[0].x) < 4;
  const first = stops[0];
  const heading = column ? 0 : Math.sign(stops[1].x - first.x);
  let d = column ? `M${n(first.x)} ${n(first.y - ROAD.lead)}L${n(first.x)} ${n(first.y)}` : `M${n(first.x - heading * ROAD.lead)} ${n(first.y)}L${n(first.x)} ${n(first.y)}`;

  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1];
    const b = stops[i];
    const wave = i % 2 ? 1 : -1;
    if (column) {
      const h = (b.y - a.y) / 3;
      d += `C${n(a.x + wave * 14)} ${n(a.y + h)} ${n(b.x + wave * 14)} ${n(b.y - h)} ${n(b.x)} ${n(b.y)}`;
    } else if (Math.abs(b.y - a.y) < 24) {
      const w = (b.x - a.x) / 3;
      d += `C${n(a.x + w)} ${n(a.y + wave * 15)} ${n(b.x - w)} ${n(b.y + wave * 15)} ${n(b.x)} ${n(b.y)}`;
    } else {
      const left = a.x < width / 2;
      const x = left ? edge : width - edge;
      const r = Math.min(56, (b.y - a.y) / 2, Math.max(8, Math.abs(a.x - x)), Math.max(8, Math.abs(b.x - x)));
      const s = left ? 1 : -1;
      d += `L${n(x + s * r)} ${n(a.y)}Q${n(x)} ${n(a.y)} ${n(x)} ${n(a.y + r)}L${n(x)} ${n(b.y - r)}Q${n(x)} ${n(b.y)} ${n(x + s * r)} ${n(b.y)}L${n(b.x)} ${n(b.y)}`;
    }
  }
  const last = stops[stops.length - 1];
  const prev = stops[stops.length - 2];
  return d + (column ? `L${n(last.x)} ${n(last.y + ROAD.lead)}` : `L${n(last.x + Math.sign(last.x - prev.x) * ROAD.lead)} ${n(last.y)}`);
}

export type Sample = Point & { nx: number; ny: number };

/** Points every few px along the line, with the direction across it. */
export function sampleRoad(path: SVGPathElement): Sample[] {
  const total = path.getTotalLength();
  const pts: Point[] = [];
  for (let s = 0; s <= total; s += ROAD.step) pts.push(path.getPointAtLength(s));
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: p.x, y: p.y, nx: -(b.y - a.y) / len, ny: (b.x - a.x) / len };
  });
}

const smax = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0);
  return Math.max(a, b) + (h * h) / (4 * k);
};
const round = (r: number, d: number) => (Math.abs(d) < r ? Math.sqrt(r * r - d * d) : r - Math.abs(d));

/**
 * Outline of the liquid from the first stop to `head` (px along the road). Its half-width at every
 * point is the smooth maximum of the stream, the drop leading it and the pools at the stops, so
 * the line swells into each stop and narrows again like water in a channel.
 */
export function streamPath(samples: Sample[], stops: { at: number; r: number }[], head: number): string {
  const right: string[] = [];
  const left: string[] = [];
  const start = stops[0].at;
  const end = Math.min((samples.length - 1) * ROAD.step, head + ROAD.stop * 2);
  // Small steps where the outline closes, so both ends are truly round
  const tips = [start - stops[0].r, ...stops.filter((p) => Math.abs(p.at - head) < 60).map((p) => p.at + p.r), head + ROAD.drop];
  for (let s = 0; s <= end; s += tips.some((e) => Math.abs(s - e) < 5) ? 0.25 : 1) {
    if (s % 1 === 0 && s % ROAD.step && !tips.some((e) => Math.abs(s - e) < 9)) continue;
    let w = round(ROAD.drop, s - head);
    if (s >= start && s <= head) w = smax(w, ROAD.half, 8);
    for (const p of stops) if (p.r > 0.5 && Math.abs(s - p.at) < p.r + 24) w = smax(w, round(p.r, s - p.at), 10);
    if (w <= 0) continue;
    const i = Math.min(samples.length - 2, Math.floor(s / ROAD.step));
    const f = s / ROAD.step - i;
    const [u, v] = [samples[i], samples[i + 1]];
    const x = u.x + (v.x - u.x) * f, y = u.y + (v.y - u.y) * f;
    const nx = u.nx + (v.nx - u.nx) * f, ny = u.ny + (v.ny - u.ny) * f;
    right.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`);
    left.push(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
  }
  return right.length ? `M${right.join("L")}L${left.reverse().join("L")}Z` : "";
}
