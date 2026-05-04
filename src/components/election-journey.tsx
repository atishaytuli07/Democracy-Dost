"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import journeyData from "../../content/journey.json";
import { ContentIcon } from "@/lib/icons";
import { useLanguage } from "./language-provider";
import type { Lang } from "@/lib/i18n";

const NEXT_LABEL: Record<Lang, string> = {
  en: "Next",
  hi: "आगे",
  hinglish: "Aage",
};
const PREV_LABEL: Record<Lang, string> = {
  en: "Back",
  hi: "पीछे",
  hinglish: "Pichhe",
};
const RESTART_LABEL: Record<Lang, string> = {
  en: "Walk through again",
  hi: "फिर से देखें",
  hinglish: "Phir se dekho",
};
const TIP_LABEL: Record<Lang, string> = {
  en: "Tip",
  hi: "सुझाव",
  hinglish: "Tip",
};
const VOTE_PROMPT: Record<Lang, string> = {
  en: "Try it  press the button next to your candidate (or NOTA):",
  hi: "इसे आज़माएँ  अपने उम्मीदवार (या NOTA) के बगल वाला बटन दबाएँ:",
  hinglish: "Try karo  apne candidate (ya NOTA) ke saath wala button dabao:",
};
const VOTE_RECORDED: Record<Lang, (name: string) => string> = {
  en: (name) =>
    `Vote recorded for ${name}. A red light glowed and a beep sounded  your vote is in.`,
  hi: (name) =>
    `${name} के लिए वोट दर्ज। लाल बत्ती जली और बीप बजी  आपका वोट दर्ज हो गया।`,
  hinglish: (name) =>
    `${name} ke liye vote record ho gaya. Red light jali aur beep aaya  vote ho gaya.`,
};

export function ElectionJourney() {
  const { lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [voted, setVoted] = useState<string | null>(null);

  const steps = journeyData.steps;
  const current = steps[step];

  const goNext = () => {
    if (step + 1 < steps.length) setStep(step + 1);
    else setDone(true);
  };

  const goPrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const restart = () => {
    setStep(0);
    setDone(false);
    setVoted(null);
  };

  if (done) {
    return (
      <div className="journey journey--done">
        <div className="journey-done__icon" aria-hidden="true">
          <ContentIcon name={journeyData.done.icon} size={48} />
        </div>
        <h1>{journeyData.done.title[lang]}</h1>
        <p>{journeyData.done.subtitle[lang]}</p>
        <button type="button" className="btn-secondary" onClick={restart}>
          {RESTART_LABEL[lang]}
        </button>
      </div>
    );
  }

  return (
    <div className="journey">
      <div className="journey__progress" aria-hidden="true">
        {steps.map((s, i) => (
          <span
            key={s.id}
            className={`journey__dot ${i <= step ? "journey__dot--active" : ""}`}
          />
        ))}
      </div>

      <article className="journey__step">
        <div className="journey__step-header">
          <span className="journey__step-icon" aria-hidden="true">
            <ContentIcon name={current.icon} size={32} />
          </span>
          <div>
            <p className="journey__step-num">
              Step {current.step_num} / {steps.length}
            </p>
            <h1 className="journey__step-title">{current.title[lang]}</h1>
          </div>
        </div>

        <p className="journey__step-desc">{current.description[lang]}</p>

        {current.interactive && (
          <div className="journey__evm" role="group" aria-label="Mini EVM">
            <p className="journey__evm-prompt">{VOTE_PROMPT[lang]}</p>
            <ul className="journey__evm-list">
              {journeyData.demo_candidates.map((c) => (
                <li key={c.id} className="journey__evm-row">
                  <span className="journey__evm-symbol" aria-hidden="true">
                    <ContentIcon name={c.symbol} size={24} />
                  </span>
                  <span className="journey__evm-name">
                    {c.name}
                    {c.party && (
                      <span className="journey__evm-party"> · {c.party}</span>
                    )}
                  </span>
                  <button
                    type="button"
                    className="journey__evm-button"
                    onClick={() => setVoted(c.name)}
                    disabled={voted !== null}
                    aria-label={`Vote for ${c.name}`}
                  />
                </li>
              ))}
            </ul>
            {voted && (
              <p className="journey__evm-confirmation" role="status">
                <CheckCircle2 size={16} aria-hidden="true" />{" "}
                {VOTE_RECORDED[lang](voted)}
              </p>
            )}
          </div>
        )}

        <aside className="journey__tip">
          <strong>{TIP_LABEL[lang]}:</strong> {current.tip[lang]}
        </aside>

        <div className="journey__cites">
          {current.kb_refs.map((ref) => (
            <span key={ref} className="citation-chip">
              Source: ECI #{ref}
            </span>
          ))}
        </div>
      </article>

      <div className="journey__actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={goPrev}
          disabled={step === 0}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {PREV_LABEL[lang]}
        </button>
        <button type="button" className="btn-primary" onClick={goNext}>
          {NEXT_LABEL[lang]}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
