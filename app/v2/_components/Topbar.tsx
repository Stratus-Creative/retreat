import Link from 'next/link';

export function Topbar() {
  return (
    <header className="border-b" style={{ background: 'var(--v2-cream)', borderColor: 'var(--v2-line)' }}>
      {/* Row 1: phone + tagline + saved/currency */}
      <div
        className="flex justify-between items-center px-8 py-3.5 text-[11px] tracking-[0.12em] uppercase"
        style={{ color: 'var(--v2-ink-light)' }}
      >
        <div className="flex gap-6 items-center">
          <a href="tel:7069229958" className="font-semibold" style={{ color: 'var(--v2-ink)' }}>
            706.922.9958
          </a>
          <span className="hidden md:inline">Direct Booking · No Platform Fees</span>
        </div>
        <div className="hidden md:flex gap-4 opacity-70">
          <span>Saved</span>
          <span>USD $</span>
        </div>
      </div>

      {/* Row 2: split nav + centered brand */}
      <div className="grid grid-cols-3 items-center px-8 pt-4 pb-5">
        <nav className="flex gap-7 text-[11px] tracking-[0.15em] uppercase" style={{ color: 'var(--v2-ink)' }}>
          <Link href="/v2" className="hover:underline">Properties</Link>
          <Link href="/v2/about" className="hover:underline">About Lora</Link>
        </nav>

        <Link href="/v2" className="text-center no-underline" style={{ color: 'var(--v2-ink)' }}>
          <div style={{ fontFamily: 'var(--v2-font-display)' }} className="text-[22px] tracking-[0.04em]">
            Chigoe Creek Retreat
          </div>
          <div className="text-[9px] tracking-[0.25em] opacity-60 mt-0.5">Augusta · Est. 2014</div>
        </Link>

        <nav className="flex gap-6 text-[11px] tracking-[0.15em] uppercase justify-end items-center">
          <Link href="/v2/contact" className="hover:underline">Contact</Link>
          <Link
            href="/v2/contact"
            className="px-4 py-2 font-semibold no-underline"
            style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}
          >
            Reserve
          </Link>
        </nav>
      </div>
    </header>
  );
}
