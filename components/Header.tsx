'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Properties', href: '/#properties' },
  { name: 'The Estate', href: '/estate' },
  { name: 'Lake House', href: '/lake-house' },
  { name: 'Townhomes', href: '/townhomes' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  // The /v2 redesign supplies its own Topbar — skip the v1 header there.
  const isV2 = pathname?.startsWith('/v2');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isV2) return null;

  // Force glass background when mobile menu is open so links don't
  // float over transparent hero content.
  const headerClass = isMobileOpen || isScrolled
    ? 'nav-glass shadow-lg py-3'
    : isHome
    ? 'bg-transparent py-5'
    : 'nav-glass py-4';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo — show brand name at all sizes, tagline from sm up */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #1a3320, #2d5a3d)' }}>
              <svg className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: '#c8923a' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 8C8 10 5.9 16.17 3.82 19.5c.19.28.42.56.68.82C6 21.8 8 22 12 22c4 0 6-.2 7.5-1.68C20.9 18.9 21 17 21 15c0-4-1-9-4-7zm-5 9c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zM12 4C8 4 5 7 5 11c0 1.5.5 3 1.4 4.2L8 14c-.6-.8-1-1.9-1-3 0-2.8 2.2-5 5-5 .7 0 1.4.1 2 .4L15.5 5C14.4 4.4 13.2 4 12 4z"/>
              </svg>
            </div>
            <div>
              <span className="block font-bold text-white leading-tight serif text-sm sm:text-base">
                Chigoe Creek Retreat
              </span>
              <span className="hidden sm:block text-xs tracking-widest uppercase" style={{ color: '#c8923a' }}>
                Augusta, GA
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative group ${
                  pathname === link.href ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} style={{ background: '#c8923a' }} />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:7069229958" className="flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition-colors">
              <svg className="w-4 h-4" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              706-922-9958
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
              Check Availability
            </Link>
          </div>

          {/* Mobile toggle — min 44×44px touch target */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden flex items-center justify-center min-w-[44px] min-h-[44px] text-white rounded-lg"
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile menu — nav items min 44px tall */}
        {isMobileOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-white/80 hover:text-white min-h-[44px] flex items-center px-3 rounded-lg hover:bg-white/10 transition-colors font-medium text-base"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="my-2 border-white/10" />
              <a
                href="tel:7069229958"
                className="flex items-center gap-2 text-white/80 min-h-[44px] px-3 font-medium"
              >
                <svg className="w-4 h-4 shrink-0" style={{ color: '#c8923a' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                706-922-9958
              </a>
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="btn-primary text-center mt-2 w-full"
              >
                Check Availability
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
