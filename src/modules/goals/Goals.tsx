import { useState } from 'react';
import { LuLink, LuPencil, LuPlus, LuTarget, LuTrash2 } from 'react-icons/lu';
import type { Goal, GoalCategory, GoalLink } from '../../types';
import { useStore } from '../../store/AppStore';
import { uid } from '../../lib/id';
import { contributionImpact, projectGoal, totalRequiredMonthly } from '../../lib/goals';
import { formatBRL, parseAmount } from '../../lib/money';
import { formatDate, formatMonth } from '../../lib/dates';
import { href } from '../../lib/router';
import { Badge, Button, Callout, Card, EmptyState, Modal, PageHeader, ProgressBar, SelectField, Stat, TextAreaField, TextField } from '../../components/ui';
import { useFinance } from '../../integrations/finance/useFinance';

export const CATEGORY_LABEL: Record<GoalCategory, string> = { travel: 'Travel', equipment: 'Equipment', home: 'Home renovation', education: 'Education', emergency: 'Emergency reserve', project: 'Personal project', other: 'Other' };

export function Goals() {
  const { data, setGoals, notify } = useStore();
  const finance = useFinance();
  const [editing, setEditing] = useState<Goal | null | 'new'>(null);
  const required = totalRequiredMonthly(data.goals);
  const contributing = data.goals.reduce((s, g) => s + g.monthlyContribution, 0);
  const capacity = finance.snapshot?.monthlySavingCapacity ?? null;

  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Goals & Savings" title="Goals" description="Personal and financial goals with automatic progress, remaining amount, required monthly saving and a forecast date."
        actions={<Button intent="primary" icon={<LuPlus />} onClick={() => setEditing('new')}>New goal</Button>} />

      <div className="la-grid">
        <Card className="la-col-4"><Stat label="Monthly contributions planned" value={formatBRL(contributing)} /></Card>
        <Card className="la-col-4"><Stat label="Needed to hit all dates" value={formatBRL(required)} hint="sum for goals with a target date" /></Card>
        <Card className="la-col-4">
          <Stat label="Saving capacity" value={capacity === null ? '—' : formatBRL(capacity)} hint={finance.provider.isMock ? 'from mock finance adapter (fictional)' : 'from finance app'} />
          {capacity !== null && <p className={`la-xs ${required > capacity ? 'la-text-danger' : 'la-text-success'}`}>{required > capacity ? `Short by ${formatBRL(required - capacity)} per month` : 'Capacity covers the required savings'}</p>}
        </Card>
      </div>

      {data.goals.length === 0 ? (
        <Card><EmptyState icon={<LuTarget />} title="No goals yet" description="Travel, equipment, home, education, emergency reserve, projects…" action={<Button intent="primary" icon={<LuPlus />} onClick={() => setEditing('new')}>Create goal</Button>} /></Card>
      ) : (
        <div className="la-grid">
          {data.goals.map((g) => <GoalCard key={g.id} goal={g} onEdit={() => setEditing(g)} onDelete={() => { setGoals((l) => l.filter((x) => x.id !== g.id)); notify('Goal deleted.'); }} />)}
        </div>
      )}
      {editing && <GoalModal goal={editing === 'new' ? null : editing} onClose={() => setEditing(null)} onSave={(goal) => { setGoals((l) => (l.some((x) => x.id === goal.id) ? l.map((x) => (x.id === goal.id ? goal : x)) : [...l, goal])); setEditing(null); notify('Goal saved.'); }} />}
    </div>
  );
}

function GoalCard({ goal, onEdit, onDelete }: { goal: Goal; onEdit: () => void; onDelete: () => void }) {
  const { data } = useStore();
  const [delta, setDelta] = useState(200);
  const p = projectGoal(goal);
  const impact = contributionImpact(goal, delta);
  const linked = goal.link ? goal.link.type === 'trip' ? data.trips.find((t) => t.id === goal.link!.id) : data.wishlist.find((w) => w.id === goal.link!.id) : null;
  const linkedName = linked ? ('name' in linked ? linked.name : '') : null;

  return (
    <Card className="la-col-6">
      <div className="la-row-between">
        <div><Badge neutral>{CATEGORY_LABEL[goal.category]}</Badge><h3 style={{ marginTop: 6 }}>{goal.title}</h3></div>
        {p.completed ? <Badge intent="success">Completed</Badge> : p.onTrack === true ? <Badge intent="success">On track</Badge> : p.onTrack === false ? <Badge intent="warning">Behind</Badge> : null}
      </div>
      <div className="la-row-between la-small" style={{ marginTop: 12 }}><span>{formatBRL(goal.saved)} saved</span><strong className="la-num">{Math.round(p.percent)}%</strong></div>
      <ProgressBar value={p.percent} label={`${goal.title} progress`} success={p.completed} large />
      <dl className="la-dl">
        <div><dt>Target</dt><dd>{formatBRL(goal.target)}</dd></div>
        <div><dt>Remaining</dt><dd>{formatBRL(p.remaining)}</dd></div>
        <div><dt>Monthly contribution</dt><dd>{formatBRL(goal.monthlyContribution)}</dd></div>
        <div><dt>Needed per month</dt><dd>{p.requiredMonthly === null ? '— (no date)' : formatBRL(p.requiredMonthly)}</dd></div>
        <div><dt>Target date</dt><dd>{formatDate(goal.targetDate)}</dd></div>
        <div><dt>Forecast</dt><dd>{p.forecastDate ? formatMonth(p.forecastDate) : '— (no contribution)'}</dd></div>
      </dl>
      {linkedName && <p className="la-xs la-row"><LuLink aria-hidden /> Linked to {goal.link!.type}: <a href={href(goal.link!.type === 'trip' ? `/travel/${goal.link!.id}` : '/wishlist')}>{linkedName}</a></p>}
      {!p.completed && (
        <div className="la-impact">
          <label className="la-small" htmlFor={`impact-${goal.id}`}>What if I change my monthly saving by <strong>{delta >= 0 ? '+' : ''}{formatBRL(delta)}</strong>?</label>
          <input id={`impact-${goal.id}`} type="range" min={-Math.round(goal.monthlyContribution)} max={2000} step={50} value={delta} onChange={(e) => setDelta(Number(e.target.value))} />
          <p className="la-xs">{impact.after.monthsToFinish === null ? 'With no monthly saving there is no forecast.' : impact.monthsDifference === null ? `Forecast: ${formatMonth(impact.after.forecastDate!)}.` : `Forecast: ${formatMonth(impact.after.forecastDate!)} (${impact.monthsDifference === 0 ? 'no change' : `${Math.abs(impact.monthsDifference)} month${Math.abs(impact.monthsDifference) > 1 ? 's' : ''} ${impact.monthsDifference < 0 ? 'earlier' : 'later'}`}).`}</p>
        </div>
      )}
      <div className="la-row"><Button small icon={<LuPencil />} onClick={onEdit}>Edit</Button><Button small minimal iconOnly icon={<LuTrash2 />} onClick={onDelete}>Delete goal</Button></div>
    </Card>
  );
}

function GoalModal({ goal, onClose, onSave }: { goal: Goal | null; onClose: () => void; onSave: (g: Goal) => void }) {
  const { data } = useStore();
  const [form, setForm] = useState({ title: goal?.title ?? '', category: goal?.category ?? 'travel' as GoalCategory, target: goal?.target?.toString() ?? '', saved: goal?.saved?.toString() ?? '0', monthly: goal?.monthlyContribution?.toString() ?? '0', targetDate: goal?.targetDate ?? '', link: goal?.link ? `${goal.link.type}:${goal.link.id}` : '', notes: goal?.notes ?? '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = () => {
    const target = parseAmount(form.target); const saved = parseAmount(form.saved || '0'); const monthly = parseAmount(form.monthly || '0');
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Name your goal.';
    if (target === null || target <= 0) e.target = 'Target must be greater than zero.';
    if (saved === null || saved < 0) e.saved = 'Invalid amount.';
    if (monthly === null || monthly < 0) e.monthly = 'Invalid amount.';
    setErrors(e);
    if (Object.keys(e).length) return;
    const [type, id] = form.link.split(':');
    const link: GoalLink | undefined = type && id ? { type: type as GoalLink['type'], id } : undefined;
    onSave({ id: goal?.id ?? uid('goal'), title: form.title.trim(), category: form.category, target: target!, saved: saved!, monthlyContribution: monthly!, targetDate: form.targetDate || undefined, link, notes: form.notes || undefined, externalGoalId: goal?.externalGoalId, createdAt: goal?.createdAt ?? new Date().toISOString() });
  };
  return (
    <Modal open title={goal ? 'Edit goal' : 'New goal'} onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Save</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField className="la-span-2" label="Goal" value={form.title} error={errors.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <SelectField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as GoalCategory })} options={Object.entries(CATEGORY_LABEL).map(([value, label]) => ({ value, label }))} />
        <TextField label="Target date" type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} />
        <TextField label="Target amount (BRL)" inputMode="decimal" value={form.target} error={errors.target} onChange={(e) => setForm({ ...form, target: e.target.value })} />
        <TextField label="Already saved (BRL)" inputMode="decimal" value={form.saved} error={errors.saved} onChange={(e) => setForm({ ...form, saved: e.target.value })} />
        <TextField label="Monthly contribution (BRL)" inputMode="decimal" value={form.monthly} error={errors.monthly} onChange={(e) => setForm({ ...form, monthly: e.target.value })} />
        <SelectField label="Link to" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} options={[{ value: '', label: 'Nothing' }, ...data.trips.map((t) => ({ value: `trip:${t.id}`, label: `Trip: ${t.name}` })), ...data.wishlist.map((w) => ({ value: `wish:${w.id}`, label: `Wish: ${w.name}` }))]} />
        <TextAreaField className="la-span-2" label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <div className="la-span-2"><Callout>The amounts stay in this browser. When the finance integration is real, saved amounts can be read from your finance app instead of typed here.</Callout></div>
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}
