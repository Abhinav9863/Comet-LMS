import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Comet LMS by Vexorant | White-Label Learning Platform',
  description:
    'Launch your own branded learning platform with Comet LMS. White-label branding, course authoring, SCORM compliance, analytics, and 50+ integrations. Book a demo.',
  metadataBase: new URL('https://cometlms.vexorant.com'),
  openGraph: {
    title: 'Comet LMS by Vexorant',
    description:
      'White-label LMS infrastructure for teams that move fast. Your brand. Your domain. Your rules.',
    type: 'website',
    siteName: 'Comet LMS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Comet LMS by Vexorant',
    description: 'Launch your branded learning platform without building one.',
  },
  icons: {
    icon: '/assets/logo-mark.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg text-white antialiased font-sans">
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
