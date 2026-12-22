'use client';
import { useEffect, useState } from 'react';
import { Apple, Download as DownloadIcon, Monitor, Smartphone } from 'lucide-react';
import { API_URL, APP_STORE_URL, RELEASES_REPO } from '@/lib/config';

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
  const total = useDownloadCount();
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
      <div className="rs-get__cards">
        {cards.map((c) => {
          // This computer's card is the dark one (like the pricing calculator); before we know, both look the same.
          const mine = os === c.id;
          return (
            <div key={c.id} className={`rs-get__card${mine ? ' is-mine' : ''}`}>
              {mine && <span className="rs-get__tag">Your computer</span>}
              <span className="rs-get__icon"><c.icon aria-hidden="true" /></span>
              <h3 className="rs-get__title">{c.title}</h3>
              <p className="rs-get__note">{c.note}</p>
              <div className="rs-get__act">
                <a href={c.href} className={`btn ${mine || os === 'other' ? 'btn--primary' : 'btn--secondary'} rs-get__btn`}><DownloadIcon aria-hidden="true" />{c.label}</a>
                {c.size ? <span className="rs-get__size">{mb(c.size)}</span> : null}
              </div>
              <p className="rs-get__ok">✓ {c.trust}</p>
              {c.alt && <a href={c.alt.href} className="rs-get__alt">{c.alt.label}</a>}
            </div>
          );
        })}
      </div>
      <p className="rs-get__meta">
        {release && <>Version {release.tag_name.replace(/^v/, '')} · released {new Date(release.published_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })} · the app updates itself</>}
        {release && total ? ' · ' : null}
        {total ? <>{total.toLocaleString('en-US')} {total === 1 ? 'download' : 'downloads'}</> : null}
      </p>
    </div>
  );
}

/** The phone apps: the App Store for iPhone, the APK straight from us for Android. This phone's first and marked. */
export function MobilePanel() {
  const [phone, setPhone] = useState<'ios' | 'android' | null>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    setPhone(/iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : null);
  }, []);
  const cards = [
    {
      id: 'ios' as const,
      title: 'iPhone and iPad',
      note: 'iOS 16.4 or later · from the App Store',
      label: 'Download on the App Store',
      href: APP_STORE_URL,
      trust: 'Reviewed by Apple',
    },
    {
      id: 'android' as const,
      title: 'Android',
      note: 'Android 7 or later · the app file, straight from us',
      label: 'Download the APK',
      href: `${API_URL}/downloads/apk`,
      trust: 'Signed by Code Rivals Ltd',
    },
  ];
  if (phone === 'android') cards.reverse();
  return (
    <div className="rs-get__cards">
      {cards.map((c) => {
        const mine = phone === c.id;
        return (
          <div key={c.id} className={`rs-get__card${mine ? ' is-mine' : ''}`}>
            {mine && <span className="rs-get__tag">Your phone</span>}
            <span className="rs-get__icon">{c.id === 'ios' ? <Apple aria-hidden="true" /> : <Smartphone aria-hidden="true" />}</span>
            <h3 className="rs-get__title">{c.title}</h3>
            <p className="rs-get__note">{c.note}</p>
            <div className="rs-get__act"><a href={c.href} className={`btn ${mine || !phone ? 'btn--primary' : 'btn--secondary'} rs-get__btn`}><DownloadIcon aria-hidden="true" />{c.label}</a></div>
            <p className="rs-get__ok">✓ {c.trust}</p>
            {c.id === 'android' && <p className="rs-get__fine">Open the downloaded file. If your phone asks, allow installs from your browser, then tap Install.</p>}
          </div>
        );
      })}
    </div>
  );
}
