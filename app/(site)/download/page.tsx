import type { Metadata } from 'next';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { DownloadPanel, MobilePanel } from '@/components/Download';

export const metadata: Metadata = { title: 'Download RepoSentry' };

const STEPS = [
  ['Download', 'Pick your computer below. The newest version downloads straight away.'],
  ['Install', 'Windows: run the installer. Mac: open the DMG and drag RepoSentry to Applications.'],
  ['Open and sign in', 'Create your company in the app, or sign in with the details your company sent you. Clients sign in free.'],
];

export default function DownloadPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden pb-24 pt-36">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Download RepoSentry</h1>
            <p className="mt-4 text-lg text-slate-400">One app for your whole software house, with every repo checked before it runs. For Windows and Mac, and on your phone.</p>
          </div>
          <div className="mx-auto mt-14 max-w-4xl"><DownloadPanel /></div>

          <div id="mobile" className="mx-auto mt-20 max-w-4xl scroll-mt-28">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">On your phone</h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-slate-400">The board, encrypted chat, calls, the daily standup and security alerts. Sign in with the same account.</p>
            <div className="mt-8"><MobilePanel /></div>
          </div>

          <ol className="mx-auto mt-20 grid max-w-4xl gap-5 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="glass p-6">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-300">{i + 1}</span>
                <h2 className="mt-4 font-semibold text-white">{t}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </li>
            ))}
          </ol>

          <div className="glass mx-auto mt-6 max-w-4xl p-6 text-sm leading-relaxed text-slate-400">
            <p className="font-medium text-white">Opens without warnings</p>
            <p className="mt-1.5">
              The Windows installer is signed by Code Rivals Ltd, and the Mac app is signed and notarized by Apple. If Windows SmartScreen still asks about a new download, click “More info” then “Run anyway”.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
