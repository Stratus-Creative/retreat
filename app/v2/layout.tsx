import type { Metadata } from 'next';
import './v2.css';

export const metadata: Metadata = {
  title: 'Chigoe Creek Retreat — v2 (preview)',
  // Block search engines until v2 is promoted to the canonical site
  robots: { index: false, follow: true },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className="v2-root min-h-screen">{children}</div>;
}
