import type { Metadata } from 'next';
import { Bebas_Neue, Inter, Instrument_Serif, Syne } from 'next/font/google';
import './globals.css';
import './extra.css';
import './polish.css';

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  variable: '--font-bebas',
  weight: ['400'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['700', '800'],
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  weight: '400',
  style: 'italic',
});

const SITE_URL = 'https://amalkrishnaak.vercel.app';
const TITLE = 'Amal Krishna A.K — Cyber Security & Software Developer';
const DESCRIPTION =
  'Portfolio of Amal Krishna A.K, final-year B.Tech CSE (Cyber Security) student at SJCET Palai. Full-stack web apps with React and FastAPI, plus Python security tools.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Amal Krishna A.K',
  },
  description: DESCRIPTION,
  applicationName: 'Amal Krishna A.K Portfolio',
  authors: [{ name: 'Amal Krishna A.K', url: SITE_URL }],
  creator: 'Amal Krishna A.K',
  keywords: [
    'Amal Krishna',
    'cyber security student portfolio',
    'B.Tech CSE cyber security',
    'SJCET Palai',
    'React developer Kerala',
    'Python security tools',
    'FastAPI developer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Amal Krishna A.K',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Amal Krishna A.K',
  jobTitle: 'Cyber Security and Software Development Student',
  email: 'mailto:amalkrishnacr8@gmail.com',
  url: SITE_URL,
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: "St. Joseph's College of Engineering and Technology, Palai",
  },
  sameAs: [
    'https://github.com/AMALKRISHNA8',
    'https://linkedin.com/in/amal-krishna-a-k',
  ],
  knowsAbout: [
    'Cyber Security',
    'Python',
    'TypeScript',
    'React',
    'Next.js',
    'FastAPI',
    'SQL',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" className={`${bebasNeue.variable} ${inter.variable} ${syne.variable} ${instrumentSerif.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
