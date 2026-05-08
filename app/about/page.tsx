import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About — Steve Dekle & Chigoe Creek Retreat',
  description:
    'Learn about Steve Dekle, owner of Chigoe Creek Retreat and The Insurance Center in Augusta, GA. Steve began investing in vacation properties after 2008 and now shares his luxury estates on and near Lake Thurmond with guests.',
};

const ldJson = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Steve Dekle',
  jobTitle: 'Owner',
  worksFor: [
    { '@type': 'Organization', name: 'Chigoe Creek Retreat' },
    { '@type': 'Organization', name: 'The Insurance Center', url: 'https://the-insurance-center.com' },
  ],
  alumniOf: { '@type': 'EducationalOrganization', name: 'University of Georgia', alternateName: 'UGA' },
  description: 'Steve Dekle graduated cum laude from UGA with a BBA in Risk Management and Insurance. He owns The Insurance Center, an independent agency in Augusta, GA, and Chigoe Creek Retreat vacation rental properties.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Augusta',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — tighter on mobile */}
      <section className="relative py-20 pt-32 sm:py-32 sm:pt-44 overflow-hidden" style={{ background: 'var(--forest-dark)' }}>
        {/* Decorative blob — clipped so it doesn't cause horizontal overflow */}
        <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-10 overflow-hidden" style={{ background: 'radial-gradient(circle, #c8923a, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="section-label mb-4" style={{ color: '#c8923a' }}>Our Story</div>
          <h1 className="serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 sm:mb-6">Meet the Team</h1>
          <p className="text-base sm:text-xl text-white/65 max-w-2xl mx-auto">
            Chigoe Creek Retreat was born from a passion for sharing beautiful, private spaces with people who appreciate the finer things in life.
          </p>
        </div>
      </section>

      {/* Steve's Story */}
      <section className="py-16 md:py-24" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo placeholder — badge repositioned to stay within column bounds on mobile */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden flex items-end" style={{ background: 'linear-gradient(160deg, #0c1a0e, #2d5a3d)' }}>
              <div className="w-full p-6 sm:p-8" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                <div className="text-white font-bold text-xl serif">Steve Dekle</div>
                <div className="text-white/60 text-sm">Owner, Chigoe Creek Retreat</div>
              </div>
            </div>
            {/* Badge: use right-2 sm:right-0 and -bottom-4 sm:-bottom-6 to prevent overflow on narrow screens */}
            <div className="absolute -bottom-4 sm:-bottom-6 right-2 sm:-right-6 rounded-2xl p-4 sm:p-6 shadow-xl" style={{ background: '#c8923a' }}>
              <div className="text-white font-bold text-xl sm:text-2xl serif">CIC</div>
              <div className="text-white/80 text-xs">Certified Insurance Counselor</div>
            </div>
          </div>

          <div className="mt-6 lg:mt-0">
            <div className="section-label mb-4">Owner</div>
            <h2 className="serif text-3xl md:text-4xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>Steve Dekle</h2>
            <div className="space-y-4 text-base leading-relaxed mb-7 md:mb-8" style={{ color: 'var(--text-mid)' }}>
              <p>
                After graduating cum laude from the University of Georgia with a BBA majoring in Risk Management and Insurance, Steve began working at The Insurance Center — the independent insurance agency his father had started. He bought the agency after working alongside his dad for 9 years.
              </p>
              <p>
                The Insurance Center was selected as Travelers Insurance Company's <strong>Agency of the Year in 2003</strong>. Steve has obtained his Certified Insurance Counselor (CIC) designation, participated in Leadership Augusta, and served as past president of Georgia Carolina Toastmasters.
              </p>
              <p>
                Steve began purchasing and investing in single family homes after the real estate market collapsed in 2008. He now owns properties in Augusta, Atlanta, Southern California, and Southern Florida.
              </p>
              <p>
                He especially enjoys his vacation homes on and near Lake Thurmond in Appling, Georgia — and wants to share them, making them available for others to experience the same privacy, luxury, and natural beauty that he loves. Being in the insurance business for many years — what Steve calls a "relationship business" — he genuinely enjoys connecting with family, friends, guests, and staff.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['UGA Cum Laude Graduate', 'Certified Insurance Counselor', 'Agency of the Year 2003', 'Leadership Augusta Alum', 'Certified Scuba Diver'].map((badge) => (
                <span key={badge} className="amenity-badge text-xs">{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lora */}
      <section className="py-16 md:py-24" style={{ background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="lg:order-2">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden flex items-end" style={{ background: 'linear-gradient(160deg, #1a2a3f, #2d4a6a)' }}>
              <div className="w-full p-6 sm:p-8" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                <div className="text-white font-bold text-xl serif">Lora</div>
                <div className="text-white/60 text-sm">Property Manager</div>
              </div>
            </div>
          </div>
          <div className="lg:order-1">
            <div className="section-label mb-4">Property Manager</div>
            <h2 className="serif text-3xl md:text-4xl font-bold mb-5 md:mb-6" style={{ color: 'var(--forest-dark)' }}>Meet Lora</h2>
            <div className="space-y-4 text-base leading-relaxed mb-7 md:mb-8" style={{ color: 'var(--text-mid)' }}>
              <p>
                Lora is the heart of Chigoe Creek Retreat's guest experience. As our dedicated property manager, she personally oversees every stay to ensure guests feel welcomed, comfortable, and completely taken care of.
              </p>
              <p>
                Guest after guest mentions Lora by name in their reviews — from her responsiveness before arrival, to her warmth during the stay, to her reliability when you need anything at all. She will be glad to help plan your stay and ensure every detail is in order before you arrive.
              </p>
            </div>
            <div className="space-y-3">
              {[
                '"Lora was extremely accommodating." — Matthew J.',
                '"Lora makes sure you are comfortable — dependable and reliable." — Donna A.',
                '"Lora was outstanding. So pleasant and easy to work with." — Brenda L.',
                '"Lora was over the top helpful and welcoming!" — Sandy W.',
              ].map((quote) => (
                <div key={quote} className="text-sm italic p-3 rounded-lg" style={{ background: 'white', color: 'var(--text-mid)', borderLeft: '3px solid #c8923a' }}>
                  {quote}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Insurance Center tie-in */}
      <section className="py-14 md:py-20" style={{ background: 'white' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="section-label mb-4">Connected Business</div>
          <h2 className="serif text-2xl md:text-3xl font-bold mb-4" style={{ color: 'var(--forest-dark)' }}>
            The Insurance Center
          </h2>
          <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-mid)' }}>
            Steve also owns The Insurance Center, an independent insurance agency serving Augusta, Atlanta, Columbia, and Greenville since 1960. If you need home, auto, or vacation rental insurance, Steve's team can help.
          </p>
          <a
            href="https://the-insurance-center.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Visit The Insurance Center
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16" style={{ background: '#1a3320' }}>
        <div className="max-w-xl mx-auto px-6 text-center">
          <h2 className="serif text-2xl md:text-3xl font-bold text-white mb-4">Ready to Experience It?</h2>
          <p className="text-white/70 mb-6 md:mb-8">Contact Lora today to check availability and plan your perfect stay.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary w-full sm:w-auto justify-center">Contact Lora</Link>
            <a href="tel:7069229958" className="btn-white w-full sm:w-auto justify-center">Call 706-922-9958</a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }} />
    </>
  );
}
