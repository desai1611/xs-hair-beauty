import useFetch from '../hooks/useFetch';
import TestimonialCard from '../components/TestimonialCard';
import Loader, { ErrorMessage } from '../components/Loader';
import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { SALON, FRESHA_STATS, GOOGLE_STATS } from '../config/salon';

// Shown only until the salon has added real before/after photos via Admin → Gallery.
const placeholderBeforeAfter = [
  { title: 'Balayage Colour Transformation', description: 'From flat single-tone to a sun-kissed balayage finish.' },
  { title: 'Keratin Smoothing Result', description: 'Frizzy, dry hair transformed into smooth, glossy strands.' },
  { title: 'Brow Threading Reshape', description: 'Cleaner, more defined brow shape in under 15 minutes.' },
  { title: 'Bridal Glow Facial', description: 'Refreshed, radiant skin ahead of the big day.' },
];

// Groups flat GalleryImage rows (type: 'before' | 'after', linked by pairKey)
// into { before, after, title, description } pairs for rendering.
function groupBeforeAfterPairs(images) {
  const map = {};
  (images || []).forEach((img) => {
    const key = img.pairKey || img._id;
    if (!map[key]) map[key] = { title: img.title, description: img.description };
    if (img.type === 'before') map[key].before = img;
    if (img.type === 'after') map[key].after = img;
    if (!map[key].description && img.description) map[key].description = img.description;
  });
  return Object.values(map).filter((pair) => pair.before || pair.after);
}

export default function Reviews() {
  const { data: reviews, loading, error } = useFetch('/reviews');
  const { data: gallery } = useFetch('/gallery?page=reviews');
  const realPairs = groupBeforeAfterPairs(gallery);
  const beforeAfter = realPairs.length > 0 ? realPairs : placeholderBeforeAfter;

  // Figures come from the salon's real Fresha listing, not from the handful of reviews shown below.
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    pct: Math.round((FRESHA_STATS.stars[star] / FRESHA_STATS.reviews) * 100),
  }));

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Loved by our Glenfield clients" subtitle="Real feedback from real clients — see why people keep coming back to XS Hair & Beauty." />

      <section className="py-10 sm:py-20 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 bg-white border-[1.5px] border-plum-900/10 rounded-[24px] sm:rounded-[28px] px-5 py-5 sm:px-8.5 sm:py-7.5 shadow-soft mb-8 sm:mb-13">
            <div className="font-display text-5xl text-pink-700 leading-none text-center">
              {FRESHA_STATS.rating}<br /><span className="text-gold text-base">★★★★★</span>
            </div>
            <div className="flex-1 min-w-[220px] basis-full sm:basis-auto">
              {counts.map((c) => (
                <div key={c.star} className="flex items-center gap-2.5 mb-1.5 text-xs text-text-light">
                  <span>{c.star} star</span>
                  <div className="flex-1 h-1.5 bg-pink-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${c.pct}%` }} />
                  </div>
                  <span>{c.pct}%</span>
                </div>
              ))}
            </div>
            <div>
              <strong className="block text-[15px]">{FRESHA_STATS.reviews} reviews on Fresha</strong>
              <span className="text-[13px] text-text-light block">Verified reviews from genuine clients</span>
              <a href={`${SALON.booking}?reviews=true`} target="_blank" rel="noopener noreferrer" className="inline-block mt-1 py-2 text-[13px] font-bold text-pink-700 underline">Read all {FRESHA_STATS.reviews} reviews on Fresha →</a>
              <span className="block text-[13px] text-text-light mt-1">{GOOGLE_STATS.rating}★ on Google ({GOOGLE_STATS.reviews} reviews)</span>
              <a href={GOOGLE_STATS.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 text-[13px] font-bold text-pink-700 underline">See our Google reviews →</a>
            </div>
          </div>

          {loading && <Loader label="Loading reviews..." />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-7">
              {(reviews || []).map((r) => <TestimonialCard key={r._id} review={r} />)}
            </div>
          )}
          {!loading && !error && (
            <p className="text-center text-[13px] text-text-light mt-8 mb-0">A selection of real reviews from our Fresha and Google pages, in our clients' own words.</p>
          )}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="py-10 sm:py-20 bg-pink-100 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-6 sm:mb-11"><span className="eyebrow">Transformations</span><h2 className="text-3xl">Before &amp; after</h2><p className="text-text-light mt-2">A few of our favourite results — shown with client permission.</p></div>
          <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-7">
            {beforeAfter.map((ba, i) => (
              <div key={ba.title || i} className="rounded-[24px] sm:rounded-[28px] overflow-hidden border-[1.5px] border-plum-900/10 bg-white">
                <BeforeAfterSlider before={ba.before?.image} after={ba.after?.image} title={ba.title} />
                <div className="bg-white px-5 py-4">
                  <strong className="block text-sm">{ba.title}</strong>
                  <p className="text-[13px] text-text-light mt-1 mb-0">{ba.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Become our next happy client" subtitle="Book today and see why our clients keep coming back." />
    </>
  );
}
