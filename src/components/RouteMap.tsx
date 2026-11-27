import { useMemo, useState } from 'react';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import type { City } from '../types';

/**
 * Route map drawn as SVG with a real Mercator projection of the city
 * coordinates (d3-geo). It works offline and needs no tile server.
 * Coastlines are not drawn (no map data bundled) — for street-level maps each
 * city links to OpenStreetMap. See docs/04-technical-architecture.md (Leaflet).
 */
export const COUNTRY_COLORS: Record<string, string> = { TH: '#E58A62', JP: '#D9536A', KR: '#629BE5', CN: '#C9A227' };
const COUNTRY_NAMES: Record<string, string> = { TH: 'THAILAND', JP: 'JAPAN', KR: 'KOREA', CN: 'CHINA' };

export interface RouteMapProps {
  cities: City[];
  selectedId?: string | null;
  onSelect?: (city: City) => void;
  height?: number;
  variant?: 'light' | 'dark';
  showLabels?: boolean;
  ariaLabel?: string;
}

export function RouteMap({ cities, selectedId, onSelect, height = 460, variant = 'light', showLabels = true, ariaLabel = 'Route map' }: RouteMapProps) {
  const width = 900;
  const [hover, setHover] = useState<string | null>(null);

  const { points, legs, grid, countryLabels } = useMemo(() => {
    const projection = geoMercator().fitExtent([[60, 40], [width - 60, height - 40]], {
      type: 'MultiPoint', coordinates: cities.map((c) => [c.lng, c.lat]),
    });
    const path = geoPath(projection);
    const pts = cities.map((c) => {
      const [x, y] = projection([c.lng, c.lat]) ?? [0, 0];
      return { city: c, x, y };
    });
    // One leg per hop, coloured by the destination country.
    const legList = cities.slice(1).map((c, i) => ({
      id: `${cities[i].id}-${c.id}`,
      color: COUNTRY_COLORS[c.countryCode] ?? '#629BE5',
      d: path({ type: 'LineString', coordinates: [[cities[i].lng, cities[i].lat], [c.lng, c.lat]] }) ?? '',
    }));
    const gridD = path(geoGraticule().step([5, 5])()) ?? '';
    const codes = [...new Set(cities.map((c) => c.countryCode))];
    const labels = codes.map((code) => {
      const own = pts.filter((p) => p.city.countryCode === code);
      const x = own.reduce((s, p) => s + p.x, 0) / own.length;
      const y = Math.max(...own.map((p) => p.y)) + 34;
      return { code, x, y: Math.min(y, height - 12) };
    });
    // Greedy label placement: try several positions, skip a label when every
    // position collides (the city stays clickable and is announced by aria-label).
    type Box = { x1: number; y1: number; x2: number; y2: number };
    const boxes: Box[] = pts.map((p) => ({ x1: p.x - 8, y1: p.y - 8, x2: p.x + 8, y2: p.y + 8 }));
    const hit = (a: Box) => boxes.some((b) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1);
    const placed = pts.map((p) => {
      const w = p.city.name.length * 7.4 + 4; const h = 16;
      const options = [
        { dx: 12, dy: 4, anchor: 'start' as const, box: { x1: p.x + 10, y1: p.y - 9, x2: p.x + 12 + w, y2: p.y + 7 } },
        { dx: -12, dy: 4, anchor: 'end' as const, box: { x1: p.x - 12 - w, y1: p.y - 9, x2: p.x - 10, y2: p.y + 7 } },
        { dx: 0, dy: -14, anchor: 'middle' as const, box: { x1: p.x - w / 2, y1: p.y - 14 - h + 4, x2: p.x + w / 2, y2: p.y - 10 } },
        { dx: 0, dy: 22, anchor: 'middle' as const, box: { x1: p.x - w / 2, y1: p.y + 10, x2: p.x + w / 2, y2: p.y + 10 + h } },
        { dx: 10, dy: -12, anchor: 'start' as const, box: { x1: p.x + 8, y1: p.y - 26, x2: p.x + 10 + w, y2: p.y - 8 } },
        { dx: 10, dy: 20, anchor: 'start' as const, box: { x1: p.x + 8, y1: p.y + 6, x2: p.x + 10 + w, y2: p.y + 24 } },
      ].filter((o) => o.box.x1 > 2 && o.box.x2 < width - 2 && o.box.y1 > 2 && o.box.y2 < height - 2);
      const choice = options.find((o) => !hit(o.box));
      if (choice) boxes.push(choice.box);
      return choice ?? null;
    });
    return { points: pts.map((p, i) => ({ ...p, label: placed[i] })), legs: legList, grid: gridD, countryLabels: labels };
  }, [cities, height]);

  const fg = variant === 'dark' ? '#EFF7FF' : '#243B53';
  const gridColor = variant === 'dark' ? 'rgba(184,223,255,0.14)' : 'rgba(98,155,229,0.18)';

  return (
    <svg className="la-routemap" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel} preserveAspectRatio="xMidYMid meet">
      <path d={grid} fill="none" stroke={gridColor} strokeWidth={1} />
      {legs.map((leg) => <path key={leg.id} className="la-routemap__route" d={leg.d} fill="none" stroke={leg.color} strokeWidth={3} strokeLinecap="round" strokeDasharray="2 7" />)}
      {countryLabels.map((l) => (
        <text key={l.code} x={l.x} y={l.y} textAnchor="middle" fontSize={12} fontWeight={700} letterSpacing="0.14em" fill={COUNTRY_COLORS[l.code] ?? fg} opacity={0.9}>{COUNTRY_NAMES[l.code] ?? l.code}</text>
      ))}
      {points.map(({ city, x, y, label }, i) => {
        const active = city.id === selectedId || city.id === hover;
        const color = COUNTRY_COLORS[city.countryCode] ?? '#629BE5';
        const interactive = !!onSelect;
        return (
          <g key={city.id} transform={`translate(${x},${y})`}>
          <g
            className="la-routemap__stop"
            style={{ cursor: interactive ? 'pointer' : 'default', animationDelay: `${i * 60}ms` }}
            onMouseEnter={() => setHover(city.id)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onSelect?.(city)}
            onKeyDown={(e) => { if (interactive && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onSelect?.(city); } }}
            tabIndex={interactive ? 0 : -1}
            role={interactive ? 'button' : undefined}
            aria-label={`${i + 1}. ${city.name}, ${city.days} day${city.days > 1 ? 's' : ''}`}
            aria-pressed={interactive ? city.id === selectedId : undefined}
          >
            <circle r={active ? 13 : 9} fill={color} opacity={0.22} />
            <circle r={active ? 7 : 5.5} fill={color} stroke="#fff" strokeWidth={2} />
            {showLabels && (label || active) && (
              <text x={label?.dx ?? 12} y={label?.dy ?? 4} textAnchor={label?.anchor ?? 'start'} fontSize={active ? 15 : 13} fontWeight={active ? 700 : 600} fill={fg} style={{ paintOrder: 'stroke', stroke: variant === 'dark' ? 'rgba(15,28,43,0.85)' : 'rgba(255,255,255,0.9)', strokeWidth: 4 }}>
                {city.name}
              </text>
            )}
          </g>
          </g>
        );
      })}
    </svg>
  );
}
