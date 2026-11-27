import { useEffect, useState } from 'react';
import { LuCode, LuGithub, LuGlobe, LuPiggyBank, LuSparkles, LuTicket, LuFileText, LuGraduationCap, LuSearch } from 'react-icons/lu';
import type { City } from '../../types';
import type { Slide } from '../../data/presentation';
import { Photo } from '../../components/Photo';
import { RouteMap, COUNTRY_COLORS } from '../../components/RouteMap';
import { DEMO_COUNTRIES } from '../../data/asianAdventure';

function useCountUp(target: number, duration = 1100) {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [value, setValue] = useState(reduce ? target : 0);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduce]);
  return value;
}

function Counter({ value, label }: { value: number; label: string }) {
  const v = useCountUp(value);
  return <div className="la-counter"><span className="la-counter__value la-num">{v}</span><span className="la-counter__label">{label}</span></div>;
}

function Phrase({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="la-slide__phrase"><span>Useful phrase</span>{text}</p>;
}

function FunFact({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="la-slide__fact"><LuSparkles aria-hidden /><span><strong>Did you know?</strong> {text}</span></p>;
}

function Bullets({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return <ul className="la-slide__bullets">{items.map((b, i) => <li key={b} style={{ animationDelay: `${180 + i * 90}ms` }}>{b}</li>)}</ul>;
}

export function SlideView({ slide, index, total, cities, direction = 1 }: { slide: Slide; index: number; total: number; cities: City[]; direction?: 1 | -1 }) {
  const cls = `la-slide la-slide--${slide.layout} ${direction === 1 ? 'enter-next' : 'enter-prev'}`;
  const label = `Slide ${index + 1} of ${total}: ${slide.title}`;

  if (slide.layout === 'cover') {
    return (
      <section className={cls} aria-label={label}>
        <Photo photoId={slide.photoId} className="la-slide__bg" eager width={2000} />
        <div className="la-slide__scrim" />
        <div className="la-slide__content la-slide__content--center">
          <p className="la-slide__kicker">{slide.kicker}</p>
          <h1 className="la-slide__title la-slide__title--hero">{slide.title}</h1>
          <p className="la-slide__subtitle">45 days across Asia</p>
          <div className="la-counters">
            <Counter value={45} label="days" />
            <Counter value={4} label="countries" />
            <Counter value={16} label="stops" />
          </div>
          <p className="la-slide__flags" aria-label="Thailand, Japan, South Korea, China">🇹🇭 🇯🇵 🇰🇷 🇨🇳</p>
        </div>
      </section>
    );
  }

  if (slide.layout === 'map') return <MapSlide slide={slide} cities={cities} cls={cls} label={label} />;

  if (slide.layout === 'tech' || slide.layout === 'plan') {
    const icons = slide.layout === 'tech' ? [<LuCode key="a" />, <LuGithub key="b" />, <LuSparkles key="c" />, <LuSearch key="d" />] : [<LuPiggyBank key="a" />, <LuTicket key="b" />, <LuFileText key="c" />, <LuGraduationCap key="d" />];
    return (
      <section className={cls} aria-label={label}>
        {slide.photoId && <Photo photoId={slide.photoId} className="la-slide__bg la-slide__bg--soft" />}
        <div className="la-slide__scrim la-slide__scrim--strong" />
        <div className="la-slide__content">
          <p className="la-slide__kicker">{slide.kicker}</p>
          <h1 className="la-slide__title">{slide.title}</h1>
          <div className="la-slide__tiles">
            {slide.bullets?.map((b, i) => (
              <div key={b} className="la-slide__tile" style={{ animationDelay: `${150 + i * 110}ms` }}>
                <span aria-hidden>{icons[i]}</span><p>{b}</p>
              </div>
            ))}
          </div>
          {slide.layout === 'tech' && (
            <p className="la-slide__techline"><LuGlobe aria-hidden /> React · TypeScript · Vite · GitHub Actions · GitHub Pages</p>
          )}
          <Phrase text={slide.phrase} />
        </div>
      </section>
    );
  }

  // photo + split layouts
  return (
    <section className={cls} aria-label={label}>
      <Photo photoId={slide.photoId} className="la-slide__bg" width={2000} />
      <div className="la-slide__scrim" />
      <div className="la-slide__content">
        <p className="la-slide__kicker">{slide.flag && <span className="la-slide__flag" aria-hidden>{slide.flag}</span>}{slide.kicker}</p>
        <h1 className="la-slide__title">{slide.title}</h1>
        <Bullets items={slide.bullets} />
        <Phrase text={slide.phrase} />
        <FunFact text={slide.funFact} />
      </div>
    </section>
  );
}

function MapSlide({ slide, cities, cls, label }: { slide: Slide; cities: City[]; cls: string; label: string }) {
  const [selected, setSelected] = useState<City | null>(null);
  const country = selected ? DEMO_COUNTRIES.find((c) => c.code === selected.countryCode) : null;
  return (
    <section className={cls} aria-label={label}>
      <div className="la-slide__content la-slide__content--map">
        <div>
          <p className="la-slide__kicker">{slide.kicker}</p>
          <h1 className="la-slide__title">{slide.title}</h1>
          <ul className="la-legend">
            {DEMO_COUNTRIES.map((c) => (
              <li key={c.code}><span className="la-legend__dot" style={{ background: COUNTRY_COLORS[c.code] }} />{c.flag} {c.name} · {c.days} days</li>
            ))}
          </ul>
          <Phrase text={slide.phrase} />
          <div className="la-map-info" aria-live="polite">
            {selected ? (
              <>
                <strong>{country?.flag} {selected.name}</strong>
                <span>{selected.days} day{selected.days > 1 ? 's' : ''} · {selected.highlights.slice(0, 3).join(' · ')}</span>
              </>
            ) : <span>Click a city on the map to see what I will do there.</span>}
          </div>
        </div>
        <div className="la-slide__map">
          <RouteMap cities={cities} selectedId={selected?.id} onSelect={setSelected} variant="dark" height={520} ariaLabel="Map of the 45-day route across Thailand, Japan, South Korea and China" />
        </div>
      </div>
    </section>
  );
}
