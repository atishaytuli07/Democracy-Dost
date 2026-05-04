'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import hierarchyData from '../../content/hierarchy.json';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

const HEADING: Record<Lang, string> = {
  en: 'Path to Parliament',
  hi: 'संसद का मार्ग',
  hinglish: 'Path to Parliament',
};

const FIELD_LABELS: Record<Lang, { represents: string; term: string; elected_by: string; duties: string }> = {
  en: { represents: 'Represents', term: 'Term', elected_by: 'Elected by', duties: 'What they do' },
  hi: { represents: 'प्रतिनिधित्व', term: 'कार्यकाल', elected_by: 'चुना जाता है', duties: 'क्या करते हैं' },
  hinglish: { represents: 'Represents', term: 'Term', elected_by: 'Elected by', duties: 'Kya karte hain' },
};

export function Hierarchy() {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(hierarchyData.levels[0].id);
  const labels = FIELD_LABELS[lang];

  return (
    <div className="hierarchy">
      <h1>{HEADING[lang]}</h1>
      <p className="hierarchy__intro">{hierarchyData.intro[lang]}</p>

      <ol className="hierarchy__levels">
        {hierarchyData.levels.map((level, i) => {
          const isOpen = openId === level.id;
          const next = i < hierarchyData.levels.length - 1;
          return (
            <li key={level.id} className="hierarchy__level-wrap">
              <button
                type="button"
                className={`hierarchy__level ${isOpen ? 'hierarchy__level--open' : ''}`}
                onClick={() => setOpenId(isOpen ? null : level.id)}
                aria-expanded={isOpen}
              >
                <span className="hierarchy__step">{i + 1}</span>
                <span className="hierarchy__title">{level.title[lang]}</span>
                <span className="hierarchy__chevron" aria-hidden="true">
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>
              {isOpen && (
                <div className="hierarchy__detail">
                  <dl>
                    <dt>{labels.represents}</dt>
                    <dd>{level.represents[lang]}</dd>
                    <dt>{labels.term}</dt>
                    <dd>{level.term[lang]}</dd>
                    <dt>{labels.elected_by}</dt>
                    <dd>{level.elected_by[lang]}</dd>
                    <dt>{labels.duties}</dt>
                    <dd>{level.duties[lang]}</dd>
                  </dl>
                  <span className="citation-chip">Source: ECI #{level.kb_ref}</span>
                </div>
              )}
              {next && <div className="hierarchy__connector" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
