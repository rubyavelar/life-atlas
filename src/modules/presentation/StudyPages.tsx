import { useMemo, useState, type ReactNode } from 'react';
import { LuArrowLeft, LuBookOpen, LuCamera, LuLanguages, LuMessageSquareText, LuPresentation, LuPrinter } from 'react-icons/lu';
import { SLIDES, USEFUL_PHRASES } from '../../data/presentation';
import { GLOSSARY } from '../../data/glossary';
import { PHOTOS, photoPage, photoUrl } from '../../data/photos';
import { href } from '../../lib/router';
import { Badge, Button, Card, LinkButton, Tabs, TextField } from '../../components/ui';
import { RouteMap } from '../../components/RouteMap';
import { createDemoTrip } from '../../data/asianAdventure';
import { allCities } from '../../lib/trip';

const PHRASE_KEYS = USEFUL_PHRASES.flatMap((p) => p.replace(/…/g, '').split('/').map((s) => s.trim())).filter(Boolean);

/** Highlights the useful phrases inside a speaker-notes script. */
export function highlightPhrases(text: string): ReactNode[] {
  const escaped = PHRASE_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length);
  const re = new RegExp(`(${escaped.join('|')})`, 'gi');
  return text.split(re).map((part, i) => (i % 2 === 1 ? <mark key={i}>{part}</mark> : part));
}

function wordCount(text: string) { return text.split(/\s+/).filter(Boolean).length; }

type StudyTab = 'script' | 'phrases' | 'glossary' | 'credits';

export function StudyPage() {
  const [tab, setTab] = useState<StudyTab>('script');
  const [query, setQuery] = useState('');
  const totalWords = SLIDES.reduce((s, sl) => s + wordCount(sl.notes), 0);
  const minutes = Math.round(totalWords / 110); // ~110 words/min for a calm A2–B1 speaker

  const glossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((g) => !q || g.term.toLowerCase().includes(q) || g.pt.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="la-study">
      <header className="la-study__header">
        <LinkButton href={href('/present')} icon={<LuArrowLeft />} minimal>Back to slides</LinkButton>
        <div className="la-row">
          <LinkButton href={href('/present/print')} icon={<LuPrinter />}>Print / PDF</LinkButton>
          <LinkButton href={href('/present')} icon={<LuPresentation />} intent="primary">Start presenting</LinkButton>
        </div>
      </header>
      <main className="la-study__main" id="main">
        <p className="la-eyebrow">English homework · A2–B1</p>
        <h1>Study kit: My Dream Asian Adventure</h1>
        <p className="la-muted">{SLIDES.length} slides · {totalWords} words of script · about {minutes} minutes when spoken calmly.</p>
        <div style={{ margin: '24px 0' }}>
          <Tabs<StudyTab> label="Study sections" value={tab} onChange={setTab} tabs={[
            { id: 'script', label: 'Speaker script', icon: <LuBookOpen /> },
            { id: 'phrases', label: 'Useful phrases', icon: <LuMessageSquareText /> },
            { id: 'glossary', label: 'Glossary', icon: <LuLanguages /> },
            { id: 'credits', label: 'Photo credits', icon: <LuCamera /> },
          ]} />
        </div>

        {tab === 'script' && (
          <ol className="la-script">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <Card>
                  <div className="la-row-between">
                    <h2>{i + 1}. {s.flag} {s.title}</h2>
                    <div className="la-row"><Badge neutral>{wordCount(s.notes)} words</Badge><a className="la-small" href={href(`/present?s=${i + 1}`)}>Open slide</a></div>
                  </div>
                  <p className="la-script__text">{highlightPhrases(s.notes)}</p>
                </Card>
              </li>
            ))}
          </ol>
        )}

        {tab === 'phrases' && (
          <Card>
            <p className="la-muted">Use these structures to connect your ideas. They are highlighted in the script.</p>
            <ul className="la-phrase-list">
              {USEFUL_PHRASES.map((p) => <li key={p}><mark>{p}</mark></li>)}
            </ul>
            <h3 style={{ marginTop: 24 }}>Tips for the oral presentation</h3>
            <ul>
              <li>Look at the audience, not at the screen.</li>
              <li>Speak slowly. Pause after each slide title.</li>
              <li>Practise with a timer: about 30–60 seconds per slide.</li>
              <li>If you forget a word, use a simple one: “very big” instead of “huge”.</li>
            </ul>
          </Card>
        )}

        {tab === 'glossary' && (
          <Card>
            <TextField label="Search the glossary" placeholder="e.g. waterfall, viagem" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div className="la-table-wrap" style={{ marginTop: 16 }}>
              <table className="la-table">
                <thead><tr><th>English</th><th>Português</th><th>Example</th><th>Category</th></tr></thead>
                <tbody>
                  {glossary.map((g) => (
                    <tr key={g.term}><td><strong>{g.term}</strong></td><td>{g.pt}</td><td><em>{g.example}</em></td><td><Badge neutral>{g.category}</Badge></td></tr>
                  ))}
                  {!glossary.length && <tr><td colSpan={4} className="la-muted">No words match “{query}”.</td></tr>}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === 'credits' && (
          <Card>
            <p className="la-muted">All photos come from Wikimedia Commons (free licenses) and are loaded directly from Commons. Exact license terms are on each file page.</p>
            <div className="la-table-wrap" style={{ marginTop: 16 }}>
              <table className="la-table">
                <thead><tr><th>Attraction</th><th>Author</th><th>License</th><th>Source</th></tr></thead>
                <tbody>
                  {PHOTOS.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.attraction}</strong><br /><span className="la-xs la-muted">{p.location}</span></td>
                      <td>{p.author}</td>
                      <td>{p.licenseVerified ? <Badge intent="success">{p.license}</Badge> : <Badge intent="warning">{p.license}</Badge>}</td>
                      <td><a href={photoPage(p)} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}

export function PrintPage() {
  const [withNotes, setWithNotes] = useState(true);
  const cities = useMemo(() => allCities(createDemoTrip()), []);
  return (
    <div className="la-print">
      <div className="la-print__toolbar la-no-print">
        <LinkButton href={href('/present')} icon={<LuArrowLeft />} minimal>Back to slides</LinkButton>
        <label className="la-checkbox"><input type="checkbox" checked={withNotes} onChange={(e) => setWithNotes(e.target.checked)} /> Include speaker notes</label>
        <Button intent="primary" icon={<LuPrinter />} onClick={() => window.print()}>Print / Save as PDF</Button>
        <span className="la-xs la-muted">Tip: choose “Save as PDF”, landscape, and enable background graphics.</span>
      </div>
      {SLIDES.map((s, i) => {
        const photo = PHOTOS.find((p) => p.id === s.photoId);
        return (
          <article key={s.id} className="la-print__page">
            <div className="la-print__slide">
              {s.layout === 'map' ? (
                <div className="la-print__map"><RouteMap cities={cities} height={420} /></div>
              ) : photo ? (
                <img className="la-print__img" src={photoUrl(photo, 1400)} alt={photo.attraction} referrerPolicy="no-referrer" />
              ) : null}
              <div className="la-print__text">
                <p className="la-eyebrow">{i + 1} · {s.kicker}</p>
                <h2>{s.flag} {s.title}</h2>
                {s.layout === 'cover' && <p>45 days · 4 countries · 16 stops</p>}
                {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {s.phrase && <p className="la-print__phrase">Useful phrase: <strong>{s.phrase}</strong></p>}
                {photo && <p className="la-xs la-muted">Photo: {photo.attraction} — {photo.author}, Wikimedia Commons</p>}
              </div>
            </div>
            {withNotes && <div className="la-print__notes"><strong>Speaker notes</strong><p>{s.notes}</p></div>}
          </article>
        );
      })}
    </div>
  );
}
