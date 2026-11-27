import { useMemo, useState } from 'react';
import { LuExternalLink, LuHeart, LuPencil, LuPlus, LuTrash2, LuTrendingUp } from 'react-icons/lu';
import type { PricePoint, Priority, WishItem, WishStatus } from '../../types';
import { useStore } from '../../store/AppStore';
import { uid } from '../../lib/id';
import { formatBRL, parseAmount } from '../../lib/money';
import { formatDate, todayISO } from '../../lib/dates';
import { Badge, Button, Card, EmptyState, Modal, PageHeader, ProgressBar, SelectField, TextAreaField, TextField, type Intent } from '../../components/ui';

const STATUS: Record<WishStatus, { label: string; intent: Intent }> = {
  idea: { label: 'Idea', intent: 'none' }, saving: { label: 'Saving', intent: 'primary' }, ready: { label: 'Ready to buy', intent: 'success' }, purchased: { label: 'Purchased', intent: 'success' }, dropped: { label: 'Dropped', intent: 'danger' },
};
const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
type SortKey = 'priority' | 'price' | 'category' | 'date';

export const remaining = (w: Pick<WishItem, 'estimatedPrice' | 'reserved'>) => Math.max(0, w.estimatedPrice - w.reserved);

export function sortWishes(items: WishItem[], key: SortKey): WishItem[] {
  const list = [...items];
  switch (key) {
    case 'priority': return list.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.name.localeCompare(b.name));
    case 'price': return list.sort((a, b) => a.estimatedPrice - b.estimatedPrice);
    case 'category': return list.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    case 'date': return list.sort((a, b) => (a.desiredDate ?? '9999').localeCompare(b.desiredDate ?? '9999'));
  }
}

function Sparkline({ points }: { points: PricePoint[] }) {
  if (points.length < 2) return null;
  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  const prices = sorted.map((p) => p.price);
  const min = Math.min(...prices); const max = Math.max(...prices); const span = max - min || 1;
  const d = sorted.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i / (sorted.length - 1)) * 100},${28 - ((p.price - min) / span) * 24}`).join(' ');
  const trend = prices[prices.length - 1] - prices[0];
  return (
    <span className="la-row la-xs" title={`Price history: ${sorted.map((p) => `${formatDate(p.date)} ${formatBRL(p.price)}`).join(', ')}`}>
      <svg width="80" height="30" viewBox="0 0 100 30" aria-hidden><path d={d} fill="none" stroke="var(--la-primary)" strokeWidth="3" strokeLinecap="round" /></svg>
      <span className={trend < 0 ? 'la-text-success' : trend > 0 ? 'la-text-danger' : 'la-muted'}>{trend < 0 ? '↓' : trend > 0 ? '↑' : '='} {formatBRL(Math.abs(trend), true)}</span>
    </span>
  );
}

export function Wishlist() {
  const { data, setWishlist, notify } = useStore();
  const [sort, setSort] = useState<SortKey>('priority');
  const [filter, setFilter] = useState<'active' | 'all'>('active');
  const [editing, setEditing] = useState<WishItem | null | 'new'>(null);
  const items = useMemo(() => sortWishes(data.wishlist.filter((w) => filter === 'all' || (w.status !== 'purchased' && w.status !== 'dropped')), sort), [data.wishlist, sort, filter]);
  const totalRemaining = items.reduce((s, w) => s + remaining(w), 0);

  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Wishlist" title="Things I want" description="Products and experiences, with reserved money, remaining amount and a manual price history."
        actions={<Button intent="primary" icon={<LuPlus />} onClick={() => setEditing('new')}>Add item</Button>} />
      <div className="la-row-between">
        <div className="la-row">
          <SelectField label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} options={[{ value: 'priority', label: 'Priority' }, { value: 'price', label: 'Price (low → high)' }, { value: 'category', label: 'Category' }, { value: 'date', label: 'Desired date' }]} />
          <SelectField label="Show" value={filter} onChange={(e) => setFilter(e.target.value as 'active' | 'all')} options={[{ value: 'active', label: 'Active items' }, { value: 'all', label: 'All (incl. purchased/dropped)' }]} />
        </div>
        <p className="la-small">Still needed: <strong className="la-num">{formatBRL(totalRemaining)}</strong></p>
      </div>
      {items.length === 0 ? (
        <Card><EmptyState icon={<LuHeart />} title="Nothing here yet" description="Add something you are saving for." action={<Button intent="primary" icon={<LuPlus />} onClick={() => setEditing('new')}>Add item</Button>} /></Card>
      ) : (
        <div className="la-grid">
          {items.map((w) => {
            const pct = w.estimatedPrice ? (w.reserved / w.estimatedPrice) * 100 : 0;
            const late = w.desiredDate && w.desiredDate < todayISO() && w.status !== 'purchased';
            return (
              <Card key={w.id} className="la-col-6 la-wish">
                <div className="la-wish__top">
                  {w.imageUrl ? <img className="la-wish__img" src={w.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" /> : <div className="la-wish__img la-wish__img--empty" aria-hidden><LuHeart /></div>}
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="la-row-between"><h3>{w.name}</h3><Badge intent={STATUS[w.status].intent}>{STATUS[w.status].label}</Badge></div>
                    <p className="la-row la-xs la-muted"><Badge neutral>{w.category}</Badge> <span>Priority: {w.priority}</span> {w.desiredDate && <span className={late ? 'la-text-danger' : ''}>· by {formatDate(w.desiredDate)}</span>}</p>
                  </div>
                </div>
                <div className="la-row-between la-small"><span>Reserved {formatBRL(w.reserved)}</span><span>of <strong>{formatBRL(w.estimatedPrice)}</strong></span></div>
                <ProgressBar value={pct} label={`${w.name} reserved`} success={pct >= 100} />
                <div className="la-row-between la-small"><span>Remaining <strong className="la-num">{formatBRL(remaining(w))}</strong></span><Sparkline points={w.priceHistory} /></div>
                {w.notes && <p className="la-xs la-muted">{w.notes}</p>}
                <div className="la-row">
                  <Button small icon={<LuPencil />} onClick={() => setEditing(w)}>Edit</Button>
                  {w.url && <a className="la-btn la-btn--small la-btn--minimal" href={w.url} target="_blank" rel="noopener noreferrer"><LuExternalLink />Shop link</a>}
                  <Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => { setWishlist((l) => l.filter((x) => x.id !== w.id)); notify('Item removed.'); }}>Delete {w.name}</Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
      {editing && <WishModal item={editing === 'new' ? null : editing} onClose={() => setEditing(null)} onSave={(it) => { setWishlist((l) => (l.some((x) => x.id === it.id) ? l.map((x) => (x.id === it.id ? it : x)) : [...l, it])); setEditing(null); notify('Wishlist saved.'); }} />}
    </div>
  );
}

function WishModal({ item, onClose, onSave }: { item: WishItem | null; onClose: () => void; onSave: (w: WishItem) => void }) {
  const [form, setForm] = useState({
    name: item?.name ?? '', imageUrl: item?.imageUrl ?? '', category: item?.category ?? '', estimatedPrice: item?.estimatedPrice?.toString() ?? '', url: item?.url ?? '',
    priority: item?.priority ?? 'medium' as Priority, desiredDate: item?.desiredDate ?? '', reserved: item?.reserved?.toString() ?? '0', status: item?.status ?? 'idea' as WishStatus, notes: item?.notes ?? '',
  });
  const [history, setHistory] = useState<PricePoint[]>(item?.priceHistory ?? []);
  const [pp, setPp] = useState({ date: todayISO(), price: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const save = () => {
    const e: Record<string, string> = {};
    const price = parseAmount(form.estimatedPrice); const reserved = parseAmount(form.reserved || '0');
    if (!form.name.trim()) e.name = 'Name is required.';
    if (price === null || price < 0) e.price = 'Enter a valid price.';
    if (reserved === null || reserved < 0) e.reserved = 'Enter a valid amount.';
    for (const [k, v] of [['url', form.url], ['imageUrl', form.imageUrl]] as const) {
      if (v) { try { if (!/^https?:$/.test(new URL(v).protocol)) throw new Error(); } catch { e[k] = 'Use a full http(s) address.'; } }
    }
    setErrors(e);
    if (Object.keys(e).length) return;
    onSave({ id: item?.id ?? uid('wish'), name: form.name.trim(), imageUrl: form.imageUrl || undefined, category: form.category.trim() || 'General', estimatedPrice: price!, url: form.url || undefined, priority: form.priority, desiredDate: form.desiredDate || undefined, reserved: reserved!, status: form.status, priceHistory: history, notes: form.notes || undefined, createdAt: item?.createdAt ?? new Date().toISOString() });
  };

  return (
    <Modal open wide title={item ? 'Edit wishlist item' : 'Add wishlist item'} onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Save</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField className="la-span-2" label="Name" value={form.name} error={errors.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Equipment, Experience…" />
        <SelectField label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })} options={[{ value: 'high', label: 'High' }, { value: 'medium', label: 'Medium' }, { value: 'low', label: 'Low' }]} />
        <TextField label="Estimated price (BRL)" inputMode="decimal" value={form.estimatedPrice} error={errors.price} onChange={(e) => setForm({ ...form, estimatedPrice: e.target.value })} />
        <TextField label="Already reserved (BRL)" inputMode="decimal" value={form.reserved} error={errors.reserved} onChange={(e) => setForm({ ...form, reserved: e.target.value })} />
        <TextField label="Desired date" type="date" value={form.desiredDate} onChange={(e) => setForm({ ...form, desiredDate: e.target.value })} />
        <SelectField label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as WishStatus })} options={Object.entries(STATUS).map(([value, s]) => ({ value, label: s.label }))} />
        <TextField label="Purchase link" type="url" value={form.url} error={errors.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://" />
        <TextField label="Image URL" type="url" value={form.imageUrl} error={errors.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://" hint="Use an image you are allowed to display" />
        <TextAreaField className="la-span-2" label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <div className="la-span-2">
          <p className="la-label"><LuTrendingUp aria-hidden /> Price history (manual)</p>
          <ul className="la-small">{[...history].sort((a, b) => a.date.localeCompare(b.date)).map((p, i) => (
            <li key={`${p.date}-${i}`} className="la-row">{formatDate(p.date)} — {formatBRL(p.price)} <Button small minimal onClick={() => setHistory((h) => h.filter((x) => x !== p))}>Remove</Button></li>
          ))}{!history.length && <li className="la-muted">No prices recorded.</li>}</ul>
          <div className="la-row" style={{ alignItems: 'flex-end' }}>
            <TextField label="Date" type="date" value={pp.date} onChange={(e) => setPp({ ...pp, date: e.target.value })} />
            <TextField label="Price seen (BRL)" inputMode="decimal" value={pp.price} onChange={(e) => setPp({ ...pp, price: e.target.value })} />
            <Button onClick={() => { const v = parseAmount(pp.price); if (v !== null && pp.date) { setHistory((h) => [...h, { date: pp.date, price: v }]); setPp({ ...pp, price: '' }); } }}>Add price</Button>
          </div>
        </div>
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}
