import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata, Viewport } from 'next';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL } from '@/lib/config';

/**
 * The landing page: plain HTML in content/home.html, built on the taste kit in public/assets (its own CSS and
 * scripts, apart from the Tailwind pages). React only places it: header, main and footer stay the body's children,
 * and their insides are never hydrated, so the kit's scripts can work on them freely.
 */
/** The page's parts by their markers (<!--@head-->, <!--@main-->...), read on every render so edits show in dev. */
function load() {
  const html = readFileSync(join(process.cwd(), 'content/home.html'), 'utf8');
  const parts: Record<string, string> = {};
  const bits = html.split(/<!--@(\w+)-->/);
  for (let i = 1; i < bits.length; i += 2) parts[bits[i]] = bits[i + 1];
  return (name: string) => parts[name] ?? '';
}

export const metadata: Metadata = {
  title: 'RepoSentry: secure workspace for software houses',
  description: 'Board with AI checks, client portal, encrypted chat and calls, and a malware check on every repo your team clones. $10 a month for 5 people.',
  openGraph: {
    title: 'RepoSentry: secure workspace for software houses',
    description: 'The board, the clients and the calls in one app, with every cloned repo checked before it runs.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'RepoSentry' }],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function Home() {
  const part = load();
  return (
    <>
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + part('header') }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: part('main') }} />
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: part('footer') + part('scripts') }} />
      <SiteSupport api={API_URL} />
    </>
  );
}
