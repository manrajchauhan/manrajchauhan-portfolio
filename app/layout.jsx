import './globals.css';
import { Archivo } from 'next/font/google';
import SkipLink from '@/components/SkipLink';
import JsonLd from '@/components/JsonLd';

// The width axis gives the wide headline lettering and the normal text from one file.
const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  axes: ['wdth'],
  variable: '--font-archivo',
});

export const viewport = {
  themeColor: '#ffd43b',
};

const TITLE = 'Manraj Chauhan — Full Stack Developer & YouTube Creator';
const DESCRIPTION =
  'Manraj Chauhan is a full stack developer and YouTube creator (DevUnfold) in Navi Mumbai, India, building web applications, APIs and digital products with Next.js, React, Node.js and TypeScript.';

export const metadata = {
  metadataBase: new URL('https://manrajchauhan.com'),
  title: {
    default: TITLE,
    template: '%s — Manraj Chauhan',
  },
  description: DESCRIPTION,
  applicationName: 'Manraj Chauhan',
  authors: [{ name: 'Manraj Chauhan', url: 'https://manrajchauhan.com/' }],
  creator: 'Manraj Chauhan',
  publisher: 'Manraj Chauhan',
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'profile',
    firstName: 'Manraj',
    lastName: 'Chauhan',
    locale: 'en_IN',
    url: 'https://manrajchauhan.com/',
    siteName: 'Manraj Chauhan',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        <JsonLd />
      </head>
      <body>
        <SkipLink targetId="main-content" />
        {children}
      </body>
    </html>
  );
}
