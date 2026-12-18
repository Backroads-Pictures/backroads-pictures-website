import { geoCentroid, geoGraticule, geoOrthographic, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { Feature as GeoFeature, FeatureCollection, MultiLineString } from "geojson";
import countries10m from "world-atlas/countries-10m.json";
import countries50m from "world-atlas/countries-50m.json";
import type { Region } from "@/data/impact-v2";
import MapReveal from "./MapReveal";

/*
 * A close-up of the globe, in the About globe's hand: line-drawn coastlines on
 * a slightly curved earth (an orthographic view, zoomed in), a faint
 * graticule, country borders dashed, and the places the work reaches marked
 * in Bourbon. Drawn on the server at build time, so it ships as plain SVG.
 * The coastlines draw themselves in when the map comes into view.
 */

const W = 600;
const H = 440;

type Atlas = Topology<{ countries: GeometryCollection; land: GeometryCollection }>;

function atlas(detail: Region["detail"]) {
  return (detail === "10m" ? countries10m : countries50m) as unknown as Atlas;
}

export default function RegionMap({ region, label }: { region: Region; label: string }) {
  const topo = atlas(region.detail);
  const [lon, lat] = region.center;
  const scale = (W * 180) / (Math.PI * region.span);
  const projection = geoOrthographic()
    .rotate([-lon, -lat])
    .scale(scale)
    .translate([W / 2, H / 2])
    .clipExtent([
      [0, 0],
      [W, H],
    ]);
  const path = geoPath(projection).digits(1);

  const coast = path(mesh(topo, topo.objects.countries, (a, b) => a === b) as MultiLineString) ?? "";
  const borders = path(mesh(topo, topo.objects.countries, (a, b) => a !== b) as MultiLineString) ?? "";
  const land = path(feature(topo, topo.objects.countries) as unknown as FeatureCollection) ?? "";
  const grid = path(geoGraticule().step([region.grid, region.grid])()) ?? "";
  const trace = region.trace ? (path({ type: "LineString", coordinates: region.trace }) ?? "") : "";

  const marks = region.markers
    .map((m) => ({ ...m, xy: projection([m.lon, m.lat]) }))
    .filter((m): m is typeof m & { xy: [number, number] } => !!m.xy);

  // Country names, for the countries whose centre is in view
  const countries = (feature(topo, topo.objects.countries) as unknown as FeatureCollection).features as GeoFeature[];
  const names = countries
    .map((c) => ({ name: String(c.properties?.name ?? ""), xy: projection(geoCentroid(c)) }))
    .filter((c): c is { name: string; xy: [number, number] } => !!c.name && !!c.xy)
    .filter((c) => c.xy[0] > 40 && c.xy[0] < W - 40 && c.xy[1] > 30 && c.xy[1] < H - 30);

  return (
    <figure className="text-brand-green">
      <MapReveal>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label={`Map: ${label}. ${region.caption}`}
        >
          {/* The earth, faintly tinted, and its grid */}
          <path d={land} className="fill-current opacity-[0.045]" />
          <path d={grid} className="fill-none stroke-current opacity-[0.12]" strokeWidth={0.6} />
          {/* Borders, then coastlines that draw themselves in */}
          <path d={borders} className="fill-none stroke-current opacity-40" strokeWidth={0.7} strokeDasharray="2 3" />
          <path d={coast} pathLength={1} className="map-draw fill-none stroke-current" strokeWidth={1.1} strokeLinejoin="round" />
          {trace && (
            <path
              d={trace}
              pathLength={1}
              className="map-draw map-draw-late fill-none"
              stroke="#bc6c25"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {names.map((c) => (
            <text
              key={c.name}
              x={c.xy[0]}
              // Out of the way of a marked place, if one sits on the country's centre
              y={marks.some((m) => Math.hypot(m.xy[0] - c.xy[0], m.xy[1] - c.xy[1]) < 70) ? c.xy[1] + 52 : c.xy[1]}
              textAnchor="middle"
              className="fill-current font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[0.3em] opacity-35"
            >
              {c.name}
            </text>
          ))}
          {marks.map((m) => {
            const left = m.side === "left";
            return (
              <g key={m.name} transform={`translate(${m.xy[0].toFixed(1)} ${m.xy[1].toFixed(1)})`} className="map-mark">
                <circle r={11} className="map-ping" fill="#bc6c25" opacity={0.25} />
                <circle r={4} fill="#bc6c25" />
                <text
                  x={left ? -12 : 12}
                  y={m.note ? -3 : 4}
                  textAnchor={left ? "end" : "start"}
                  className="fill-current font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-[0.12em]"
                >
                  {m.name}
                </text>
                {m.note && (
                  <text
                    x={left ? -12 : 12}
                    y={13}
                    textAnchor={left ? "end" : "start"}
                    className="fill-current text-[12px] opacity-70"
                  >
                    {m.note}
                  </text>
                )}
              </g>
            );
          })}
          {/* The frame */}
          <rect x={0.5} y={0.5} width={W - 1} height={H - 1} className="fill-none stroke-current opacity-20" />
          <text x={12} y={H - 12} className="fill-current font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] opacity-60">
            {`${Math.abs(lat).toFixed(1)}°${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? "E" : "W"}`}
          </text>
        </svg>
      </MapReveal>
      <figcaption className="mt-3 text-[13px] leading-snug text-brand-text-muted">{region.caption}</figcaption>
    </figure>
  );
}
