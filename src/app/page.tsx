"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  Hand,
  Landmark,
  ListChecks,
  Vote,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Chat } from "@/components/chat";
import type { Lang } from "@/lib/i18n";

const FAST_FACTS: Array<{ value: string; label: Record<Lang, string> }> = [
  {
    value: "18+",
    label: {
      en: "minimum voting age",
      hi: "न्यूनतम मतदान आयु",
      hinglish: "minimum voting age",
    },
  },
  {
    value: "543",
    label: {
      en: "Lok Sabha seats",
      hi: "लोकसभा सीटें",
      hinglish: "Lok Sabha seats",
    },
  },
  {
    value: "12",
    label: {
      en: "alt IDs accepted at the booth",
      hi: "बूथ पर वैकल्पिक पहचान पत्र",
      hinglish: "alt IDs booth pe accepted",
    },
  },
  {
    value: "7–15 days",
    label: {
      en: "how long the indelible ink lasts",
      hi: "अमिट स्याही कितने दिन रहती है",
      hinglish: "indelible ink kitne din rehti hai",
    },
  },
];

const FEATURES: Array<{
  href: string;
  Icon: LucideIcon;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}> = [
  {
    href: "/quiz",
    Icon: ListChecks,
    title: {
      en: "Voter Readiness Quiz",
      hi: "वोटर रेडीनेस क्विज़",
      hinglish: "Voter Readiness Quiz",
    },
    desc: {
      en: "5 questions → a personalised checklist of what to do before your next election.",
      hi: "5 प्रश्न → अगले चुनाव से पहले क्या करना है, उसकी व्यक्तिगत चेकलिस्ट।",
      hinglish:
        "5 questions → next election se pehle kya karna hai, personal checklist.",
    },
  },
  {
    href: "/hierarchy",
    Icon: Landmark,
    title: {
      en: "Path to Parliament",
      hi: "संसद का मार्ग",
      hinglish: "Path to Parliament",
    },
    desc: {
      en: "Councillor → MLA → MP. Who does what, term lengths, and how each is elected.",
      hi: "पार्षद → विधायक → सांसद। कौन क्या करता है, कार्यकाल, और कैसे चुने जाते हैं।",
      hinglish:
        "Councillor → MLA → MP. Kaun kya karta hai, term, aur kaise chunte hain.",
    },
  },
  {
    href: "/journey",
    Icon: Vote,
    title: {
      en: "Election Day Journey",
      hi: "मतदान दिवस यात्रा",
      hinglish: "Election Day Journey",
    },
    desc: {
      en: "Walk through the 5 polling-day steps with a working mini EVM you can press.",
      hi: "मतदान दिवस के 5 चरण  एक मिनी EVM के साथ जिसे आप दबा सकते हैं।",
      hinglish: "Polling day ke 5 steps  mini EVM bhi try karo.",
    },
  },
  {
    href: "/forms",
    Icon: FileText,
    title: {
      en: "Forms & Timeline",
      hi: "फ़ॉर्म और समयरेखा",
      hinglish: "Forms & Timeline",
    },
    desc: {
      en: "A decision tree that picks the right form (6 / 6A / 7 / 8) and links to the ECI portal.",
      hi: "एक निर्णय वृक्ष सही फ़ॉर्म (6 / 6A / 7 / 8) चुनता है और ECI पोर्टल से जोड़ता है।",
      hinglish:
        "Decision tree sahi form (6 / 6A / 7 / 8) chun ke ECI portal se link deti hai.",
    },
  },
];

const FEATURES_HEADING: Record<Lang, string> = {
  en: "What's inside",
  hi: "इसमें क्या है",
  hinglish: "Kya hai is app mein",
};

const FAST_FACTS_LABEL: Record<Lang, string> = {
  en: "Quick facts",
  hi: "त्वरित तथ्य",
  hinglish: "Quick facts",
};

const TRUST_NOTE: Record<Lang, string> = {
  en: "All facts verified from the Election Commission of India · Last reviewed 3 May 2026.",
  hi: "सभी तथ्य भारत निर्वाचन आयोग से सत्यापित · अंतिम समीक्षा 3 मई 2026।",
  hinglish:
    "Sab facts Election Commission of India se verified · Last reviewed 3 May 2026.",
};

const CHAT_TEASER: Record<Lang, string> = {
  en: "Or just ask Democracy Dost a question",
  hi: "या डेमोक्रेसी दोस्त से एक प्रश्न पूछें",
  hinglish: "Ya Democracy Dost se ek question pucho",
};

const HERO_PILL: Record<Lang, string> = {
  en: "For first-time voters · 18 to 22",
  hi: "पहली बार के मतदाताओं के लिए · 18 से 22",
  hinglish: "First-time voters ke liye · 18 se 22",
};

const EXPLORE: Record<Lang, string> = {
  en: "Explore",
  hi: "देखें",
  hinglish: "Explore",
};

const FAQ_HEADING: Record<Lang, string> = {
  en: "Frequently asked questions",
  hi: "अक्सर पूछे जाने वाले प्रश्न",
  hinglish: "Common questions",
};

const FAQS: Record<Lang, Array<{ q: string; a: string }>> = {
  en: [
    {
      q: "Do I need to bring my Aadhaar to vote?",
      a: "Your EPIC (Voter ID) is preferred, but the ECI accepts 12 alternative IDs at the booth  Aadhaar, passport, driving licence, PAN, MGNREGA card, bank passbook with photo, and others. Any one is enough. Your name just needs to be on the electoral roll.",
    },
    {
      q: "What if my name isn't on the voter list?",
      a: "File Form 6 on voters.eci.gov.in. You cannot add your name on polling day  registration usually closes 7–10 days before the election notification.",
    },
    {
      q: "Can I vote from a different city than where I'm registered?",
      a: "No. You must vote at the booth where you're registered. If you've moved, file Form 8 with 'Shifting outside Assembly Constituency' to transfer your registration before the next election.",
    },
    {
      q: "Is my vote really secret?",
      a: "Yes. EVMs do not record voter identity. The order of candidate buttons is randomised across booths. Your VVPAT slip is visible for 7 seconds, then drops into a sealed box  it is never linked back to you.",
    },
    {
      q: "What is NOTA  does my NOTA vote count?",
      a: "NOTA = None Of The Above. It is a recorded valid choice but does not change the winner  even if NOTA gets the most votes, the next-highest candidate still wins. Treat it as a registered protest vote.",
    },
  ],
  hi: [
    {
      q: "क्या वोट देने के लिए आधार जरूरी है?",
      a: "EPIC (वोटर आईडी) पसंदीदा है, लेकिन ECI बूथ पर 12 वैकल्पिक पहचान पत्र स्वीकार करता है  आधार, पासपोर्ट, ड्राइविंग लाइसेंस, PAN, MGNREGA कार्ड, बैंक पासबुक (फोटो के साथ) आदि। कोई एक काफी है। आपका नाम बस मतदाता सूची में होना चाहिए।",
    },
    {
      q: "अगर मेरा नाम मतदाता सूची में नहीं है तो?",
      a: "voters.eci.gov.in पर फॉर्म 6 भरें। मतदान दिवस पर नाम नहीं जोड़ा जा सकता  पंजीकरण आमतौर पर चुनाव अधिसूचना से 7–10 दिन पहले बंद हो जाता है।",
    },
    {
      q: "क्या मैं किसी दूसरे शहर से वोट दे सकता हूँ?",
      a: "नहीं। आपको उसी बूथ पर वोट देना होगा जहाँ आप पंजीकृत हैं। अगर आप शिफ्ट हुए हैं, तो अगले चुनाव से पहले फॉर्म 8 ('Shifting outside Assembly Constituency') से पंजीकरण ट्रांसफर करें।",
    },
    {
      q: "क्या मेरा वोट वाकई गुप्त रहता है?",
      a: "हाँ। EVM वोटर की पहचान दर्ज नहीं करती। बूथों पर उम्मीदवारों के बटन का क्रम बदलता है। आपकी VVPAT पर्ची 7 सेकंड दिखती है, फिर सीलबंद डिब्बे में गिर जाती है  यह कभी आपसे जुड़ी नहीं रहती।",
    },
    {
      q: "NOTA क्या है  क्या मेरा NOTA वोट गिना जाता है?",
      a: "NOTA = इनमें से कोई नहीं। यह एक वैध विकल्प है लेकिन विजेता नहीं बदलता  भले ही NOTA को सबसे ज़्यादा वोट मिलें, अगले नंबर का उम्मीदवार जीत जाता है। यह दर्ज विरोध मत है।",
    },
  ],
  hinglish: [
    {
      q: "Vote ke liye Aadhaar laana zaruri hai?",
      a: "EPIC (Voter ID) preferred hai, par ECI booth pe 12 alternative IDs accept karta hai  Aadhaar, passport, driving licence, PAN, MGNREGA card, bank passbook (photo wala), aur others. Koi ek kaafi hai. Bas aapka naam electoral roll pe hona chahiye.",
    },
    {
      q: "Agar mera naam voter list mein nahi hai?",
      a: "voters.eci.gov.in pe Form 6 bhar do. Polling day pe naam add nahi hota  registration usually election notification se 7–10 din pehle band ho jata hai.",
    },
    {
      q: "Kya main doosre city se vote de sakta hoon?",
      a: "Nahi. Aapko usi booth pe vote dena hoga jahan registered ho. Agar move kiya hai, toh next election se pehle Form 8 ('Shifting outside Assembly Constituency') se registration transfer karo.",
    },
    {
      q: "Kya mera vote sach mein secret hota hai?",
      a: "Haan. EVMs voter ki identity record nahi karti. Booths pe candidate buttons ka order randomize hota hai. Aapki VVPAT slip 7 seconds dikhti hai, phir sealed box mein gir jaati hai  kabhi aapse linked nahi hoti.",
    },
    {
      q: "NOTA kya hai  kya mera NOTA vote count hota hai?",
      a: "NOTA = None Of The Above. Yeh ek recorded valid choice hai par winner nahi badalta  agar NOTA ko sabse zyada vote bhi mile, agla highest candidate jeet jata hai. Yeh recorded protest vote hai.",
    },
  ],
};

const HERO_STATS: Record<Lang, string[]> = {
  en: [
    "35 facts verified from ECI",
    "English · हिंदी · Hinglish",
    "Free, no signup",
  ],
  hi: [
    "ECI से सत्यापित 35 तथ्य",
    "English · हिंदी · Hinglish",
    "निःशुल्क, साइन-अप नहीं",
  ],
  hinglish: [
    "35 facts ECI se verified",
    "English · हिंदी · Hinglish",
    "Free, no signup",
  ],
};

function withArrows(text: string) {
  const parts = text.split("→");
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <ArrowRight
          size={14}
          aria-hidden="true"
          style={{
            display: "inline-block",
            verticalAlign: "-2px",
            margin: "0 2px",
          }}
        />
      )}
    </span>
  ));
}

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
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      >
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
        <span className="hero__pill">
          <Hand size={16} aria-hidden="true" />
          {HERO_PILL[lang]}
        </span>
        <h1 className="hero__title">
          {t.hero_title_1}{" "}
          <span className="hero__title--accent">{t.hero_title_2}</span>{" "}
          {t.hero_title_3}
        </h1>
        <p className="hero__desc">{t.hero_desc}</p>
        <ul className="hero__stats" aria-label="What you get">
          {HERO_STATS[lang].map((text, i) => (
            <li key={i} className="hero__stat">
              <span className="hero__stat-check" aria-hidden="true">
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <div className="hero__actions">
          <Link href="/quiz" className="btn-primary">
            {t.btn_quiz}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/journey" className="btn-secondary">
            {t.btn_journey}
          </Link>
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
                <span className="features__icon" aria-hidden="true">
                  <f.Icon size={26} />
                </span>
                <h3 className="features__title">{f.title[lang]}</h3>
                <p className="features__desc">{withArrows(f.desc[lang])}</p>
                <span className="features__cta">
                  {EXPLORE[lang]}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="trust-note">{TRUST_NOTE[lang]}</p>

      <p className="chat-teaser" aria-hidden="true">
        <ArrowDown size={16} /> {CHAT_TEASER[lang]}
      </p>

      <Chat />

      <section className="faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="faq__heading">
          {FAQ_HEADING[lang]}
        </h2>
        <div className="faq__list">
          {FAQS[lang].map((item, i) => (
            <details key={i} className="faq__item">
              <summary className="faq__question">
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="faq__chevron"
                />
              </summary>
              <p className="faq__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
