import { useState } from 'react';
import { LuCircleCheck, LuGlobe, LuHeart, LuInbox, LuInfo, LuPlus, LuSettings, LuTarget, LuTrash2 } from 'react-icons/lu';
import { contrastRatio, wcagLevel } from '../../lib/contrast';
import { Badge, Button, Callout, Card, CheckCircle, EmptyState, EstimateBadge, Modal, PageHeader, ProgressBar, SelectField, Skeleton, Spinner, Stat, Tabs, TextAreaField, TextField, Tooltip } from '../../components/ui';

const PALETTE = [
  { name: 'Baby Blue', token: '--la-baby-blue', hex: '#B8DFFF', use: 'Accents, highlights, progress start' },
  { name: 'Ice Blue', token: '--la-ice-blue', hex: '#EFF7FF', use: 'Backgrounds, info surfaces' },
  { name: 'Pure White', token: '--la-white', hex: '#FFFFFF', use: 'Cards, solid surfaces' },
  { name: 'Primary Blue', token: '--la-primary', hex: '#629BE5', use: 'Brand, icons, borders, large text' },
  { name: 'Primary Strong', token: '--la-primary-strong', hex: '#2F6DB8', use: 'Links & text on light (AA)' },
  { name: 'Soft Lavender', token: '--la-lavender', hex: '#DCE9FF', use: 'Gradients, subtle fills' },
  { name: 'Deep Slate', token: '--la-slate', hex: '#243B53', use: 'Text, dark surfaces' },
  { name: 'Slate 3', token: '--la-slate-3', hex: '#5C7590', use: 'Secondary text (AA)' },
];

const SECTIONS = ['Colors', 'Typography', 'Spacing', 'Grid', 'Tokens', 'Buttons', 'Inputs', 'Cards', 'Tables', 'Modals', 'Badges', 'Tooltips', 'Navigation', 'States', 'Variants', 'Accessibility'];

export function DesignSystem() {
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState<'one' | 'two' | 'three'>('one');
  const [checked, setChecked] = useState(true);

  return (
    <div className="la-stack-lg la-ds">
      <PageHeader eyebrow="Design System" title="Life Atlas Design System" description="Glassmorphism on a calm blue palette, Blueprint-style component API (intent, minimal, outlined, small/large), Inter typography and accessible contrast." />
      <nav className="la-ds__toc" aria-label="Design system sections">{SECTIONS.map((s) => <a key={s} href={`#ds-${s.toLowerCase()}`} onClick={(e) => { e.preventDefault(); document.getElementById(`ds-${s.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{s}</a>)}</nav>

      <Card title="Color palette" className="la-ds__section"><span id="ds-colors" />
        <div className="la-swatches">
          {PALETTE.map((c) => {
            const onWhite = contrastRatio(c.hex, '#FFFFFF'); const onSlate = contrastRatio(c.hex, '#243B53');
            return (
              <div key={c.token} className="la-swatch">
                <div className="la-swatch__color" style={{ background: c.hex }} />
                <strong>{c.name}</strong>
                <code className="la-xs">{c.hex} · var({c.token})</code>
                <span className="la-xs la-muted">{c.use}</span>
                <span className="la-xs">On white {onWhite}:1 <Badge intent={wcagLevel(onWhite) === 'Fail' ? 'danger' : wcagLevel(onWhite) === 'AA large' ? 'warning' : 'success'}>{wcagLevel(onWhite)}</Badge></span>
                <span className="la-xs">On slate {onSlate}:1 <Badge intent={wcagLevel(onSlate) === 'Fail' ? 'danger' : wcagLevel(onSlate) === 'AA large' ? 'warning' : 'success'}>{wcagLevel(onSlate)}</Badge></span>
              </div>
            );
          })}
        </div>
        <div className="la-row" style={{ marginTop: 16 }}>
          <Badge intent="success">Success</Badge><Badge intent="warning">Warning</Badge><Badge intent="danger">Danger</Badge><Badge>Info</Badge><Badge neutral>Neutral</Badge>
        </div>
      </Card>

      <Card title="Typography — Inter" className="la-ds__section"><span id="ds-typography" />
        <div className="la-stack">
          <p style={{ fontFamily: 'var(--la-font-display)', fontSize: 'var(--la-text-4xl)', fontWeight: 700, lineHeight: 1 }}>Display · Plan your life</p>
          <h1>H1 · 36px Inter Display Bold</h1>
          <h2>H2 · 22px SemiBold</h2>
          <h3>H3 · 18px SemiBold</h3>
          <p>Body · 16px / 1.55 — Life Atlas keeps paragraphs short and scannable, with generous white space.</p>
          <p className="la-small">Small · 14px — secondary information and table text.</p>
          <p className="la-xs la-muted">Caption · 12px — hints, sources, credits.</p>
          <p className="la-num">Tabular numbers: R$ 1.234,56 · 45 days · 59,800 ₩</p>
        </div>
      </Card>

      <div className="la-grid">
        <Card title="Spacing (4px scale)" className="la-col-6 la-ds__section"><span id="ds-spacing" />
          {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((n) => (
            <div key={n} className="la-row la-small" style={{ marginBottom: 6 }}><code style={{ width: 120 }}>--la-space-{n}</code><span className="la-spacing-bar" style={{ width: `var(--la-space-${n})` }} /> {n * 4}px</div>
          ))}
        </Card>
        <Card title="Radius & elevation" className="la-col-6 la-ds__section">
          <div className="la-row" style={{ gap: 16 }}>
            {['sm', 'md', 'lg', 'xl'].map((r) => <div key={r} className="la-ds__box" style={{ borderRadius: `var(--la-radius-${r})` }}>{r}</div>)}
          </div>
          <div className="la-row" style={{ gap: 16, marginTop: 20 }}>
            {[1, 2, 3].map((s) => <div key={s} className="la-ds__box" style={{ boxShadow: `var(--la-shadow-${s})` }}>shadow {s}</div>)}
          </div>
        </Card>
      </div>

      <Card title="Grid system" className="la-ds__section"><span id="ds-grid" />
        <p className="la-small la-muted">12 columns, 20px gutter. Columns collapse at 1080px (tablet) and 720px (mobile).</p>
        <div className="la-grid" style={{ marginTop: 12 }}>
          {[12, 8, 4, 6, 6, 4, 4, 4, 3, 3, 3, 3].map((n, i) => <div key={i} className={`la-col-${n} la-ds__col`}>{n}</div>)}
        </div>
      </Card>

      <Card title="Design tokens" className="la-ds__section"><span id="ds-tokens" />
        <div className="la-table-wrap"><table className="la-table">
          <thead><tr><th>Group</th><th>Tokens</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Color</td><td><code>--la-primary, --la-slate, --la-surface, --la-border…</code></td><td>Semantic surfaces switch in dark mode</td></tr>
            <tr><td>Type</td><td><code>--la-font, --la-text-xs … --la-text-4xl</code></td><td>Display uses Inter Display</td></tr>
            <tr><td>Space</td><td><code>--la-space-1 … --la-space-16</code></td><td>4px base</td></tr>
            <tr><td>Radius</td><td><code>--la-radius-sm/md/lg/xl/pill</code></td><td>8 · 12 · 18 · 26px</td></tr>
            <tr><td>Elevation</td><td><code>--la-shadow-1/2/3</code></td><td>Soft, slate-tinted shadows</td></tr>
            <tr><td>Glass</td><td><code>--la-blur, --la-glass-highlight</code></td><td>backdrop-filter blur + inner highlight</td></tr>
            <tr><td>Motion</td><td><code>--la-ease, --la-duration*</code></td><td>Set to 0 when reduced motion is on</td></tr>
          </tbody>
        </table></div>
      </Card>

      <Card title="Buttons" className="la-ds__section"><span id="ds-buttons" />
        <div className="la-stack">
          <div className="la-row"><Button intent="primary" icon={<LuPlus />}>Primary</Button><Button>Default</Button><Button outlined>Outlined</Button><Button minimal>Minimal</Button><Button intent="success">Success</Button><Button intent="danger" icon={<LuTrash2 />}>Danger</Button><Button disabled>Disabled</Button></div>
          <div className="la-row"><Button small intent="primary">Small</Button><Button intent="primary">Regular</Button><Button large intent="primary">Large</Button><Button iconOnly icon={<LuSettings />}>Settings</Button></div>
        </div>
      </Card>

      <div className="la-grid">
        <Card title="Inputs" className="la-col-6 la-ds__section"><span id="ds-inputs" />
          <div className="la-stack">
            <TextField label="Text field" placeholder="Placeholder" hint="Helper text" />
            <TextField label="With error" defaultValue="abc" error="Enter a valid amount." />
            <SelectField label="Select" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
            <TextAreaField label="Text area" placeholder="Notes…" />
            <label className="la-checkbox"><input type="checkbox" defaultChecked /> Checkbox</label>
            <div className="la-row"><CheckCircle checked={checked} onToggle={() => setChecked((c) => !c)} label="Round check" /> <span className="la-small">Round check (tasks)</span></div>
          </div>
        </Card>
        <div className="la-col-6 la-stack">
          <Card title="Cards" className="la-ds__section"><span id="ds-cards" />
            <div className="la-stack">
              <Card title="Glass card" icon={<LuGlobe />}><p className="la-small">Default translucent surface.</p></Card>
              <Card flat><p className="la-small">Flat card — nested content.</p></Card>
              <Card interactive><p className="la-small">Interactive card — hover me.</p></Card>
            </div>
          </Card>
        </div>
      </div>

      <Card title="Tables" className="la-ds__section"><span id="ds-tables" />
        <div className="la-table-wrap"><table className="la-table">
          <thead><tr><th>Item</th><th className="la-num">Amount</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Shinkansen Mishima → Kyoto</td><td className="la-num">¥ 11.310</td><td><EstimateBadge status="estimate" /></td></tr>
            <tr><td>Hotel (example)</td><td className="la-num">R$ 640,00</td><td><EstimateBadge status="confirmed" /></td></tr>
          </tbody>
        </table></div>
      </Card>

      <div className="la-grid">
        <Card title="Modals" className="la-col-4 la-ds__section"><span id="ds-modals" />
          <Button intent="primary" onClick={() => setModal(true)}>Open modal</Button>
          <p className="la-xs la-muted" style={{ marginTop: 8 }}>Focus is trapped, Esc closes, focus returns to the trigger.</p>
        </Card>
        <Card title="Badges" className="la-col-4 la-ds__section"><span id="ds-badges" />
          <div className="la-row"><Badge>Info</Badge><Badge intent="success">Done</Badge><Badge intent="warning">Estimate</Badge><Badge intent="danger">Late</Badge><Badge outline>Outline</Badge></div>
        </Card>
        <Card title="Tooltips" className="la-col-4 la-ds__section"><span id="ds-tooltips" />
          <Tooltip content="Also appears on keyboard focus"><Button icon={<LuInfo />}>Hover or focus</Button></Tooltip>
        </Card>
      </div>

      <Card title="Navigation" className="la-ds__section"><span id="ds-navigation" />
        <Tabs label="Example tabs" value={tab} onChange={setTab} tabs={[{ id: 'one', label: 'Itinerary', icon: <LuGlobe /> }, { id: 'two', label: 'Goals', icon: <LuTarget /> }, { id: 'three', label: 'Wishlist', icon: <LuHeart /> }]} />
        <p className="la-xs la-muted" style={{ marginTop: 8 }}>Tabs support ←/→ keys. The sidebar marks the current page with <code>aria-current</code>; on mobile it becomes a drawer.</p>
      </Card>

      <Card title="Empty, loading and error states" className="la-ds__section"><span id="ds-states" />
        <div className="la-grid">
          <div className="la-col-4 la-card la-card--flat"><EmptyState icon={<LuInbox />} title="Nothing here yet" description="Explain what to do next." action={<Button small intent="primary">Primary action</Button>} /></div>
          <div className="la-col-4 la-card la-card--flat la-stack"><Spinner /><Skeleton height={14} width="70%" /><Skeleton height={14} /><Skeleton height={60} /></div>
          <div className="la-col-4 la-stack"><Callout intent="danger" title="Could not save">Storage is full. Export a backup.</Callout><Callout intent="success" title="Saved">Changes stored in this browser.</Callout><Callout intent="warning" title="Estimate">Not a confirmed price.</Callout></div>
        </div>
      </Card>

      <Card title="Component variants" className="la-ds__section"><span id="ds-variants" />
        <div className="la-grid">
          <div className="la-col-4"><Stat label="Stat" value="45 days" hint="with hint" /></div>
          <div className="la-col-4 la-stack"><ProgressBar value={62} label="Progress" /><ProgressBar value={100} label="Complete" success /><ProgressBar value={35} label="Large" large /></div>
          <div className="la-col-4"><Callout title="Info callout">Neutral guidance.</Callout></div>
        </div>
      </Card>

      <Card title="Accessibility guidelines" className="la-ds__section"><span id="ds-accessibility" />
        <ul className="la-small">
          <li><LuCircleCheck aria-hidden /> Text meets WCAG AA (4.5:1). Primary Blue (#629BE5) is decorative/large-text only; text and links use Primary Strong (#2F6DB8).</li>
          <li><LuCircleCheck aria-hidden /> Every interactive element is reachable by keyboard and has a visible focus ring.</li>
          <li><LuCircleCheck aria-hidden /> Icon-only buttons have accessible names; decorative icons are hidden from screen readers.</li>
          <li><LuCircleCheck aria-hidden /> Forms use real labels, inline errors and <code>aria-invalid</code>.</li>
          <li><LuCircleCheck aria-hidden /> Motion respects <code>prefers-reduced-motion</code>; nothing flashes.</li>
          <li><LuCircleCheck aria-hidden /> Contrast pairs are checked by automated tests (tests/contrast.test.ts).</li>
          <li><LuCircleCheck aria-hidden /> Status is never shown by colour alone (badges always have text).</li>
          <li><LuCircleCheck aria-hidden /> Images have alt text; photos have visible credits.</li>
        </ul>
      </Card>

      <Modal open={modal} title="Example modal" onClose={() => setModal(false)} footer={<><Button minimal onClick={() => setModal(false)}>Cancel</Button><Button intent="primary" onClick={() => setModal(false)}>Confirm</Button></>}>
        <TextField label="Focusable field" placeholder="Tab cycles inside the modal" />
      </Modal>
    </div>
  );
}
