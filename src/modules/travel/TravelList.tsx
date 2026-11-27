import { useState } from 'react';
import { LuCalendarDays, LuGlobe, LuMapPin, LuPlus, LuPresentation } from 'react-icons/lu';
import type { Trip } from '../../types';
import { useStore } from '../../store/AppStore';
import { href, navigate } from '../../lib/router';
import { uid } from '../../lib/id';
import { allCities, budgetTotals, planningProgress, totalDays } from '../../lib/trip';
import { formatBRL } from '../../lib/money';
import { formatDate } from '../../lib/dates';
import { Badge, Button, Card, EmptyState, LinkButton, Modal, PageHeader, ProgressBar, TextField } from '../../components/ui';
import { Photo } from '../../components/Photo';

export function TravelList() {
  const { data, addTrip, notify } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', subtitle: '', startDate: '' });
  const [error, setError] = useState<string | null>(null);

  const create = () => {
    if (!form.name.trim()) { setError('Give your trip a name.'); return; }
    const now = new Date().toISOString();
    const trip: Trip = {
      id: uid('trip'), name: form.name.trim(), subtitle: form.subtitle.trim() || undefined, startDate: form.startDate || null,
      countries: [], days: [], bookings: [], checklist: [], budget: [], links: [], notes: '', isDemo: false, createdAt: now, updatedAt: now,
    };
    addTrip(trip);
    setOpen(false);
    setForm({ name: '', subtitle: '', startDate: '' });
    notify('Trip created — add destinations next.');
    navigate(`/travel/${trip.id}?tab=destinations`);
  };

  return (
    <>
      <PageHeader eyebrow="Travel Planner" title="Your trips" description="Plan itineraries day by day, track budgets and documents, and turn a trip into a presentation."
        actions={<><LinkButton href={href('/present')} icon={<LuPresentation />}>Presentation Mode</LinkButton><Button intent="primary" icon={<LuPlus />} onClick={() => setOpen(true)}>New trip</Button></>} />

      {data.trips.length === 0 ? (
        <Card><EmptyState icon={<LuGlobe />} title="No trips yet" description="Create your first trip and add countries, cities and a day-by-day itinerary." action={<Button intent="primary" icon={<LuPlus />} onClick={() => setOpen(true)}>Create a trip</Button>} /></Card>
      ) : (
        <div className="la-grid">
          {data.trips.map((trip) => {
            const progress = planningProgress(trip);
            const totals = budgetTotals(trip);
            return (
              <article key={trip.id} className="la-col-6 la-card la-card--interactive la-trip-card" onClick={() => navigate(`/travel/${trip.id}`)}>
                <Photo photoId={trip.coverPhotoId} className="la-trip-card__cover" width={900} credit={false} />
                <div className="la-trip-card__body">
                  <div className="la-row-between">
                    <h2><a href={href(`/travel/${trip.id}`)} onClick={(e) => e.stopPropagation()}>{trip.name}</a></h2>
                    {trip.isDemo && <Badge intent="warning">Demo</Badge>}
                  </div>
                  {trip.subtitle && <p className="la-muted">{trip.subtitle}</p>}
                  <p className="la-row la-small la-muted">
                    <span className="la-row"><LuCalendarDays aria-hidden /> {totalDays(trip)} days</span>
                    <span className="la-row"><LuMapPin aria-hidden /> {allCities(trip).length} stops</span>
                    <span>{trip.countries.map((c) => c.flag).join(' ')}</span>
                    {trip.startDate && <span>· starts {formatDate(trip.startDate)}</span>}
                  </p>
                  <div className="la-stack" style={{ gap: 6 }}>
                    <div className="la-row-between la-small"><span>Planning</span><strong className="la-num">{progress.percent}%</strong></div>
                    <ProgressBar value={progress.percent} label={`${trip.name} planning progress`} />
                  </div>
                  <p className="la-small">Estimated budget: <strong className="la-num">{formatBRL(totals.planned, true)}</strong> <span className="la-muted">(excl. international flights)</span></p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={open} title="New trip" onClose={() => setOpen(false)} footer={<><Button minimal onClick={() => setOpen(false)}>Cancel</Button><Button intent="primary" onClick={create}>Create trip</Button></>}>
        <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); create(); }}>
          <TextField className="la-span-2" label="Trip name" required value={form.name} error={error} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(null); }} placeholder="e.g. Weekend in Rio" />
          <TextField className="la-span-2" label="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} placeholder="Optional" />
          <TextField label="Start date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} hint="Optional — enables the calendar view" />
          <button type="submit" hidden />
        </form>
      </Modal>
    </>
  );
}
