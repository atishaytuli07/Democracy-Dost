'use client';

import { useState, type FormEvent } from 'react';
import { Bot } from 'lucide-react';
import { useLanguage } from './language-provider';
import type { Lang } from '@/lib/i18n';

type Message = {
  role: 'user' | 'assistant';
  text: string;
  citations?: string[];
  outOfScope?: boolean;
};

const SUGGESTED_CHIPS: Record<Lang, string[]> = {
  en: [
    'How do I register to vote?',
    'What is NOTA?',
    'How does an EVM work?',
  ],
  hi: [
    'मतदाता पंजीकरण कैसे करें?',
    'NOTA क्या है?',
    'EVM कैसे काम करता है?',
  ],
  hinglish: [
    'Vote ke liye register kaise karein?',
    'NOTA kya hai?',
    'EVM kaise kaam karta hai?',
  ],
};

const GREETING: Record<Lang, string> = {
  en: 'Namaste! I am your Democracy Dost. How can I help you today?',
  hi: 'नमस्ते! मैं आपका डेमोक्रेसी दोस्त हूँ। मैं आपकी कैसे मदद कर सकता हूँ?',
  hinglish: 'Namaste! Main aapka Democracy Dost hoon. Aaj kaise help karoon?',
};

export function Chat() {
  const { lang } = useLanguage();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setError(null);
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? 'Request failed');
      }
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer,
          citations: data.citations,
          outOfScope: data.out_of_scope,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(input);
  };

  const chips = SUGGESTED_CHIPS[lang];

  return (
    <section className="card chat" aria-label="Democracy Dost chat">
      <div className="chat__header">
        <h2>
          <Bot size={20} aria-hidden="true" /> Ask Democracy Dost
        </h2>
      </div>
      <div className="chat__body" role="log" aria-live="polite">
        <div className="chat-bubble">
          <div className="chat-bubble__avatar" aria-hidden="true"><Bot size={22} /></div>
          <div className="chat-bubble__msg">
            <p>{GREETING[lang]}</p>
            {messages.length === 0 && (
              <div className="chat-bubble__chips">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="chip chip--clickable"
                    onClick={() => send(chip)}
                    disabled={loading}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="chat-bubble chat-bubble--user">
              <div className="chat-bubble__msg chat-bubble__msg--user">
                <p>{m.text}</p>
              </div>
            </div>
          ) : (
            <div key={i} className="chat-bubble">
              <div className="chat-bubble__avatar" aria-hidden="true"><Bot size={22} /></div>
              <div className="chat-bubble__msg">
                <p>{m.text}</p>
                {m.citations && m.citations.length > 0 && (
                  <div className="chat-bubble__citations">
                    {m.citations.map((id) => (
                      <span key={id} className="citation-chip">
                        Source: ECI #{id}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ),
        )}

        {loading && (
          <div className="chat-bubble" aria-label="Assistant is typing">
            <div className="chat-bubble__avatar" aria-hidden="true"><Bot size={22} /></div>
            <div className="chat-bubble__msg">
              <p className="chat-typing"><span></span><span></span><span></span></p>
            </div>
          </div>
        )}

        {error && (
          <p className="chat__error" role="alert">{error}</p>
        )}
      </div>
      <form className="chat__input-row" onSubmit={onSubmit}>
        <input
          type="text"
          className="chat__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          aria-label="Type your question"
          disabled={loading}
          maxLength={500}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={loading || !input.trim()}
        >
          Send
        </button>
      </form>
    </section>
  );
}
