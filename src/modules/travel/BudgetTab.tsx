import { useState } from 'react';
import { LuPlus, LuTrash2, LuWallet } from 'react-icons/lu';
import type { BudgetCategory, BudgetLine, PriceStatus, Trip } from '../../types';
import { budgetTotals } from '../../lib/trip';
import { convert, formatBRL, formatMoney, parseAmount } from '../../lib/money';
import { uid } from '../../lib/id';
import { COST_ESTIMATES, countryRange, estimateTotal } from '../../data/costEstimates';
import { RATES_AS_OF, RATE_SOURCES, PER_USD } from '../../data/rates';
import { sourceById } from '../../data/sources';
import { Badge, Button, Callout, Card, EmptyState, EstimateBadge, Modal, SelectField, TextField } from '../../components/ui';

const CAT_LABEL: Record<BudgetCategory, string> = { lodging: 'Lodging', food: 'Food', transport: 'Transport', activities: 'Activities', other: 'Other' };

export function BudgetTab({ trip, update }: { trip: Trip; update: (fn: (t: Trip) => Trip) => void }) {
  const [adding, setAdding] = useState(false);
  const totals = budgetTotals(trip);
  const setLine = (id: string, patch: Partial<BudgetLine>) => update((t) => ({ ...t, budget: t.budget.map((b) => (b.id === id ? { ...b, ...patch } : b)) }));
  const maxPlanned = Math.max(1, ...trip.countries.map((c) => budgetTotals(trip, c.code).planned));

  return (
    <div className="la-stack-lg">
      <Callout intent="warning" title="Estimates, not confirmed prices">
        Planned values are researched estimates in BRL (reference exchange rates from {RATES_AS_OF}). International flights from/to Brazil are not included. Mark a line as “confirmed” only with a booking or receipt.
      </Callout>

      <div className="la-grid">
        <Card className="la-col-4"><p className="la-stat__label">Planned</p><p className="la-stat__value">{formatBRL(totals.planned)}</p></Card>
        <Card className="la-col-4"><p className="la-stat__label">Spent (recorded)</p><p className="la-stat__value">{formatBRL(totals.actual)}</p><p className="la-xs la-muted">{totals.withActual} of {totals.count} lines filled</p></Card>
        <Card className="la-col-4"><p className="la-stat__label">Difference</p><p className={`la-stat__value ${totals.withActual && totals.difference > 0 ? 'la-text-danger' : ''}`}>{totals.withActual ? formatBRL(totals.difference) : '—'}</p><p className="la-xs la-muted">spent − planned (only lines with “spent”)</p></Card>
      </div>

      {trip.countries.length > 0 && (
        <Card title="Planned vs spent by country" icon={<LuWallet />}>
          <div className="la-bars" role="list">
            {trip.countries.map((c) => {
              const t = budgetTotals(trip, c.code);
              return (
                <div key={c.code} className="la-bars__row" role="listitem">
                  <span className="la-bars__label">{c.flag} {c.name}</span>
                  <div className="la-bars__track">
                    <div className="la-bars__planned" style={{ width: `${(t.planned / maxPlanned) * 100}%` }} title={`Planned ${formatBRL(t.planned)}`} />
                    {t.actual > 0 && <div className="la-bars__actual" style={{ width: `${(t.actual / maxPlanned) * 100}%` }} title={`Spent ${formatBRL(t.actual)}`} />}
                  </div>
                  <span className="la-bars__value la-num">{formatBRL(t.planned, true)}</span>
                </div>
              );
            })}
          </div>
          <p className="la-row la-xs la-muted" style={{ marginTop: 10 }}><span className="la-legend-swatch la-legend-swatch--planned" /> planned <span className="la-legend-swatch la-legend-swatch--actual" /> spent</p>
        </Card>
      )}

      <Card title="Budget by country and category" actions={<Button small icon={<LuPlus />} onClick={() => setAdding(true)} disabled={!trip.countries.length}>Add line</Button>}>
        {trip.budget.length === 0 ? (
          <EmptyState icon={<LuWallet />} title="No budget lines" description={trip.countries.length ? 'Add a line per country and category.' : 'Add destinations first.'} />
        ) : (
          <div className="la-table-wrap">
            <table className="la-table">
              <thead><tr><th>Country</th><th>Category</th><th className="la-num">Planned (BRL)</th><th className="la-num">In local currency</th><th className="la-num">Spent (BRL)</th><th>Status</th><th><span className="la-visually-hidden">Actions</span></th></tr></thead>
              <tbody>
                {trip.budget.map((b) => {
                  const country = trip.countries.find((c) => c.code === b.countryCode);
                  return (
                    <tr key={b.id}>
                      <td>{country?.flag} {country?.name ?? b.countryCode}</td>
                      <td>{CAT_LABEL[b.category]}{b.note && <span className="la-xs la-muted"><br />{b.note}</span>}</td>
                      <td className="la-num">{formatBRL(b.planned)}</td>
                      <td className="la-num la-muted">{country ? formatMoney(convert(b.planned, 'BRL', country.currency), country.currency) : '—'}</td>
                      <td className="la-num">
                        <input className="la-input la-input--inline" aria-label={`Spent on ${CAT_LABEL[b.category]} in ${country?.name}`} inputMode="decimal" defaultValue={b.actual ?? ''} placeholder="—"
                          onBlur={(e) => { const v = e.target.value.trim() ? parseAmount(e.target.value) : null; setLine(b.id, { actual: v ?? undefined }); }} />
                      </td>
                      <td>
                        <button type="button" className="la-badge-toggle" onClick={() => setLine(b.id, { status: b.status === 'estimate' ? 'confirmed' : 'estimate' })} title="Toggle estimate / confirmed">
                          <EstimateBadge status={b.status} />
                        </button>
                      </td>
                      <td><Button small minimal iconOnly icon={<LuTrash2 />} onClick={() => update((t) => ({ ...t, budget: t.budget.filter((x) => x.id !== b.id) }))}>Delete line</Button></td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot><tr><th colSpan={2}>Total</th><th className="la-num">{formatBRL(totals.planned)}</th><th /><th className="la-num">{formatBRL(totals.actual)}</th><th colSpan={2} /></tr></tfoot>
            </table>
          </div>
        )}
      </Card>

      {trip.isDemo && <EstimatesTable />}
      {adding && <AddLineModal trip={trip} onClose={() => setAdding(false)} onAdd={(line) => { update((t) => ({ ...t, budget: [...t.budget, line] })); setAdding(false); }} />}
    </div>
  );
}

function EstimatesTable() {
  const countries = ['TH', 'JP', 'KR', 'CN'];
  return (
    <Card title="How the estimates were built">
      <p className="la-small la-muted">Low / high ranges from the sources below, converted to BRL with reference rates (1 USD = R$ {PER_USD.BRL}; {RATES_AS_OF}). Planned = midpoint. Daily budgets are split 40% lodging, 25% food, 10% local transport, 25% activities (planning assumption).</p>
      <div className="la-grid" style={{ margin: '16px 0' }}>
        {countries.map((c) => { const r = countryRange(c); return (
          <div key={c} className="la-col-3 la-card la-card--flat"><p className="la-stat__label">{c}</p><p className="la-small la-num">{formatBRL(r.low, true)} – {formatBRL(r.high, true)}</p></div>
        ); })}
      </div>
      <div className="la-table-wrap">
        <table className="la-table">
          <thead><tr><th>Item</th><th className="la-num">Range (original)</th><th className="la-num">Total BRL (mid)</th><th>Source</th></tr></thead>
          <tbody>
            {COST_ESTIMATES.map((e) => (
              <tr key={e.id}>
                <td><Badge neutral>{e.countryCode}</Badge> {e.label}{e.kind === 'perDay' && <span className="la-xs la-muted"> · per day</span>}</td>
                <td className="la-num">{formatMoney(e.low, e.currency)}{e.high !== e.low ? ` – ${formatMoney(e.high, e.currency)}` : ''}</td>
                <td className="la-num">{formatBRL(estimateTotal(e, 'mid'))}</td>
                <td className="la-xs">
                  {e.verified ? e.sourceIds.map((id) => { const s = sourceById(id); return s ? <a key={id} href={s.url} target="_blank" rel="noopener noreferrer">{s.title.split(' — ')[0]}</a> : null; }) : <Badge intent="warning">Unverified assumption</Badge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="la-xs la-muted" style={{ marginTop: 8 }}>Exchange-rate references: {RATE_SOURCES.map((s, i) => <span key={s.id}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.title.split(' — ')[0]}</a></span>)}</p>
    </Card>
  );
}

function AddLineModal({ trip, onClose, onAdd }: { trip: Trip; onClose: () => void; onAdd: (l: BudgetLine) => void }) {
  const [form, setForm] = useState({ countryCode: trip.countries[0]?.code ?? '', category: 'food' as BudgetCategory, planned: '', status: 'estimate' as PriceStatus, note: '' });
  const [error, setError] = useState<string | null>(null);
  const save = () => {
    const planned = parseAmount(form.planned);
    if (planned === null || planned < 0) { setError('Enter a valid amount in BRL.'); return; }
    onAdd({ id: uid('bl'), countryCode: form.countryCode, category: form.category, planned, status: form.status, note: form.note || undefined });
  };
  return (
    <Modal open title="Add budget line" onClose={onClose} footer={<><Button minimal onClick={onClose}>Cancel</Button><Button intent="primary" onClick={save}>Add</Button></>}>
      <form className="la-form-grid" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <SelectField label="Country" value={form.countryCode} onChange={(e) => setForm({ ...form, countryCode: e.target.value })} options={trip.countries.map((c) => ({ value: c.code, label: `${c.flag} ${c.name}` }))} />
        <SelectField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as BudgetCategory })} options={Object.entries(CAT_LABEL).map(([value, label]) => ({ value, label }))} />
        <TextField label="Planned (BRL)" inputMode="decimal" value={form.planned} error={error} onChange={(e) => { setForm({ ...form, planned: e.target.value }); setError(null); }} />
        <SelectField label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PriceStatus })} options={[{ value: 'estimate', label: 'Estimate' }, { value: 'confirmed', label: 'Confirmed (booking/receipt)' }]} />
        <TextField className="la-span-2" label="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}
