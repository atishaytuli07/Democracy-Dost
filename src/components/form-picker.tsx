'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import formsData from '../../content/forms.json';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

type Option = (typeof formsData.tree.options)[number];
type SubTreeOption = NonNullable<Option['next']>['options'][number];
type ResultKey = keyof typeof formsData.results;

const HEADING: Record<Lang, string> = {
  en: 'Form Picker',
  hi: 'फ़ॉर्म चयनकर्ता',
  hinglish: 'Form Picker',
};

const RESTART_LABEL: Record<Lang, string> = {
  en: 'Start over',
  hi: 'फिर से शुरू करें',
  hinglish: 'Dobara start karo',
};

const BACK_LABEL: Record<Lang, string> = {
  en: 'Back to question',
  hi: 'प्रश्न पर वापस',
  hinglish: 'Question pe wapas',
};

const FIELD_LABELS: Record<Lang, { where: string; documents: string; fee: string; note: string }> = {
  en: { where: 'Where to file', documents: 'Documents needed', fee: 'Fee', note: 'Note' },
  hi: { where: 'कहाँ भरें', documents: 'आवश्यक दस्तावेज़', fee: 'शुल्क', note: 'टिप्पणी' },
  hinglish: { where: 'Kahan bharo', documents: 'Documents chahiye', fee: 'Fee', note: 'Note' },
};

type View =
  | { kind: 'root' }
  | { kind: 'sub'; parentId: string }
  | { kind: 'result'; resultKey: ResultKey };

export function FormPicker() {
  const { lang } = useLanguage();
  const [view, setView] = useState<View>({ kind: 'root' });

  const labels = FIELD_LABELS[lang];

  const renderResult = (resultKey: ResultKey) => {
    const result = formsData.results[resultKey];
    const note = 'note' in result ? result.note : null;
    return (
      <div className="form-result">
        <div className="form-result__badge">{result.form_id}</div>
        <h2 className="form-result__title">{result.title[lang]}</h2>
        <dl className="form-result__details">
          <dt>{labels.where}</dt>
          <dd>
            {result.where.startsWith('http') ? (
              <a href={result.where} target="_blank" rel="noopener noreferrer">{result.where}</a>
            ) : (
              result.where
            )}
          </dd>
          <dt>{labels.documents}</dt>
          <dd>
            <ul className="form-result__docs">
              {result.documents.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </dd>
          <dt>{labels.fee}</dt>
          <dd>{result.fee}</dd>
          {note && (
            <>
              <dt>{labels.note}</dt>
              <dd>{note[lang]}</dd>
            </>
          )}
        </dl>
        <span className="citation-chip">Source: ECI #{result.kb_ref}</span>
        <div className="form-result__actions">
          <button type="button" className="btn-secondary" onClick={() => setView({ kind: 'root' })}>
            {RESTART_LABEL[lang]}
          </button>
        </div>
      </div>
    );
  };

  const handleOptionClick = (opt: Option) => {
    if (opt.result) {
      setView({ kind: 'result', resultKey: opt.result as ResultKey });
    } else if (opt.next) {
      setView({ kind: 'sub', parentId: opt.id });
    }
  };

  const handleSubOptionClick = (opt: SubTreeOption) => {
    setView({ kind: 'result', resultKey: opt.result as ResultKey });
  };

  if (view.kind === 'result') {
    return (
      <section className="form-picker">
        <h1>{HEADING[lang]}</h1>
        {renderResult(view.resultKey)}
      </section>
    );
  }

  if (view.kind === 'sub') {
    const parentOpt = formsData.tree.options.find((o) => o.id === view.parentId);
    if (!parentOpt?.next) return null;
    const subTree = parentOpt.next;
    return (
      <section className="form-picker">
        <h1>{HEADING[lang]}</h1>
        <p className="form-picker__prompt">{subTree.prompt[lang]}</p>
        <div className="form-picker__options">
          {subTree.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="btn-secondary form-picker__option"
              onClick={() => handleSubOptionClick(opt)}
            >
              {opt.label[lang]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="form-picker__back"
          onClick={() => setView({ kind: 'root' })}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {' '}{BACK_LABEL[lang]}
        </button>
      </section>
    );
  }

  return (
    <section className="form-picker">
      <h1>{HEADING[lang]}</h1>
      <p className="form-picker__prompt">{formsData.tree.prompt[lang]}</p>
      <div className="form-picker__options">
        {formsData.tree.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="btn-secondary form-picker__option"
            onClick={() => handleOptionClick(opt)}
          >
            {opt.label[lang]}
          </button>
        ))}
      </div>
    </section>
  );
}
