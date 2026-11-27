import { useEffect, useState, type ReactNode } from 'react';
import { LuCalendarDays, LuGlobe, LuHeart, LuLayoutDashboard, LuMenu, LuMoon, LuPalette, LuPresentation, LuSettings, LuSun, LuTarget, LuWallet, LuX } from 'react-icons/lu';
import { href } from '../../lib/router';
import { useStore } from '../../store/AppStore';
import { Badge, Button } from '../ui';

export const NAV = [
  { path: '/', label: 'Dashboard', icon: <LuLayoutDashboard /> },
  { path: '/travel', label: 'Travel Planner', icon: <LuGlobe /> },
  { path: '/wishlist', label: 'Wishlist', icon: <LuHeart /> },
  { path: '/goals', label: 'Goals & Savings', icon: <LuTarget /> },
  { path: '/planner', label: 'Life Planner', icon: <LuCalendarDays /> },
  { path: '/finance', label: 'Finance', icon: <LuWallet /> },
  { path: '/design-system', label: 'Design System', icon: <LuPalette /> },
  { path: '/settings', label: 'Settings & Data', icon: <LuSettings /> },
];

function isActive(itemPath: string, path: string) {
  return itemPath === '/' ? path === '/' : path === itemPath || path.startsWith(`${itemPath}/`);
}

export function AppShell({ path, children }: { path: string; children: ReactNode }) {
  const { data, setPreferences, persistent } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const dark = data.preferences.theme === 'dark';

  return (
    <div className="la-shell">
      <a className="la-skip-link" href="#main">Skip to content</a>
      <aside className={`la-sidebar ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <a className="la-brand" href={href('/')}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={34} height={34} />
          <span>
            <strong>Life Atlas</strong>
            <small>Plan your life, explore the world.</small>
          </span>
        </a>
        <nav>
          <ul className="la-nav">
            {NAV.map((item) => (
              <li key={item.path}>
                <a href={href(item.path)} className="la-nav__link" aria-current={isActive(item.path, path) ? 'page' : undefined}>
                  {item.icon}<span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="la-sidebar__cta" href={href('/present')}>
          <LuPresentation aria-hidden />
          <span><strong>Presentation Mode</strong><small>English homework · 15 slides</small></span>
        </a>
      </aside>
      {open && <div className="la-sidebar-backdrop" onClick={() => setOpen(false)} aria-hidden />}

      <div className="la-main-col">
        <header className="la-topbar">
          <Button className="la-menu-btn" minimal iconOnly icon={open ? <LuX /> : <LuMenu />} onClick={() => setOpen((o) => !o)} aria-expanded={open}>Menu</Button>
          <div className="la-row">
            {data.workspace === 'demo'
              ? <Badge intent="warning" title="Public demo with fictional data">Demo data</Badge>
              : <Badge intent="success" title="Saved only in this browser">Personal workspace</Badge>}
            {!persistent && <Badge intent="danger" title="Browser storage is disabled — changes are lost on reload">Not saving</Badge>}
          </div>
          <div className="la-row">
            <Button minimal iconOnly icon={dark ? <LuSun /> : <LuMoon />} onClick={() => setPreferences((p) => ({ ...p, theme: dark ? 'light' : 'dark' }))}>
              {dark ? 'Switch to light mode' : 'Switch to dark mode'}
            </Button>
          </div>
        </header>
        <main id="main" className="la-main" tabIndex={-1}>{children}</main>
      </div>
    </div>
  );
}
