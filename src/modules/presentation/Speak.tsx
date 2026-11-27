import { useEffect, useState, type ReactNode } from 'react';
import { LuVolume2 } from 'react-icons/lu';
import { PRONUNCIATIONS, splitPrepositions } from '../../data/presentation';

/**
 * Pronunciation with the browser's built-in speech (Web Speech API, no
 * network, no API key). Uses a native voice (e.g. zh-CN) when the device has
 * one; otherwise reads the pinyin slowly with an English voice.
 */
function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  const base = lang.split('-')[0];
  return voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.replace('_', '-').startsWith(base));
}

export function speakTerm(term: string) {
  const p = PRONUNCIATIONS[term];
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  if (!p || !synth) return false;
  synth.cancel();
  const native = pickVoice(p.lang);
  const u = new SpeechSynthesisUtterance(native ? p.native : (p.pinyin ?? p.term).normalize('NFD').replace(/[̀-ͯ]/g, ''));
  if (native) { u.voice = native; u.lang = native.lang; } else { const en = pickVoice('en-US'); if (en) u.voice = en; u.lang = 'en-US'; }
  u.rate = 0.75;
  synth.speak(u);
  return true;
}

export function SayButton({ term, compact = false }: { term: string; compact?: boolean }) {
  const p = PRONUNCIATIONS[term];
  const [supported, setSupported] = useState(true);
  useEffect(() => { setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window); }, []);
  if (!p) return null;
  return (
    <button type="button" className={`la-say ${compact ? 'la-say--compact' : ''}`} disabled={!supported}
      onClick={() => speakTerm(term)}
      title={supported ? `Listen: ${p.term}${p.pinyin ? ` (${p.pinyin})` : ''} · say: ${p.hint}` : 'Audio is not supported in this browser'}
      aria-label={`Listen to the pronunciation of ${p.term}`}>
      <LuVolume2 aria-hidden />
      <span className="la-say__term">{p.term}</span>
      {!compact && <span className="la-say__hint">{p.hint.split(' (')[0]}</span>}
    </button>
  );
}

/** Wraps prepositions of place in <mark class="la-prep">. */
export function highlightPrepositions(text: string): ReactNode[] {
  return splitPrepositions(text).map((part, i) => (i % 2 === 1 ? <mark key={i} className="la-prep">{part}</mark> : part));
}
