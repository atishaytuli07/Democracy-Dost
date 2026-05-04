'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import quizData from '../../content/quiz.json';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

type Answers = Record<string, string>;

type Rule = (typeof quizData.checklist_rules)[number];

const RESTART_LABEL: Record<Lang, string> = {
  en: 'Restart Quiz',
  hi: 'क्विज़ फिर से शुरू करें',
  hinglish: 'Quiz dobara start karo',
};

const RESULT_HEADING: Record<Lang, string> = {
  en: 'Your Voter Readiness Checklist',
  hi: 'आपकी मतदाता तैयारी चेकलिस्ट',
  hinglish: 'Aapki Voter Readiness Checklist',
};

const PROGRESS_LABEL: Record<Lang, (n: number, total: number) => string> = {
  en: (n, total) => `Question ${n} of ${total}`,
  hi: (n, total) => `प्रश्न ${n} / ${total}`,
  hinglish: (n, total) => `Question ${n} / ${total}`,
};

export function Quiz() {
  const { lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const questions = quizData.questions;
  const total = questions.length;

  const handleAnswer = (qid: string, optionId: string) => {
    const next: Answers = { ...answers, [qid]: optionId };
    setAnswers(next);
    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setDone(false);
  };

  if (done) {
    const checklist = computeChecklist(answers);
    return (
      <div className="quiz quiz--done">
        <h1>{RESULT_HEADING[lang]}</h1>
        <p className="quiz__intro">{quizData.intro[lang]}</p>
        {checklist.length === 0 ? (
          <div className="quiz-ready" role="status">
            <p>
              <CheckCircle2 size={18} aria-hidden="true" />
              {' '}{quizData.ready_state.if_all_clear[lang]}
            </p>
          </div>
        ) : (
          <ol className="quiz-checklist">
            {checklist.map((rule, i) => {
              const urgent = 'priority' in rule && rule.priority === 1;
              return (
                <li key={i} className="quiz-checklist__item">
                  <p>
                    {urgent && <AlertTriangle size={16} aria-hidden="true" />}
                    {urgent && ' '}
                    {rule.action[lang]}
                  </p>
                  <small className="citation-chip">Source: ECI #{rule.kb_ref}</small>
                </li>
              );
            })}
          </ol>
        )}
        <button type="button" className="btn-secondary" onClick={restart}>
          {RESTART_LABEL[lang]}
        </button>
      </div>
    );
  }

  const current = questions[step];

  return (
    <div className="quiz">
      <p className="quiz__progress">{PROGRESS_LABEL[lang](step + 1, total)}</p>
      <div className="quiz__progress-bar" aria-hidden="true">
        <div
          className="quiz__progress-fill"
          style={{ width: `${((step + 1) / total) * 100}%` }}
        />
      </div>
      <h1 className="quiz__prompt">{current.prompt[lang]}</h1>
      <div className="quiz__options">
        {current.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="btn-secondary quiz__option"
            onClick={() => handleAnswer(current.id, opt.id)}
          >
            {opt.label[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}

function computeChecklist(answers: Answers): Rule[] {
  const matches = quizData.checklist_rules.filter((rule) =>
    Object.entries(rule.if).every(([qid, expected]) => answers[qid] === expected),
  );
  matches.sort(
    (a, b) =>
      ('priority' in a && typeof a.priority === 'number' ? a.priority : 999) -
      ('priority' in b && typeof b.priority === 'number' ? b.priority : 999),
  );
  return matches;
}
