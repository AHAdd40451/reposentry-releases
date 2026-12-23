// Edit these in one place.

/** Public GitHub repo whose Releases hold the installers (this repo). */
export const RELEASES_REPO = 'AHAdd40451/reposentry-releases';

/** RepoSentry for iPhone and iPad on the App Store. */
export const APP_STORE_URL = 'https://apps.apple.com/us/app/reposentry/id6845284352';

/** Where every "start" button goes: people download the app and start their trial inside it. */
export const START_URL = '/download';

/** The one plan (the same numbers as the app and billing). */
export const PLAN = {
  baseDollars: 10,
  baseSeats: 5,
  seatDollars: 3,
  trialDays: 7,
  /** AI tokens for each person every month, and the pack a company can buy when someone needs more. */
  aiTokensPerPerson: '1M',
  aiPack: { tokens: '5M', dollars: 5 },
} as const;

/** The personal plan: one person's own workspace, with no team (the same numbers as the app and billing). */
export const PERSONAL = {
  dollars: 5,
  computers: 2,
} as const;

/** Monthly price for a number of seats. */
export const monthly = (seats: number) => PLAN.baseDollars + Math.max(0, seats - PLAN.baseSeats) * PLAN.seatDollars;

/** The company behind RepoSentry, for the legal pages and the footer. */
export const COMPANY = {
  name: 'Code Rivals Ltd',
  short: 'Code Rivals',
  site: 'https://www.coderivals.ltd',
  country: 'England and Wales',
  number: '17463386',
  address: 'Office 1845, 85 Dunstall Hill, Wolverhampton WV6 0SR, United Kingdom',
};

/** Where questions, sales and privacy requests go. */
export const CONTACT_EMAIL = 'reposentry@coderivals.ltd';

/** When the legal pages last changed. */
export const LEGAL_UPDATED = '24 December 2026';

/** RepoSentry API (the free scanner, the download counter and the support chat use it). */
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.reposentry.coderivals.ltd';
