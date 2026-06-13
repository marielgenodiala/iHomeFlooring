'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

const QUICK_REPLIES = [
  'Book a free measure',
  'Timber vs Hybrid?',
  'Where are your showrooms?',
  'Get a quote',
];

const BOT_RULES: Array<{ k: string[]; r: string }> = [
  { k: ['quote', 'measure', 'price', 'cost'], r: 'We offer a free in-home measure and quote — no obligation. Call <a href="tel:0297896686">02 9789 6686</a> or <a href="/contact">book online</a>.' },
  { k: ['timber', 'hardwood', 'oak', 'engineered'], r: 'Our timber range includes solid and engineered oak. It\'s warm, timeless and built to last generations. <a href="/products/timber">Browse timber →</a>' },
  { k: ['hybrid'], r: 'Hybrid flooring is 100% waterproof and scratch-resistant — perfect for busy family homes. <a href="/products/hybrid">Browse hybrid →</a>' },
  { k: ['laminate'], r: 'Laminate gives you the timber look for less — tough, low-maintenance and beautiful. <a href="/products/laminate">Browse laminate →</a>' },
  { k: ['bamboo'], r: 'Our bamboo range is strong, sustainable and distinctively grained — a great eco choice. <a href="/products/bamboo">Browse bamboo →</a>' },
  { k: ['showroom', 'visit', 'location', 'address', 'where'], r: 'We have two showrooms: <b>Lane Cove</b> (North Shore) and <b>Homebush West</b> (Inner West). Open Mon–Fri 9–5, Sat 9–4.' },
  { k: ['install', 'installation', 'how long'], r: 'Most installations take 1–2 days depending on area size. Our in-house team handles everything — no subcontractors.' },
  { k: ['warranty', 'guarantee'], r: 'Every floor comes with the manufacturer\'s warranty (up to 25 years) plus our own workmanship guarantee.' },
  { k: ['hello', 'hi', 'hey', 'g\'day'], r: 'Hi there! 👋 How can I help with your flooring project today?' },
];

const FALLBACK = "Happy to help! For detailed advice, call us on <a href=\"tel:0297896686\">02 9789 6686</a> or <a href=\"/contact\">send a message</a> and we'll get back to you shortly.";

function getBotReply(text: string): string {
  const lower = text.toLowerCase();
  for (const rule of BOT_RULES) {
    if (rule.k.some((k) => lower.includes(k))) return rule.r;
  }
  return FALLBACK;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'init', text: "Hi there! I'm <b>Ivy</b> from iHome Flooring. How can I help with your flooring project today?", sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [quickDone, setQuickDone] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const sendUser = (text: string) => {
    if (!text.trim() || typing) return;
    const id = Date.now().toString();
    setMessages((prev) => {
      if (prev.some(m => m.id === id)) return prev;
      return [...prev, { id, text, sender: 'user' }];
    });
    setInput('');
    setQuickDone(true);
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((prev) => {
        const botId = id + 'b';
        if (prev.some(m => m.id === botId)) return prev;
        return [...prev, { id: botId, text: getBotReply(text), sender: 'bot' }];
      });
    }, 900);
  };

  return (
    <>
      <button
        className={`chat-fab${isOpen ? ' hide' : ''}`}
        aria-label="Open chat"
        onClick={() => setIsOpen(true)}
      >
        <span className="fab-ic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </span>
        <span>Chat with us</span>
        <span className="pulse" />
      </button>

      <div className={`chat-panel${isOpen ? ' open' : ''}`} role="dialog" aria-label="Chat with iHome Flooring">
        <div className="chat-head">
          <div className="ava">I<span className="on" /></div>
          <div className="ht"><b>Ivy · iHome Flooring</b><span>Typically replies in a few minutes</span></div>
          <button className="chat-close" aria-label="Close chat" onClick={() => setIsOpen(false)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`msg ${msg.sender}`}
              dangerouslySetInnerHTML={{ __html: msg.text }}
            />
          ))}
          {typing && (
            <div className="typing">
              <i /><i /><i />
            </div>
          )}
        </div>

        {!quickDone && (
          <div className="chat-quick">
            {QUICK_REPLIES.map((r) => (
              <button key={r} className="qbtn" onClick={() => sendUser(r)}>{r}</button>
            ))}
          </div>
        )}

        <div className="chat-input">
          <input
            type="text"
            placeholder="Type your message…"
            aria-label="Message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendUser(input)}
          />
          <button className="chat-send" aria-label="Send" onClick={() => sendUser(input)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
