import '@fontsource-variable/mulish';
import '@fontsource-variable/mulish/wght-italic.css';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { LakeGlassFilter } from '../components/artwork';
import { SiteFooter } from '../components/site-footer';
import { SiteHeader } from '../components/site-header';
import { business } from '../content/business';
import { site } from '../lib/site';
import './tailwind.input.css';

const ogImage = site.url ? `${site.url}/og.png` : undefined;
const description = site.description;

export const metadata: Metadata = {
  title: { default: business.name, template: `%s — ${business.name}` },
  description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: business.name,
    title: business.name,
    description,
    ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: 'Ripples across a lake at first light' }] } : {}),
  },
  twitter: {
    card: ogImage ? 'summary_large_image' : 'summary',
    title: business.name,
    description,
    ...(ogImage ? { images: [ogImage] } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <LakeGlassFilter />
        </ThemeProvider>
      </body>
    </html>
  );
}
