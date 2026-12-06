import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteSupport } from '@/components/SiteSupport';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://api.reposentry.coderivals.ltd';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://reposentry.coderivals.ltd'),
  title: 'RepoSentry: the secure workspace for software teams',
  description:
    'Tickets the AI writes and checks against real code, chat, calls, meetings, a client portal with milestones, and protection that stops malicious repos before they run. $10 a month for 5 people.',
  openGraph: {
    title: 'RepoSentry: the secure workspace for software teams',
    description: 'Board, AI checks, chat, calls, clients and milestones, with every computer protected.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'RepoSentry' }],
  },
  twitter: { card: 'summary_large_image', title: 'RepoSentry', description: 'The secure workspace for software teams.', images: ['/og.png'] },
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  authors: [{ name: 'Code Rivals', url: 'https://www.coderivals.ltd' }],
  creator: 'Code Rivals',
  publisher: 'Code Rivals',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <SiteSupport api={API} />
      </body>
    </html>
  );
}
