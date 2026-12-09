import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import ServiceCard from '../components/ServiceCard';
import Loader, { ErrorMessage } from '../components/Loader';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import { waLink } from '../config/salon';

// Long price lists are collapsed to the first few cards so the page stays short; a button
// reveals the rest. While searching, every match is shown.
function ServiceGrid({ items, premium = false, noun = 'services', limit = 6, showAll = false }) {
  const [expanded, setExpanded] = useState(false);
  const topRef = useRef(null);
  const everything = expanded || showAll || items.length <= limit + 1;
  const visible = everything ? items : items.slice(0, limit);

  function toggle() {
    setExpanded((v) => !v);
    if (expanded) topRef.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-7">
        {visible.map((s) => <ServiceCard key={s._id} service={s} premium={premium} />)}
      </div>
      {!showAll && items.length > limit + 1 && (
        <div className="text-center mt-6 sm:mt-9">
          <button type="button" onClick={toggle} className="btn btn-outline max-sm:w-full" aria-expanded={expanded}>
            {expanded ? 'Show fewer' : `Show all ${items.length} ${noun}`}
          </button>
        </div>
      )}
    </div>
  );
}

export default function BeautyServices() {
  const { data: services, loading, error } = useFetch('/services?category=beauty');
  const { data: premiumServices, loading: premiumLoading, error: premiumError } = useFetch('/services?category=advanced');
  const { data: gallery } = useFetch('/gallery?page=advanced');
  const { data: siteContent } = useFetch('/site-content');
  // Stock photos are used until the owner uploads real ones in Admin → Site images.
  const bridalImage = siteContent?.advanced_bridal_image?.value || '/images/stock/bridal-look.jpg';
  const partyImage = siteContent?.advanced_party_image?.value || '/images/stock/party-package.jpg';
  const [search, setSearch] = useState('');

  const filtered = (services || []).filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <PageHeader
        eyebrow="Beauty & Advanced Treatments"
        title="Threading, waxing, facials & premium packages"
        image="/images/stock/facial-glow.jpg"
        imagePosition="50% 45%"
        subtitle="Clean, comfortable beauty treatments plus elevated facials, glow treatments, and bridal & party packages on request — all in one place."
      />

      {/* EVERYDAY BEAUTY SERVICES */}
      <section className="py-10 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="max-w-md mx-auto mb-6 sm:mb-11">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a service e.g. threading, waxing..."
              className="w-full input-pill"
            />
          </div>
          {loading && <Loader label="Loading services..." />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && (
            filtered.length === 0 ? (
              <p className="text-center text-text-light">No services match your search.</p>
            ) : (
              <ServiceGrid items={filtered} noun="beauty services" showAll={search.trim() !== ''} />
            )
          )}
        </div>
      </section>

      <section className="py-10 sm:py-20 bg-pink-100 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto grid sm:grid-cols-3 gap-3.5 sm:gap-7">
          {[
            { icon: '🧴', title: 'Fresh Tools, Every Time', desc: 'All threading and waxing tools are sanitised or single-use per client.' },
            { icon: '🌿', title: 'Gentle, Skin-Safe Products', desc: 'We use quality wax and skincare products suited to sensitive skin.' },
            { icon: '🕒', title: 'Quick Appointments', desc: 'Most beauty services take 10–30 minutes — easy to fit into your day.' },
          ].map((c) => (
            <div key={c.title} className="card text-center px-5 py-4 sm:px-6.5 sm:py-8.5 max-sm:flex max-sm:items-center max-sm:gap-4 max-sm:text-left">
              <div className="w-15.5 h-15.5 max-sm:w-12 max-sm:h-12 max-sm:shrink-0 rounded-full bg-lime text-plum-900 border border-plum-900/15 flex items-center justify-center text-2xl mx-auto mb-4.5 max-sm:mx-0 max-sm:mb-0">{c.icon}</div>
              <div>
                <h3 className="text-lg mb-1 sm:mb-2">{c.title}</h3>
                <p className="text-sm text-text-light mb-0">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="pt-10 sm:pt-20 pb-4 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="tile px-5 sm:px-14 py-10 sm:py-14 text-center bg-plum-900">
            <h2 className="text-white text-3xl mb-3">Not sure what's right for you?</h2>
            <p className="text-white/85 max-w-lg mx-auto mb-7">Book a free consultation and our specialists will design a treatment or package tailored to your skin and occasion.</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/contact#booking-form" className="btn btn-light">Book a Free Consultation</Link>
              <a href={waLink('Hi! Can I book a free consultation?')} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>💬 Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* PREMIUM SERVICES */}
      <section className="py-10 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-6 sm:mb-11"><span className="eyebrow">Premium Services</span><h2 className="text-3xl">Advanced facials &amp; skin treatments</h2></div>
          {premiumLoading && <Loader label="Loading services..." />}
          {premiumError && <ErrorMessage message={premiumError} />}
          {!premiumLoading && !premiumError && (
            <ServiceGrid items={premiumServices || []} premium noun="treatments" />
          )}
        </div>
      </section>

      {/* BRIDAL */}
      <section className="py-10 sm:py-20 bg-pink-100 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-2 gap-6 sm:gap-11 items-center">
          <div className="rounded-[28px] sm:rounded-[32px] aspect-[4/3] overflow-hidden">
            {bridalImage ? (
              <img src={bridalImage} alt="Bridal package" className="w-full h-full object-cover object-[50%_25%]" loading="lazy" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center text-plum-900 font-display text-xl p-5"
                style={{ background: 'var(--color-pink-500)' }}>
                Bridal Photo<small className="block font-sans text-xs opacity-85 mt-2">Replace with real photography</small>
              </div>
            )}
          </div>
          <div>
            <span className="eyebrow">Bridal · on request</span>
            <h2 className="text-3xl mb-3">Bridal packages, on request</h2>
            <p className="text-text-light mb-6">Getting married? Tell us your date and what you have in mind, and we'll put together a package from our hair, facial, threading and waxing services for you and your bridal party. Bridal packages are arranged on request.</p>
            <ul className="mb-6">
              {['Hair styling and colour', 'Pre-wedding facial and skin treatments', 'Threading, waxing and brow shaping', 'Bridal party bookings welcome'].map((item, i, arr) => (
                <li key={item} className={`py-2.5 sm:py-2 ${i < arr.length - 1 ? 'border-b border-dashed border-pink-200' : ''}`}>✔ {item}</li>
              ))}
            </ul>
            <a href={waLink('Hi! I would like to enquire about a bridal package.')} target="_blank" rel="noopener noreferrer" className="btn btn-gold max-sm:w-full">Ask About Bridal Packages</a>
          </div>
        </div>
      </section>

      {/* PARTY */}
      <section className="py-10 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto grid lg:grid-cols-2 gap-6 sm:gap-11 items-center">
          <div className="lg:order-2">
            <span className="eyebrow">Party &amp; Occasion · on request</span>
            <h2 className="text-3xl mb-3">Party packages, on request</h2>
            <p className="text-text-light mb-6">Birthdays, graduations or a special night out? Ask us about a custom combination of styling, a facial and brow or face threading. Party packages are arranged on request: message us with your date and we'll confirm what's possible.</p>
            <ul className="mb-6">
              {['Hair styling for your event', 'Express facial', 'Brow & face threading touch-up'].map((item, i, arr) => (
                <li key={item} className={`py-2.5 sm:py-2 ${i < arr.length - 1 ? 'border-b border-dashed border-pink-200' : ''}`}>✔ {item}</li>
              ))}
            </ul>
            <a href={waLink('Hi! I would like to enquire about a party package.')} target="_blank" rel="noopener noreferrer" className="btn btn-gold max-sm:w-full">Ask About Party Packages</a>
          </div>
          <div className="lg:order-1 rounded-[28px] sm:rounded-[32px] aspect-[4/3] overflow-hidden">
            {partyImage ? (
              <img src={partyImage} alt="Party package" className="w-full h-full object-cover object-[50%_30%]" loading="lazy" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center text-plum-900 font-display text-xl p-5"
                style={{ background: 'var(--color-lime)' }}>
                Party Look Photo<small className="block font-sans text-xs opacity-85 mt-2">Replace with real photography</small>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PREMIUM GALLERY */}
      <section className="py-10 sm:py-20 bg-pink-100 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-6 sm:mb-9"><span className="eyebrow">Inspiration</span><h2 className="text-3xl">Premium looks gallery</h2></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4.5">
            {(gallery && gallery.length > 0 ? gallery : [{ _id: 1, title: 'Bridal Glam', image: '/images/stock/bridal-glam.jpg' }, { _id: 2, title: 'Party Style', image: '/images/stock/party-style.jpg' }, { _id: 3, title: 'Glow Facial', image: '/images/stock/facial-glow.jpg' }, { _id: 4, title: 'Skin Treatment', image: '/images/stock/skin-treatment.jpg' }]).slice(0, 4).map((g, i) => (
              <div key={g._id || i} className="rounded-[24px] overflow-hidden aspect-square relative">
                <div className="w-full h-full flex items-center justify-center text-plum-900 font-display font-semibold text-[18px] text-center p-3"
                  style={{ background: 'var(--color-lime)' }}>
                  {g.image ? <img src={g.image} alt={g.title} className="w-full h-full object-cover" loading="lazy" /> : g.title}
                </div>
                {g.image && <span className="sticker absolute left-3 bottom-3 !text-[11px]">{g.title}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Plan your treatment" subtitle="Threading, waxing, a facial, or a bridal/party package — send us a message and we'll find a time that works. Bridal & party packages are available on request." />
    </>
  );
}
