import { Nav } from './Nav';
import { Footer } from './Footer';
import { COMPANY, CONTACT_EMAIL, LEGAL_UPDATED } from '@/lib/config';

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** A legal page: title, last-updated date, a list of sections to jump to, and the sections. */
export function Legal({ title, intro, sections }: { title: string; intro: React.ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Nav />
      <main className="relative pb-24 pt-32">
        <div className="aurora pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-slate-500">Last updated {LEGAL_UPDATED}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
            <div className="legal mt-6 text-lg">{intro}</div>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[220px_1fr]">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28 space-y-1.5 text-sm">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">On this page</p>
                {sections.map((s, i) => <a key={s.id} href={`#${s.id}`} className="block text-slate-500 transition hover:text-white">{i + 1}. {s.title}</a>)}
              </div>
            </nav>
            <article className="legal min-w-0 space-y-12">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2>{i + 1}. {s.title}</h2>
                  {s.body}
                </section>
              ))}
              <section className="glass p-6 text-sm">
                <p className="!mt-0">Questions about this page? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
                <p>{COMPANY.name} is registered in {COMPANY.country} with company number {COMPANY.number}. Registered office: {COMPANY.address}.</p>
              </section>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
