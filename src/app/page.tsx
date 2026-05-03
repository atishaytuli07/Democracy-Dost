'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';
import { Chat } from '@/components/chat';
import type { Lang } from '@/lib/i18n';

const FAST_FACTS: Array<{ value: string; label: Record<Lang, string> }> = [
  {
    value: '18+',
    label: {
      en: 'minimum voting age',
      hi: 'न्यूनतम मतदान आयु',
      hinglish: 'minimum voting age',
    },
  },
  {
    value: '543',
    label: {
      en: 'Lok Sabha seats',
      hi: 'लोकसभा सीटें',
      hinglish: 'Lok Sabha seats',
    },
  },
  {
    value: '12',
    label: {
      en: 'alt IDs accepted at the booth',
      hi: 'बूथ पर वैकल्पिक पहचान पत्र',
      hinglish: 'alt IDs booth pe accepted',
    },
  },
  {
    value: '7–15 days',
    label: {
      en: 'how long the indelible ink lasts',
      hi: 'अमिट स्याही कितने दिन रहती है',
      hinglish: 'indelible ink kitne din rehti hai',
    },
  },
];

const FEATURES: Array<{
  href: string;
  icon: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}> = [
  {
    href: '/quiz',
    icon: '✅',
    title: {
      en: 'Voter Readiness Quiz',
      hi: 'वोटर रेडीनेस क्विज़',
      hinglish: 'Voter Readiness Quiz',
    },
    desc: {
      en: '5 questions → a personalised checklist of what to do before your next election.',
      hi: '5 प्रश्न → अगले चुनाव से पहले क्या करना है, उसकी व्यक्तिगत चेकलिस्ट।',
      hinglish: '5 questions → next election se pehle kya karna hai, personal checklist.',
    },
  },
  {
    href: '/hierarchy',
    icon: '🏛️',
    title: {
      en: 'Path to Parliament',
      hi: 'संसद का मार्ग',
      hinglish: 'Path to Parliament',
    },
    desc: {
      en: 'Councillor → MLA → MP. Who does what, term lengths, and how each is elected.',
      hi: 'पार्षद → विधायक → सांसद। कौन क्या करता है, कार्यकाल, और कैसे चुने जाते हैं।',
      hinglish: 'Councillor → MLA → MP. Kaun kya karta hai, term, aur kaise chunte hain.',
    },
  },
  {
    href: '/journey',
    icon: '🗳️',
    title: {
      en: 'Election Day Journey',
      hi: 'मतदान दिवस यात्रा',
      hinglish: 'Election Day Journey',
    },
    desc: {
      en: 'Walk through the 5 polling-day steps with a working mini EVM you can press.',
      hi: 'मतदान दिवस के 5 चरण — एक मिनी EVM के साथ जिसे आप दबा सकते हैं।',
      hinglish: 'Polling day ke 5 steps — mini EVM bhi try karo.',
    },
  },
  {
    href: '/forms',
    icon: '📝',
    title: {
      en: 'Forms & Timeline',
      hi: 'फ़ॉर्म और समयरेखा',
      hinglish: 'Forms & Timeline',
    },
    desc: {
      en: 'A decision tree that picks the right form (6 / 6A / 7 / 8) and links to the ECI portal.',
      hi: 'एक निर्णय वृक्ष सही फ़ॉर्म (6 / 6A / 7 / 8) चुनता है और ECI पोर्टल से जोड़ता है।',
      hinglish: 'Decision tree sahi form (6 / 6A / 7 / 8) chun ke ECI portal se link deti hai.',
    },
  },
];

const FEATURES_HEADING: Record<Lang, string> = {
  en: "What's inside",
  hi: 'इसमें क्या है',
  hinglish: 'Kya hai is app mein',
};

const FAST_FACTS_LABEL: Record<Lang, string> = {
  en: 'Quick facts',
  hi: 'त्वरित तथ्य',
  hinglish: 'Quick facts',
};

const TRUST_NOTE: Record<Lang, string> = {
  en: 'All facts verified from the Election Commission of India · Last reviewed 3 May 2026.',
  hi: 'सभी तथ्य भारत निर्वाचन आयोग से सत्यापित · अंतिम समीक्षा 3 मई 2026।',
  hinglish: 'Sab facts Election Commission of India se verified · Last reviewed 3 May 2026.',
};

const CHAT_TEASER: Record<Lang, string> = {
  en: '↓ Or just ask Democracy Dost a question',
  hi: '↓ या डेमोक्रेसी दोस्त से एक प्रश्न पूछें',
  hinglish: '↓ Ya Democracy Dost se ek question pucho',
};

const HERO_PILL: Record<Lang, string> = {
  en: '👋 For first-time voters · 18 to 22',
  hi: '👋 पहली बार के मतदाताओं के लिए · 18 से 22',
  hinglish: '👋 First-time voters ke liye · 18 se 22',
};

const HERO_STATS: Record<Lang, Array<{ icon: string; text: string }>> = {
  en: [
    { icon: '✓', text: '35 facts verified from ECI' },
    { icon: '✓', text: 'English · हिंदी · Hinglish' },
    { icon: '✓', text: 'Free, no signup' },
  ],
  hi: [
    { icon: '✓', text: 'ECI से सत्यापित 35 तथ्य' },
    { icon: '✓', text: 'English · हिंदी · Hinglish' },
    { icon: '✓', text: 'निःशुल्क, साइन-अप नहीं' },
  ],
  hinglish: [
    { icon: '✓', text: '35 facts ECI se verified' },
    { icon: '✓', text: 'English · हिंदी · Hinglish' },
    { icon: '✓', text: 'Free, no signup' },
  ],
};

function ChakraBackdrop() {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      className="hero__chakra"
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle r="92" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle r="14" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none">
        {spokes.map((deg) => (
          <line key={deg} y1="-18" y2="-90" transform={`rotate(${deg})`} />
        ))}
      </g>
    </svg>
  );
}

export default function Home() {
  const { lang, t } = useLanguage();

  return (
    <div className="home">
      <section className="hero">
        <ChakraBackdrop />
        <div className="hero__strip" aria-hidden="true">
          <span className="hero__strip-bar hero__strip-bar--saffron" />
          <span className="hero__strip-bar hero__strip-bar--white" />
          <span className="hero__strip-bar hero__strip-bar--green" />
        </div>
        <span className="hero__pill">{HERO_PILL[lang]}</span>
        <h1 className="hero__title">
          {t.hero_title_1}{' '}
          <span className="hero__title--accent">{t.hero_title_2}</span>{' '}
          {t.hero_title_3}
        </h1>
        <p className="hero__desc">{t.hero_desc}</p>
        <ul className="hero__stats" aria-label="What you get">
          {HERO_STATS[lang].map((s, i) => (
            <li key={i} className="hero__stat">
              <span className="hero__stat-check" aria-hidden="true">{s.icon}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ul>
        <div className="hero__actions">
          <Link href="/quiz" className="btn-primary">
            {t.btn_quiz}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/journey" className="btn-secondary">{t.btn_journey}</Link>
        </div>
      </section>

      <section className="fast-facts" aria-label={FAST_FACTS_LABEL[lang]}>
        {FAST_FACTS.map((f) => (
          <div key={f.value} className="fast-facts__item">
            <span className="fast-facts__value">{f.value}</span>
            <span className="fast-facts__label">{f.label[lang]}</span>
          </div>
        ))}
      </section>

      <section className="features" aria-labelledby="features-heading">
        <h2 id="features-heading" className="features__heading">
          {FEATURES_HEADING[lang]}
        </h2>
        <ul className="features__grid">
          {FEATURES.map((f) => (
            <li key={f.href} className="features__card">
              <Link href={f.href} className="features__link">
                <span className="features__icon" aria-hidden="true">{f.icon}</span>
                <h3 className="features__title">{f.title[lang]}</h3>
                <p className="features__desc">{f.desc[lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="trust-note">{TRUST_NOTE[lang]}</p>

      <p className="chat-teaser" aria-hidden="true">{CHAT_TEASER[lang]}</p>

      <Chat />
    </div>
  );
}
