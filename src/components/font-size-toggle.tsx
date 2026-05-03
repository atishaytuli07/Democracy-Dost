'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

const STORAGE_KEY = 'democracy-dost-font-size';
const ATTR_VALUE = 'large';

const LABEL: Record<Lang, { normal: string; large: string; aria: string }> = {
  en: { normal: 'A', large: 'A+', aria: 'Toggle larger text' },
  hi: { normal: 'अ', large: 'अ+', aria: 'बड़ा टेक्स्ट टॉगल करें' },
  hinglish: { normal: 'A', large: 'A+', aria: 'Larger text toggle karo' },
};

const listeners = new Set<() => void>();

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): boolean {
  return window.localStorage.getItem(STORAGE_KEY) === ATTR_VALUE;
}

function getServerSnapshot(): boolean {
  return false;
}

export function FontSizeToggle() {
  const { lang } = useLanguage();
  const large = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (large) {
      document.documentElement.dataset.fontSize = ATTR_VALUE;
    } else {
      delete document.documentElement.dataset.fontSize;
    }
  }, [large]);

  const toggle = () => {
    if (large) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, ATTR_VALUE);
    }
    listeners.forEach((cb) => cb());
  };

  const labels = LABEL[lang];

  return (
    <button
      type="button"
      className="font-toggle"
      onClick={toggle}
      aria-label={labels.aria}
      aria-pressed={large}
      title={labels.aria}
    >
      {large ? labels.large : labels.normal}
    </button>
  );
}
