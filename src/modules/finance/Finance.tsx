import { LuDatabase, LuLock, LuPlug, LuRefreshCw, LuWallet } from 'react-icons/lu';
import { useStore } from '../../store/AppStore';
import { useFinance } from '../../integrations/finance/useFinance';
import { formatBRL } from '../../lib/money';
import { Badge, Button, Callout, Card, PageHeader, Skeleton, Stat } from '../../components/ui';

export function Finance() {
  const { data } = useStore();
  const finance = useFinance();
  const linkedGoals = data.goals.filter((g) => g.link);

  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Finance Integration" title="Finance" description="A read-only bridge to your existing finance app. Life Atlas never stores balances — it asks the finance app."
        actions={<Button icon={<LuRefreshCw />} onClick={finance.reload}>Refresh</Button>} />

      <Callout intent="warning" title="Using the MOCK adapter">
        Your finance app has not been connected yet: its code, data model and API were not available during development, so no integration was invented. The numbers below are fictional and exist only to build and test the screens. See <code>docs/06-integration-contracts.md</code>.
      </Callout>

      <Card title="Snapshot" icon={<LuWallet />} actions={<Badge intent={finance.provider.isMock ? 'warning' : 'success'}>{finance.provider.label}</Badge>}>
        {finance.status === 'loading' && <div className="la-grid">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="la-col-4"><Skeleton height={12} width="50%" /><div style={{ height: 8 }} /><Skeleton height={28} /></div>)}</div>}
        {finance.status === 'error' && <Callout intent="danger" title="Could not reach the finance provider">{finance.error} <Button small onClick={finance.reload}>Try again</Button></Callout>}
        {finance.status === 'ready' && finance.snapshot && (
          <div className="la-grid">
            <div className="la-col-4"><Stat label="Available balance" value={formatBRL(finance.snapshot.availableBalance)} /></div>
            <div className="la-col-4"><Stat label="Income (month)" value={formatBRL(finance.snapshot.monthlyIncome)} /></div>
            <div className="la-col-4"><Stat label="Expenses (month)" value={formatBRL(finance.snapshot.monthlyExpenses)} /></div>
            <div className="la-col-4"><Stat label="Monthly budget" value={formatBRL(finance.snapshot.monthlyBudget)} /></div>
            <div className="la-col-4"><Stat label="Reserved" value={formatBRL(finance.snapshot.reserved)} /></div>
            <div className="la-col-4"><Stat label="Saving capacity" value={formatBRL(finance.snapshot.monthlySavingCapacity)} hint="per month" /></div>
            <p className="la-col-12 la-xs la-muted">As of {new Date(finance.snapshot.asOf).toLocaleString('en-GB')}</p>
          </div>
        )}
      </Card>

      <div className="la-grid">
        <Card className="la-col-6" title="Financial goals in the finance app" icon={<LuDatabase />}>
          {finance.status === 'ready' ? (
            <ul className="la-list">{finance.goals.map((g) => (
              <li key={g.id} className="la-list-item"><span style={{ flex: 1 }}>{g.name}</span><span className="la-num la-small">{formatBRL(g.saved, true)} / {formatBRL(g.target, true)}</span></li>
            ))}</ul>
          ) : <Skeleton height={60} />}
          <p className="la-xs la-muted" style={{ marginTop: 10 }}>Goals in Life Atlas can reference these via <code>externalGoalId</code> to avoid duplicating amounts.</p>
        </Card>
        <Card className="la-col-6" title="Links from Life Atlas" icon={<LuPlug />}>
          {linkedGoals.length ? (
            <ul className="la-list">{linkedGoals.map((g) => {
              const target = g.link!.type === 'trip' ? data.trips.find((t) => t.id === g.link!.id)?.name : data.wishlist.find((w) => w.id === g.link!.id)?.name;
              return <li key={g.id} className="la-list-item"><span style={{ flex: 1 }}>{g.title}</span><Badge neutral>{g.link!.type}: {target ?? 'missing'}</Badge></li>;
            })}</ul>
          ) : <p className="la-muted la-small">No goals linked to trips or wishlist items yet.</p>}
        </Card>
      </div>

      <Card title="Security & privacy rules" icon={<LuLock />}>
        <ul className="la-small">
          <li>No credentials, tokens, bank data or personal figures in the repository or on GitHub Pages.</li>
          <li>The public site ships only the mock adapter with fictional data.</li>
          <li>A real adapter must run on the owner’s device/backend and fetch data at runtime with the user’s own authorization.</li>
          <li>Life Atlas reads; it does not write to the finance app (until a write contract is explicitly approved).</li>
        </ul>
      </Card>
    </div>
  );
}
