import { Suspense } from 'react';
import ContactClient from './contact-client';
import { Topbar } from '../_components/Topbar';
import { Footer } from '../_components/Footer';

export const metadata = {
  title: 'Reserve — Chigoe Creek Retreat',
  description: "Check availability and request a stay at one of Lora's four properties.",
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
