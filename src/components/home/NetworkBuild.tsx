import type { CSSProperties } from "react";
import { Icon } from "../Icon";

const W = 560;
const H = 440;
const nodes = [
  { id: "internet", icon: "fa-globe", x: 280, y: 44 },
  { id: "firewall", icon: "fa-shield-halved", x: 280, y: 148 },
  { id: "switch", icon: "fa-network-wired", x: 280, y: 256 },
  { id: "servers", icon: "fa-server", x: 84, y: 256 },
  { id: "storage", icon: "fa-database", x: 476, y: 256 },
  { id: "office-1", icon: "fa-building", x: 140, y: 390 },
  { id: "office-2", icon: "fa-desktop", x: 280, y: 390 },
  { id: "office-3", icon: "fa-laptop", x: 420, y: 390 },
];
/** In the order the current runs: from the internet through the firewall and the switch */
const links = [
  "M280 44V148",
  "M280 148V256",
  "M280 256H84",
  "M280 256H476",
  "M280 256V390",
  "M280 256V306Q280 326 260 326H160Q140 326 140 346V390",
  "M280 256V306Q280 326 300 326H400Q420 326 420 346V390",
];
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * One network, built in the six stages of a project (`stage` 0–5): points to assess, a dashed
 * plan, equipment, live cables, tuning, running traffic. Decorative: the steps beside it say it all.
 */
export function NetworkBuild({ stage, playing }: { stage: number; playing: boolean }) {
  const from = (n: number) => (stage >= n ? "" : undefined);
  return (
    <div aria-hidden="true" className="net" data-playing={playing || undefined} data-plan={from(1)} data-devices={from(2)} data-live={from(3)} data-tuned={from(4)} data-running={from(5)}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {links.map((d, i) => (
          <g key={d} style={vars({ "--i": i })}>
            <path d={d} className="net-plan" />
            <path d={d} pathLength={1} className="net-cable" />
            <path d={d} pathLength={1} className="net-pulse" />
          </g>
        ))}
      </svg>
      {nodes.map((n, i) => (
        <span key={n.id} data-node={n.id} className="net-node" style={vars({ "--i": i, left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` })}>
          <span className="net-point" />
          <span className="net-device"><Icon name={n.icon} /></span>
          {i > 0 && <span className="net-check"><Icon name="fa-check" /></span>}
        </span>
      ))}
      <span className="net-lens"><Icon name="fa-magnifying-glass" /></span>
    </div>
  );
}
