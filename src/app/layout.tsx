import type { Metadata } from 'next';
import {
  Inter,
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Outfit,
  Playfair_Display,
  Kaushan_Script,
} from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Rayat Bahra University | Admissions & Scholarships 2027',
  description:
    'Apply for RBGSET 2027 and earn up to 100% merit scholarships at Rayat Bahra University.',
  icons: {
    // icon: [{ url: '/header/favicon.webp', type: 'image/webp' }],
    // shortcut: '/header/favicon.webp',
    // apple: '/header/favicon.webp',

     icon: [{ url: '/header/favicon.webp?v=2', type: 'image/webp' }],
  shortcut: '/header/favicon.webp?v=2',
  apple: '/header/favicon.webp?v=2',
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${outfit.variable} ${playfairDisplay.variable} ${kaushanScript.variable}`}
    >
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}