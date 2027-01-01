import type { Metadata } from 'next';
import { APP_STORE_URL, COMPANY, CONTACT_EMAIL, PERSONAL, PLAN } from './config';
import { SITE_URL } from './site';

/** Title, description, one address (canonical) and the share card of a public page. */
export function pageSeo({ title, description, path, shareTitle = title }: { title: string; description: string; path: string; shareTitle?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shareTitle, description, url: path, siteName: 'RepoSentry', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'RepoSentry' }] },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: ['/og.png'] },
  };
}

const ORG_ID = `${COMPANY.site}/#organization`;
const organization = {
  '@type': 'Organization', '@id': ORG_ID, name: COMPANY.short, legalName: COMPANY.name, url: COMPANY.site,
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: CONTACT_EMAIL },
};
const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'RepoSentry', publisher: { '@id': ORG_ID } };

/** The app, with the prices of lib/config.ts. No ratings or reviews: there are none to show. */
export const softwareApp = {
  '@type': 'SoftwareApplication', '@id': `${SITE_URL}/#app`, name: 'RepoSentry', url: `${SITE_URL}/`,
  description: 'One app for software teams: tickets, chat, meetings, screen recordings and a client portal with milestones, with every cloned repo checked for malware before it runs.',
  applicationCategory: 'BusinessApplication', applicationSubCategory: 'Project management and developer security',
  operatingSystem: 'Windows 10, Windows 11, macOS 11 or later, iOS, Android',
  downloadUrl: `${SITE_URL}/download`, sameAs: [APP_STORE_URL, `${COMPANY.site}/shop/reposentry`], image: `${SITE_URL}/og.png`,
  publisher: { '@id': ORG_ID }, creator: { '@id': ORG_ID },
  featureList: [
    'Board where the AI checks tickets against pushed code', 'Encrypted team chat, notes and files', 'Meetings with AI notes that become tickets', 'Screen and camera recordings',
    'Client portal with milestones and invoices', 'Malware check of every cloned repo', 'Blocks npm, pnpm and Yarn install scripts', 'Keeps secrets out of git', 'Apps for iPhone and Android',
  ],
  offers: [
    { '@type': 'Offer', name: 'Personal', price: PERSONAL.dollars.toFixed(2), priceCurrency: 'USD', url: `${SITE_URL}/pricing`, description: `Per month, one person on up to ${PERSONAL.computers} computers. ${PLAN.trialDays} days free.` },
    { '@type': 'Offer', name: 'Team', price: PLAN.baseDollars.toFixed(2), priceCurrency: 'USD', url: `${SITE_URL}/pricing`, description: `Per month for ${PLAN.baseSeats} people, $${PLAN.seatDollars} for each extra person. Clients free. ${PLAN.trialDays} days free.` },
  ],
};

export const faqPage = (path: string, faq: [string, string][]) => ({
  '@type': 'FAQPage', '@id': `${SITE_URL}${path}#faq`,
  mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
});

export const breadcrumb = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['RepoSentry', '/'], [name, path]].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${SITE_URL}${p}` })),
});

/** One structured-data script for a page: the company, the website and what the page adds. */
export const graph = (...items: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, website, ...items] }).replace(/</g, '\\u003c');
