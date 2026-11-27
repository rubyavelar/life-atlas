import { useMemo, useState } from 'react';
import { LuArrowLeft, LuBookOpen, LuCamera, LuEyeOff, LuLanguages, LuMapPin, LuMessageSquareText, LuPresentation, LuPrinter, LuVolume2 } from 'react-icons/lu';
import { BEHIND_THE_SCENES, PREPOSITIONS, PRONUNCIATIONS, SLIDES, USEFUL_PHRASES, prepositionsIn } from '../../data/presentation';
import { SayButton, highlightPrepositions } from './Speak';
import { PRESENTATION_ONLY } from '../../lib/env';
import { GLOSSARY } from '../../data/glossary';
import { PHOTOS, photoPage, photoUrl } from '../../data/photos';
import { href } from '../../lib/router';
import { Badge, Button, Card, LinkButton, Tabs, TextField } from '../../components/ui';
import { RouteMap } from '../../components/RouteMap';
import { createDemoTrip } from '../../data/asianAdventure';
import { allCities } from '../../lib/trip';


function wordCount(text: string) { return text.split(/\s+/).filter(Boolean).length; }

type StudyTab = 'script' | 'prepositions' | 'pronunciation' | 'phrases' | 'glossary' | 'credits' | 'private';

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
        <p className="la-eyebrow">English homework · A2–B1 · Prepositions of place</p>
        <h1>Study kit: Zhangjiajie, the Avatar Mountains</h1>
        <p className="la-muted">{SLIDES.length} slides · {totalWords} words of script · about {minutes} minutes when spoken calmly. Prepositions are <mark className="la-prep">highlighted</mark> in the script.</p>
        <div style={{ margin: '24px 0' }}>
          <Tabs<StudyTab> label="Study sections" value={tab} onChange={setTab} tabs={[
            { id: 'script', label: 'Speaker script', icon: <LuBookOpen /> },
            { id: 'prepositions', label: 'Prepositions', icon: <LuMapPin /> },
            { id: 'pronunciation', label: 'Pronunciation', icon: <LuVolume2 /> },
            { id: 'phrases', label: 'Useful phrases', icon: <LuMessageSquareText /> },
            { id: 'glossary', label: 'Glossary', icon: <LuLanguages /> },
            { id: 'credits', label: 'Photo credits', icon: <LuCamera /> },
            ...(PRESENTATION_ONLY ? [] : [{ id: 'private' as const, label: 'Só pra mim', icon: <LuEyeOff /> }]),
          ]} />
        </div>

        {tab === 'script' && (
          <ol className="la-script">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <Card>
                  <div className="la-row-between">
                    <h2>{i + 1}. {s.title}</h2>
                    <div className="la-row"><Badge neutral>{wordCount(s.notes)} words</Badge><Badge intent="primary">{prepositionsIn(s.notes).length} prepositions</Badge><a className="la-small" href={href(`/present?s=${i + 1}`)}>Open slide</a></div>
                  </div>
                  <p className="la-script__text">{highlightPrepositions(s.notes)}</p>
                  {s.tip && <p className="la-script__tip"><strong>Dica de fala:</strong> {s.tip}</p>}
                  {s.say?.length ? <div className="la-say-row la-say-row--light">{s.say.map((t) => <SayButton key={t} term={t} />)}</div> : null}
                </Card>
              </li>
            ))}
          </ol>
        )}

        {tab === 'prepositions' && (
          <Card>
            <p className="la-muted">The prepositions of place used in this presentation, with the slide example. Practise saying each example out loud.</p>
            <div className="la-table-wrap" style={{ marginTop: 16 }}>
              <table className="la-table">
                <thead><tr><th>Preposition</th><th>Português</th><th>Example from my presentation</th><th>Slides</th></tr></thead>
                <tbody>
                  {PREPOSITIONS.map((p) => {
                    const used = SLIDES.map((s, i) => (prepositionsIn(s.notes).includes(p.en) ? i + 1 : 0)).filter(Boolean);
                    return <tr key={p.en}><td><mark className="la-prep">{p.en}</mark></td><td>{p.pt}</td><td><em>{p.example}</em></td><td className="la-num">{used.join(', ') || '-'}</td></tr>;
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === 'pronunciation' && (
          <Card>
            <p className="la-muted">Click to listen. The audio uses your browser's voices: if your device has a Chinese voice, it reads the Chinese name; otherwise it reads the pinyin with an English voice. The hint shows how to say it.</p>
            <div className="la-table-wrap" style={{ marginTop: 16 }}>
              <table className="la-table">
                <thead><tr><th>Listen</th><th>Written</th><th>Pinyin</th><th>Como falar</th></tr></thead>
                <tbody>
                  {Object.values(PRONUNCIATIONS).map((p) => (
                    <tr key={p.term}><td><SayButton term={p.term} compact /></td><td>{p.lang.startsWith('zh') ? <span lang="zh-CN">{p.native}</span> : '-'}</td><td>{p.pinyin ?? '-'}</td><td>{p.hint}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === 'private' && !PRESENTATION_ONLY && (
          <Card>
            <Badge intent="warning">Não faz parte do trabalho</Badge>
            <h2 style={{ marginTop: 12 }}>{BEHIND_THE_SCENES.title}</h2>
            <p className="la-muted">{BEHIND_THE_SCENES.pt}</p>
            <p className="la-script__text">{BEHIND_THE_SCENES.en}</p>
          </Card>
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
              <li>Point at the photo when you use a preposition: “on top of the pillars”, “at the bottom of the valley”.</li>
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
              ) : s.pair ? (
                <div className="la-print__pair">{s.pair.map((p) => { const ph = PHOTOS.find((x) => x.id === p.photoId); return ph ? <img key={p.photoId} className="la-print__img" src={photoUrl(ph, 1200)} alt={p.caption} referrerPolicy="no-referrer" /> : null; })}</div>
              ) : photo ? (
                <img className="la-print__img" src={photoUrl(photo, 1400)} alt={photo.attraction} referrerPolicy="no-referrer" />
              ) : null}
              <div className="la-print__text">
                <p className="la-eyebrow">{i + 1}{s.kicker ? ` · ${s.kicker}` : ''}</p>
                <h2>{s.title}</h2>
                {s.subtitle && <p>{s.subtitle}</p>}
                {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{highlightPrepositions(b)}</li>)}</ul>}
                {s.layout === 'end' && <p className="la-print__phrase">{prepositionsIn(s.notes).join(' · ')}</p>}
                {photo && <p className="la-xs la-muted">Photo: {photo.attraction}, {photo.author}, Wikimedia Commons</p>}
              </div>
            </div>
            {withNotes && <div className="la-print__notes"><strong>Speaker notes</strong><p>{highlightPrepositions(s.notes)}</p></div>}
          </article>
        );
      })}
    </div>
  );
}
