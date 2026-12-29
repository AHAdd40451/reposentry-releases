/** The site's address, and its public pages for search engines (shared videos and other unlisted pages stay out). */
export const SITE_URL = 'https://reposentry.coderivals.ltd';
export const PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/pricing', priority: 0.9 },
  { path: '/download', priority: 0.9 },
  { path: '/scan', priority: 0.8 },
  { path: '/security', priority: 0.7 },
  { path: '/agreement', priority: 0.3 },
  { path: '/dpa', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
  { path: '/privacy', priority: 0.3 },
  { path: '/delete-account', priority: 0.2 },
  { path: '/cookies', priority: 0.2 },
  { path: '/refunds', priority: 0.3 },
];
