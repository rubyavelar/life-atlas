import type { ReactNode } from 'react';
import { LuBed, LuClipboardList, LuFileCheck, LuPlane, LuShieldCheck, LuSyringe, LuWallet, LuHouse } from 'react-icons/lu';
import type { Trip } from '../../types';
import { PAPERWORK, FLIGHT_ESTIMATE, lodgingPerNight, paperworkSourceIds, tripTotalRange, type PaperSection, type PaperStatus } from '../../data/bureaucracy';
import { SOURCES } from '../../data/sources';
import { formatBRL } from '../../lib/money';
import { formatDate } from '../../lib/dates';
import { Badge, Callout, Card, EstimateBadge } from '../../components/ui';

const STATUS: Record<PaperStatus, { label: string; intent: 'danger' | 'primary' | 'warning' | 'none' }> = {
  required: { label: 'Required', intent: 'danger' },
  recommended: { label: 'Recommended', intent: 'primary' },
  depends: { label: 'Depends', intent: 'warning' },
  optional: { label: 'Optional', intent: 'none' },
};

const SECTION_ICON: Record<PaperSection['id'], ReactNode> = {
  entry: <LuFileCheck />, arrival: <LuClipboardList />, health: <LuSyringe />, insurance: <LuShieldCheck />, money: <LuWallet />, return: <LuHouse />,
};

const FLAG: Record<string, string> = { TH: '🇹🇭', JP: '🇯🇵', KR: '🇰🇷', CN: '🇨🇳', BR: '🇧🇷', ALL: '🌏' };
const COUNTRY_NAME: Record<string, string> = { TH: 'Thailand', JP: 'Japan', KR: 'South Korea', CN: 'China' };

const range = (r: { low: number; high: number }) => `${formatBRL(r.low)} – ${formatBRL(r.high)}`;

function SourceRefs({ ids }: { ids: string[] }) {
  const list = ids.map((id) => SOURCES.find((s) => s.id === id)).filter(Boolean);
  if (!list.length) return <span className="la-xs la-muted">Planning assumption, no specific source.</span>;
  return (
    <span className="la-xs la-muted">Source: {list.map((s, i) => <span key={s!.id}>{i > 0 && ' · '}<a href={s!.url} target="_blank" rel="noopener noreferrer">{s!.title.split(':')[0]}</a></span>)}</span>
  );
}

export function PaperworkTab({ trip }: { trip: Trip }) {
  const totals = tripTotalRange();
  const countries = trip.countries.map((c) => c.code).filter((c) => COUNTRY_NAME[c]);
  return (
    <div className="la-stack-lg">
      <Callout intent="primary" title="Everything to do before the trip">
        Researched on 27 Nov 2026 for a Brazilian passport. Rules and prices change: confirm on the official links a few weeks before travelling. Money values are estimates, not quotes.
      </Callout>

      <Card title="Cost overview (per person)" icon={<LuWallet />}>
        <div className="la-table-wrap">
          <table className="la-table">
            <thead><tr><th>Item</th><th>Estimate</th><th>Notes</th></tr></thead>
            <tbody>
              <tr>
                <td><LuPlane aria-hidden /> International flights</td>
                <td className="la-num">{range(FLIGHT_ESTIMATE.planningRange)} <EstimateBadge status="estimate" /></td>
                <td className="la-small">São Paulo ↔ Bangkok round trip averages {range(FLIGHT_ESTIMATE.sourceRange)}. This route arrives in Bangkok and returns from Changsha (multi-city), so the range is wider. <Badge intent="warning">assumption</Badge><br /><SourceRefs ids={FLIGHT_ESTIMATE.sourceIds} /></td>
              </tr>
              <tr>
                <td><LuShieldCheck aria-hidden /> Travel insurance (45 days)</td>
                <td className="la-num">{range(totals.insurance)} <EstimateBadge status="estimate" /></td>
                <td className="la-small">R$ 12–24 per day.<br /><SourceRefs ids={['insurance-asia', 'insurance-asia-2']} /></td>
              </tr>
              <tr>
                <td><LuBed aria-hidden /> On the trip (lodging, food, transport, sights)</td>
                <td className="la-num">{range(totals.onTrip)} <EstimateBadge status="estimate" /></td>
                <td className="la-small">From the Budget tab (daily budgets + intercity transport).</td>
              </tr>
              <tr className="la-table__total">
                <td><strong>Total</strong></td>
                <td className="la-num"><strong>{range(totals.total)}</strong></td>
                <td className="la-small">Vaccines, shopping and the K-ETA fee are not included.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Accommodation: average per night" icon={<LuBed />}>
        <p className="la-small la-muted">Mid-range hotel or private room, per person. Derived from the daily budget of each country × 40% for lodging (the 40% split is an assumption).</p>
        <div className="la-grid" style={{ marginTop: 12 }}>
          {countries.map((c) => {
            const l = lodgingPerNight(c);
            if (!l) return null;
            return (
              <div key={c} className="la-col-3 la-paper-stat">
                <span className="la-xs la-muted">{FLAG[c]} {COUNTRY_NAME[c]} · {l.nights} nights</span>
                <strong className="la-num">{range(l)}</strong>
                <span className="la-xs la-muted">per night</span>
              </div>
            );
          })}
        </div>
      </Card>

      {PAPERWORK.map((section) => (
        <Card key={section.id} title={section.title} icon={SECTION_ICON[section.id]}>
          <p className="la-small la-muted">{section.intro}</p>
          <ul className="la-paper-list">
            {section.items.map((item) => (
              <li key={item.id} className="la-paper-item">
                <div className="la-row-between">
                  <strong>{FLAG[item.scope]} {item.title}</strong>
                  <div className="la-row">
                    <Badge intent={STATUS[item.status].intent}>{STATUS[item.status].label}</Badge>
                    {item.cost && <Badge neutral>{item.cost}</Badge>}
                  </div>
                </div>
                <p className="la-small">{item.details}</p>
                <p className="la-xs"><strong>When:</strong> {item.when}{item.link && <> · <a href={item.link.url} target="_blank" rel="noopener noreferrer">Official site: {item.link.label}</a></>}</p>
                <SourceRefs ids={item.sourceIds} />
              </li>
            ))}
          </ul>
        </Card>
      ))}

      <p className="la-xs la-muted">{paperworkSourceIds().length} sources · last checked {formatDate('2026-11-27')}.</p>
    </div>
  );
}
