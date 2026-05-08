import Link from 'next/link';

export function Topbar() {
  return (
    <header style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
      {/* Split nav + centered brand */}
      <div className="grid grid-cols-3 items-center px-8 pt-5 pb-5">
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
    </header>
  );
}
