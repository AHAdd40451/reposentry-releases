'use client';
import { useEffect, useState } from 'react';
import { Apple, Download as DownloadIcon, Monitor } from 'lucide-react';
import { API_URL, RELEASES_REPO } from '@/lib/config';

type Asset = { name: string; browser_download_url: string; size: number };
type Release = { tag_name: string; published_at: string; html_url: string; assets: Asset[] };
type OS = 'mac' | 'windows' | 'other';


function detectOS(): OS {
  const ua = navigator.userAgent;
  if (/Mac/i.test(ua) && !/iPhone|iPad/i.test(ua)) return 'mac';
  if (/Win/i.test(ua)) return 'windows';
  return 'other';
}

const mb = (b: number) => `${(b / 1_048_576).toFixed(0)} MB`;

/** Download buttons go through the API, which counts the download and sends the browser on to GitHub. */
const counted = (file: 'exe' | 'msi' | 'dmg') => `${API_URL}/downloads/${file}`;

/** Total downloads so far, or null until loaded (or if the API can't be reached). */
export function useDownloadCount() {
  const [total, setTotal] = useState<number | null>(null);
  useEffect(() => {
    fetch(`${API_URL}/downloads/count`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { total: number }) => setTotal(d.total))
      .catch(() => setTotal(null));
  }, []);
  return total;
}

/** "1,234 downloads", hidden until there is at least one. */
export function DownloadCount({ className = '' }: { className?: string }) {
  const total = useDownloadCount();
  if (!total) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm text-slate-400 ${className}`}>
      <DownloadIcon className="h-4 w-4 text-brand-400" />
      <span><span className="font-semibold text-white">{total.toLocaleString('en-US')}</span> {total === 1 ? 'download' : 'downloads'}</span>
    </span>
  );
}

export function useLatestRelease() {
  const [release, setRelease] = useState<Release | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases/latest`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setRelease)
      .catch(() => setFailed(true));
  }, []);
  const find = (re: RegExp) => release?.assets.find((a) => re.test(a.name));
  return {
    release,
    failed,
    mac: find(/\.dmg$/i),
    msi: find(/\.msi$/i),
    exe: find(/-setup\.exe$/i),
  };
}

/** Big OS-aware button: straight to this computer's newest installer. */
export function PrimaryDownload({ className = 'btn-primary' }: { className?: string }) {
  const [os, setOs] = useState<OS>('other');
  useEffect(() => setOs(detectOS()), []);
  const href = os === 'windows' ? counted('exe') : os === 'mac' ? counted('dmg') : '/download';
  const label = os === 'windows' ? 'Download for Windows' : os === 'mac' ? 'Download for Mac' : 'Download RepoSentry';
  const Icon = os === 'mac' ? Apple : os === 'windows' ? Monitor : DownloadIcon;
  return (
    <a href={href} className={className}>
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}

/** Both platforms, this computer's first and marked. Every button downloads the newest installer directly. */
export function DownloadPanel() {
  const { release, mac, msi, exe } = useLatestRelease();
  const [os, setOs] = useState<OS>('other');
  useEffect(() => setOs(detectOS()), []);

  const cards = [
    {
      id: 'windows' as const,
      icon: Monitor,
      title: 'Windows',
      note: 'Windows 10 or 11 · 64-bit · needs Git installed',
      label: 'Download for Windows',
      href: counted('exe'),
      size: exe?.size,
      alt: msi && { label: '.msi for IT deployment', href: counted('msi') },
      trust: 'Signed by Code Rivals Ltd',
    },
    {
      id: 'mac' as const,
      icon: Apple,
      title: 'Mac',
      note: 'macOS 11 or later · Apple Silicon and Intel · needs Git installed',
      label: 'Download for Mac',
      href: counted('dmg'),
      size: mac?.size,
      alt: null,
      trust: 'Signed and notarized by Apple',
    },
  ];
  if (os === 'mac') cards.reverse();

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((c) => (
          <div key={c.id} className={`glass relative flex flex-col p-7 ${os === c.id ? 'ring-2 ring-brand-400/60' : ''}`}>
            {os === c.id && <span className="absolute right-5 top-5 rounded-full bg-brand-500/15 px-2.5 py-1 text-[11px] font-medium text-brand-300">Your computer</span>}
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.06] text-white"><c.icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-2xl font-semibold text-white">{c.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{c.note}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={c.href} className={os === c.id || os === 'other' ? 'btn-primary' : 'btn-ghost'}><DownloadIcon className="h-4 w-4" />{c.label}</a>
              {c.size ? <span className="text-xs text-slate-500">{mb(c.size)}</span> : null}
            </div>
            <p className="mt-4 text-xs text-emerald-400/90">✓ {c.trust}</p>
            {c.alt && <a href={c.alt.href} className="mt-2 inline-block text-sm text-slate-400 underline-offset-4 hover:text-white hover:underline">{c.alt.label}</a>}
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-center"><DownloadCount /></div>
      {release && (
        <p className="mt-3 text-center text-sm text-slate-500">
          Version {release.tag_name.replace(/^v/, '')} · released {new Date(release.published_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })} · the app updates itself
        </p>
      )}
    </div>
  );
}
