import type { Metadata, Viewport } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL, PERSONAL, PLAN } from '@/lib/config';
import { elsewhere, homeParts, homeSection } from '@/lib/home';
import { breadcrumb, faqPage, pageSeo, softwareApp } from '@/lib/seo';

const DESCRIPTION = `$${PERSONAL.dollars} a month for just you, $${PLAN.baseDollars} for a team of ${PLAN.baseSeats}, $${PLAN.seatDollars} for each extra person. Everything included, clients free, ${PLAN.trialDays} days free with no card.`;

export const metadata: Metadata = pageSeo({ title: `RepoSentry pricing: $${PERSONAL.dollars} for one person, $${PLAN.baseDollars} for a team of ${PLAN.baseSeats}`, description: DESCRIPTION, path: '/pricing' });
export const viewport: Viewport = { themeColor: '#ffffff' };

const FAQ: [string, string][] = [
  ['Do I need a card to start?', `No. Your first plan is free for ${PLAN.trialDays} days with no card. If you don’t add one before the week ends, you pay nothing.`],
  ['What is the difference between the two plans?', `The personal plan is $${PERSONAL.dollars} a month for one person on up to ${PERSONAL.computers} computers. The team plan is $${PLAN.baseDollars} a month for ${PLAN.baseSeats} people, and adds team roles, company security rules and alerts for every computer.`],
  ['What does it cost to add people?', `$${PLAN.seatDollars} a month for each person after the first ${PLAN.baseSeats}. You pay for the rest of the current month when you add them.`],
  ['Do clients cost anything?', 'No. Invite as many clients as you like. They sign in free and never take a seat.'],
  ['How much AI is included?', `${PLAN.aiTokensPerPerson} AI tokens for each person, every month. If someone needs more, ${PLAN.aiPack.tokens} tokens cost $${PLAN.aiPack.dollars}.`],
  ['Can I cancel?', 'Any time. Your plan keeps working until the end of the month you paid for, and you are not charged again.'],
];

/** The price on its own page, for people who search for it or are sent a link: the home page's plans and comparison. */
export default function PricingPage() {
  const part = homeParts();
  const main = part('main');
  const plans = homeSection(main, 'pricing').replace('class="rs-price"', 'class="rs-price is-settled"').replace(/<h2 id="price-h"([\s\S]*?)<\/h2>/, '<h1 id="price-h"$1</h1>');
  const faq = `<section class="rs-faq" aria-labelledby="faq-h"><div class="wrap"><div class="rs-faq__in"><h2 id="faq-h">Before you start</h2>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
  return (
    <>
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + elsewhere(part('header')) }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: elsewhere(plans + homeSection(main, 'stack')) + faq }} />
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: elsewhere(part('footer')) + part('scripts') }} />
      <JsonLd items={[softwareApp, breadcrumb('Pricing', '/pricing'), faqPage('/pricing', FAQ)]} />
      <SiteSupport api={API_URL} />
    </>
  );
}
