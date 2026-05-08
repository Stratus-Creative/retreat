import Link from 'next/link';

export function Footer() {
  return (
    <footer style={{ background: 'var(--v2-forest-deep)', color: 'rgba(253,250,243,0.65)' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div style={{ fontFamily: 'var(--v2-font-display)', color: '#fdfaf3' }} className="text-[22px] sm:text-[24px] mb-2">
              Chigoe Creek Retreat
            </div>
            <p className="text-xs leading-relaxed">
              Owner-managed luxury rentals near Augusta National Golf Club. Steps from the South Gate, twenty minutes from downtown Augusta.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Properties
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><Link href="/v2/estate" style={{ color: 'inherit' }}>The Estate</Link></li>
              <li><Link href="/v2/lake-house" style={{ color: 'inherit' }}>The Lake House</Link></li>
              <li><Link href="/v2/townhomes" style={{ color: 'inherit' }}>2BR Townhome</Link></li>
              <li><Link href="/v2/townhomes" style={{ color: 'inherit' }}>1BR Townhome</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Visit
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><Link href="/v2/about" style={{ color: 'inherit' }}>About Lora</Link></li>
              <li><Link href="/v2" style={{ color: 'inherit' }}>Reviews</Link></li>
              <li><Link href="/v2/contact" style={{ color: 'inherit' }}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--v2-font-display)', color: 'var(--v2-brass-light)' }} className="text-sm mb-3 font-normal">
              Contact
            </h4>
            <ul className="text-xs leading-loose list-none p-0 m-0">
              <li><a href="tel:7069229958" style={{ color: 'inherit' }}>706.922.9958</a></li>
              <li className="break-all"><a href="mailto:sdvacationrentalproperties@gmail.com" style={{ color: 'inherit' }}>sdvacationrentalproperties@gmail.com</a></li>
              <li>PO Box 2111<br />Augusta, GA 30903</li>
            </ul>
          </div>
        </div>
        <div
          className="flex justify-between items-center mt-10 pt-6 text-[10px] tracking-[0.12em] uppercase opacity-60"
          style={{ borderTop: '1px solid rgba(253,250,243,0.1)' }}
        >
          <div>© {new Date().getFullYear()} Chigoe Creek Retreat</div>
          <div>Privacy · Cancellation</div>
        </div>
      </div>
    </footer>
  );
}
