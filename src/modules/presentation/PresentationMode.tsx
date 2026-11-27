import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LuBookOpen, LuChevronLeft, LuChevronRight, LuGrid2X2, LuMaximize, LuMinimize, LuNotebookPen, LuPrinter, LuX } from 'react-icons/lu';
import { SLIDES } from '../../data/presentation';
import { href, navigate } from '../../lib/router';
import { createDemoTrip } from '../../data/asianAdventure';
import { allCities } from '../../lib/trip';
import { SlideView } from './SlideView';
import { highlightPrepositions } from './Speak';
import { PRESENTATION_ONLY } from '../../lib/env';

function initialIndex(): number {
  const m = window.location.hash.match(/[?&]s=(\d+)/);
  const n = m ? Number(m[1]) - 1 : 0;
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), SLIDES.length - 1) : 0;
}

export function PresentationMode() {
  const [index, setIndex] = useState(initialIndex);
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const cities = useMemo(() => allCities(createDemoTrip()), []);

  const go = useCallback((next: number) => {
    setIndex((current) => {
      const clamped = Math.min(Math.max(next, 0), SLIDES.length - 1);
      setDirection(clamped >= current ? 1 : -1);
      return clamped;
    });
  }, []);

  useEffect(() => {
    // Keep the slide in the URL so a refresh returns to the same slide.
    const url = `#/present?s=${index + 1}`;
    if (/^#\/present(\?|$)/.test(window.location.hash) && window.location.hash !== url) window.history.replaceState(null, '', url);
    document.title = `${index + 1}/${SLIDES.length} · ${SLIDES[index].title}, Life Atlas`;
  }, [index]);

  useEffect(() => {
    // Sync when the slide number in the URL changes (links, back/forward).
    const onHash = () => {
      if (!/^#\/present(\?|$)/.test(window.location.hash)) return; // leaving the slides
      const next = initialIndex();
      setIndex((cur) => (cur === next ? cur : next));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) rootRef.current?.requestFullscreen?.().catch(() => undefined);
    else document.exitFullscreen?.().catch(() => undefined);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select')) return;
      // Let Space/Enter activate the focused button or map stop instead of changing slides.
      if ((e.key === ' ' || e.key === 'Enter') && target.closest('button, a, [role="button"]')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight': case 'PageDown': case ' ': e.preventDefault(); go(index + 1); break;
        case 'ArrowLeft': case 'PageUp': e.preventDefault(); go(index - 1); break;
        case 'Home': e.preventDefault(); go(0); break;
        case 'End': e.preventDefault(); go(SLIDES.length - 1); break;
        case 'f': case 'F': toggleFullscreen(); break;
        case 'n': case 'N': setNotes((v) => !v); break;
        case 'o': case 'O': case 'g': case 'G': setOverview((v) => !v); break;
        case 'Escape': if (overview) setOverview(false); break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index, overview, toggleFullscreen]);

  // Touch swipe
  const touchX = useRef<number | null>(null);
  const slide = SLIDES[index];
  const progress = ((index + 1) / SLIDES.length) * 100;

  return (
    <div ref={rootRef} className={`la-present ${notes ? 'has-notes' : ''}`}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="la-present__progress" role="progressbar" aria-label="Presentation progress" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={SLIDES.length}>
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="la-present__stage" aria-live="polite">
        <SlideView key={slide.id} slide={slide} index={index} total={SLIDES.length} cities={cities} direction={direction} />
      </div>

      {notes && (
        <aside className="la-present__notes" aria-label="Speaker notes">
          <div className="la-row-between"><strong>Speaker notes · slide {index + 1}</strong><span className="la-xs">Press N to hide</span></div>
          <p>{highlightPrepositions(slide.notes)}</p>
          {slide.tip && <p className="la-present__tip"><strong>Dica:</strong> {slide.tip}</p>}
        </aside>
      )}

      <nav className="la-present__controls" aria-label="Presentation controls">
        <div className="la-present__group">
          {!PRESENTATION_ONLY && <a className="la-pbtn" href={href('/')} title="Exit to Life Atlas"><LuX aria-hidden /><span className="la-visually-hidden">Exit presentation</span></a>}
          <button type="button" className="la-pbtn" onClick={() => setOverview(true)} title="Slide overview (O)"><LuGrid2X2 aria-hidden /><span className="la-visually-hidden">Slide overview</span></button>
          <button type="button" className={`la-pbtn ${notes ? 'is-on' : ''}`} onClick={() => setNotes((v) => !v)} aria-pressed={notes} title="Speaker notes (N)"><LuNotebookPen aria-hidden /><span className="la-visually-hidden">Speaker notes</span></button>
        </div>
        <div className="la-present__group">
          <button type="button" className="la-pbtn la-pbtn--wide" onClick={() => go(index - 1)} disabled={index === 0}><LuChevronLeft aria-hidden /><span className="la-pbtn__text">Previous</span></button>
          <span className="la-present__counter la-num" aria-label={`Slide ${index + 1} of ${SLIDES.length}`}>{String(index + 1).padStart(2, '0')} / {SLIDES.length}</span>
          <button type="button" className="la-pbtn la-pbtn--wide" onClick={() => go(index + 1)} disabled={index === SLIDES.length - 1}><span className="la-pbtn__text">Next</span><LuChevronRight aria-hidden /></button>
        </div>
        <div className="la-present__group">
          <a className="la-pbtn la-hide-sm" href={href('/present/script')} title="Study script & glossary"><LuBookOpen aria-hidden /><span className="la-visually-hidden">Study script and glossary</span></a>
          <a className="la-pbtn la-hide-sm" href={href('/present/print')} title="Print / export PDF"><LuPrinter aria-hidden /><span className="la-visually-hidden">Print or export PDF</span></a>
          <button type="button" className="la-pbtn" onClick={toggleFullscreen} title="Fullscreen (F)">{fullscreen ? <LuMinimize aria-hidden /> : <LuMaximize aria-hidden />}<span className="la-visually-hidden">{fullscreen ? 'Exit fullscreen' : 'Fullscreen'}</span></button>
        </div>
      </nav>

      {overview && (
        <div className="la-present__overview" role="dialog" aria-modal="true" aria-label="Slide overview">
          <div className="la-row-between">
            <h2>All slides</h2>
            <button type="button" className="la-pbtn" onClick={() => setOverview(false)} autoFocus><LuX aria-hidden /><span className="la-visually-hidden">Close overview</span></button>
          </div>
          <ol className="la-present__thumbs">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <button type="button" className={`la-thumb ${i === index ? 'is-current' : ''}`} onClick={() => { go(i); setOverview(false); }}>
                  <span className="la-thumb__num">{i + 1}</span>
                  <span className="la-thumb__kicker">{s.kicker || 'Introduction'}</span>
                  <span className="la-thumb__title">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="la-xs la-present__keys">Keys: ← → navigate · Space next · Home/End · F fullscreen · N notes · O overview · Esc close</p>
        </div>
      )}
    </div>
  );
}

export function goToPresentation(slide = 1) {
  navigate(`/present?s=${slide}`);
}
