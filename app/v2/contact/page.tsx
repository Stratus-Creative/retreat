import { Suspense } from 'react';
import ContactClient from './contact-client';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';

export const metadata = {
  title: 'Reserve — Check Availability',
  description: "Check availability and request a stay at one of Lora's four properties. Owner-managed direct booking — 706-922-9958.",
  alternates: { canonical: 'https://chigoecreek.com/v2/contact' },
};

export default function V2ContactPage() {
  return (
    <>
      <Topbar />
      <Suspense fallback={null}>
        <ContactClient />
      </Suspense>
      <Footer />
    </>
  );
}
