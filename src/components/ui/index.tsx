import { useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type KeyboardEvent, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { LuCircleAlert, LuCircleCheck, LuInfo, LuTriangleAlert, LuX } from 'react-icons/lu';

export type Intent = 'none' | 'primary' | 'success' | 'warning' | 'danger';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

// ---------------------------------------------------------------- Button
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  intent?: Intent;
  minimal?: boolean;
  outlined?: boolean;
  small?: boolean;
  large?: boolean;
  icon?: ReactNode;
  iconOnly?: boolean;
}

export function Button({ intent = 'none', minimal, outlined, small, large, icon, iconOnly, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('la-btn', intent !== 'none' && intent !== 'warning' && `la-btn--${intent}`, minimal && 'la-btn--minimal', outlined && 'la-btn--outlined', small && 'la-btn--small', large && 'la-btn--large', iconOnly && 'la-btn--icon', className)}
      {...rest}
    >
      {icon}
      {iconOnly ? <span className="la-visually-hidden">{children}</span> : children}
    </button>
  );
}

export function LinkButton({ href, children, icon, intent = 'none', minimal, small, external }: { href: string; children: ReactNode; icon?: ReactNode; intent?: Intent; minimal?: boolean; small?: boolean; external?: boolean }) {
  return (
    <a href={href} className={cx('la-btn', intent === 'primary' && 'la-btn--primary', minimal && 'la-btn--minimal', small && 'la-btn--small')} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {icon}{children}
    </a>
  );
}

// ---------------------------------------------------------------- Card
export function Card({ title, icon, actions, children, className, interactive, flat, onClick, as = 'section' }: { title?: ReactNode; icon?: ReactNode; actions?: ReactNode; children?: ReactNode; className?: string; interactive?: boolean; flat?: boolean; onClick?: () => void; as?: 'section' | 'article' | 'div' }) {
  const Tag = as;
  return (
    <Tag className={cx('la-card', interactive && 'la-card--interactive', flat && 'la-card--flat', className)} onClick={onClick}>
      {(title || actions) && (
        <header className="la-card__header">
          {title && <h2 className="la-card__title">{icon}{title}</h2>}
          {actions && <div className="la-row">{actions}</div>}
        </header>
      )}
      {children}
    </Tag>
  );
}

// ---------------------------------------------------------------- Badge
export function Badge({ intent = 'none', outline, neutral, children, title }: { intent?: Intent; outline?: boolean; neutral?: boolean; children: ReactNode; title?: string }) {
  return <span title={title} className={cx('la-badge', intent === 'success' && 'la-badge--success', intent === 'warning' && 'la-badge--warning', intent === 'danger' && 'la-badge--danger', neutral && 'la-badge--neutral', outline && 'la-badge--outline')}>{children}</span>;
}

export function EstimateBadge({ status }: { status: 'estimate' | 'confirmed' }) {
  return status === 'confirmed'
    ? <Badge intent="success" title="Confirmed by booking or receipt">Confirmed</Badge>
    : <Badge intent="warning" title="Research-based estimate — not a confirmed price">Estimate</Badge>;
}

// ---------------------------------------------------------------- Form fields
interface FieldShell { label: string; hint?: string; error?: string | null; className?: string; }

export function TextField({ label, hint, error, className, ...input }: FieldShell & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={cx('la-field', className)}>
      <label className="la-label" htmlFor={id}>{label}</label>
      <input id={id} className="la-input" aria-invalid={!!error} aria-describedby={hint || error ? `${id}-d` : undefined} {...input} />
      {(error || hint) && <span id={`${id}-d`} className={error ? 'la-error-text' : 'la-hint'}>{error || hint}</span>}
    </div>
  );
}

export function SelectField({ label, hint, error, className, options, ...select }: FieldShell & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }) {
  const id = useId();
  return (
    <div className={cx('la-field', className)}>
      <label className="la-label" htmlFor={id}>{label}</label>
      <select id={id} className="la-select" aria-invalid={!!error} {...select}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {(error || hint) && <span className={error ? 'la-error-text' : 'la-hint'}>{error || hint}</span>}
    </div>
  );
}

export function TextAreaField({ label, hint, className, ...ta }: FieldShell & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={cx('la-field', className)}>
      <label className="la-label" htmlFor={id}>{label}</label>
      <textarea id={id} className="la-textarea" {...ta} />
      {hint && <span className="la-hint">{hint}</span>}
    </div>
  );
}

// ---------------------------------------------------------------- Progress
export function ProgressBar({ value, label, success, large }: { value: number; label: string; success?: boolean; large?: boolean }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={cx('la-progress', success && 'la-progress--success', large && 'la-progress--large')} role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <div className="la-progress__bar" style={{ width: `${v}%` }} />
    </div>
  );
}

// ---------------------------------------------------------------- Modal
export function Modal({ open, title, onClose, children, footer, wide }: { open: boolean; title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const node = ref.current;
    node?.querySelector<HTMLElement>('input, select, textarea, button')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && node) {
        const focusable = node.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="la-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} className={cx('la-modal', wide && 'la-modal--wide')} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="la-modal__header">
          <h2 id={titleId}>{title}</h2>
          <Button minimal iconOnly icon={<LuX />} onClick={onClose}>Close</Button>
        </div>
        <div className="la-modal__body">{children}</div>
        {footer && <div className="la-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Feedback
export function Callout({ intent = 'primary', title, children }: { intent?: Intent; title?: string; children?: ReactNode }) {
  const Icon = intent === 'warning' ? LuTriangleAlert : intent === 'danger' ? LuCircleAlert : intent === 'success' ? LuCircleCheck : LuInfo;
  return (
    <div className={cx('la-callout', intent === 'warning' && 'la-callout--warning', intent === 'danger' && 'la-callout--danger', intent === 'success' && 'la-callout--success')} role={intent === 'danger' ? 'alert' : undefined}>
      <Icon aria-hidden />
      <div>{title && <strong>{title}</strong>}{children}</div>
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="la-empty">
      <div className="la-empty__icon" aria-hidden>{icon}</div>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return <div className="la-row" role="status"><div className="la-spinner" aria-hidden /><span className="la-muted la-small">{label}…</span></div>;
}

export function Skeleton({ height = 16, width = '100%' }: { height?: number; width?: string | number }) {
  return <div className="la-skeleton" style={{ height, width }} aria-hidden />;
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="la-stat">
      <span className="la-stat__label">{label}</span>
      <span className="la-stat__value">{value}</span>
      {hint && <span className="la-muted la-xs">{hint}</span>}
    </div>
  );
}

export function Tooltip({ content, children }: { content: string; children: ReactNode }) {
  return <span className="la-tooltip">{children}<span className="la-tooltip__content" role="tooltip">{content}</span></span>;
}

// ---------------------------------------------------------------- Tabs
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: { id: T; label: string; icon?: ReactNode }[]; value: T; onChange: (id: T) => void; label: string }) {
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="la-tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button key={t.id} role="tab" type="button" className="la-tab" aria-selected={value === t.id} tabIndex={value === t.id ? 0 : -1} onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}>
          {t.icon}{t.label}
        </button>
      ))}
    </div>
  );
}

export function CheckCircle({ checked, onToggle, label }: { checked: boolean; onToggle: () => void; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} aria-label={label} className="la-chip-check" onClick={onToggle}>
      {checked && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><path d="M5 12l5 5L20 7" /></svg>}
    </button>
  );
}

export function PageHeader({ title, description, actions, eyebrow }: { title: string; description?: ReactNode; actions?: ReactNode; eyebrow?: string }) {
  return (
    <header className="la-page-header la-fade-in">
      <div>
        {eyebrow && <p className="la-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="la-muted la-page-header__desc">{description}</p>}
      </div>
      {actions && <div className="la-row">{actions}</div>}
    </header>
  );
}

export { cx };
