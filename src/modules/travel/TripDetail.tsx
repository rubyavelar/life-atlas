import { useEffect, useState, type ReactNode } from 'react';
import { LuArrowLeft, LuBookOpen, LuCalendarDays, LuDownload, LuFileCheck, LuFileText, LuLayers, LuLayoutGrid, LuLink, LuListChecks, LuMap, LuMapPin, LuPencil, LuPresentation, LuPrinter, LuRoute, LuTicket, LuTrash2, LuWallet } from 'react-icons/lu';
import type { Trip } from '../../types';
import { useStore } from '../../store/AppStore';
import { href, navigate, usePath } from '../../lib/router';
import { allCities, budgetTotals, downloadText, itineraryToMarkdown, planningProgress, totalDays, validateTrip } from '../../lib/trip';
import { formatBRL } from '../../lib/money';
import { Button, Callout, Card, EmptyState, LinkButton, Modal, ProgressBar, Stat, Tabs, TextField } from '../../components/ui';
import { Photo } from '../../components/Photo';
import { PaperworkTab } from './PaperworkTab';
import { ItineraryTab } from './ItineraryTab';
import { CalendarView, CardsView, MapView, TimelineView } from './TripViews';
import { BudgetTab } from './BudgetTab';
import { BookingsTab, ChecklistTab, DestinationsTab, NotesTab, SourcesTab } from './TripManage';

export type TripTab = 'itinerary' | 'map' | 'calendar' | 'timeline' | 'cards' | 'budget' | 'paperwork' | 'checklist' | 'bookings' | 'notes' | 'destinations' | 'sources';

const TABS: { id: TripTab; label: string; icon: ReactNode }[] = [
  { id: 'itinerary', label: 'Itinerary', icon: <LuRoute /> },
  { id: 'map', label: 'Map', icon: <LuMap /> },
  { id: 'calendar', label: 'Calendar', icon: <LuCalendarDays /> },
  { id: 'timeline', label: 'Timeline', icon: <LuLayers /> },
  { id: 'cards', label: 'Cards', icon: <LuLayoutGrid /> },
  { id: 'budget', label: 'Budget', icon: <LuWallet /> },
  { id: 'paperwork', label: 'Paperwork', icon: <LuFileCheck /> },
  { id: 'checklist', label: 'Checklist', icon: <LuListChecks /> },
  { id: 'bookings', label: 'Bookings', icon: <LuTicket /> },
  { id: 'notes', label: 'Notes & links', icon: <LuLink /> },
  { id: 'destinations', label: 'Destinations', icon: <LuMapPin /> },
  { id: 'sources', label: 'Sources', icon: <LuBookOpen /> },
];

function tabFromHash(): TripTab {
  const m = window.location.hash.match(/[?&]tab=([a-z]+)/);
  const t = m?.[1] as TripTab | undefined;
  return t && TABS.some((x) => x.id === t) ? t : 'itinerary';
}

export function TripDetail({ id }: { id: string }) {
  const { data, updateTrip, deleteTrip, notify } = useStore();
  const trip = data.trips.find((t) => t.id === id);
  const [tab, setTabState] = useState<TripTab>(tabFromHash);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const fullPath = usePath();
  useEffect(() => { setTabState(tabFromHash()); }, [fullPath]);

  const setTab = (t: TripTab) => {
    setTabState(t);
    window.history.replaceState(null, '', `#/travel/${id}?tab=${t}`);
  };

  if (!trip) {
    return <Card><EmptyState icon={<LuMap />} title="Trip not found" description="It may have been deleted, or the link is from another browser." action={<LinkButton href={href('/travel')} icon={<LuArrowLeft />}>All trips</LinkButton>} /></Card>;
  }

  const progress = planningProgress(trip);
  const totals = budgetTotals(trip);
  const issues = validateTrip(trip);
  const update = (fn: (t: Trip) => Trip) => updateTrip(trip.id, fn);

  return (
    <div className="la-stack-lg">
      <div className="la-row la-no-print"><LinkButton href={href('/travel')} icon={<LuArrowLeft />} minimal small>All trips</LinkButton></div>

      <section className="la-trip-hero la-fade-in">
        <Photo photoId={trip.coverPhotoId} className="la-trip-hero__bg" width={1800} fallbackLabel={false} />
        <div className="la-trip-hero__scrim" />
        <div className="la-trip-hero__content">
          <div className="la-row"><span className="la-trip-hero__flags">{trip.countries.map((c) => c.flag).join(' ')}</span></div>
          <h1>{trip.name}</h1>
          {trip.subtitle && <p className="la-trip-hero__subtitle">{trip.subtitle}</p>}
          <div className="la-row la-no-print">
            <Button small icon={<LuPencil />} onClick={() => setEditing(true)}>Edit</Button>
            <Button small icon={<LuDownload />} onClick={() => { downloadText(`${trip.name.replace(/\s+/g, '-').toLowerCase()}-itinerary.md`, itineraryToMarkdown(trip)); notify('Itinerary exported as Markdown.'); }}>Export</Button>
            <Button small icon={<LuPrinter />} onClick={() => { setTab('itinerary'); setTimeout(() => window.print(), 50); }}>Print</Button>
            {trip.isDemo && <LinkButton small href={href('/present')} icon={<LuPresentation />}>Present</LinkButton>}
          </div>
        </div>
      </section>

      <div className="la-grid">
        <Card className="la-col-3"><Stat label="Days" value={totalDays(trip)} hint={`${trip.countries.length} countries`} /></Card>
        <Card className="la-col-3"><Stat label="Stops" value={allCities(trip).length} hint="cities & towns" /></Card>
        <Card className="la-col-3"><Stat label="Estimated budget" value={formatBRL(totals.planned, true)} hint="excl. international flights" /></Card>
        <Card className="la-col-3">
          <Stat label="Planning" value={`${progress.percent}%`} />
          <ProgressBar value={progress.percent} label="Planning progress" />
          <details className="la-xs la-muted" style={{ marginTop: 8 }}>
            <summary>How is this calculated?</summary>
            <ul>{progress.parts.map((p) => <li key={p.label}>{p.label}: {Math.round(p.value * 100)}%</li>)}</ul>
          </details>
        </Card>
      </div>

      {issues.length > 0 && trip.days.length > 0 && (
        <Callout intent="warning" title="Itinerary needs attention">{issues.slice(0, 3).join(' ')}</Callout>
      )}

      <div className="la-no-print"><Tabs<TripTab> label="Trip views" tabs={TABS} value={tab} onChange={setTab} /></div>

      {tab === 'itinerary' && <ItineraryTab trip={trip} update={update} />}
      {tab === 'map' && <MapView trip={trip} />}
      {tab === 'calendar' && <CalendarView trip={trip} update={update} />}
      {tab === 'timeline' && <TimelineView trip={trip} />}
      {tab === 'cards' && <CardsView trip={trip} onOpenDay={() => setTab('itinerary')} />}
      {tab === 'budget' && <BudgetTab trip={trip} update={update} />}
      {tab === 'paperwork' && <PaperworkTab trip={trip} />}
      {tab === 'checklist' && <ChecklistTab trip={trip} update={update} />}
      {tab === 'bookings' && <BookingsTab trip={trip} update={update} />}
      {tab === 'notes' && <NotesTab trip={trip} update={update} />}
      {tab === 'destinations' && <DestinationsTab trip={trip} update={update} />}
      {tab === 'sources' && <SourcesTab trip={trip} />}

      <div className="la-row la-no-print">
        <Button minimal intent="danger" icon={<LuTrash2 />} onClick={() => setConfirmDelete(true)}>Delete trip</Button>
        <span className="la-xs la-muted"><LuFileText aria-hidden /> Changes are saved automatically in this browser.</span>
      </div>

      <EditTripModal trip={trip} open={editing} onClose={() => setEditing(false)} onSave={(patch) => { update((t) => ({ ...t, ...patch })); setEditing(false); notify('Trip updated.'); }} />
      <Modal open={confirmDelete} title="Delete this trip?" onClose={() => setConfirmDelete(false)}
        footer={<><Button minimal onClick={() => setConfirmDelete(false)}>Cancel</Button><Button intent="danger" onClick={() => { deleteTrip(trip.id); notify('Trip deleted.'); navigate('/travel'); }}>Delete permanently</Button></>}>
        <p>“{trip.name}” and its itinerary, budget and checklist will be removed from this browser. This cannot be undone{trip.isDemo ? ', but you can restore the original plan from Settings' : ''}.</p>
      </Modal>
    </div>
  );
}

function EditTripModal({ trip, open, onClose, onSave }: { trip: Trip; open: boolean; onClose: () => void; onSave: (p: Partial<Trip>) => void }) {
  const [form, setForm] = useState({ name: trip.name, subtitle: trip.subtitle ?? '', startDate: trip.startDate ?? '' });
  const [error, setError] = useState<string | null>(null);
  const save = () => {
    if (!form.name.trim()) { setError('Name is required.'); return; }
    onSave({ name: form.name.trim(), subtitle: form.subtitle.trim() || undefined, startDate: form.startDate || null });
  };
  return (
    <Modal open={open} title="Edit trip" onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Save</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField className="la-span-2" label="Name" value={form.name} error={error} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(null); }} />
        <TextField className="la-span-2" label="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
        <TextField label="Start date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} hint="Leave empty if dates are not decided" />
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}
