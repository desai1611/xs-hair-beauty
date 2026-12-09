import { useEffect, useRef, useState } from 'react';
import useFetch from '../hooks/useFetch';
import { SALON, waLink, telLink } from '../config/salon';

const DEFAULT_HOURS = 'Tuesday–Saturday 9:30 AM–6:00 PM, Sunday 10:00 AM–6:00 PM, Monday closed.';

function buildKnowledgeBase(hoursText) {
  return [
    {
      keywords: ['hour', 'open', 'close', 'time', 'when'],
      answer: `Our opening hours are:\n${hoursText}`,
    },
    {
      keywords: ['where', 'address', 'location', 'located', 'direction', 'park'],
      answer: `We're located at ${SALON.address}. Tap "Get Directions" on our Contact page for turn-by-turn directions.`,
    },
    {
      keywords: ['book', 'appointment', 'schedule', 'reserve'],
      answer: `The quickest way is to book online on Fresha with instant confirmation — tap "Book Now" at the top of the page. Prefer to chat? Send an enquiry from our Contact page or message us on WhatsApp.`,
    },
    {
      keywords: ['phone', 'call', 'number', 'contact'],
      answer: `You can call or WhatsApp us at ${SALON.phoneDisplay}.`,
    },
    {
      keywords: ['price', 'cost', 'how much', 'charge', 'fee'],
      answer: `Every service on our Hair Services and Beauty Services pages shows its price and how long it takes. Products are priced on enquiry — message us on WhatsApp for a quick quote.`,
    },
    {
      keywords: ['hair', 'cut', 'colour', 'color', 'keratin', 'balayage', 'highlight'],
      answer: `We offer haircuts, colouring, highlights, keratin smoothing, and nanoplastia treatments. Check out our Hair Services page for the full list and pricing.`,
    },
    {
      keywords: ['beauty', 'thread', 'wax', 'facial', 'eyebrow', 'brow'],
      answer: `Our Beauty Services include eyebrow & facial threading, waxing, and facials. See the Beauty Services page for details.`,
    },
    {
      keywords: ['bridal', 'wedding', 'bride'],
      answer: `We'd love to be part of your big day! Bridal packages are arranged on request — tell us your date and what you have in mind on WhatsApp or by phone, and we'll put a package together from our hair and beauty services.`,
    },
    {
      keywords: ['party', 'birthday', 'event', 'occasion'],
      answer: `Party packages are arranged on request too. Message us on WhatsApp with the occasion and the number of guests, and we'll suggest a mix of our hair and beauty services.`,
    },
    {
      keywords: ['product', 'shop', 'buy', 'shampoo', 'conditioner'],
      answer: `We sell hair care products in-salon — see the Products page, and message us on WhatsApp for prices and availability.`,
    },
    {
      keywords: ['review', 'rating', 'testimonial'],
      answer: `We're rated 4.8 on Fresha and 4.6 on Google. The Reviews page has real reviews from our clients.`,
    },
    {
      keywords: ['cancel', 'reschedule', 'change appointment'],
      answer: `No problem — just message or call us at ${SALON.phoneDisplay} and we'll help you reschedule.`,
    },
  ];
}

const SUGGESTED_QUESTIONS = [
  'What are your opening hours?',
  'Where are you located?',
  'How do I book an appointment?',
  'Do you do bridal packages?',
];

function findAnswer(question, knowledgeBase) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  knowledgeBase.forEach((entry) => {
    const score = entry.keywords.filter((kw) => q.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  });
  return best?.answer || null;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hi! I'm the XS Hair & Beauty assistant. Ask me about our hours, services, location, or how to book — or tap a question below.",
    },
  ]);
  const { data: siteContent } = useFetch('/site-content');
  const scrollRef = useRef(null);

  const hoursText = siteContent?.opening_hours?.value
    ? siteContent.opening_hours.value.split('\n').join(', ')
    : DEFAULT_HOURS;
  const knowledgeBase = buildKnowledgeBase(hoursText);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  // The phone action bar has its own "Ask" button; it opens the chat through this event.
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener('xs-open-chat', openChat);
    return () => window.removeEventListener('xs-open-chat', openChat);
  }, []);

  function ask(text) {
    if (!text.trim()) return;
    const answer = findAnswer(text, knowledgeBase);
    setMessages((m) => [
      ...m,
      { from: 'user', text },
      {
        from: 'bot',
        text:
          answer ||
          `I'm not totally sure about that — message us on WhatsApp or call ${SALON.phoneDisplay} and our team will help right away!`,
        fallback: !answer,
      },
    ]);
    setInput('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    ask(input);
  }

  return (
    <>
      {open && (
        <div className="fixed z-[210] bg-white max-sm:inset-x-3 max-sm:bottom-[5.5rem] max-sm:h-[min(540px,calc(100dvh-8.5rem))] sm:bottom-[9.5rem] sm:right-6 sm:w-[360px] sm:h-[min(480px,calc(100vh-11rem))] rounded-[24px] sm:rounded-[28px] shadow-lg border border-plum-900/15 flex flex-col overflow-hidden">
          <div className="px-5 py-4 text-plum-900 border-b-2 border-plum-900 flex items-center justify-between flex-shrink-0"
            style={{ background: 'var(--color-pink-500)' }}>
            <div>
              <strong className="block text-sm">XS Hair &amp; Beauty Assistant</strong>
              <span className="text-[11px] opacity-85">Usually replies instantly</span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-plum-900 text-xl leading-none w-10 h-10 -mr-2 flex items-center justify-center">✕</button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-pink-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[14px] sm:text-[13px] whitespace-pre-line ${
                    m.from === 'user' ? 'bg-plum-900 text-white rounded-br-sm' : 'bg-white text-text border border-pink-100 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                  {m.fallback && (
                    <div className="flex gap-2 mt-2">
                      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm !px-3 !py-1.5 !text-[11px]">WhatsApp</a>
                      <a href={telLink()} className="btn btn-outline btn-sm !px-3 !py-1.5 !text-[11px]">Call</a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 pt-3 pb-2 flex gap-1.5 bg-white border-t border-pink-100 max-sm:overflow-x-auto max-sm:flex-nowrap no-scrollbar sm:flex-wrap flex-shrink-0">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => ask(q)}
                className="text-[12px] sm:text-[11px] px-3 py-2 sm:px-2.5 sm:py-1.5 rounded-full border border-pink-200 text-pink-700 hover:bg-pink-50 whitespace-nowrap shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="px-4 pb-4 pt-1 flex gap-2 bg-white flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              className="flex-1 min-w-0 input-pill !py-2.5 !px-4 sm:!text-[13px]"
            />
            <button type="submit" className="btn btn-primary btn-sm !px-4">Send</button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className={`fixed bottom-[5.5rem] right-3 sm:bottom-[5.75rem] sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full text-plum-900 border border-plum-900/15 flex items-center justify-center text-xl sm:text-2xl shadow-mid z-[210] hover:scale-108 transition-transform max-sm:hidden`}
        style={{ background: 'var(--color-pink-500)' }}
      >
        {open ? '✕' : '💁‍♀️'}
      </button>
    </>
  );
}
