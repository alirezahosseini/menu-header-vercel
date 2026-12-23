import type { CSSProperties } from "react";

/* Drawn on a 720 × 400 ground; every building stands on y = 400 */
const W = 720, H = 400;

type Block = { x: number; w: number; h: number; cols: number; rows: number; fill: string; door?: boolean };
/** Back to front. A larger organisation keeps the smaller buildings and adds its own behind them. */
const BLOCKS: { level: number; blocks: Block[] }[] = [
  {
    level: 2,
    blocks: [
      { x: 318, w: 178, h: 384, cols: 5, rows: 14, fill: "fill-storm-30" },
      { x: 496, w: 204, h: 132, cols: 6, rows: 4, fill: "fill-storm-20" },
    ],
  },
  { level: 1, blocks: [{ x: 158, w: 190, h: 232, cols: 5, rows: 8, fill: "fill-storm-20" }] },
  { level: 0, blocks: [{ x: 20, w: 170, h: 96, cols: 4, rows: 2, fill: "fill-storm-10", door: true }] },
];

function Windows({ x, w, h, cols, rows, door }: Block) {
  const pad = 18, gap = 9;
  const ww = (w - pad * 2 - gap * (cols - 1)) / cols;
  const pitch = (h - 30) / rows;
  return Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    if (door && r === rows - 1 && (c === 1 || c === 2)) return null;
    const lit = (c * 7 + r * 5 + c * r) % 4 !== 0; // some rooms stay dark
    return (
      <rect
        key={i}
        x={x + pad + c * (ww + gap)}
        y={H - h + 18 + r * pitch}
        width={ww}
        height={pitch * 0.56}
        rx={1.5}
        className={lit ? "window lit" : "window"}
        style={{ "--d": `${350 + (rows - r) * 45 + ((c * 37) % 90)}ms` } as CSSProperties}
      />
    );
  });
}

/**
 * The visitor's organisation as buildings that rise with the chosen size; sizes not chosen are
 * dashed plans. A pointer shortcut for the size choice beside it, which is the real control.
 */
export function SizeBuilding({ level, onPick }: { level: number; onPick: (level: number) => void }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="size-building">
      {BLOCKS.map(({ level: at, blocks }) => (
        <g key={at} data-built={at <= level || undefined} onClick={() => onPick(at)} className="building">
          {blocks.map((b) => (
            <rect key={b.x} x={b.x} y={H - b.h} width={b.w} height={b.h + 4} className="plan" />
          ))}
          <g className="rise" style={{ "--h": `${Math.max(...blocks.map((b) => b.h)) + 8}px` } as CSSProperties}>
            {blocks.map((b) => (
              <g key={b.x}>
                <rect x={b.x} y={H - b.h} width={b.w} height={b.h + 4} className={b.fill} />
                <Windows {...b} />
              </g>
            ))}
            {at === 0 && <path d="M84 400v-32h42v32zM72 356h66v6H72z" className="fill-okr-50" />}
          </g>
        </g>
      ))}
    </svg>
  );
}
