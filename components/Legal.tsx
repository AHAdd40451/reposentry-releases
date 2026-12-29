import { SiteSupport } from './SiteSupport';
import { API_URL, COMPANY, CONTACT_EMAIL, LEGAL_UPDATED } from '@/lib/config';
import { elsewhere, homeParts, fresh } from '@/lib/home';

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Opened from the phone app (?app): the page alone. Google Play doesn't want links there that lead on to paying. */
const IN_APP = `if (new URLSearchParams(location.search).has('app')) document.documentElement.classList.add('in-app')`;

/**
 * A legal page on the landing page's kit (its header and footer): title, last-updated date, a list of sections to
 * jump to, and the sections.
 */
export function Legal({ title, intro, sections }: { title: string; intro: React.ReactNode; sections: LegalSection[] }) {
  const part = homeParts();
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: IN_APP }} />
      <header className="nav nav--centre" dangerouslySetInnerHTML={{ __html: part('head') + fresh('<link rel="stylesheet" href="/assets/site/rs-legal.css">') + elsewhere(part('header')) }} />
      {/* Not the kit's full-screen sections: an ordinary page. */}
      <main id="top">
        <div className="rs-legal">
          <div className="wrap rs-legal__head">
            <p className="rs-legal__date">Last updated {LEGAL_UPDATED}</p>
            <h1 className="rs-legal__title">{title}</h1>
            <div className="rs-legal__text rs-legal__intro">{intro}</div>
          </div>
          <div className="wrap rs-legal__body">
            <nav aria-label="On this page" className="rs-legal__toc">
              <p>On this page</p>
              {sections.map((s, i) => <a key={s.id} href={`#${s.id}`}>{i + 1}. {s.title}</a>)}
            </nav>
            <article className="rs-legal__text">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id}>
                  <h2>{i + 1}. {s.title}</h2>
                  {s.body}
                </section>
              ))}
              <div className="rs-legal__contact">
                <p>Questions about this page? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
                <p>{COMPANY.name} is registered in {COMPANY.country} with company number {COMPANY.number}. Registered office: {COMPANY.address}.</p>
              </div>
            </article>
          </div>
        </div>
      </main>
      <footer className="footer closing" id="contact" aria-labelledby="close-h" dangerouslySetInnerHTML={{ __html: elsewhere(part('footer')) + part('scripts') }} />
      <SiteSupport api={API_URL} />
    </>
  );
}
