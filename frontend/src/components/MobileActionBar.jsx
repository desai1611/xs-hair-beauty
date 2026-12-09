import { SALON, waLink, telLink } from '../config/salon';

const iconProps = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const PhoneIcon = () => (
  <svg {...iconProps}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
);
const SparkIcon = () => (
  <svg {...iconProps}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" /><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15z" /></svg>
);
const ChatIcon = () => (
  <svg {...iconProps}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z" /></svg>
);

// Phone-only bar pinned to the bottom: what a visitor most wants to do
// (call, WhatsApp, ask the assistant, book) is always one tap away.
export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="sm:hidden fixed left-3 right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[190] bg-plum-900 rounded-full p-1.5 flex gap-1.5 shadow-lg"
    >
      <a href={telLink()} className="flex-1 flex items-center justify-center gap-1 min-[360px]:gap-1.5 rounded-full bg-lime text-plum-900 font-bold text-[12px] min-[360px]:text-[13px] py-3.5">
        <PhoneIcon /> Call
      </a>
      <a
        href={waLink("Hi! I'd like to ask about your services.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-[1.5] flex items-center justify-center gap-1 min-[360px]:gap-1.5 rounded-full bg-white text-plum-900 font-bold text-[12px] min-[360px]:text-[13px] py-3.5"
      >
        <ChatIcon /> WhatsApp
      </a>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event('xs-open-chat'))}
        className="flex-1 flex items-center justify-center gap-1 min-[360px]:gap-1.5 rounded-full bg-white/15 text-white font-bold text-[12px] min-[360px]:text-[13px] py-3.5"
      >
        <SparkIcon /> Ask
      </button>
      <a href={SALON.booking} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center rounded-full bg-pink-500 text-plum-900 font-bold text-[12px] min-[360px]:text-[13px] py-3.5">
        Book
      </a>
    </nav>
  );
}
