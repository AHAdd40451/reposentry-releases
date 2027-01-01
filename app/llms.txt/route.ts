import { APP_STORE_URL, COMPANY, CONTACT_EMAIL, PERSONAL, PLAN } from '@/lib/config';
import { softwareApp } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** What RepoSentry is and where to read more, for AI assistants (llmstxt.org). */
export function GET() {
  const text = `# RepoSentry

> ${softwareApp.description} Made by ${COMPANY.name} (${COMPANY.site}).

## What it does
${softwareApp.featureList.map((f) => `- ${f}`).join('\n')}

Repos are checked on the user's own computer by an engine written in Rust. Only the few flagged lines go to the AI.

## Price
- Personal: $${PERSONAL.dollars} a month for one person on up to ${PERSONAL.computers} computers.
- Team: $${PLAN.baseDollars} a month for ${PLAN.baseSeats} people, $${PLAN.seatDollars} for each extra person. Clients are free.
- ${PLAN.trialDays} days free, no card needed. Every feature is in both plans.

## Pages
- [Home](${SITE_URL}/)
- [Pricing](${SITE_URL}/pricing)
- [Download](${SITE_URL}/download): Windows 10 and 11, macOS 11 or later (Apple silicon and Intel), Android. [iPhone and iPad](${APP_STORE_URL})
- [Free GitHub malware check](${SITE_URL}/scan): checks the public repos of any GitHub account, no sign-up.
- [Security](${SITE_URL}/security): what is encrypted, how, and who can read it.

Contact: ${CONTACT_EMAIL}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
