'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  // The /v2 redesign supplies its own Footer — skip the v1 footer there.
  if (pathname?.startsWith('/v2')) return null;
  return (
    <footer style={{ background: '#0c1a0e', color: 'rgba(255,255,255,0.7)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="serif text-white text-xl font-bold mb-3">Chigoe Creek Retreat</h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Your alternative to extended stay accommodations. Luxury, privacy, and seclusion near Augusta, GA and The Masters.
            </p>
            <a
              href="https://www.facebook.com/chigoecreekretreat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
              style={{ color: '#c8923a' }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
          </div>

          {/* Properties */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase" style={{ color: '#c8923a' }}>Our Properties</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'The Estate (6,270 sq ft)', href: '/estate' },
                { name: 'Private Lake House', href: '/lake-house' },
                { name: '1BR Masters Townhome', href: '/townhomes' },
                { name: '2BR Masters Townhome', href: '/townhomes' },
              ].map((p) => (
                <li key={p.name}>
                  <Link href={p.href} className="hover:text-white transition-colors">{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase" style={{ color: '#c8923a' }}>Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:7069229958" className="flex items-center gap-2 hover:text-white transition-colors min-h-[44px]">
                  <svg className="w-4 h-4 shrink-0" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  706-922-9958
                </a>
              </li>
              <li>
                <a href="mailto:sdvacationrentalproperties@gmail.com" className="flex items-start gap-2 hover:text-white transition-colors break-all min-h-[44px]">
                  <svg className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  sdvacationrentalproperties@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>PO BOX 2111<br />Augusta, GA 30903</span>
              </li>
              <li>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Property Manager: Lora
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}>
          <p>© {new Date().getFullYear()} Chigoe Creek Retreat. All rights reserved.</p>
          <p>Owned by Steve Dekle · Augusta, GA</p>
        </div>
      </div>
    </footer>
  );
}
