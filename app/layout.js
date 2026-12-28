import { Host_Grotesk } from 'next/font/google';
import Script from 'next/script';
import { COMPANY, GA_ID } from '@/lib/site';
import './globals.css';

const sans = Host_Grotesk({ subsets: ['latin'], variable: '--sans' });

const description =
  'SwiftScale Software is a product engineering company in Pune, India. We make AppealDesk, which helps US medical billing teams appeal denied claims, and build AI, web, mobile and cloud software for other teams.';

export const metadata = {
  metadataBase: new URL(COMPANY.url),
  title: { default: 'SwiftScale Software | AI products and engineering', template: '%s | SwiftScale Software' },
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/mark.svg' },
  openGraph: { type: 'website', url: '/', siteName: COMPANY.name, title: 'We build AI for the work nobody gets to.', description },
  twitter: { card: 'summary_large_image' },
  verification: { google: '0Xiw7KPNGVMvbmz-6pcCEBlTlPkFiYcDYt9iN8Tr0No' },
};
export const viewport = { themeColor: '#ffffff' };

const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.name,
  url: COMPANY.url,
  logo: `${COMPANY.url}/mark.svg`,
  email: COMPANY.email,
  telephone: '+91-9172665769',
  address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  sameAs: [COMPANY.linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        {process.env.VERCEL_ENV === 'production' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}')`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
