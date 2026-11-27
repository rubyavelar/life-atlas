import { useMemo, useState } from 'react';
import { LuCalendarDays, LuChevronLeft, LuChevronRight, LuFlame, LuGraduationCap, LuListTodo, LuNotebookPen, LuPlus, LuTrash2 } from 'react-icons/lu';
import type { Habit, Horizon, Review, Task } from '../../types';
import { useStore } from '../../store/AppStore';
import { uid } from '../../lib/id';
import { addDays, formatDate, formatMonth, isoWeekKey, monthKey, parseISO, todayISO } from '../../lib/dates';
import { Badge, Button, Card, CheckCircle, EmptyState, PageHeader, SelectField, Tabs, TextAreaField, TextField } from '../../components/ui';

const HORIZON_LABEL: Record<Horizon, string> = { short: 'Short term', medium: 'Medium term', long: 'Long term' };
type PlannerTab = 'tasks' | 'habits' | 'calendar' | 'reviews';

export function habitStreak(habit: Habit, today = todayISO()): number {
  const set = new Set(habit.log);
  let streak = 0; let cursor = today;
  if (!set.has(cursor)) cursor = addDays(cursor, -1); // today not logged yet doesn't break the streak
  while (set.has(cursor)) { streak++; cursor = addDays(cursor, -1); }
  return streak;
}

export function Planner() {
  const [tab, setTab] = useState<PlannerTab>('tasks');
  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Life Planner" title="Life Planner" description="Tasks, habits, studies, projects, goals by horizon and weekly/monthly reviews — practical and simple." />
      <Tabs<PlannerTab> label="Planner sections" value={tab} onChange={setTab} tabs={[
        { id: 'tasks', label: 'Tasks & projects', icon: <LuListTodo /> },
        { id: 'habits', label: 'Habits', icon: <LuFlame /> },
        { id: 'calendar', label: 'Calendar', icon: <LuCalendarDays /> },
        { id: 'reviews', label: 'Reviews', icon: <LuNotebookPen /> },
      ]} />
      {tab === 'tasks' && <TasksPanel />}
      {tab === 'habits' && <HabitsPanel />}
      {tab === 'calendar' && <CalendarPanel />}
      {tab === 'reviews' && <ReviewsPanel />}
    </div>
  );
}

function TasksPanel() {
  const { data, setPlanner } = useStore();
  const [form, setForm] = useState({ title: '', due: '', horizon: 'short' as Horizon, projectId: '', isStudy: false });
  const [project, setProject] = useState('');
  const [view, setView] = useState<'all' | 'study' | Horizon>('all');
  const today = todayISO();
  const tasks = data.planner.tasks.filter((t) => (view === 'all' || (view === 'study' ? t.isStudy : t.horizon === view)) && (!project || t.projectId === project));
  const add = () => {
    if (!form.title.trim()) return;
    const task: Task = { id: uid('tsk'), title: form.title.trim(), due: form.due || undefined, done: false, horizon: form.horizon, projectId: form.projectId || undefined, isStudy: form.isStudy, createdAt: new Date().toISOString() };
    setPlanner((p) => ({ ...p, tasks: [...p.tasks, task] }));
    setForm({ ...form, title: '', due: '' });
  };
  const toggle = (id: string) => setPlanner((p) => ({ ...p, tasks: p.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  const remove = (id: string) => setPlanner((p) => ({ ...p, tasks: p.tasks.filter((t) => t.id !== id) }));
  const [newProject, setNewProject] = useState('');

  return (
    <div className="la-grid">
      <Card className="la-col-8" title="Tasks">
        <div className="la-row" style={{ marginBottom: 12 }}>
          {(['all', 'short', 'medium', 'long', 'study'] as const).map((v) => (
            <Button key={v} small minimal={view !== v} intent={view === v ? 'primary' : 'none'} onClick={() => setView(v)} icon={v === 'study' ? <LuGraduationCap /> : undefined}>{v === 'all' ? 'All' : v === 'study' ? 'Studies' : HORIZON_LABEL[v]}</Button>
          ))}
        </div>
        {tasks.length === 0 ? <EmptyState icon={<LuListTodo />} title="No tasks here" description="Add one below." /> : (
          <ul className="la-list">
            {[...tasks].sort((a, b) => Number(a.done) - Number(b.done) || (a.due ?? '9999').localeCompare(b.due ?? '9999')).map((t) => {
              const proj = data.planner.projects.find((p) => p.id === t.projectId);
              return (
                <li key={t.id} className="la-list-item">
                  <CheckCircle checked={t.done} label={t.title} onToggle={() => toggle(t.id)} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className={t.done ? 'la-done' : ''}>{t.title}</span>
                    <p className="la-row la-xs la-muted">
                      <Badge neutral>{HORIZON_LABEL[t.horizon]}</Badge>
                      {t.isStudy && <Badge>Study</Badge>}
                      {proj && <span className="la-row"><span className="la-dot" style={{ background: proj.color }} />{proj.name}</span>}
                      {t.due && <span className={!t.done && t.due < today ? 'la-text-danger' : ''}>Due {formatDate(t.due)}</span>}
                    </p>
                  </div>
                  <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => remove(t.id)}>Delete task</Button>
                </li>
              );
            })}
          </ul>
        )}
        <form className="la-form-grid" style={{ marginTop: 16 }} onSubmit={(e) => { e.preventDefault(); add(); }}>
          <TextField className="la-span-2" label="New task" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <TextField label="Due date" type="date" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} />
          <SelectField label="Horizon" value={form.horizon} onChange={(e) => setForm({ ...form, horizon: e.target.value as Horizon })} options={Object.entries(HORIZON_LABEL).map(([value, label]) => ({ value, label }))} />
          <SelectField label="Project" value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })} options={[{ value: '', label: '—' }, ...data.planner.projects.map((p) => ({ value: p.id, label: p.name }))]} />
          <label className="la-checkbox" style={{ alignSelf: 'end' }}><input type="checkbox" checked={form.isStudy} onChange={(e) => setForm({ ...form, isStudy: e.target.checked })} /> Study task</label>
          <div><Button type="submit" intent="primary" icon={<LuPlus />} disabled={!form.title.trim()}>Add task</Button></div>
        </form>
      </Card>
      <Card className="la-col-4" title="Projects">
        <ul className="la-list">
          <li><Button small minimal={project !== ''} intent={project === '' ? 'primary' : 'none'} onClick={() => setProject('')}>All projects</Button></li>
          {data.planner.projects.map((p) => {
            const list = data.planner.tasks.filter((t) => t.projectId === p.id);
            const done = list.filter((t) => t.done).length;
            return (
              <li key={p.id} className="la-list-item">
                <span className="la-dot" style={{ background: p.color }} />
                <button type="button" className="la-linklike" onClick={() => setProject(p.id)} style={{ flex: 1 }}>{p.name}</button>
                <span className="la-xs la-muted">{done}/{list.length}</span>
                <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => setPlanner((pl) => ({ ...pl, projects: pl.projects.filter((x) => x.id !== p.id), tasks: pl.tasks.map((t) => (t.projectId === p.id ? { ...t, projectId: undefined } : t)) }))}>Delete project</Button>
              </li>
            );
          })}
        </ul>
        <form className="la-row" style={{ marginTop: 12, alignItems: 'flex-end' }} onSubmit={(e) => { e.preventDefault(); if (newProject.trim()) { setPlanner((p) => ({ ...p, projects: [...p.projects, { id: uid('prj'), name: newProject.trim(), color: ['#629BE5', '#B8A1FF', '#E58A62', '#1E8A5A'][p.projects.length % 4] }] })); setNewProject(''); } }}>
          <TextField label="New project" value={newProject} onChange={(e) => setNewProject(e.target.value)} />
          <Button type="submit" icon={<LuPlus />} disabled={!newProject.trim()}>Add</Button>
        </form>
      </Card>
    </div>
  );
}

function HabitsPanel() {
  const { data, setPlanner } = useStore();
  const [name, setName] = useState('');
  const today = todayISO();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const toggle = (habit: Habit, date: string) => setPlanner((p) => ({ ...p, habits: p.habits.map((h) => (h.id === habit.id ? { ...h, log: h.log.includes(date) ? h.log.filter((d) => d !== date) : [...h.log, date] } : h)) }));
  return (
    <Card title="Habits — last 7 days">
      {data.planner.habits.length === 0 ? <EmptyState icon={<LuFlame />} title="No habits yet" /> : (
        <div className="la-table-wrap">
          <table className="la-table la-habits">
            <thead><tr><th>Habit</th>{week.map((d) => <th key={d} className="la-num">{parseISO(d).toLocaleDateString('en-GB', { weekday: 'short' })}<br /><span className="la-xs">{d.slice(8)}</span></th>)}<th>Streak</th><th /></tr></thead>
            <tbody>
              {data.planner.habits.map((h) => (
                <tr key={h.id}>
                  <td><strong>{h.name}</strong></td>
                  {week.map((d) => <td key={d} className="la-num"><CheckCircle checked={h.log.includes(d)} label={`${h.name} on ${formatDate(d)}`} onToggle={() => toggle(h, d)} /></td>)}
                  <td><Badge intent={habitStreak(h) > 0 ? 'success' : 'none'}>🔥 {habitStreak(h)}</Badge></td>
                  <td><Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => setPlanner((p) => ({ ...p, habits: p.habits.filter((x) => x.id !== h.id) }))}>Delete habit</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <form className="la-row" style={{ marginTop: 16, alignItems: 'flex-end' }} onSubmit={(e) => { e.preventDefault(); if (name.trim()) { setPlanner((p) => ({ ...p, habits: [...p.habits, { id: uid('hab'), name: name.trim(), log: [], createdAt: new Date().toISOString() }] })); setName(''); } }}>
        <TextField label="New habit" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Read 10 pages" />
        <Button type="submit" intent="primary" icon={<LuPlus />} disabled={!name.trim()}>Add habit</Button>
      </form>
    </Card>
  );
}

export function MiniCalendar({ tasks, tripDays = [] }: { tasks: Task[]; tripDays?: { date: string | null; label: string }[] }) {
  const [cursor, setCursor] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const today = todayISO();
  const byDate = useMemo(() => {
    const map = new Map<string, string[]>();
    tasks.filter((t) => t.due && !t.done).forEach((t) => map.set(t.due!, [...(map.get(t.due!) ?? []), t.title]));
    tripDays.forEach((d) => { if (d.date) map.set(d.date, [...(map.get(d.date) ?? []), `Trip: ${d.label}`]); });
    return map;
  }, [tasks, tripDays]);
  const offset = (cursor.getDay() + 6) % 7;
  const count = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  return (
    <div>
      <div className="la-row-between">
        <Button small minimal iconOnly icon={<LuChevronLeft />} onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>Previous month</Button>
        <strong className="la-small">{formatMonth(cursor)}</strong>
        <Button small minimal iconOnly icon={<LuChevronRight />} onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>Next month</Button>
      </div>
      <div className="la-calendar la-calendar--mini">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} className="la-calendar__dow">{d}</div>)}
        {Array.from({ length: offset }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: count }).map((_, i) => {
          const iso = todayISO(new Date(cursor.getFullYear(), cursor.getMonth(), i + 1));
          const items = byDate.get(iso);
          return (
            <div key={iso} className={`la-calendar__cell ${iso === today ? 'is-today' : ''} ${items ? 'has-trip' : ''}`} title={items?.join('\n')}>
              <span className="la-calendar__num">{i + 1}</span>
              {items && <span className="la-calendar__dot" aria-label={`${items.length} item(s)`} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CalendarPanel() {
  const { data } = useStore();
  const dated = data.planner.tasks.filter((t) => t.due).sort((a, b) => a.due!.localeCompare(b.due!));
  return (
    <div className="la-grid">
      <Card className="la-col-6" title="Month"><MiniCalendar tasks={data.planner.tasks} /></Card>
      <Card className="la-col-6" title="Agenda">
        {dated.length ? <ul className="la-list">{dated.map((t) => <li key={t.id} className="la-list-item"><Badge neutral>{formatDate(t.due)}</Badge><span className={t.done ? 'la-done' : ''}>{t.title}</span></li>)}</ul> : <p className="la-muted">No dated tasks.</p>}
      </Card>
    </div>
  );
}

function ReviewsPanel() {
  const { data, setPlanner } = useStore();
  const [kind, setKind] = useState<Review['kind']>('weekly');
  const period = kind === 'weekly' ? isoWeekKey() : monthKey();
  const existing = data.planner.reviews.find((r) => r.kind === kind && r.period === period);
  const [form, setForm] = useState({ wins: existing?.wins ?? '', lessons: existing?.lessons ?? '', next: existing?.next ?? '' });
  const doneTasks = data.planner.tasks.filter((t) => t.done).length;
  const save = () => {
    const review: Review = { id: existing?.id ?? uid('rev'), kind, period, ...form, createdAt: existing?.createdAt ?? new Date().toISOString() };
    setPlanner((p) => ({ ...p, reviews: existing ? p.reviews.map((r) => (r.id === review.id ? review : r)) : [review, ...p.reviews] }));
  };
  return (
    <div className="la-grid">
      <Card className="la-col-7" title={`${kind === 'weekly' ? 'Weekly' : 'Monthly'} review · ${period}`}>
        <div className="la-row" style={{ marginBottom: 12 }}>
          <Button small minimal={kind !== 'weekly'} intent={kind === 'weekly' ? 'primary' : 'none'} onClick={() => { setKind('weekly'); const r = data.planner.reviews.find((x) => x.kind === 'weekly' && x.period === isoWeekKey()); setForm({ wins: r?.wins ?? '', lessons: r?.lessons ?? '', next: r?.next ?? '' }); }}>Weekly</Button>
          <Button small minimal={kind !== 'monthly'} intent={kind === 'monthly' ? 'primary' : 'none'} onClick={() => { setKind('monthly'); const r = data.planner.reviews.find((x) => x.kind === 'monthly' && x.period === monthKey()); setForm({ wins: r?.wins ?? '', lessons: r?.lessons ?? '', next: r?.next ?? '' }); }}>Monthly</Button>
        </div>
        <p className="la-small la-muted">{doneTasks} tasks completed so far. Take five minutes to reflect.</p>
        <form className="la-stack" onSubmit={(e) => { e.preventDefault(); save(); }}>
          <TextAreaField label="What went well?" value={form.wins} onChange={(e) => setForm({ ...form, wins: e.target.value })} />
          <TextAreaField label="What did I learn?" value={form.lessons} onChange={(e) => setForm({ ...form, lessons: e.target.value })} />
          <TextAreaField label="Focus for the next period" value={form.next} onChange={(e) => setForm({ ...form, next: e.target.value })} />
          <div><Button type="submit" intent="primary">{existing ? 'Update review' : 'Save review'}</Button></div>
        </form>
      </Card>
      <Card className="la-col-5" title="Past reviews">
        {data.planner.reviews.length ? (
          <ul className="la-list">{data.planner.reviews.map((r) => (
            <li key={r.id} className="la-card la-card--flat"><strong>{r.kind === 'weekly' ? 'Week' : 'Month'} {r.period}</strong>{r.next && <p className="la-small">Next: {r.next}</p>}</li>
          ))}</ul>
        ) : <EmptyState icon={<LuNotebookPen />} title="No reviews yet" />}
      </Card>
    </div>
  );
}
