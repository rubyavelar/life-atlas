import { useEffect, type ReactNode } from 'react';
import { LuCircleCheck, LuCompass } from 'react-icons/lu';
import { matchRoute, usePath, href } from './lib/router';
import { useStore } from './store/AppStore';
import { AppShell } from './components/layout/AppShell';
import { Callout, Card, EmptyState, LinkButton, Spinner } from './components/ui';
import { Dashboard } from './modules/dashboard/Dashboard';
import { TravelList } from './modules/travel/TravelList';
import { TripDetail } from './modules/travel/TripDetail';
import { Wishlist } from './modules/wishlist/Wishlist';
import { Goals } from './modules/goals/Goals';
import { Planner } from './modules/planner/Planner';
import { Finance } from './modules/finance/Finance';
import { DesignSystem } from './modules/designsystem/DesignSystem';
import { Settings } from './modules/settings/Settings';
import { PresentationMode } from './modules/presentation/PresentationMode';
import { PrintPage, StudyPage } from './modules/presentation/StudyPages';
import { PRESENTATION_ONLY } from './lib/env';

const TITLES: Record<string, string> = { '/': 'Dashboard', '/travel': 'Travel Planner', '/wishlist': 'Wishlist', '/goals': 'Goals & Savings', '/planner': 'Life Planner', '/finance': 'Finance', '/design-system': 'Design System', '/settings': 'Settings' };

function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="la-toasts" aria-live="polite" role="status">
      {toasts.map((t) => <div key={t.id} className="la-toast"><LuCircleCheck aria-hidden />{t.message}</div>)}
    </div>
  );
}

export function App() {
  const fullPath = usePath();
  const path = fullPath.split('?')[0];
  const { status, error } = useStore();

  useEffect(() => {
    if (!path.startsWith('/present')) document.title = `${TITLES[path] ?? 'Trip'}, Life Atlas`;
    window.scrollTo(0, 0);
    if (!path.startsWith('/present')) document.getElementById('main')?.focus({ preventScroll: true });
  }, [path]);

  // Public presentation routes: no app chrome, no personal data needed.
  if (path === '/present') return <PresentationMode />;
  if (path === '/present/script') return <><StudyPage /><Toasts /></>;
  if (path === '/present/print') return <PrintPage />;
  // Public presentation-only build: every other route shows the slides.
  if (PRESENTATION_ONLY) return <PresentationMode />;

  let page: ReactNode;
  const trip = matchRoute('/travel/:id', path);
  if (status === 'loading') page = <Spinner label="Loading your atlas" />;
  else if (path === '/') page = <Dashboard />;
  else if (path === '/travel') page = <TravelList />;
  else if (trip) page = <TripDetail id={trip.id} />;
  else if (path === '/wishlist') page = <Wishlist />;
  else if (path === '/goals') page = <Goals />;
  else if (path === '/planner') page = <Planner />;
  else if (path === '/finance') page = <Finance />;
  else if (path === '/design-system') page = <DesignSystem />;
  else if (path === '/settings') page = <Settings />;
  else page = <Card><EmptyState icon={<LuCompass />} title="Page not found" description="This place is not on the map." action={<LinkButton href={href('/')} intent="primary">Back to dashboard</LinkButton>} /></Card>;

  return (
    <AppShell path={path}>
      {status === 'error' && path !== '/settings' && (
        <div style={{ marginBottom: 20 }}><Callout intent="danger" title="Saved data could not be loaded">{error} Showing demo data. Go to <a href={href('/settings')}>Settings</a> to restore or import a backup.</Callout></div>
      )}
      {page}
      <Toasts />
    </AppShell>
  );
}

