import { useState, type ReactElement } from 'react';
import { LuCalendarDays, LuCheck, LuGlobe, LuHeart, LuListTodo, LuPalette, LuPencil, LuPresentation, LuTarget, LuWallet, LuPlane } from 'react-icons/lu';
import type { ShortcutId } from '../../types';
import { useStore } from '../../store/AppStore';
import { href } from '../../lib/router';
import { projectGoal } from '../../lib/goals';
import { budgetTotals, cityById, dateOfDay, planningProgress, totalDays } from '../../lib/trip';
import { formatBRL } from '../../lib/money';
import { formatDate, todayISO } from '../../lib/dates';
import { useFinance } from '../../integrations/finance/useFinance';
import { Badge, Button, Card, EmptyState, LinkButton, Modal, PageHeader, ProgressBar, Skeleton, Stat } from '../../components/ui';
import { Photo } from '../../components/Photo';
import { MiniCalendar } from '../planner/Planner';

const SHORTCUTS: Record<ShortcutId, { label: string; path: string; icon: ReactElement }> = {
  travel: { label: 'Travel Planner', path: '/travel', icon: <LuGlobe /> },
  presentation: { label: 'Presentation', path: '/present', icon: <LuPresentation /> },
  wishlist: { label: 'Wishlist', path: '/wishlist', icon: <LuHeart /> },
  goals: { label: 'Goals', path: '/goals', icon: <LuTarget /> },
  planner: { label: 'Life Planner', path: '/planner', icon: <LuCalendarDays /> },
  finance: { label: 'Finance', path: '/finance', icon: <LuWallet /> },
  design: { label: 'Design System', path: '/design-system', icon: <LuPalette /> },
};

export function Dashboard() {
  const { data, setPreferences, setPlanner } = useStore();
  const finance = useFinance();
  const [editShortcuts, setEditShortcuts] = useState(false);
  const trip = data.trips.find((t) => t.id === data.preferences.dashboardTripId) ?? data.trips[0];
  const today = todayISO();
  const pendingTasks = data.planner.tasks.filter((t) => !t.done).sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999'));
  const upcoming = pendingTasks.filter((t) => t.due && t.due >= today).slice(0, 4);
  const totalSaved = data.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = data.goals.reduce((s, g) => s + g.target, 0);
  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Dashboard" title={`${greeting}!`} description="Your life at a glance: trips, goals, savings, wishes and what is next." />

      <Card title="Shortcuts" actions={<Button small minimal icon={<LuPencil />} onClick={() => setEditShortcuts(true)}>Customize</Button>}>
        <div className="la-shortcuts">
          {data.preferences.shortcuts.map((id) => (
            <a key={id} className="la-shortcut" href={href(SHORTCUTS[id].path)}>{SHORTCUTS[id].icon}<span>{SHORTCUTS[id].label}</span></a>
          ))}
          {!data.preferences.shortcuts.length && <p className="la-muted la-small">No shortcuts — click “Customize”.</p>}
        </div>
      </Card>

      <div className="la-grid">
        {trip ? (
          <article className="la-col-8 la-card la-next-trip">
            <Photo photoId={trip.coverPhotoId} className="la-next-trip__photo" width={1200} credit={false} />
            <div className="la-next-trip__body">
              <p className="la-eyebrow"><LuPlane aria-hidden /> Next trip</p>
              <h2>{trip.name}</h2>
              <p className="la-muted">{trip.subtitle} · {totalDays(trip)} days · {trip.countries.map((c) => c.flag).join(' ')}</p>
              <p className="la-small">{trip.startDate ? `Starts ${formatDate(trip.startDate)}` : 'Dates not decided yet'}</p>
              <div className="la-row-between la-small"><span>Planning</span><strong>{planningProgress(trip).percent}%</strong></div>
              <ProgressBar value={planningProgress(trip).percent} label="Trip planning progress" />
              <p className="la-small">Estimated budget <strong>{formatBRL(budgetTotals(trip).planned, true)}</strong></p>
              <div className="la-row"><LinkButton href={href(`/travel/${trip.id}`)} intent="primary">Open trip</LinkButton>{trip.isDemo && <LinkButton href={href('/present')} icon={<LuPresentation />}>Present</LinkButton>}</div>
            </div>
          </article>
        ) : (
          <Card className="la-col-8"><EmptyState icon={<LuGlobe />} title="No trips yet" action={<LinkButton href={href('/travel')} intent="primary">Plan a trip</LinkButton>} /></Card>
        )}

        <Card className="la-col-4" title="Savings progress" icon={<LuTarget />}>
          {data.goals.length ? (
            <div className="la-stack">
              <Stat label="Saved across goals" value={formatBRL(totalSaved, true)} hint={`of ${formatBRL(totalTarget, true)}`} />
              <ProgressBar value={totalTarget ? (totalSaved / totalTarget) * 100 : 0} label="Total savings progress" large />
              <ul className="la-list">
                {data.goals.slice(0, 3).map((g) => { const p = projectGoal(g); return (
                  <li key={g.id} className="la-stack" style={{ gap: 4 }}>
                    <div className="la-row-between la-small"><span>{g.title}</span><span className="la-num">{Math.round(p.percent)}%</span></div>
                    <ProgressBar value={p.percent} label={g.title} success={p.completed} />
                  </li>
                ); })}
              </ul>
              <LinkButton small minimal href={href('/goals')}>All goals</LinkButton>
            </div>
          ) : <EmptyState icon={<LuTarget />} title="No goals yet" action={<LinkButton small href={href('/goals')}>Create a goal</LinkButton>} />}
        </Card>

        <Card className="la-col-4" title="Pending tasks" icon={<LuListTodo />}>
          {pendingTasks.length ? (
            <ul className="la-list">
              {pendingTasks.slice(0, 5).map((t) => (
                <li key={t.id} className="la-list-item">
                  <Button small minimal iconOnly icon={<LuCheck />} onClick={() => setPlanner((p) => ({ ...p, tasks: p.tasks.map((x) => (x.id === t.id ? { ...x, done: true } : x)) }))}>Complete “{t.title}”</Button>
                  <span style={{ flex: 1 }} className="la-small">{t.title}</span>
                  {t.due && <Badge intent={t.due < today ? 'danger' : 'none'}>{formatDate(t.due)}</Badge>}
                </li>
              ))}
            </ul>
          ) : <p className="la-muted la-small">All done. 🎉</p>}
        </Card>

        <Card className="la-col-4" title="Upcoming" icon={<LuCalendarDays />}>
          <MiniCalendar tasks={data.planner.tasks} tripDays={trip ? trip.days.map((d) => ({ date: dateOfDay(trip, d.day), label: cityById(trip, d.cityId)?.name ?? '' })) : []} />
          <ul className="la-small" style={{ marginTop: 12 }}>
            {upcoming.map((t) => <li key={t.id}>{formatDate(t.due)} — {t.title}</li>)}
            {!upcoming.length && <li className="la-muted">No dated tasks ahead.</li>}
          </ul>
        </Card>

        <Card className="la-col-4" title="Wishlist" icon={<LuHeart />}>
          {data.wishlist.length ? (
            <ul className="la-list">
              {data.wishlist.filter((w) => w.status !== 'purchased' && w.status !== 'dropped').slice(0, 4).map((w) => (
                <li key={w.id} className="la-stack" style={{ gap: 4 }}>
                  <div className="la-row-between la-small"><span>{w.name}</span><span className="la-num">{formatBRL(w.estimatedPrice, true)}</span></div>
                  <ProgressBar value={w.estimatedPrice ? (w.reserved / w.estimatedPrice) * 100 : 0} label={`${w.name} reserved`} />
                </li>
              ))}
            </ul>
          ) : <EmptyState icon={<LuHeart />} title="Wishlist is empty" />}
        </Card>

        <Card className="la-col-12" title="Finance summary" icon={<LuWallet />} actions={finance.provider.isMock ? <Badge intent="warning">Mock adapter — fictional numbers</Badge> : null}>
          {finance.status === 'loading' && <div className="la-grid">{[1, 2, 3, 4].map((i) => <div key={i} className="la-col-3"><Skeleton height={14} width="60%" /><div style={{ height: 8 }} /><Skeleton height={28} /></div>)}</div>}
          {finance.status === 'error' && <p className="la-muted">Finance data unavailable: {finance.error}. <Button small minimal onClick={finance.reload}>Retry</Button></p>}
          {finance.status === 'ready' && finance.snapshot && (
            <div className="la-grid">
              <div className="la-col-3"><Stat label="Available balance" value={formatBRL(finance.snapshot.availableBalance, true)} /></div>
              <div className="la-col-3"><Stat label="Monthly income" value={formatBRL(finance.snapshot.monthlyIncome, true)} /></div>
              <div className="la-col-3"><Stat label="Monthly expenses" value={formatBRL(finance.snapshot.monthlyExpenses, true)} /></div>
              <div className="la-col-3"><Stat label="Saving capacity" value={formatBRL(finance.snapshot.monthlySavingCapacity, true)} hint="per month" /></div>
            </div>
          )}
        </Card>
      </div>

      <Modal open={editShortcuts} title="Customize shortcuts" onClose={() => setEditShortcuts(false)} footer={<Button intent="primary" onClick={() => setEditShortcuts(false)}>Done</Button>}>
        <div className="la-stack">
          {(Object.keys(SHORTCUTS) as ShortcutId[]).map((id) => (
            <label key={id} className="la-checkbox">
              <input type="checkbox" checked={data.preferences.shortcuts.includes(id)} onChange={(e) => setPreferences((p) => ({ ...p, shortcuts: e.target.checked ? [...p.shortcuts, id] : p.shortcuts.filter((s) => s !== id) }))} />
              {SHORTCUTS[id].label}
            </label>
          ))}
        </div>
      </Modal>
    </div>
  );
}
