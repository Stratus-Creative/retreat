import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Private Lake House with Dock — Clarks Hill Lake, Augusta GA',
  description:
    'Secluded 4-bedroom lakefront vacation rental on Clarks Hill Lake near Augusta, GA. Private boat dock, outdoor kitchen, covered deck, fireplace, and gourmet kitchen. Sleeps 8. Call 706-922-9958.',
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'VacationRental',
  name: 'Chigoe Creek Retreat — Private Lake House',
  description:
    'Secluded 2,528 sq ft waterfront home on Clarks Hill Lake with private boat dock, covered deck with outdoor kitchen, fireplace, gourmet kitchen, and claw foot soaking tub. Sleeps 8.',
  url: 'https://chigoecreek.com/lake-house',
  telephone: '+1-706-922-9958',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Appling',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
  numberOfRooms: 4,
  floorSize: { '@type': 'QuantitativeValue', value: 2528, unitCode: 'FTK' },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Private Boat Dock', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Outdoor Kitchen with Built-in Grill', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Covered Lakeside Deck', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Fireplace', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Claw Foot Soaking Tub', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Granite Gourmet Kitchen', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Lake Views', value: true },
  ],
};

const features = [
  { icon: '🚤', title: 'Private Boat Dock', desc: 'Bring your boat and access Clarks Hill Lake — the largest man-made lake east of the Mississippi — directly from your property.' },
  { icon: '🍳', title: 'Outdoor Kitchen', desc: 'Spacious covered deck with a built-in grill, prep area, and sink. Perfect for cooking your catch of the day or grilling al fresco.' },
  { icon: '🛁', title: 'Luxury Master Suite', desc: 'King bed, large flat screen TV, and a spa-like master bath with dual shower heads and a gorgeous claw foot soaking tub.' },
  { icon: '🔥', title: 'Living Room Fireplace', desc: 'Open-concept living room with fireplace and large flat screen smart TV flowing from the gourmet kitchen.' },
  { icon: '🌲', title: '3 Wooded Acres', desc: 'Nearly 3 acres of secluded wooded property with ample parking — including room for your boat trailer.' },
  { icon: '⭐', title: 'Fully Renovated', desc: 'Newly renovated and professionally decorated with fluffy white towels, cozy bedding, and luxury finishes throughout.' },
];

export default function LakeHousePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[70vh] min-h-[440px] sm:min-h-[520px] flex items-end overflow-hidden">
        <Image
          src="/images/lake-house/hero-featured.jpg"
          alt="Private Lake House on Clarks Hill Lake — covered deck with outdoor kitchen and boat dock"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,14,24,0.88) 0%, rgba(8,14,24,0.5) 50%, rgba(8,14,24,0.2) 100%)' }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-10 sm:pb-16">
          <div className="inline-block mb-3 sm:mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: '#c8923a', color: 'white' }}>
            Waterfront Property
          </div>
          <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4">Private Lake House</h1>
          <p className="text-base sm:text-xl text-white/70 max-w-xl">
            2,528 sq ft on Clarks Hill Lake with a private dock, outdoor kitchen, and 3 wooded acres of seclusion.
          </p>
        </div>
      </section>

      {/* Quick specs bar — 3 cols on mobile, 6 from md */}
      <div className="py-5 sm:py-6 border-b" style={{ background: 'var(--forest-dark)', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 text-center">
            {[
              { n: '2,528', l: 'Sq Ft' },
              { n: '~3', l: 'Acres' },
              { n: '8', l: 'Sleeps' },
              { n: '4', l: 'Bedrooms' },
              { n: '2', l: 'Bathrooms' },
              { n: '2–4 nights', l: 'Min Stay' },
            ].map((s) => (
              <div key={s.l} className="py-2">
                <div className="serif font-bold text-lg sm:text-xl" style={{ color: '#c8923a' }}>{s.n}</div>
                <div className="text-xs text-white/50 mt-0.5 leading-tight">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="py-14 md:py-20" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <div className="section-label mb-4">The Property</div>
              <h2 className="serif text-3xl md:text-4xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>
                Your Own Slice of Clarks Hill Lake
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-mid)' }}>
                <p>
                  This private wooded 4-bedroom, 2-bath waterfront home is available year-round for vacation stays and local events including IronMan, the Arts in the Heart festival, Westobou, and of course The Masters Golf Tournament.
                </p>
                <p>
                  The gorgeous first-floor master suite features a king bed, custom-built furniture, a large flat screen TV, and a spa-like master bath with tiled dual shower heads and a claw foot soaking tub. The beautiful gourmet kitchen features granite countertops, stainless steel appliances, and a breakfast bar that opens to the living room with fireplace and large flat screen smart TV.
                </p>
                <p>
                  After spending a day on the water, enjoy a cocktail, cook your catch of the day, or grill a fine cut of meat from the local butcher while dining al fresco on the spacious new covered deck with a built-in outdoor kitchen. You will love sitting on the lakeside dock watching the water, or looking up at the stars and hearing the frogs sing you a good night lullaby.
                </p>
                <p>
                  This home is located an easy 20–25 minute drive from Augusta National and downtown Augusta. Just 10–15 minutes from Evans where you can find popular restaurants and shopping.
                </p>
              </div>
            </div>

            {/* Reviews — full width below content on mobile, col on lg */}
            <div className="space-y-4">
              <h3 className="serif text-xl md:text-2xl font-bold mb-4 md:mb-6" style={{ color: 'var(--forest-dark)' }}>What Guests Say</h3>
              {[
                { quote: 'This house was amazing. Beautiful home and property. We spent every morning and night on the amazing deck. Within 10 mins of anything you need but so secluded it gives you ultimate privacy. Lora was outstanding — so pleasant and easy to work with. Can\'t wait to return!!!', name: 'Brenda L.' },
                { quote: 'Very serene and beautiful property. We have gone back for a second stay…love the house and Lora makes sure you are comfortable — she is both dependable and reliable. Great for family togetherness. Beautiful gardens, love the rural feeling.', name: 'Donna A.' },
              ].map((r) => (
                <blockquote key={r.name} className="review-card">
                  <div className="flex mb-3">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-4 h-4" style={{ color: '#c8923a' }} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed italic mb-3" style={{ color: 'var(--text-mid)' }}>"{r.quote}"</p>
                  <footer className="font-semibold text-sm" style={{ color: 'var(--forest-dark)' }}>— {r.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features grid — 1 col → 2 col → 3 col */}
      <section className="py-14 md:py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="serif text-2xl md:text-3xl font-bold text-center mb-10 md:mb-12" style={{ color: 'var(--forest-dark)' }}>Property Features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-5 md:p-6 rounded-2xl" style={{ background: 'white' }}>
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold mb-2" style={{ color: 'var(--forest-dark)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-14 md:py-20" style={{ background: 'white' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="section-label mb-4">Activities Nearby</div>
          <h2 className="serif text-2xl md:text-3xl font-bold mb-6 md:mb-8" style={{ color: 'var(--forest-dark)' }}>
            Getting Away From It All
          </h2>
          <p className="text-base leading-relaxed mb-7 md:mb-8 max-w-2xl mx-auto" style={{ color: 'var(--text-mid)' }}>
            Clarks Hill Lake is the largest man-made lake east of the Mississippi. Bring your boat and enjoy fishing, watersports, and sunset cruises from your private dock. Or stay in and enjoy basketball, foosball, darts, and horseshoes on the property.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Boating on Clarks Hill Lake', 'Fishing from the Private Dock', 'Basketball', 'Foosball', 'Darts', 'Horseshoes', 'Lakeside Relaxation', 'Stargazing from the Deck'].map((a) => (
              <span key={a} className="amenity-badge">{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16" style={{ background: '#1a2a3f' }}>
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="serif text-2xl md:text-3xl font-bold text-white mb-4">Reserve the Lake House</h2>
          <p className="text-white/70 mb-6 md:mb-8">Don't miss out on booking this lakefront property. Call Lora at 706-922-9958.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact?property=lake-house" className="btn-primary w-full sm:w-auto justify-center">Check Availability</Link>
            <a href="tel:7069229958" className="btn-white w-full sm:w-auto justify-center">Call 706-922-9958</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
    </>
  );
}
