import { useMemo, useState } from 'react';
import { LuArrowDown, LuArrowUp, LuBackpack, LuBus, LuCar, LuPencil, LuPlane, LuPlus, LuRefreshCw, LuRoute, LuShip, LuTrainFront, LuTrash2, LuTriangleAlert } from 'react-icons/lu';
import type { Activity, ActivityType, ItineraryDay, TransportMode, Trip } from '../../types';
import { uid } from '../../lib/id';
import { cityById, dateOfDay, reorderActivities } from '../../lib/trip';
import { formatDate } from '../../lib/dates';
import { sourceById } from '../../data/sources';
import { Badge, Button, Card, CheckCircle, EmptyState, Modal, SelectField, TextAreaField, TextField } from '../../components/ui';

export const MODE_ICON: Record<TransportMode, IconComponent> = { flight: LuPlane, train: LuTrainFront, bus: LuBus, ferry: LuShip, car: LuCar, metro: LuTrainFront };
type IconComponent = typeof LuPlane;

const TYPE_LABEL: Record<ActivityType, string> = { sight: 'Sight', food: 'Food', transport: 'Transport', rest: 'Rest', experience: 'Experience', nature: 'Nature' };

export function TransferRow({ day }: { day: ItineraryDay }) {
  if (!day.transfer) return null;
  const Icon = MODE_ICON[day.transfer.mode];
  const unverified = day.transfer.sourceIds.length === 0;
  return (
    <div className="la-transfer">
      <Icon aria-hidden />
      <div>
        <strong>{day.transfer.from} → {day.transfer.to}</strong>
        <span className="la-muted"> · {day.transfer.duration}</span>
        {unverified && <Badge intent="warning"><LuTriangleAlert aria-hidden />Unverified</Badge>}
        {day.transfer.note && <p className="la-xs la-muted">{day.transfer.note}</p>}
        {day.transfer.sourceIds.length > 0 && (
          <p className="la-source-note">Source: {day.transfer.sourceIds.map((id, i) => { const s = sourceById(id); return s ? <span key={id}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.title.split(': ')[0]}</a></span> : null; })}</p>
        )}
      </div>
    </div>
  );
}

export function ItineraryTab({ trip, update }: { trip: Trip; update: (fn: (t: Trip) => Trip) => void }) {
  const [country, setCountry] = useState<string>('all');
  const [editing, setEditing] = useState<{ day: number; activity: Activity | null } | null>(null);

  const days = useMemo(() => {
    const ids = country === 'all' ? null : new Set(trip.countries.find((c) => c.code === country)?.cities.map((c) => c.id));
    return trip.days.filter((d) => !ids || ids.has(d.cityId)).sort((a, b) => a.day - b.day);
  }, [trip, country]);

  const updateDay = (dayNum: number, fn: (d: ItineraryDay) => ItineraryDay) =>
    update((t) => ({ ...t, days: t.days.map((d) => (d.day === dayNum ? fn(d) : d)) }));

  if (trip.days.length === 0) {
    return <Card><EmptyState icon={<LuRoute />} title="No itinerary yet" description="Add countries and cities in the Destinations tab, itinerary days are created automatically." /></Card>;
  }

  return (
    <div className="la-stack">
      <div className="la-row la-no-print">
        <Button small minimal={country !== 'all'} intent={country === 'all' ? 'primary' : 'none'} onClick={() => setCountry('all')}>All {trip.days.length} days</Button>
        {trip.countries.map((c) => (
          <Button key={c.code} small minimal={country !== c.code} intent={country === c.code ? 'primary' : 'none'} onClick={() => setCountry(c.code)}>{c.flag} {c.name}</Button>
        ))}
      </div>
      <p className="la-xs la-muted">Times are approximate planning slots, not confirmed schedules.</p>
      <ol className="la-itinerary">
        {days.map((day) => {
          const city = cityById(trip, day.cityId);
          const date = dateOfDay(trip, day.day);
          const done = day.activities.filter((a) => a.done).length;
          return (
            <li key={day.day} className="la-itinerary-day la-card">
              <header className="la-itinerary-day__head">
                <span className="la-day-badge"><small>Day</small>{day.day}</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <p className="la-xs la-muted">{city?.name}{date ? ` · ${formatDate(date)}` : ''}</p>
                  <h3>{day.title}</h3>
                </div>
                <Badge neutral>{done}/{day.activities.length}</Badge>
              </header>
              <TransferRow day={day} />
              <ul className="la-activities">
                {day.activities.map((act, i) => (
                  <li key={act.id} className="la-activity">
                    <CheckCircle checked={!!act.done} label={`Mark "${act.title}" as done`} onToggle={() => updateDay(day.day, (d) => ({ ...d, activities: d.activities.map((a) => (a.id === act.id ? { ...a, done: !a.done } : a)) }))} />
                    <span className="la-activity__time la-num">{act.time}</span>
                    <div className="la-activity__body">
                      <span className={act.done ? 'la-done' : ''}>{act.title}</span>
                      <span className={`la-type la-type--${act.type}`}>{TYPE_LABEL[act.type]}</span>
                      {act.notes && <p className="la-xs la-muted">{act.notes}</p>}
                      {(act.needs || act.backup) && (
                        <dl className="la-act-guide">
                          {act.needs && <div className="la-act-guide__row"><dt><LuBackpack aria-hidden /> What I need</dt><dd>{act.needs}</dd></div>}
                          {act.backup && <div className="la-act-guide__row la-act-guide__row--b"><dt><LuRefreshCw aria-hidden /> Plan B</dt><dd>{act.backup}</dd></div>}
                        </dl>
                      )}
                    </div>
                    <div className="la-activity__actions la-no-print">
                      <Button small minimal iconOnly icon={<LuArrowUp />} disabled={i === 0} onClick={() => updateDay(day.day, (d) => reorderActivities(d, i, i - 1))}>Move up</Button>
                      <Button small minimal iconOnly icon={<LuArrowDown />} disabled={i === day.activities.length - 1} onClick={() => updateDay(day.day, (d) => reorderActivities(d, i, i + 1))}>Move down</Button>
                      <Button small minimal iconOnly icon={<LuPencil />} onClick={() => setEditing({ day: day.day, activity: act })}>Edit activity</Button>
                      <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => updateDay(day.day, (d) => ({ ...d, activities: d.activities.filter((a) => a.id !== act.id) }))}>Delete activity</Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="la-no-print"><Button small minimal icon={<LuPlus />} onClick={() => setEditing({ day: day.day, activity: null })}>Add activity</Button></div>
            </li>
          );
        })}
      </ol>
      {editing && (
        <ActivityModal
          activity={editing.activity}
          onClose={() => setEditing(null)}
          onSave={(a) => {
            updateDay(editing.day, (d) => ({ ...d, activities: editing.activity ? d.activities.map((x) => (x.id === a.id ? a : x)) : [...d.activities, a] }));
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function ActivityModal({ activity, onClose, onSave }: { activity: Activity | null; onClose: () => void; onSave: (a: Activity) => void }) {
  const [form, setForm] = useState<Activity>(activity ?? { id: uid('act'), title: '', time: '', type: 'sight', notes: '' });
  const [error, setError] = useState<string | null>(null);
  const save = () => {
    if (!form.title.trim()) { setError('Describe the activity.'); return; }
    onSave({ ...form, title: form.title.trim(), notes: form.notes?.trim() || undefined, needs: form.needs?.trim() || undefined, backup: form.backup?.trim() || undefined });
  };
  return (
    <Modal open title={activity ? 'Edit activity' : 'Add activity'} onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Save</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField className="la-span-2" label="Activity" value={form.title} error={error} onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(null); }} />
        <TextField label="Approximate time" type="time" value={form.time ?? ''} onChange={(e) => setForm({ ...form, time: e.target.value })} />
        <SelectField label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as ActivityType })} options={Object.entries(TYPE_LABEL).map(([value, label]) => ({ value, label }))} />
        <TextAreaField className="la-span-2" label="Notes" value={form.notes ?? ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <TextAreaField className="la-span-2" label="What I need (tickets, clothes, transport)" value={form.needs ?? ''} onChange={(e) => setForm({ ...form, needs: e.target.value })} />
        <TextAreaField className="la-span-2" label="Plan B (if it is closed, raining or sold out)" value={form.backup ?? ''} onChange={(e) => setForm({ ...form, backup: e.target.value })} />
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}
