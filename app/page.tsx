import type { Metadata, Viewport } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL, PERSONAL } from '@/lib/config';
import { homeParts } from '@/lib/home';
import { pageSeo, softwareApp } from '@/lib/seo';

/**
 * The landing page: plain HTML in content/home.html, built on the taste kit in public/assets (its own CSS and
 * scripts, apart from the Tailwind pages). React only places it: header, main and footer stay the body's children,
 * and their insides are never hydrated, so the kit's scripts can work on them freely.
 */
export const metadata: Metadata = {
  ...pageSeo({
    title: 'RepoSentry: project management, chat and security for software teams',
    description: `Tickets, encrypted chat, meetings and a client portal in one app for software teams, with every cloned repo checked for malware. From $${PERSONAL.dollars} a month.`,
    path: '/',
  }),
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
      <JsonLd items={[softwareApp]} />
      <SiteSupport api={API_URL} />
    </>
  );
}
