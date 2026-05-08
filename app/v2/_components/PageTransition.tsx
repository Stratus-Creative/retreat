'use client';

import { usePathname } from 'next/navigation';

/**
 * Re-keys its child by pathname so the v2 page content fades in on every
 * client-side navigation. The CSS animation lives in v2.css and respects
 * prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="v2-page-enter">
      {children}
    </div>
  );
}
