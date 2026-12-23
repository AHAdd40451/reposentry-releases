import type { Metadata, Viewport } from 'next';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL } from '@/lib/config';
import { homeParts } from '@/lib/home';

/**
 * The landing page: plain HTML in content/home.html, built on the taste kit in public/assets (its own CSS and
 * scripts, apart from the Tailwind pages). React only places it: header, main and footer stay the body's children,
 * and their insides are never hydrated, so the kit's scripts can work on them freely.
 */
export const metadata: Metadata = {
  title: 'RepoSentry: five apps in one secure platform for software teams',
  description: 'Board, encrypted chat, video calls, screen recordings and a client portal in one app, with every repo your team clones checked for malware. $5 a month for just you, $10 for a team of 5.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'RepoSentry: five apps in one secure platform',
    description: 'Board, chat, calls, videos and clients in one app, with every cloned repo checked before it runs.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'RepoSentry' }],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function Home() {
  const part = homeParts();
  return (
    <>
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + part('header') }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: part('main') }} />
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: part('footer') + part('scripts') }} />
      <SiteSupport api={API_URL} />
    </>
  );
}
