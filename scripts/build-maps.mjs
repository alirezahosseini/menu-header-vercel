/**
 * Builds public/maps/brand-map.json for the hero's import → distribution map.
 * Run: `node scripts/build-maps.mjs` (needs the devDependencies; the site ships no map library).
 *
 * Sources (both open licences, credited in the slide and in REVIEW/PR notes):
 * - World: Natural Earth 1:110m countries via `world-atlas` (public domain / ISC).
 * - Iran provinces: geoBoundaries gbOpen IRN ADM1 (simplified), built from OpenStreetMap
 *   (© OpenStreetMap contributors, ODbL 1.0). Includes Abu Musa, Greater and Lesser Tunb in
 *   Hormozgan; the script fails if any of them is missing.
 *
 * Geometry is pre-projected to SVG path strings, so the browser only draws paths.
 * Iran in the world scene is drawn from the provinces outline (not Natural Earth) so both
 * scenes show the same, complete territory.
 */
import { geoArea, geoContains, geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { createRequire } from "node:module";
import { feature, merge } from "topojson-client";
import { topology } from "topojson-server";
import { presimplify, simplify, quantile } from "topojson-simplify";

const require = createRequire(import.meta.url);
const IRN_URL =
  "https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IRN/ADM1/geoBoundaries-IRN-ADM1_simplified.geojson";
const IRN_FILE = new URL("./map-src/geoBoundaries-IRN-ADM1_simplified.geojson", import.meta.url);

async function loadIran() {
  try {
    await access(IRN_FILE);
  } catch {
    const res = await fetch(IRN_URL);
    if (!res.ok) throw new Error(`download failed: ${res.status}`);
    await mkdir(new URL("./map-src/", import.meta.url), { recursive: true });
    await writeFile(IRN_FILE, Buffer.from(await res.arrayBuffer()));
  }
  return JSON.parse(await readFile(IRN_FILE, "utf8"));
}

const round = (d) => d.replace(/(\d+\.\d)\d+/g, "$1");
/* world scene is ~1000px wide: whole pixels are enough */
const roundInt = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(+n)));

/* ---------- Iran provinces: merge split features, simplify, keep islands ---------- */
const irnRaw = await loadIran();
const byIso = new Map();
for (const f of irnRaw.features) {
  const id = f.properties.shapeISO && f.properties.shapeISO !== "None" ? f.properties.shapeISO : "IR-07"; // Tehran has no ISO in the source
  const polys = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates];
  /* geoBoundaries uses RFC 7946 winding (counter-clockwise outer rings); d3 needs clockwise,
     otherwise a polygon means "the whole globe except this province" */
  const fixed = polys.map((poly) =>
    geoArea({ type: "Polygon", coordinates: poly }) > 2 * Math.PI ? poly.map((ring) => [...ring].reverse()) : poly,
  );
  byIso.set(id, [...(byIso.get(id) ?? []), ...fixed]);
}
const provincesGeo = {
  type: "FeatureCollection",
  features: [...byIso].map(([id, polys]) => ({ type: "Feature", id, properties: {}, geometry: { type: "MultiPolygon", coordinates: polys } })),
};
/* Never simplify away small islands (Abu Musa, the Tunbs, …): arcs smaller than ~0.15° keep
   every point. Topology is left unquantized so arcs hold absolute lon/lat. */
const keepIslands = (t) => {
  for (const arc of t.arcs) {
    const xs = arc.map((p) => p[0]), ys = arc.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) < 0.15 && Math.max(...ys) - Math.min(...ys) < 0.15) for (const p of arc) p[2] = Infinity;
  }
  return t;
};
let topo = keepIslands(presimplify(topology({ p: provincesGeo })));
topo = simplify(topo, quantile(topo, 0.12));
const provinces = feature(topo, topo.objects.p);
const iranOutline = merge(topo, topo.objects.p.geometries);
/* a much coarser outline for the world scene, where Iran is ~60px wide */
const coarse = simplify(keepIslands(presimplify(topology({ p: provincesGeo }))), 0.002);
const iranOutlineCoarse = merge(coarse, coarse.objects.p.geometries);

const ISLANDS = { "Abu Musa": [55.03, 25.875], "Greater Tunb": [55.305, 26.262], "Lesser Tunb": [55.145, 26.243] };
/* sanity: points that must be OUTSIDE Iran (Dubai, Baghdad, Doha) */
for (const pt of [[55.27, 25.2], [44.36, 33.31], [51.53, 25.29]]) {
  if (provinces.features.some((f) => geoContains(f, pt))) throw new Error(`winding error: ${pt} inside Iran`);
}
const area = provinces.features.reduce((a, f) => a + geoArea(f), 0) * 6371 ** 2;
console.log(`Iran area ≈ ${Math.round(area / 1000)}k km² (expected ≈ 1,648k)`);
for (const [name, pt] of Object.entries(ISLANDS)) {
  const ok = provinces.features.some((f) => f.id === "IR-23" && geoContains(f, pt));
  if (!ok) throw new Error(`${name} missing from the Iran provinces`);
  if (!iranOutline.coordinates.length) throw new Error("empty outline");
  console.log(`✓ ${name} is in Hormozgan`);
}

/* ---------- Scene 2: Iran (Mercator, fitted) ---------- */
const IW = 600, IH = 540;
const iranProj = geoMercator().fitExtent([[12, 12], [IW - 12, IH - 12]], iranOutline);
const iranPath = geoPath(iranProj);

/* ---------- Scene 1: world (Natural Earth 1, cropped to the Americas → East Asia band) ---------- */
const WW = 1000, WH = 520;
const world = require("world-atlas/countries-110m.json");
const countries = feature(world, world.objects.countries);
const worldProj = geoNaturalEarth1().fitExtent(
  [[0, 0], [WW, WH]],
  { type: "MultiPoint", coordinates: [[-125, -8], [148, -8], [-125, 66], [148, 66], [10, 72]] },
);
const worldPath = geoPath(worldProj);
const HIGHLIGHT = { 840: "USA", 826: "GBR", 158: "TWN", 643: "RUS", 356: "IND" };
const land = [];
const highlight = {};
for (const c of countries.features) {
  if (c.id === "010" || c.id === "364") continue; // Antarctica; Iran is drawn from the provinces data
  const d = worldPath(c);
  if (!d) continue;
  if (HIGHLIGHT[+c.id]) highlight[HIGHLIGHT[+c.id]] = roundInt(d);
  else land.push(roundInt(d));
}

const [k1, tx1, ty1] = [worldProj.scale(), ...worldProj.translate()];
const [k2, tx2, ty2] = [iranProj.scale(), ...iranProj.translate()];

const out = {
  credit: "Natural Earth (world-atlas); Iran provinces: geoBoundaries / © OpenStreetMap contributors, ODbL",
  world: {
    w: WW, h: WH,
    /* runtime projects lon/lat points with the same Natural Earth 1 parameters */
    proj: { k: +k1.toFixed(4), tx: +tx1.toFixed(3), ty: +ty1.toFixed(3) },
    land: land.join(""),
    iran: roundInt(worldPath(iranOutlineCoarse)),
    highlight,
  },
  iran: {
    w: IW, h: IH,
    proj: { k: +k2.toFixed(4), tx: +tx2.toFixed(3), ty: +ty2.toFixed(3) },
    outline: round(iranPath(iranOutline)),
    provinces: provinces.features.map((f) => ({ id: f.id, d: round(iranPath(f)) })),
  },
};

await mkdir(new URL("../public/maps/", import.meta.url), { recursive: true });
const json = JSON.stringify(out);
await writeFile(new URL("../public/maps/brand-map.json", import.meta.url), json);
console.log(`brand-map.json: ${(json.length / 1024).toFixed(1)} KB, ${provinces.features.length} provinces`);
