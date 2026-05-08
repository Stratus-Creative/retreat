'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/v2', label: 'Properties' },
  { href: '/v2/estate', label: 'The Estate' },
  { href: '/v2/lake-house', label: 'Lake House' },
  { href: '/v2/townhomes', label: 'Townhomes' },
  { href: '/v2/about', label: 'About Lora' },
  { href: '/v2/contact', label: 'Contact' },
];

export function Topbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
      {/* Desktop layout (lg+) — split nav with centered brand */}
      <div className="hidden lg:grid grid-cols-3 items-center px-8 py-7">
        <nav className="flex gap-7 text-[11px] tracking-[0.15em] uppercase" style={{ color: 'rgba(253,250,243,0.85)' }}>
          <Link href="/v2" className="hover:underline" style={{ color: 'inherit' }}>Properties</Link>
          <Link href="/v2/about" className="hover:underline" style={{ color: 'inherit' }}>About Lora</Link>
        </nav>

        <Link href="/v2" className="text-center no-underline" style={{ color: 'var(--v2-cream)' }}>
          <div style={{ fontFamily: 'var(--v2-font-display)' }} className="text-[22px] tracking-[0.04em]">
            Chigoe Creek Retreat
          </div>
          <div className="text-[9px] tracking-[0.25em] mt-0.5" style={{ color: 'var(--v2-brass-light)' }}>Augusta · Est. 2014</div>
        </Link>

        <nav className="flex gap-6 text-[11px] tracking-[0.15em] uppercase justify-end items-center" style={{ color: 'rgba(253,250,243,0.85)' }}>
          <Link href="/v2/contact" className="hover:underline" style={{ color: 'inherit' }}>Contact</Link>
          <Link
            href="/v2/contact"
            className="px-4 py-2 font-bold no-underline"
            style={{ background: 'var(--v2-brass)', color: 'var(--v2-ink)' }}
          >
            Reserve
          </Link>
        </nav>
      </div>

      {/* Mobile layout (< lg) — brand centered, hamburger right */}
      <div className="lg:hidden flex items-center justify-between px-5 py-4">
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="flex items-center justify-center min-w-[44px] min-h-[44px]"
          style={{ color: 'var(--v2-cream)' }}
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <Link href="/v2" className="text-center no-underline flex-1" style={{ color: 'var(--v2-cream)' }}>
          <div style={{ fontFamily: 'var(--v2-font-display)' }} className="text-[18px] tracking-[0.04em] leading-tight">
            Chigoe Creek Retreat
          </div>
          <div className="text-[8px] tracking-[0.25em] mt-0.5" style={{ color: 'var(--v2-brass-light)' }}>
            Augusta · Est. 2014
          </div>
        </Link>

        <Link
          href="/v2/contact"
          className="px-3.5 py-2 text-[10px] tracking-[0.12em] uppercase font-bold no-underline min-h-[44px] flex items-center"
          style={{ background: 'var(--v2-brass)', color: 'var(--v2-ink)' }}
        >
          Reserve
        </Link>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <div className="lg:hidden border-t" style={{ borderColor: 'rgba(253,250,243,0.15)' }}>
          <nav className="flex flex-col px-5 py-2">
            {NAV_LINKS.map(l => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="min-h-[44px] flex items-center text-[13px] tracking-[0.12em] uppercase font-medium"
                  style={{
                    color: active ? 'var(--v2-brass-light)' : 'rgba(253,250,243,0.85)',
                    borderBottom: '1px solid rgba(253,250,243,0.08)',
                  }}
                >
                  {l.label}
                </Link>
              );
            })}
            <a
              href="tel:7069229958"
              className="min-h-[44px] flex items-center mt-2 text-[13px] tracking-[0.12em] uppercase font-semibold"
              style={{ color: 'var(--v2-brass-light)' }}
            >
              📞 706.922.9958
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
