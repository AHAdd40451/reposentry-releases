import type { Metadata, Viewport } from 'next';
import { FreeScan } from '@/components/FreeScan';
import { JsonLd } from '@/components/JsonLd';
import { SiteSupport } from '@/components/SiteSupport';
import { API_URL } from '@/lib/config';
import { elsewhere, homeParts, fresh } from '@/lib/home';
import { breadcrumb, pageSeo } from '@/lib/seo';

export const metadata: Metadata = pageSeo({
  title: 'Free GitHub malware check | RepoSentry',
  description: 'Check any GitHub account for malware that hides in repos: "init" loaders, bad npm scripts, VS Code auto-run tasks and hidden code. Free, no sign-up.',
  path: '/scan',
});

export const viewport: Viewport = { themeColor: '#ffffff' };

/** The free repo check, on the landing page's kit: its header and footer, and the check in between. */
export default function ScanPage() {
  const part = homeParts();
  return (
    <>
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + fresh('<link rel="stylesheet" href="/assets/site/rs-check.css">') + elsewhere(part('header')) }} />
      {/* Not the kit's full-screen sections: an ordinary page that grows with its answer. */}
      <main id="top"><div className="rs-check"><FreeScan /></div></main>
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: elsewhere(part('footer')) + part('scripts') }} />
      <JsonLd items={[breadcrumb('Free GitHub malware check', '/scan')]} />
      <SiteSupport api={API_URL} />
    </>
  );
}
