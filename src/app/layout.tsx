import type { Metadata } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cake House Motera by Pratiksha — Bakery & Cake Shop, Ahmedabad',
  description:
    'Soft, moist layers and beautifully customised designs — from birthday cakes to midnight surprise deliveries, crafted right here in Motera, Ahmedabad.',
  keywords: [
    'Bakery Ahmedabad',
    'Cake Shop Motera',
    'Customised Cakes',
    'Birthday Cakes Motera',
    'Wedding Cakes Ahmedabad',
    'Midnight Cake Delivery Ahmedabad',
  ],
  openGraph: {
    title: 'Cake House Motera by Pratiksha',
    description: 'Baked Fresh, Made with Love. Customised cakes & pastries in Motera, Ahmedabad.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`}>
      <body>
        {/* Decorative background blobs & noise */}
        <div className="bg-noise" aria-hidden="true"></div>
        <div className="bg-blobs" aria-hidden="true">
          <span className="b1"></span>
          <span className="b2"></span>
          <span className="b3"></span>
          <span className="b4"></span>
        </div>

        <div className="container">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>

        <WhatsAppButton />
      </body>
    </html>
  );
}
