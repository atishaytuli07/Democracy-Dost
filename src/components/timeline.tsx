'use client';

import timelineData from '../../content/timeline.json';
import { ContentIcon } from '@/lib/icons';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

const HEADING: Record<Lang, string> = {
  en: 'Election Timeline',
  hi: 'चुनाव समयरेखा',
  hinglish: 'Election Timeline',
};

export function Timeline() {
  const { lang } = useLanguage();

  return (
    <section className="timeline">
      <h2>{HEADING[lang]}</h2>
      <p className="timeline__intro">{timelineData.intro[lang]}</p>
      <ol className="timeline__strip" aria-label="Election phases in order">
        {timelineData.phases.map((phase, i) => (
          <li key={phase.id} className="timeline__phase">
            <div className="timeline__icon" aria-hidden="true">
              <ContentIcon name={phase.icon} size={28} />
            </div>
            <div className="timeline__phase-num" aria-hidden="true">{i + 1}</div>
            <h3 className="timeline__phase-title">{phase.title[lang]}</h3>
            <p className="timeline__phase-duration">{phase.duration[lang]}</p>
            <p className="timeline__phase-desc">{phase.description[lang]}</p>
          </li>
        ))}
      </ol>
      <span className="citation-chip">Source: ECI #{timelineData.kb_ref}</span>
    </section>
  );
}
