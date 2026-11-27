import { useMemo, useState, type CSSProperties } from 'react';
import { LuCalendarDays, LuExternalLink, LuMap, LuMapPin } from 'react-icons/lu';
import type { City, Trip } from '../../types';
import { allCities, cityById, countryOfCity, dateOfDay } from '../../lib/trip';
import { addDays, formatDate, formatMonth, parseISO, todayISO } from '../../lib/dates';
import { Badge, Button, Card, EmptyState, TextField } from '../../components/ui';
import { RouteMap, COUNTRY_COLORS } from '../../components/RouteMap';
import { Photo } from '../../components/Photo';
import { TransferRow } from './ItineraryTab';

export const CITY_PHOTO: Record<string, string> = {
  bkk: 'watarun', cnx: 'doiinthanon', ppi: 'mayabay', tyo: 'shibuya', kwg: 'fuji', kyo: 'fushimi',
  sel: 'gyeongbokgung', pus: 'gamcheon', pek: 'greatwall', sha: 'bund', ckg: 'hongyadong', zjj: 'zhangjiajie', frz: 'furong',
};

function dayRange(trip: Trip, cityId: string): [number, number] | null {
  const days = trip.days.filter((d) => d.cityId === cityId).map((d) => d.day);
  return days.length ? [Math.min(...days), Math.max(...days)] : null;
}

const osmLink = (c: City) => `https://www.openstreetmap.org/?mlat=${c.lat}&mlon=${c.lng}#map=12/${c.lat}/${c.lng}`;

export function MapView({ trip }: { trip: Trip }) {
  const cities = allCities(trip);
  const [selected, setSelected] = useState<City | null>(cities[0] ?? null);
  if (!cities.length) return <Card><EmptyState icon={<LuMap />} title="No destinations yet" description="Add cities with coordinates in the Destinations tab to see the route." /></Card>;
  const range = selected ? dayRange(trip, selected.id) : null;
  const country = selected ? countryOfCity(trip, selected.id) : null;
  return (
    <div className="la-grid">
      <Card className="la-col-8">
        <RouteMap cities={cities} selectedId={selected?.id} onSelect={setSelected} height={520} ariaLabel={`Route map of ${trip.name}`} />
        <p className="la-xs la-muted">Positions use a real Mercator projection of each city’s coordinates. Coastlines are not drawn; open a city in OpenStreetMap for a detailed map.</p>
      </Card>
      <Card className="la-col-4" title={selected ? `${country?.flag ?? ''} ${selected.name}` : 'Select a city'} icon={<LuMapPin />}>
        {selected && (
          <div className="la-stack">
            {CITY_PHOTO[selected.id] && <Photo photoId={CITY_PHOTO[selected.id]} className="la-city-photo" width={800} />}
            <p className="la-small">{selected.days} day{selected.days > 1 ? 's' : ''}{range ? ` · Days ${range[0]}–${range[1]}` : ''}</p>
            <ul className="la-small">{selected.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <a className="la-small" href={osmLink(selected)} target="_blank" rel="noopener noreferrer">Open in OpenStreetMap <LuExternalLink aria-hidden /></a>
          </div>
        )}
        <hr className="la-divider" />
        <ol className="la-stop-list">
          {cities.map((c, i) => (
            <li key={c.id}>
              <button type="button" className={`la-stop ${selected?.id === c.id ? 'is-active' : ''}`} onClick={() => setSelected(c)}>
                <span className="la-stop__dot" style={{ background: COUNTRY_COLORS[c.countryCode] ?? 'var(--la-primary)' }}>{i + 1}</span>
                {c.name}<span className="la-muted la-xs">{c.days}d</span>
              </button>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

export function CalendarView({ trip, update }: { trip: Trip; update: (fn: (t: Trip) => Trip) => void }) {
  const [draft, setDraft] = useState('');
  const months = useMemo(() => {
    if (!trip.startDate || !trip.days.length) return [];
    const start = parseISO(trip.startDate);
    const end = parseISO(addDays(trip.startDate, trip.days.length - 1));
    const list: Date[] = [];
    const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
    while (cursor <= end) { list.push(new Date(cursor)); cursor.setMonth(cursor.getMonth() + 1); }
    return list;
  }, [trip.startDate, trip.days.length]);

  if (!trip.days.length) return <Card><EmptyState icon={<LuCalendarDays />} title="Nothing to show yet" description="Add destinations first." /></Card>;

  if (!trip.startDate) {
    return (
      <Card title="Calendar" icon={<LuCalendarDays />}>
        <p className="la-muted">The trip has no start date yet, so here is the plan by week. Set a date to see real calendar months.</p>
        <div className="la-weekgrid" style={{ marginTop: 16 }}>
          {trip.days.map((d) => {
            const c = cityById(trip, d.cityId);
            return (
              <div key={d.day} className="la-weekgrid__cell" style={{ borderTopColor: COUNTRY_COLORS[c?.countryCode ?? ''] ?? 'var(--la-primary)' }}>
                <span className="la-xs la-muted">Day {d.day}</span><strong className="la-small">{c?.name}</strong>
              </div>
            );
          })}
        </div>
        <form className="la-row" style={{ marginTop: 20, alignItems: 'flex-end' }} onSubmit={(e) => { e.preventDefault(); if (draft) update((t) => ({ ...t, startDate: draft })); }}>
          <TextField label="Start date" type="date" value={draft} min={todayISO()} onChange={(e) => setDraft(e.target.value)} />
          <Button type="submit" intent="primary" disabled={!draft}>Set start date</Button>
        </form>
      </Card>
    );
  }

  const byDate = new Map(trip.days.map((d) => [dateOfDay(trip, d.day), d]));
  return (
    <div className="la-grid">
      {months.map((m) => {
        const first = new Date(m.getFullYear(), m.getMonth(), 1);
        const offset = (first.getDay() + 6) % 7; // Monday first
        const count = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
        return (
          <Card key={m.toISOString()} className="la-col-6" title={formatMonth(m)} icon={<LuCalendarDays />}>
            <div className="la-calendar" role="grid" aria-label={formatMonth(m)}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div key={d} className="la-calendar__dow" role="columnheader">{d}</div>)}
              {Array.from({ length: offset }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: count }).map((_, i) => {
                const iso = todayISO(new Date(m.getFullYear(), m.getMonth(), i + 1));
                const day = byDate.get(iso);
                const city = day ? cityById(trip, day.cityId) : null;
                return (
                  <div key={iso} role="gridcell" className={`la-calendar__cell ${day ? 'has-trip' : ''}`} style={day ? { background: `${COUNTRY_COLORS[city?.countryCode ?? ''] ?? '#629BE5'}22` } : undefined} title={day ? `Day ${day.day} — ${city?.name}: ${day.title}` : undefined}>
                    <span className="la-calendar__num">{i + 1}</span>
                    {day && <span className="la-calendar__label">{city?.name}</span>}
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
      <p className="la-col-12 la-xs la-muted">Trip dates: {formatDate(trip.startDate)} → {formatDate(addDays(trip.startDate, trip.days.length - 1))}. Change the start date with “Edit”.</p>
    </div>
  );
}

export function TimelineView({ trip }: { trip: Trip }) {
  if (!trip.days.length) return <Card><EmptyState icon={<LuCalendarDays />} title="Nothing to show yet" /></Card>;
  return (
    <Card>
      <ol className="la-timeline">
        {trip.countries.map((country) => (
          <li key={country.code} className="la-timeline__country">
            <h3>{country.flag} {country.name} <Badge neutral>{country.days} days</Badge></h3>
            <ol>
              {country.cities.map((city) => {
                const range = dayRange(trip, city.id);
                const firstDay = range ? trip.days.find((d) => d.day === range[0]) : undefined;
                return (
                  <li key={city.id} className="la-timeline__item" style={{ '--dot': COUNTRY_COLORS[country.code] ?? 'var(--la-primary)' } as CSSProperties}>
                    <div className="la-row-between">
                      <strong>{city.name}</strong>
                      <span className="la-xs la-muted la-num">{range ? `Day ${range[0]}${range[1] !== range[0] ? `–${range[1]}` : ''}` : '—'}{range && trip.startDate ? ` · ${formatDate(dateOfDay(trip, range[0]) ?? undefined)}` : ''}</span>
                    </div>
                    {firstDay && <TransferRow day={firstDay} />}
                    <p className="la-small la-muted">{city.highlights.join(' · ')}</p>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function CardsView({ trip, onOpenDay }: { trip: Trip; onOpenDay: () => void }) {
  const cities = allCities(trip);
  if (!cities.length) return <Card><EmptyState icon={<LuMapPin />} title="No destinations yet" /></Card>;
  return (
    <div className="la-grid">
      {cities.map((city) => {
        const range = dayRange(trip, city.id);
        const country = countryOfCity(trip, city.id);
        return (
          <article key={city.id} className="la-col-4 la-card la-card--interactive la-city-card" onClick={onOpenDay}>
            <Photo photoId={CITY_PHOTO[city.id]} className="la-city-card__photo" width={700} credit={false} />
            <div className="la-city-card__body">
              <p className="la-xs la-muted">{country?.flag} {country?.name} · {range ? `Days ${range[0]}–${range[1]}` : ''}</p>
              <h3>{city.name}</h3>
              <div className="la-row">{city.highlights.slice(0, 3).map((h) => <Badge key={h} neutral>{h}</Badge>)}</div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
