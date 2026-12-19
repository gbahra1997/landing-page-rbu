// src/app/layout.tsx
import type { Metadata } from 'next';
import {
  Inter,
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Outfit,
  Playfair_Display,
  Kaushan_Script,
  Montserrat,
} from 'next/font/google';
import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AnnouncementBar from './components/layout/AnnouncementBar';
import ApplyModalProvider from './components/modals/ApplyModalProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const kaushanScript = Kaushan_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-kaushan',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rayat Bahra University | Admissions & Scholarships 2027',
  description:
    'Apply for RBGSET 2027 and earn up to 100% merit scholarships at Rayat Bahra University.',
  icons: {
    icon: [{ url: '/icon.png?v=3', type: 'image/png' }],
    shortcut: '/icon.png?v=3',
    apple: '/icon.png?v=3',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${outfit.variable} ${playfairDisplay.variable} ${kaushanScript.variable} ${montserrat.variable}`}
    >
      <body className="font-sans antialiased bg-white text-gray-900">
        <ApplyModalProvider>
          <div className="min-h-screen flex flex-col bg-white text-gray-900">
            <TopBar />
            {/* Top Sticky Header */}
            <Header />

            {/* Main Page Content */}
            <main className="flex-1">{children}</main>

            {/* Bottom University Footer */}
            <Footer />

            <AnnouncementBar />
          </div>
        </ApplyModalProvider>
      </body>
    </html>
  );
}