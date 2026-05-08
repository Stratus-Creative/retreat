import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Masters Townhomes — Steps from Augusta National South Gate',
  description:
    'Two professionally decorated townhomes in a gated community just steps from the South Gate of Augusta National Golf Club. Perfect for Masters week, IronMan, and Augusta events. 1BR sleeps 2, 2BR sleeps 4. Call 706-922-9958.',
};

const townhomes = [
  {
    name: '1-Bedroom Townhome',
    sqft: null,
    sleeps: 2,
    beds: 1,
    baths: '1.5',
    minStay: '3–5 nights',
    contactParam: 'townhome-1br',
    desc: 'Newly remodeled and professionally decorated 1-bedroom, 1½-bath townhome. The open living room, dining area, and fully-equipped kitchen truly feel like a home away from home. Includes small private patio with gas BBQ grill and table and chairs.',
    features: ['Queen bed', '1.5 baths', 'Full kitchen (Keurig, dishwasher, microwave)', 'Washer/dryer', 'Private patio with gas BBQ', 'Assigned + guest parking', 'Smart TV'],
  },
  {
    name: '2-Bedroom Townhome',
    sqft: '1,100',
    sleeps: 4,
    beds: 2,
    baths: '1.5',
    minStay: '3–5 nights',
    contactParam: 'townhome-2br',
    desc: 'Stunning 1,100 sq ft townhome with 2 bedrooms and 1½ baths. Ideal for two couples or a small family attending Augusta events. Same gated community and fully renovated interior as the 1BR. Private patio with gas BBQ included.',
    features: ['2 bedrooms', '1.5 baths', 'Full kitchen (Keurig, dishwasher, microwave)', 'Washer/dryer', 'Private patio with gas BBQ', 'Assigned + guest parking', 'Smart TV'],
  },
];

const events = [
  'The Masters Golf Tournament',
  'Drive, Chip & Putt',
  "Women's Amateur Golf Tournament",
  'Augusta IronMan',
  'Arts in the Heart Festival',
  'Westobou Festival',
  'Nike Youth Basketball',
  'Business Trips',
  'Medical District Visits',
];

export default function TownhomesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[65vh] min-h-[420px] sm:min-h-[480px] flex items-end overflow-hidden">
        <Image
          src="/images/townhomes/hero-featured-1.jpg"
          alt="Masters Townhomes — gated community steps from Augusta National Golf Club South Gate"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,20,8,0.88) 0%, rgba(20,20,8,0.5) 50%, rgba(20,20,8,0.2) 100%)' }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-10 sm:pb-16">
          <div className="inline-block mb-3 sm:mb-4 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: '#c8923a', color: 'white' }}>
            Steps from Augusta National
          </div>
          <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4">Masters Townhomes</h1>
          <p className="text-base sm:text-xl text-white/70 max-w-xl">
            Walk out the door, grab a famous pimento cheese sandwich, and follow your favorite golfer around the course.
          </p>
        </div>
      </section>

      {/* Location callout */}
      <div className="py-6 md:py-8" style={{ background: '#c8923a' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white font-semibold text-base md:text-lg">
            📍 Located in a gated community just steps from the <strong>South Gate</strong> of Augusta National Golf Club
          </p>
          <p className="text-white/80 text-sm mt-1.5">
            Within ½ mile of Washington Road restaurants, shopping, and nightlife · Minutes from Augusta's medical district
          </p>
        </div>
      </div>

      {/* Properties — stacks on mobile, 2 col from md */}
      <section className="py-14 md:py-20" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="section-label text-center mb-4">Available Units</div>
          <h2 className="serif text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12" style={{ color: 'var(--forest-dark)' }}>
            Choose Your Townhome
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {townhomes.map((t) => (
              <article key={t.name} className="property-card">
                <div className="h-44 sm:h-48 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #1a1a0c, #5a5a1a)' }}>
                  <span className="text-6xl opacity-80">⛳</span>
                  {t.sqft && (
                    <div className="absolute top-4 right-4 text-white/80 text-sm font-bold">{t.sqft} sq ft</div>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="serif text-xl font-bold mb-2" style={{ color: 'var(--forest-dark)' }}>{t.name}</h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-mid)' }}>{t.desc}</p>

                  {/* Spec grid — 3 cols, explicit min-width avoids wrapping at 375px */}
                  <div className="grid grid-cols-3 gap-2 mb-5 py-3 border-y" style={{ borderColor: 'var(--cream)' }}>
                    <div className="text-center">
                      <div className="font-bold text-sm" style={{ color: 'var(--forest-dark)' }}>{t.beds}</div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>Bed</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-sm" style={{ color: 'var(--forest-dark)' }}>{t.baths}</div>
                      <div className="text-xs" style={{ color: 'var(--text-light)' }}>Bath</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-sm leading-tight" style={{ color: 'var(--forest-dark)' }}>Sleeps {t.sleeps}</div>
                      <div className="text-xs leading-tight" style={{ color: 'var(--text-light)' }}>{t.minStay} min</div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-mid)' }}>
                        <svg className="w-4 h-4 shrink-0" style={{ color: '#c8923a' }} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href={`/contact?property=${t.contactParam}`} className="btn-primary text-sm w-full justify-center">
                    Inquire About This Unit
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews — stacks on mobile, 2 col from md */}
      <section className="py-14 md:py-20" style={{ background: 'var(--cream)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="serif text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10" style={{ color: 'var(--forest-dark)' }}>
            Masters Week Reviews
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { quote: 'Simply the perfect location to stay for the Masters. Just a short walk to the South Gate, so you can avoid Masters traffic and parking. This property sits in a gated community and is clean and well-kept. The manager was responsive and great to work with. Highly recommended. We\'ll be back.', name: 'Steve W.', year: '2018 Masters' },
              { quote: 'Couldn\'t imagine a better place to stay during The Masters. The condo is clean, comfortable, has everything you need and is a 5 minute walk to the South Gate. No need to fight traffic. Lora was also very helpful. Wouldn\'t stay anywhere else during Masters week.', name: 'Gary M.', year: 'Masters Repeat Guest' },
              { quote: 'Excellent place. Convenient and clean and comfortable! Could not have asked for a better place to stay. Lora was over the top helpful and welcoming!', name: 'Sandy W.', year: 'Verified Guest' },
              { quote: 'Anytime I called Lora with a question, she was happy to answer and told me not to hesitate to call again. The unit was clean and comfortable. I would recommend this unit to anyone visiting for the Masters.', name: 'Jeffrey G.', year: '2018 Masters' },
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
                <footer>
                  <div className="font-semibold text-sm" style={{ color: 'var(--forest-dark)' }}>— {r.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-light)' }}>{r.year}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect for */}
      <section className="py-14 md:py-20" style={{ background: 'white' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="section-label mb-4">Perfect For</div>
          <h2 className="serif text-2xl md:text-3xl font-bold mb-7 md:mb-8" style={{ color: 'var(--forest-dark)' }}>Augusta Events & Beyond</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {events.map((e) => (
              <span key={e} className="px-4 py-2 rounded-full text-sm font-medium border-2" style={{ borderColor: 'var(--forest-light)', color: 'var(--forest-dark)', background: 'var(--cream)' }}>
                {e}
              </span>
            ))}
          </div>
          <p className="text-sm mt-6 md:mt-8 max-w-lg mx-auto" style={{ color: 'var(--text-light)' }}>
            Contact us early for special Masters week rates. These units book out far in advance.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16" style={{ background: '#33320a' }}>
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="serif text-2xl md:text-3xl font-bold text-white mb-4">Book Your Masters Week Stay</h2>
          <p className="text-white/70 mb-6 md:mb-8">Contact Lora for availability, pricing, and Masters week rates.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary w-full sm:w-auto justify-center">Check Availability</Link>
            {/* No ?property param here — guest picks the unit on the contact page */}
            <a href="tel:7069229958" className="btn-white w-full sm:w-auto justify-center">Call 706-922-9958</a>
          </div>
        </div>
      </section>
    </>
  );
}
