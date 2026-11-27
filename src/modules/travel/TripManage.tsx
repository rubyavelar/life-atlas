import { useState } from 'react';
import { LuExternalLink, LuListChecks, LuMapPin, LuPlus, LuTicket, LuTrash2 } from 'react-icons/lu';
import type { Booking, BookingType, ChecklistGroup, City, CurrencyCode, ItineraryDay, PriceStatus, Trip, TripCountry } from '../../types';
import { uid } from '../../lib/id';
import { allCities, cityById } from '../../lib/trip';
import { formatMoney, parseAmount } from '../../lib/money';
import { formatDate } from '../../lib/dates';
import { SOURCES, sourceById } from '../../data/sources';
import { Badge, Button, Callout, Card, CheckCircle, EmptyState, EstimateBadge, Modal, ProgressBar, SelectField, TextAreaField, TextField } from '../../components/ui';

type Update = (fn: (t: Trip) => Trip) => void;

const GROUP_LABEL: Record<ChecklistGroup, string> = { documents: 'Documents & entry', health: 'Health & insurance', money: 'Money', tech: 'Phone & apps', packing: 'Packing' };

// ------------------------------------------------------------------ Checklist
export function ChecklistTab({ trip, update }: { trip: Trip; update: Update }) {
  const [label, setLabel] = useState('');
  const [group, setGroup] = useState<ChecklistGroup>('packing');
  const done = trip.checklist.filter((c) => c.done).length;
  const pct = trip.checklist.length ? (done / trip.checklist.length) * 100 : 0;
  const add = () => {
    if (!label.trim()) return;
    update((t) => ({ ...t, checklist: [...t.checklist, { id: uid('ck'), group, label: label.trim(), done: false }] }));
    setLabel('');
  };
  return (
    <div className="la-stack-lg">
      <Card>
        <div className="la-row-between"><strong>{done} of {trip.checklist.length} done</strong><span className="la-num">{Math.round(pct)}%</span></div>
        <ProgressBar value={pct} label="Checklist progress" success={pct === 100} />
        {trip.isDemo && <p className="la-xs la-muted" style={{ marginTop: 8 }}>Entry rules researched on 2026-11-27 for Brazilian passport holders. Rules change — confirm on official sites before travelling.</p>}
      </Card>
      {(Object.keys(GROUP_LABEL) as ChecklistGroup[]).map((g) => {
        const items = trip.checklist.filter((c) => c.group === g);
        if (!items.length) return null;
        return (
          <Card key={g} title={GROUP_LABEL[g]} icon={<LuListChecks />}>
            <ul className="la-list">
              {items.map((item) => (
                <li key={item.id} className="la-list-item">
                  <CheckCircle checked={item.done} label={item.label} onToggle={() => update((t) => ({ ...t, checklist: t.checklist.map((c) => (c.id === item.id ? { ...c, done: !c.done } : c)) }))} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className={item.done ? 'la-done' : ''}>{item.label}</span>
                    {item.note && <p className="la-xs la-muted">{item.note}</p>}
                    {item.sourceIds?.length ? <p className="la-source-note">{item.sourceIds.map((id) => { const s = sourceById(id); return s ? <a key={id} href={s.url} target="_blank" rel="noopener noreferrer" style={{ marginRight: 8 }}>{s.title.split(' — ')[0]}</a> : null; })}</p> : null}
                  </div>
                  <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => update((t) => ({ ...t, checklist: t.checklist.filter((c) => c.id !== item.id) }))}>Remove item</Button>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}
      <Card title="Add item">
        <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); add(); }}>
          <TextField label="Item" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Power bank" />
          <SelectField label="Group" value={group} onChange={(e) => setGroup(e.target.value as ChecklistGroup)} options={Object.entries(GROUP_LABEL).map(([value, l]) => ({ value, label: l }))} />
          <div><Button type="submit" intent="primary" icon={<LuPlus />} disabled={!label.trim()}>Add</Button></div>
        </form>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ Bookings
const BOOKING_LABEL: Record<BookingType, string> = { flight: 'Flight', lodging: 'Lodging', transport: 'Train / bus / ferry', tour: 'Tour / ticket', restaurant: 'Restaurant', other: 'Other' };

export function BookingsTab({ trip, update }: { trip: Trip; update: Update }) {
  const [editing, setEditing] = useState<Booking | null | 'new'>(null);
  const sorted = [...trip.bookings].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
  return (
    <div className="la-stack">
      <div className="la-row-between">
        <p className="la-muted la-small">Record real reservations here (flights, lodging, transport, tours). Nothing is booked automatically.</p>
        <Button intent="primary" icon={<LuPlus />} onClick={() => setEditing('new')}>Add booking</Button>
      </div>
      {sorted.length === 0 ? (
        <Card><EmptyState icon={<LuTicket />} title="No bookings recorded" description={trip.isDemo ? 'The demo trip intentionally has no bookings — nothing has been reserved.' : 'Add a reservation when you make one.'} /></Card>
      ) : (
        <div className="la-table-wrap">
          <table className="la-table">
            <thead><tr><th>Date</th><th>Type</th><th>Booking</th><th>City</th><th className="la-num">Cost</th><th>Status</th><th><span className="la-visually-hidden">Actions</span></th></tr></thead>
            <tbody>
              {sorted.map((b) => (
                <tr key={b.id}>
                  <td>{formatDate(b.date)}</td>
                  <td><Badge neutral>{BOOKING_LABEL[b.type]}</Badge></td>
                  <td><strong>{b.title}</strong>{b.confirmationCode && <span className="la-xs la-muted"><br />Code: {b.confirmationCode}</span>}{b.notes && <span className="la-xs la-muted"><br />{b.notes}</span>}</td>
                  <td>{b.cityId ? cityById(trip, b.cityId)?.name : '—'}</td>
                  <td className="la-num">{typeof b.cost === 'number' ? formatMoney(b.cost, b.currency ?? 'BRL') : '—'}</td>
                  <td><EstimateBadge status={b.status} /></td>
                  <td className="la-row" style={{ flexWrap: 'nowrap' }}>
                    <Button small minimal onClick={() => setEditing(b)}>Edit</Button>
                    <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => update((t) => ({ ...t, bookings: t.bookings.filter((x) => x.id !== b.id) }))}>Delete booking</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && (
        <BookingModal trip={trip} booking={editing === 'new' ? null : editing} onClose={() => setEditing(null)}
          onSave={(b) => { update((t) => ({ ...t, bookings: t.bookings.some((x) => x.id === b.id) ? t.bookings.map((x) => (x.id === b.id ? b : x)) : [...t.bookings, b] })); setEditing(null); }} />
      )}
    </div>
  );
}

function BookingModal({ trip, booking, onClose, onSave }: { trip: Trip; booking: Booking | null; onClose: () => void; onSave: (b: Booking) => void }) {
  const [form, setForm] = useState({
    type: booking?.type ?? 'lodging' as BookingType, title: booking?.title ?? '', date: booking?.date ?? '', cityId: booking?.cityId ?? '',
    confirmationCode: booking?.confirmationCode ?? '', cost: booking?.cost?.toString() ?? '', currency: booking?.currency ?? 'BRL' as CurrencyCode,
    status: booking?.status ?? 'confirmed' as PriceStatus, notes: booking?.notes ?? '',
  });
  const [error, setError] = useState<string | null>(null);
  const save = () => {
    if (!form.title.trim()) { setError('Describe the booking.'); return; }
    const cost = form.cost.trim() ? parseAmount(form.cost) : null;
    if (form.cost.trim() && cost === null) { setError('Cost must be a number.'); return; }
    onSave({ id: booking?.id ?? uid('bk'), type: form.type, title: form.title.trim(), date: form.date || undefined, cityId: form.cityId || undefined, confirmationCode: form.confirmationCode || undefined, cost: cost ?? undefined, currency: form.currency, status: form.status, notes: form.notes || undefined });
  };
  return (
    <Modal open title={booking ? 'Edit booking' : 'Add booking'} onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Save</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <SelectField label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as BookingType })} options={Object.entries(BOOKING_LABEL).map(([value, label]) => ({ value, label }))} />
        <TextField label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <TextField className="la-span-2" label="Description" value={form.title} error={error} onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(null); }} placeholder="e.g. Hotel in Kyoto, 3 nights" />
        <SelectField label="City" value={form.cityId} onChange={(e) => setForm({ ...form, cityId: e.target.value })} options={[{ value: '', label: '—' }, ...allCities(trip).map((c) => ({ value: c.id, label: c.name }))]} />
        <TextField label="Confirmation code" value={form.confirmationCode} onChange={(e) => setForm({ ...form, confirmationCode: e.target.value })} hint="Stored only in this browser" />
        <TextField label="Cost" inputMode="decimal" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
        <SelectField label="Currency" value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as CurrencyCode })} options={['BRL', 'USD', 'THB', 'JPY', 'KRW', 'CNY'].map((c) => ({ value: c, label: c }))} />
        <SelectField className="la-span-2" label="Price status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PriceStatus })} options={[{ value: 'confirmed', label: 'Confirmed (I have the booking)' }, { value: 'estimate', label: 'Estimate / on hold' }]} />
        <TextAreaField className="la-span-2" label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}

// ------------------------------------------------------------------ Notes & links
export function NotesTab({ trip, update }: { trip: Trip; update: Update }) {
  const [link, setLink] = useState({ label: '', url: '' });
  const [error, setError] = useState<string | null>(null);
  const addLink = () => {
    try { const u = new URL(link.url); if (!/^https?:$/.test(u.protocol)) throw new Error(); } catch { setError('Use a full http(s) address.'); return; }
    update((t) => ({ ...t, links: [...t.links, { id: uid('lnk'), label: link.label.trim() || link.url, url: link.url.trim() }] }));
    setLink({ label: '', url: '' });
  };
  return (
    <div className="la-grid">
      <Card className="la-col-7" title="Notes">
        <TextAreaField label="Trip notes" value={trip.notes} onChange={(e) => update((t) => ({ ...t, notes: e.target.value }))} rows={8} />
        {trip.adjustments?.length ? (
          <div style={{ marginTop: 20 }}>
            <h3>Route adjustments (documented)</h3>
            <ul className="la-small">{trip.adjustments.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        ) : null}
      </Card>
      <Card className="la-col-5" title="Links & references">
        <ul className="la-list">
          {trip.links.map((l) => (
            <li key={l.id} className="la-list-item">
              <a href={l.url} target="_blank" rel="noopener noreferrer" style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{l.label} <LuExternalLink aria-hidden /></a>
              <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => update((t) => ({ ...t, links: t.links.filter((x) => x.id !== l.id) }))}>Remove link</Button>
            </li>
          ))}
          {!trip.links.length && <li className="la-muted la-small">No links yet.</li>}
        </ul>
        <form className="la-stack" style={{ marginTop: 16 }} onSubmit={(e) => { e.preventDefault(); addLink(); }}>
          <TextField label="Label" value={link.label} onChange={(e) => setLink({ ...link, label: e.target.value })} />
          <TextField label="URL" type="url" value={link.url} error={error} onChange={(e) => { setLink({ ...link, url: e.target.value }); setError(null); }} placeholder="https://" />
          <div><Button type="submit" icon={<LuPlus />} disabled={!link.url}>Add link</Button></div>
        </form>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------------ Destinations
const CURRENCIES: CurrencyCode[] = ['BRL', 'USD', 'THB', 'JPY', 'KRW', 'CNY'];

/** Renumber itinerary days following country → city order. */
function rebuildDays(countries: TripCountry[], existing: ItineraryDay[]): ItineraryDay[] {
  const days: ItineraryDay[] = [];
  let n = 1;
  for (const country of countries) {
    for (const city of country.cities) {
      const prior = existing.filter((d) => d.cityId === city.id).sort((a, b) => a.day - b.day);
      for (let i = 0; i < city.days; i++) {
        const base = prior[i] ?? { day: 0, cityId: city.id, title: `${city.name} — day ${i + 1}`, activities: [] };
        days.push({ ...base, day: n++ });
      }
    }
  }
  return days;
}

export function DestinationsTab({ trip, update }: { trip: Trip; update: Update }) {
  const [countryForm, setCountryForm] = useState({ code: '', name: '', flag: '', currency: 'USD' as CurrencyCode });
  const [cityForm, setCityForm] = useState({ countryCode: trip.countries[0]?.code ?? '', name: '', lat: '', lng: '', days: '2', highlights: '' });
  const [error, setError] = useState<string | null>(null);

  const setCountries = (countries: TripCountry[]) => update((t) => {
    const normalized = countries.map((c) => ({ ...c, days: c.cities.reduce((s, city) => s + city.days, 0) }));
    return { ...t, countries: normalized, days: rebuildDays(normalized, t.days) };
  });

  const addCountry = () => {
    const code = countryForm.code.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(code) || !countryForm.name.trim()) { setError('Country needs a 2-letter code and a name.'); return; }
    if (trip.countries.some((c) => c.code === code)) { setError('This country is already in the trip.'); return; }
    setCountries([...trip.countries, { code, name: countryForm.name.trim(), flag: countryForm.flag.trim() || '🏳️', currency: countryForm.currency, days: 0, cities: [] }]);
    setCityForm((f) => ({ ...f, countryCode: code }));
    setCountryForm({ code: '', name: '', flag: '', currency: 'USD' });
    setError(null);
  };

  const addCity = () => {
    const lat = Number(cityForm.lat); const lng = Number(cityForm.lng); const days = Math.round(Number(cityForm.days));
    if (!cityForm.countryCode || !cityForm.name.trim()) { setError('Choose a country and name the city.'); return; }
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) { setError('Latitude must be −90…90 and longitude −180…180.'); return; }
    if (!Number.isFinite(days) || days < 1 || days > 60) { setError('Days must be between 1 and 60.'); return; }
    const city: City = { id: uid('city'), name: cityForm.name.trim(), countryCode: cityForm.countryCode, lat, lng, days, highlights: cityForm.highlights.split(',').map((s) => s.trim()).filter(Boolean) };
    setCountries(trip.countries.map((c) => (c.code === city.countryCode ? { ...c, cities: [...c.cities, city] } : c)));
    setCityForm((f) => ({ ...f, name: '', lat: '', lng: '', highlights: '' }));
    setError(null);
  };

  return (
    <div className="la-stack-lg">
      {trip.isDemo && <Callout intent="primary" title="Editing the demo">Changes here rebuild the day numbering. You can always restore the original demo in Settings.</Callout>}
      {trip.countries.length === 0 ? (
        <Card><EmptyState icon={<LuMapPin />} title="No destinations" description="Add a country, then its cities. Itinerary days are created from each city's number of days." /></Card>
      ) : trip.countries.map((country) => (
        <Card key={country.code} title={`${country.flag} ${country.name} · ${country.days} days`} actions={<Button small minimal intent="danger" icon={<LuTrash2 />} onClick={() => setCountries(trip.countries.filter((c) => c.code !== country.code))}>Remove country</Button>}>
          <ul className="la-list">
            {country.cities.map((city) => (
              <li key={city.id} className="la-list-item">
                <LuMapPin aria-hidden />
                <div style={{ flex: 1 }}><strong>{city.name}</strong> <span className="la-xs la-muted">({city.lat.toFixed(2)}, {city.lng.toFixed(2)})</span><p className="la-xs la-muted">{city.highlights.join(' · ')}</p></div>
                <label className="la-row la-small">Days <input className="la-input la-input--inline" type="number" min={1} max={60} value={city.days} onChange={(e) => {
                  const v = Math.max(1, Math.min(60, Math.round(Number(e.target.value) || 1)));
                  setCountries(trip.countries.map((c) => (c.code === country.code ? { ...c, cities: c.cities.map((x) => (x.id === city.id ? { ...x, days: v } : x)) } : c)));
                }} aria-label={`Days in ${city.name}`} /></label>
                <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => setCountries(trip.countries.map((c) => (c.code === country.code ? { ...c, cities: c.cities.filter((x) => x.id !== city.id) } : c)))}>Remove city</Button>
              </li>
            ))}
            {!country.cities.length && <li className="la-muted la-small">No cities yet.</li>}
          </ul>
        </Card>
      ))}
      {error && <Callout intent="danger">{error}</Callout>}
      <div className="la-grid">
        <Card className="la-col-6" title="Add country">
          <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); addCountry(); }}>
            <TextField label="Code (ISO)" maxLength={2} value={countryForm.code} onChange={(e) => setCountryForm({ ...countryForm, code: e.target.value })} placeholder="VN" />
            <TextField label="Flag emoji" value={countryForm.flag} onChange={(e) => setCountryForm({ ...countryForm, flag: e.target.value })} placeholder="🇻🇳" />
            <TextField label="Name" value={countryForm.name} onChange={(e) => setCountryForm({ ...countryForm, name: e.target.value })} placeholder="Vietnam" />
            <SelectField label="Currency" value={countryForm.currency} onChange={(e) => setCountryForm({ ...countryForm, currency: e.target.value as CurrencyCode })} options={CURRENCIES.map((c) => ({ value: c, label: c }))} hint="Other currencies: use USD" />
            <div><Button type="submit" icon={<LuPlus />}>Add country</Button></div>
          </form>
        </Card>
        <Card className="la-col-6" title="Add city">
          <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); addCity(); }}>
            <SelectField label="Country" value={cityForm.countryCode} onChange={(e) => setCityForm({ ...cityForm, countryCode: e.target.value })} options={[{ value: '', label: '—' }, ...trip.countries.map((c) => ({ value: c.code, label: `${c.flag} ${c.name}` }))]} />
            <TextField label="City" value={cityForm.name} onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })} />
            <TextField label="Latitude" inputMode="decimal" value={cityForm.lat} onChange={(e) => setCityForm({ ...cityForm, lat: e.target.value })} hint="e.g. 21.03" />
            <TextField label="Longitude" inputMode="decimal" value={cityForm.lng} onChange={(e) => setCityForm({ ...cityForm, lng: e.target.value })} hint="e.g. 105.85" />
            <TextField label="Days" type="number" min={1} max={60} value={cityForm.days} onChange={(e) => setCityForm({ ...cityForm, days: e.target.value })} />
            <TextField label="Highlights" value={cityForm.highlights} onChange={(e) => setCityForm({ ...cityForm, highlights: e.target.value })} hint="Comma separated" />
            <div><Button type="submit" icon={<LuPlus />} disabled={!trip.countries.length}>Add city</Button></div>
          </form>
        </Card>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ Sources
export function SourcesTab({ trip }: { trip: Trip }) {
  const used = new Set([
    ...trip.days.flatMap((d) => d.transfer?.sourceIds ?? []),
    ...trip.checklist.flatMap((c) => c.sourceIds ?? []),
    ...trip.budget.flatMap((b) => b.sourceIds ?? []),
  ]);
  const list = SOURCES.filter((s) => used.has(s.id) || (trip.isDemo && s.id.startsWith('fx-')));
  return (
    <Card title="Sources">
      {list.length === 0 ? <p className="la-muted">This trip does not reference external sources yet.</p> : (
        <>
          <p className="la-small la-muted">Research consulted on 2026-11-27. Schedules, fares and entry rules change — always re-check before booking.</p>
          <ol className="la-sources">
            {list.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> <span className="la-xs la-muted">· accessed {formatDate(s.accessed)}</span></li>)}
          </ol>
        </>
      )}
    </Card>
  );
}
