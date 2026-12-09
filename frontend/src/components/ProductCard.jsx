import { waLink } from '../config/salon';

// Phones: thumbnail beside the text (compact row). sm and up: photo-on-top card.
export default function ProductCard({ product }) {
  return (
    <div className="card text-left pb-4 sm:pb-6.5">
      <div className="flex items-start gap-3.5 p-3.5 pb-0 sm:block sm:p-0">
        <div className="relative shrink-0 w-[88px] h-[88px] rounded-2xl sm:rounded-none sm:w-full sm:h-[170px] flex items-center justify-center text-plum-900 text-3xl sm:text-4xl overflow-hidden"
          style={{ background: 'var(--color-pink-100)' }}>
          {product.image ? (
            <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          ) : (
            <span>🧴</span>
          )}
        </div>
        <div className="min-w-0 flex-1 sm:px-6 sm:pt-5.5">
          <span className="text-[11px] uppercase tracking-wide text-pink-600 font-semibold">{product.category}</span>
          <h3 className="text-[18px] sm:text-[20px] leading-tight mt-1 mb-1 sm:mb-2">{product.name}</h3>
          <p className="hidden sm:block text-sm text-text-light mb-3.5">{product.description}</p>
        </div>
      </div>
      <p className="sm:hidden text-[14px] leading-relaxed text-text-light px-3.5 pt-2.5">{product.description}</p>
      <div className="flex justify-between items-center gap-3 pt-3 mt-2 sm:mt-0 mx-3.5 sm:mx-6 sm:pt-3.5 border-t-2 border-dashed border-plum-900/15">
        <span className="font-display font-bold text-[16px] text-pink-700">
          {product.price != null ? (
            <>${product.price.toFixed(2)} <small className="font-sans text-[11px] text-text-light font-normal">NZD</small></>
          ) : (
            <span className="text-sm font-sans font-semibold">Price on enquiry</span>
          )}
        </span>
        {product.inStock ? (
          <a
            href={waLink(`Hi! I'd like to purchase: ${product.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            Enquire
          </a>
        ) : (
          <span className="text-[12px] text-text-light font-semibold">Out of stock</span>
        )}
      </div>
    </div>
  );
}
