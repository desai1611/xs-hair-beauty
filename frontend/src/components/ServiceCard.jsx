import { useState } from 'react';
import { SALON } from '../config/salon';

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

// On phones this is a compact row (thumbnail beside the text) so a long price list stays
// scannable; from the sm breakpoint up it is the original photo-on-top card.
export default function ServiceCard({ service, premium = false }) {
  const [open, setOpen] = useState(false);
  const gradient = premium ? 'var(--color-lime)' : 'var(--color-pink-200)';
  const isLong = (service.description || '').length > 150;

  return (
    <div className="card text-left pb-4 sm:pb-6.5">
      <div className="flex items-start gap-3.5 p-3.5 pb-0 sm:block sm:p-0">
        <div
          className="relative shrink-0 w-[88px] h-[88px] rounded-2xl sm:rounded-none sm:w-full sm:h-[170px] flex items-center justify-center text-plum-900 text-3xl sm:text-4xl overflow-hidden"
          style={{ background: gradient }}
        >
          {service.image ? (
            <img src={service.image} alt={service.name} className="absolute inset-0 w-full h-full object-cover object-[50%_35%]" loading="lazy" />
          ) : (
            <span>✨</span>
          )}
          {service.isPopular && <span className="hidden sm:inline-flex sticker absolute left-3 top-3">★ Most popular</span>}
        </div>
        <div className="min-w-0 flex-1 sm:px-6 sm:pt-5.5">
          {service.isPopular && <span className="sm:hidden block text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold mb-0.5">★ Most popular</span>}
          <h3 className="text-[19px] sm:text-[21px] leading-tight mb-1.5 sm:mb-2">{service.name}</h3>
          {service.duration && (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-plum-900/65 mb-1 sm:mb-2.5">
              <ClockIcon /> Takes {service.duration}
            </span>
          )}
          <p className={`hidden sm:block text-sm text-text-light ${isLong ? 'mb-1.5' : 'mb-3.5'} ${open ? '' : 'line-clamp-4'}`}>{service.description}</p>
          {isLong && (
            <button type="button" onClick={() => setOpen((o) => !o)} className="hidden sm:inline-block text-[12px] font-bold text-pink-700 underline mb-3 cursor-pointer" aria-expanded={open}>
              {open ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      </div>

      {/* phones: description sits under the thumbnail row, full width */}
      <div className="sm:hidden px-3.5 pt-2.5">
        <p className={`text-[14px] leading-relaxed text-text-light ${open ? '' : 'line-clamp-2'}`}>{service.description}</p>
        {(service.description || '').length > 85 && (
          <button type="button" onClick={() => setOpen((o) => !o)} className="py-1.5 text-[12.5px] font-bold text-pink-700 underline cursor-pointer" aria-expanded={open}>
            {open ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <div className="flex justify-between items-center gap-3 pt-3 mt-2 sm:mt-0 mx-3.5 sm:mx-6 sm:pt-3.5 border-t-2 border-dashed border-plum-900/15">
        <span className="font-display font-bold text-[16px] text-pink-700">
          {service.price === 0 ? (
            <span>Free</span>
          ) : service.price != null ? (
            <>
              {service.priceNote || 'From'} ${service.price} <small className="font-sans text-[11px] text-text-light font-normal">NZD</small>
            </>
          ) : (
            <span className="text-sm font-sans font-semibold">Price on consultation</span>
          )}
        </span>
        <a href={SALON.booking} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Book</a>
      </div>
    </div>
  );
}
