import { useEffect, useState } from 'react';
import { LuArrowUpFromLine, LuBus, LuCableCar, LuCloudSun, LuFootprints, LuGlasses, LuMountain, LuSparkles, LuTrainFront } from 'react-icons/lu';
import type { City } from '../../types';
import { prepositionsIn, type Slide } from '../../data/presentation';
import { SayButton, highlightPrepositions } from './Speak';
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

function Counter({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const v = useCountUp(value);
  return <div className="la-counter"><span className="la-counter__value la-num">{v.toLocaleString('en-US')}{suffix}</span><span className="la-counter__label">{label}</span></div>;
}

function SayRow({ terms }: { terms?: string[] }) {
  if (!terms?.length) return null;
  return <div className="la-say-row" aria-label="Pronunciation">{terms.map((t) => <SayButton key={t} term={t} />)}</div>;
}

function FunFact({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="la-slide__fact"><LuSparkles aria-hidden /><span><strong>Did you know?</strong> {text}</span></p>;
}

function Bullets({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return <ul className="la-slide__bullets">{items.map((b, i) => <li key={b} style={{ animationDelay: `${180 + i * 90}ms` }}>{highlightPrepositions(b)}</li>)}</ul>;
}

const ICONS = {
  route: [<LuTrainFront key="a" />, <LuBus key="b" />, <LuMountain key="c" />, <LuCableCar key="d" />],
  activities: [<LuFootprints key="a" />, <LuGlasses key="b" />, <LuArrowUpFromLine key="c" />, <LuCloudSun key="d" />],
};

export function SlideView({ slide, index, total, cities, direction = 1 }: { slide: Slide; index: number; total: number; cities: City[]; direction?: 1 | -1 }) {
  const cls = `la-slide la-slide--${slide.layout} ${direction === 1 ? 'enter-next' : 'enter-prev'}`;
  const label = `Slide ${index + 1} of ${total}: ${slide.title}`;
  const kicker = slide.kicker ? <p className="la-slide__kicker">{slide.kicker}</p> : null;

  if (slide.layout === 'cover') {
    return (
      <section className={cls} aria-label={label}>
        <Photo photoId={slide.photoId} className="la-slide__bg" eager width={2400} />
        <div className="la-slide__scrim" />
        <div className="la-slide__content la-slide__content--center">
          {kicker}
          <h1 className="la-slide__title la-slide__title--hero">{slide.title}</h1>
          {slide.subtitle && <p className="la-slide__subtitle">{slide.subtitle}</p>}
          {slide.stats && (
            <div className="la-counters">
              {slide.stats.map((st) => <Counter key={st.label} value={st.value} suffix={st.suffix} label={st.label} />)}
            </div>
          )}
          <SayRow terms={slide.say} />
        </div>
      </section>
    );
  }

  if (slide.layout === 'map') return <MapSlide slide={slide} cities={cities} cls={cls} label={label} />;
  if (slide.layout === 'locator') return <LocatorSlide slide={slide} cities={cities} cls={cls} label={label} />;

  if (slide.layout === 'end') {
    const preps = prepositionsIn(slide.notes);
    return (
      <section className={cls} aria-label={label}>
        <div className="la-slide__content la-slide__content--center">
          {kicker}
          <ul className="la-prep-cloud" aria-label="Prepositions used in this presentation">
            {preps.map((p, i) => <li key={p} style={{ animationDelay: `${120 + i * 45}ms` }}>{p}</li>)}
          </ul>
          <h1 className="la-slide__title la-slide__title--hero">{slide.title}</h1>
          {slide.subtitle && <p className="la-slide__subtitle">{slide.subtitle}</p>}
        </div>
      </section>
    );
  }

  if (slide.layout === 'tiles') {
    const icons = ICONS[slide.iconSet ?? 'route'];
    return (
      <section className={cls} aria-label={label}>
        {slide.photoId && <Photo photoId={slide.photoId} className="la-slide__bg la-slide__bg--soft" />}
        <div className="la-slide__scrim la-slide__scrim--strong" />
        <div className="la-slide__content">
          {kicker}
          <h1 className="la-slide__title">{slide.title}</h1>
          <div className="la-slide__tiles">
            {slide.bullets?.map((b, i) => (
              <div key={b} className="la-slide__tile" style={{ animationDelay: `${150 + i * 110}ms` }}>
                <span aria-hidden>{icons[i]}</span><p>{highlightPrepositions(b)}</p>
              </div>
            ))}
          </div>
          <SayRow terms={slide.say} />
        </div>
      </section>
    );
  }

  if (slide.layout === 'compare' && slide.pair) {
    return (
      <section className={cls} aria-label={label}>
        <div className="la-slide__content la-slide__content--compare">
          <div className="la-compare__head">
            {kicker}
            <h1 className="la-slide__title">{slide.title}</h1>
          </div>
          <div className="la-compare">
            {slide.pair.map((p, i) => (
              <figure key={p.photoId + i} className="la-compare__item" style={{ animationDelay: `${120 + i * 160}ms` }}>
                <Photo photoId={p.photoId} className="la-compare__photo" width={1600} eager />
                <figcaption className="la-compare__caption">{highlightPrepositions(p.caption)}</figcaption>
              </figure>
            ))}
          </div>
          <div className="la-compare__foot">
            <Bullets items={slide.bullets} />
            <div className="la-stack">
              <FunFact text={slide.funFact} />
              <SayRow terms={slide.say} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // photo layout
  return (
    <section className={cls} aria-label={label}>
      <Photo photoId={slide.photoId} className="la-slide__bg" width={2400} />
      <div className="la-slide__scrim" />
      <div className="la-slide__content">
        {kicker}
        <h1 className="la-slide__title">{slide.title}</h1>
        <Bullets items={slide.bullets} />
        <FunFact text={slide.funFact} />
        <SayRow terms={slide.say} />
      </div>
    </section>
  );
}

function LocatorSlide({ slide, cities, cls, label }: { slide: Slide; cities: City[]; cls: string; label: string }) {
  const china = cities.filter((c) => ['ckg', 'zjj', 'csx', 'sha', 'pek'].includes(c.id));
  return (
    <section className={cls} aria-label={label}>
      <div className="la-slide__content la-slide__content--map">
        <div>
          {slide.kicker && <p className="la-slide__kicker">{slide.kicker}</p>}
          <h1 className="la-slide__title">{slide.title}</h1>
          <Bullets items={slide.bullets} />
          <SayRow terms={slide.say} />
        </div>
        <div className="la-slide__map">
          <RouteMap cities={china} selectedId="zjj" variant="dark" height={520} ariaLabel="Map of China showing Zhangjiajie between Chongqing and Changsha" />
        </div>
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
          {slide.kicker && <p className="la-slide__kicker">{slide.kicker}</p>}
          <h1 className="la-slide__title">{slide.title}</h1>
          {slide.subtitle && <p className="la-slide__subtitle">{slide.subtitle}</p>}
          <ul className="la-legend">
            {DEMO_COUNTRIES.map((c) => (
              <li key={c.code}><span className="la-legend__dot" style={{ background: COUNTRY_COLORS[c.code] }} />{c.flag} {c.name} · {c.days} days</li>
            ))}
          </ul>
          <SayRow terms={slide.say} />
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
