import type { Metadata, Viewport } from 'next';
import { DownloadPanel, MobilePanel } from '@/components/Download';
import { JsonLd } from '@/components/JsonLd';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL } from '@/lib/config';
import { elsewhere, homeParts, fresh } from '@/lib/home';
import { breadcrumb, pageSeo, softwareApp } from '@/lib/seo';

export const metadata: Metadata = pageSeo({
  title: 'Download RepoSentry for Windows, Mac, iPhone and Android',
  description: 'Get RepoSentry for Windows 10 and 11, Mac (Apple silicon and Intel), iPhone, iPad and Android. Start 7 days free, with no card needed.',
  path: '/download',
});
export const viewport: Viewport = { themeColor: '#ffffff' };

const STEPS = [
  ['Download', 'Pick your computer above. The newest version downloads straight away.'],
  ['Install', 'Windows: run the installer. Mac: open the DMG and drag RepoSentry to Applications.'],
  ['Open and sign in', 'Start 7 days free, just you or your team, or sign in with the details your company sent you. Clients sign in free.'],
];

/** The downloads, on the landing page's kit: its header and footer, the computers, the phones and how to start. */
export default function DownloadPage() {
  const part = homeParts();
  return (
    <>
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + fresh('<link rel="stylesheet" href="/assets/site/rs-check.css"><link rel="stylesheet" href="/assets/site/rs-get.css">') + elsewhere(part('header')) }} />
      {/* Not the kit's full-screen sections: an ordinary page. */}
      <main id="top">
        <div className="rs-check">
          <section className="wrap rs-check__hero" aria-labelledby="get-h">
            <h1 id="get-h" className="rs-check__title">Download <span>RepoSentry.</span></h1>
            <p className="rs-check__lead">One app for your whole software house, or just for you, with every repo checked before it runs. For Windows and Mac, and on your phone.</p>
          </section>

          <section className="wrap rs-get__computers" aria-label="For your computer"><DownloadPanel /></section>

          <section id="mobile" className="wrap rs-get__phones" aria-labelledby="phone-h">
            <h2 id="phone-h" className="rs-check__h2">On your phone</h2>
            <p className="rs-get__sub">The board, chat, calls, the daily standup and security alerts. Sign in with the same account.</p>
            <MobilePanel />
          </section>

          <section className="wrap rs-get__start" aria-labelledby="start-h">
            <h2 id="start-h" className="rs-check__h2">Up and running in three steps</h2>
            <ol className="rs-check__grid rs-check__grid--3">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="rs-check__card"><span className="rs-check__n">0{i + 1}</span><p className="rs-check__ct">{t}</p><p className="rs-check__cd">{d}</p></li>
              ))}
            </ol>
            <div className="rs-get__trust">
              <p className="rs-get__trustt">Opens without warnings</p>
              <p>The Windows installer is signed by Code Rivals Ltd, and the Mac app is signed and notarized by Apple. If Windows SmartScreen still asks about a new download, click “More info” then “Run anyway”.</p>
            </div>
          </section>
        </div>
      </main>
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: elsewhere(part('footer')) + part('scripts') }} />
      <JsonLd items={[softwareApp, breadcrumb('Download', '/download')]} />
      <SiteSupport api={API_URL} />
    </>
  );
}
