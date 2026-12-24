'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUp, Check, Copy, Download, Eye, ListVideo, Loader2, Lock, Sparkles, Maximize, MessageSquare, Minimize, Pause, Play, Send, User, Video, VideoOff, Volume2, VolumeX } from 'lucide-react';
import { API_URL } from '@/lib/config';
import { Logo } from '@/components/Nav';

type Comment = { id: string; name: string; body: string; atSec: number | null; createdAt: string };
type Reaction = { emoji: string; atSec: number };
type Data = {
  slug: string; title: string; description: string; status: 'processing' | 'ready' | 'failed'; createdAt: string;
  durationSec: number; width: number; height: number; views: number;
  author: { name: string; avatarUrl: string | null }; company: string;
  src: string | null; camSrc: string | null; poster: string | null;
  /** Links that save the files ("<title>.mp4") instead of playing them. */
  download?: string | null; camDownload?: string | null;
  comments: Comment[]; reactions: Reaction[];
  ai?: Ai | null;
};
type Ai = {
  status: 'working' | 'ready' | 'failed';
  notes: { summary: string; keyPoints: string[]; decisions: string[]; actionItems: { task: string; owner: string; due: string }[]; topics: { title: string; startSec: number }[] } | null;
  transcript: { s: number; e: number; text: string }[];
  canAsk: boolean;
};
type Load = { kind: 'loading' } | { kind: 'missing' } | { kind: 'password'; wrong: boolean } | { kind: 'error'; message: string } | { kind: 'ok'; data: Data };

const EMOJIS = ['👍', '❤️', '😂', '😮', '🎉', '🔥', '👏', '🙏'];
const SPEEDS = [1, 1.25, 1.5, 1.75, 2, 0.75];

const clock = (sec: number) => {
  const t = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};
const ago = (iso: string) => {
  const s = (Date.now() - +new Date(iso)) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)} d ago`;
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};
const initials = (n: string) => n.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || '?';

function store(k: string, v?: string) {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch { /* private mode */ }
  return null;
}
function viewerId() {
  let id = store('rs_viewer');
  if (!id) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    store('rs_viewer', id);
  }
  return id;
}

/** The person whose video it is opens it from the app or an email with #mine: this browser isn't counted as a viewer. */
function isMine(slug: string) {
  if (window.location.hash === '#mine') {
    store(`rs_mine_${slug}`, '1');
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  return store(`rs_mine_${slug}`) === '1';
}

/** The share page for a recorded video: anyone with the link can watch, react and comment. */
export function Watch() {
  const [slug, setSlug] = useState('');
  const [state, setState] = useState<Load>({ kind: 'loading' });
  const [password, setPassword] = useState('');

  useEffect(() => {
    const fromPath = window.location.pathname.match(/^\/v\/([A-Za-z0-9]{6,32})\/?$/)?.[1];
    const s = fromPath ?? new URLSearchParams(window.location.search).get('id') ?? '';
    setSlug(s);
    if (s) isMine(s);
    try { setPassword(sessionStorage.getItem(`rs_vpw_${s}`) ?? ''); } catch { /* ignore */ }
    if (!s) setState({ kind: 'missing' });
  }, []);

  const headers = useCallback((pw = password): HeadersInit => (pw ? { 'x-video-password': pw } : {}), [password]);

  const load = useCallback(async (pw = password) => {
    if (!slug) return;
    const r = await fetch(`${API_URL}/public/videos/${slug}`, { headers: headers(pw) }).catch(() => null);
    if (!r) return setState({ kind: 'error', message: 'We couldn’t reach RepoSentry. Check your connection and refresh.' });
    if (r.status === 404) return setState({ kind: 'missing' });
    if (r.status === 401) return setState({ kind: 'password', wrong: !!pw });
    if (!r.ok) return setState({ kind: 'error', message: 'Something went wrong loading this video. Refresh to try again.' });
    const data = (await r.json()) as Data;
    if (pw) try { sessionStorage.setItem(`rs_vpw_${slug}`, pw); } catch { /* ignore */ }
    setState({ kind: 'ok', data });
  }, [slug, headers, password]);

  useEffect(() => { if (slug) load(); }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  // Still being prepared: check again every few seconds.
  const processing = state.kind === 'ok' && state.data.status === 'processing';
  useEffect(() => {
    if (!processing) return;
    const t = setInterval(() => load(), 3000);
    return () => clearInterval(t);
  }, [processing, load]);

  useEffect(() => {
    if (state.kind === 'ok') document.title = `${state.data.title} · RepoSentry`;
  }, [state]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="aurora pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70" />
      <header className="relative border-b border-white/[0.06] bg-night/60 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-6">
          <Logo />
          <a href="/" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition hover:border-white/25 hover:bg-white/[0.08]">
            <span className="hidden sm:inline">Record videos like this with RepoSentry</span><span className="sm:hidden">Get RepoSentry</span><ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-6">
        {state.kind === 'loading' && <Skeleton />}
        {state.kind === 'missing' && <Notice icon={<VideoOff className="h-6 w-6" />} title="This video isn’t here" text="The link may be wrong, or the person who recorded it deleted it." />}
        {state.kind === 'error' && <Notice icon={<VideoOff className="h-6 w-6" />} title="Couldn’t load the video" text={state.message} />}
        {state.kind === 'password' && <PasswordGate wrong={state.wrong} submit={(pw) => { setPassword(pw); return load(pw); }} />}
        {state.kind === 'ok' && <Player key={state.data.slug} data={state.data} slug={slug} headers={headers()} onComment={(c) => setState((s) => (s.kind === 'ok' ? { kind: 'ok', data: { ...s.data, comments: [...s.data.comments, c] } } : s))} />}
      </main>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="aspect-video w-full animate-pulse rounded-2xl bg-white/[0.04]" />
        <div className="mt-5 h-7 w-2/3 animate-pulse rounded-lg bg-white/[0.05]" />
        <div className="mt-3 h-4 w-1/3 animate-pulse rounded bg-white/[0.04]" />
      </div>
      <div className="hidden h-[480px] animate-pulse rounded-2xl bg-white/[0.03] lg:block" />
    </div>
  );
}

function Notice({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="glass-strong mx-auto mt-16 max-w-md p-8 text-center">
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-white/[0.06] text-slate-300">{icon}</div>
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">{text}</p>
      <a href="/" className="btn-ghost mt-6 text-xs">About RepoSentry<ArrowRight className="h-3.5 w-3.5" /></a>
    </div>
  );
}

function PasswordGate({ wrong, submit }: { wrong: boolean; submit: (pw: string) => Promise<unknown> }) {
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="glass-strong mx-auto mt-16 max-w-sm p-8 text-center"
      onSubmit={async (e) => { e.preventDefault(); if (!pw) return; setBusy(true); await submit(pw); setBusy(false); }}
    >
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-brand-500/15 text-brand-300"><Lock className="h-5 w-5" /></div>
      <h1 className="text-lg font-semibold text-white">This video has a password</h1>
      <p className="mt-1.5 text-sm text-slate-400">Ask the person who sent you the link for it.</p>
      <input
        autoFocus type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password"
        className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-400"
      />
      {wrong && <p className="mt-2 text-left text-xs text-rose-300">That password isn’t right.</p>}
      <button className="btn-primary mt-4 w-full" disabled={busy || !pw}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Watch the video'}</button>
    </form>
  );
}

/* ---------- The player, with the camera bubble kept in step ---------- */

type Float = { id: number; emoji: string; x: number };

function Player({ data, slug, headers, onComment }: { data: Data; slug: string; headers: HeadersInit; onComment: (c: Comment) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLVideoElement>(null);
  const cam = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(data.durationSec || 0);
  const [speed, setSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const [full, setFull] = useState(false);
  const [bubble, setBubble] = useState<'small' | 'big' | 'off'>('small');
  const [idle, setIdle] = useState(false);
  const [floats, setFloats] = useState<Float[]>([]);
  const [reactions, setReactions] = useState<Reaction[]>(data.reactions);
  const [copied, setCopied] = useState(false);
  const last = useRef(0);
  const watched = useRef(0);
  const counted = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>();
  const ready = data.status !== 'processing' && !!data.src;

  const float = useCallback((emoji: string) => {
    const f = { id: Math.random(), emoji, x: 10 + Math.random() * 80 };
    setFloats((l) => [...l.slice(-12), f]);
    setTimeout(() => setFloats((l) => l.filter((x) => x.id !== f.id)), 2600);
  }, []);

  // Keep the camera on the same frame as the screen.
  const sync = useCallback((force = false) => {
    const m = main.current;
    const c = cam.current;
    if (!m || !c) return;
    if (force || Math.abs(c.currentTime - m.currentTime) > 0.3) {
      try { c.currentTime = Math.min(m.currentTime, (c.duration || Infinity) - 0.05); } catch { /* not loaded yet */ }
    }
    c.playbackRate = m.playbackRate;
    if (m.paused !== c.paused) (m.paused ? c.pause() : c.play().catch(() => {}));
  }, []);

  const ping = useCallback(() => {
    if (isMine(slug)) return;
    fetch(`${API_URL}/public/videos/${slug}/view`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ viewer: viewerId(), watchedSec: Math.round(watched.current), name: store('rs_viewer_name')?.slice(0, 60) || undefined }), keepalive: true }).catch(() => {});
  }, [slug, headers]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(ping, 15_000);
    return () => clearInterval(t);
  }, [playing, ping]);
  useEffect(() => {
    const leave = () => { if (counted.current) ping(); };
    window.addEventListener('pagehide', leave);
    return () => window.removeEventListener('pagehide', leave);
  }, [ping]);

  const toggle = useCallback(() => {
    const m = main.current;
    if (!m) return;
    if (m.paused) m.play().catch(() => {}); else m.pause();
  }, []);
  const seek = useCallback((to: number) => {
    const m = main.current;
    if (!m) return;
    m.currentTime = Math.max(0, Math.min(to, (m.duration || duration) - 0.01));
    setTime(m.currentTime);
    last.current = m.currentTime;
    sync(true);
  }, [duration, sync]);
  const goFull = useCallback(() => {
    const el = box.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    const m = main.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el?.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else m?.webkitEnterFullscreen?.();
  }, []);
  useEffect(() => {
    const on = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  // Keyboard: space or K plays, arrows skip 5 seconds, F full screen, M mute.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, button, [contenteditable]') || e.metaKey || e.ctrlKey) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight') seek((main.current?.currentTime ?? 0) + 5);
      else if (e.key === 'ArrowLeft') seek((main.current?.currentTime ?? 0) - 5);
      else if (e.key === 'f') goFull();
      else if (e.key === 'm') setMuted((x) => !x);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [toggle, seek, goFull]);

  useEffect(() => { if (main.current) main.current.muted = muted; }, [muted]);
  useEffect(() => { if (main.current) main.current.playbackRate = speed; sync(); }, [speed, sync]);

  const wake = () => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2500);
  };

  const react = (emoji: string) => {
    const at = main.current?.currentTime ?? 0;
    float(emoji);
    setReactions((r) => [...r, { emoji, atSec: at }]);
    fetch(`${API_URL}/public/videos/${slug}/reactions`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ emoji, atSec: at, viewer: viewerId() }) }).catch(() => {});
  };

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of reactions) m.set(r.emoji, (m.get(r.emoji) ?? 0) + 1);
    return m;
  }, [reactions]);
  const total = duration || data.durationSec || 1;
  const ratio = data.width && data.height ? `${data.width} / ${data.height}` : '16 / 9';
  const controls = !playing || !idle;

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {});
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        <div
          ref={box}
          onMouseMove={wake}
          onMouseLeave={() => setIdle(true)}
          className={`group relative mx-auto w-full overflow-hidden bg-black shadow-[0_40px_120px_-40px_rgba(79,70,229,.55)] ring-1 ring-white/[0.08] ${full ? '' : 'rounded-2xl'} ${controls ? '' : 'cursor-none'}`}
          style={{ aspectRatio: full ? undefined : ratio, maxHeight: full ? undefined : '78vh', height: full ? '100%' : undefined }}
        >
          {ready ? (
            <>
              <video
                ref={main}
                src={data.src!}
                poster={data.poster ?? undefined}
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
                onClick={toggle}
                onLoadedMetadata={(e) => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); }}
                onDurationChange={(e) => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); }}
                onPlay={() => {
                  setPlaying(true); setStarted(true); sync(true); wake();
                  if (!counted.current) { counted.current = true; ping(); }
                }}
                onPause={() => { setPlaying(false); sync(); }}
                onEnded={() => { setPlaying(false); ping(); }}
                onSeeking={() => sync(true)}
                onWaiting={() => cam.current?.pause()}
                onPlaying={() => sync(true)}
                onTimeUpdate={(e) => {
                  const now = e.currentTarget.currentTime;
                  setTime(now);
                  watched.current = Math.max(watched.current, now);
                  // Reactions others left at this moment float up as it plays.
                  if (now > last.current && now - last.current < 1.2) for (const r of reactions) if (r.atSec > last.current && r.atSec <= now) float(r.emoji);
                  last.current = now;
                  sync();
                }}
              />
              {data.camSrc && bubble !== 'off' && (
                <button
                  onClick={() => setBubble((b) => (b === 'small' ? 'big' : 'small'))}
                  title="Make the camera bigger or smaller"
                  // In the corner; it moves up only while the controls show, so it never covers them.
                  className={`absolute left-3 overflow-hidden rounded-full bg-black shadow-2xl ring-2 ring-white/20 transition-all duration-300 sm:left-4 ${controls ? 'bottom-[72px]' : 'bottom-3 sm:bottom-4'} ${bubble === 'big' ? 'w-[30%]' : 'w-[16%] min-w-[84px]'}`}
                  style={{ aspectRatio: '1 / 1' }}
                >
                  {/* The mask keeps it round: in full window Windows draws a plain video in a layer of its own, which ignores
                      rounded corners and showed a square. */}
                  <span className="block h-full w-full" style={{ maskImage: 'radial-gradient(circle closest-side, #000 99%, transparent)', WebkitMaskImage: 'radial-gradient(circle closest-side, #000 99%, transparent)' }}>
                    <video ref={cam} src={`${data.camSrc}#t=0.1`} muted playsInline preload="auto" className="h-full w-full scale-x-[-1] object-cover" />
                  </span>
                </button>
              )}
              {!started && (
                <button onClick={toggle} className="absolute inset-0 grid place-items-center bg-black/20 transition hover:bg-black/10" aria-label="Play">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-night shadow-2xl transition hover:scale-105"><Play className="ml-1 h-8 w-8 fill-current" /></span>
                </button>
              )}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {floats.map((f) => <span key={f.id} className="absolute bottom-16 animate-[rise_2.6s_ease-out_forwards] text-3xl" style={{ left: `${f.x}%` }}>{f.emoji}</span>)}
              </div>

              <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2.5 pt-10 transition-opacity duration-300 sm:px-4 ${controls ? 'opacity-100' : 'opacity-0'}`}>
                <Scrubber time={time} total={total} seek={seek} comments={data.comments} />
                <div className="mt-1.5 flex items-center gap-1 text-white">
                  <IconBtn label={playing ? 'Pause (K)' : 'Play (K)'} onClick={toggle}>{playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}</IconBtn>
                  <IconBtn label={muted ? 'Unmute (M)' : 'Mute (M)'} onClick={() => setMuted((x) => !x)}>{muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}</IconBtn>
                  <span className="ml-1 font-mono text-xs tabular-nums text-white/85">{clock(time)} / {clock(total)}</span>
                  <div className="ml-auto flex items-center gap-1">
                    <button onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])} className="rounded-md px-2 py-1 font-mono text-xs font-medium text-white/90 transition hover:bg-white/15" title="Playback speed">{speed}×</button>
                    {data.camSrc && <IconBtn label={bubble === 'off' ? 'Show the camera' : 'Hide the camera'} onClick={() => setBubble((b) => (b === 'off' ? 'small' : 'off'))}>{bubble === 'off' ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}</IconBtn>}
                    <IconBtn label="Full screen (F)" onClick={goFull}>{full ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}</IconBtn>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="grid h-full place-items-center p-6 text-center">
              <div>
                {data.status === 'failed' ? (
                  <>
                    <p className="font-medium text-white">This video can’t be played</p>
                    <p className="mt-1 text-sm text-slate-400">The file couldn’t be read. Ask {data.author.name} to upload it again.</p>
                  </>
                ) : (
                  <>
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-brand-300" />
                    <p className="mt-4 font-medium text-white">Getting the video ready…</p>
                    <p className="mt-1 text-sm text-slate-400">It was just added. This page starts playing as soon as it’s ready.</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-start gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{data.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                {data.author.avatarUrl
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={data.author.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover ring-1 ring-white/10" />
                  : <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-300">{initials(data.author.name)}</span>}
                <span><span className="font-medium text-slate-200">{data.author.name}</span><span className="text-slate-500"> · {data.company}</span></span>
              </span>
              <span className="text-slate-600">•</span>
              <span>{ago(data.createdAt)}</span>
              <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{data.views} {data.views === 1 ? 'view' : 'views'}</span>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {data.download && <a href={data.download} download className="btn-ghost px-3.5 py-2 text-xs" title="Save the video to this computer"><Download className="h-3.5 w-3.5" />Download</a>}
            {data.camDownload && <a href={data.camDownload} download className="btn-ghost px-3.5 py-2 text-xs" title="Save the camera recording, kept separately"><Download className="h-3.5 w-3.5" />Camera</a>}
            <button onClick={copyLink} className="btn-ghost px-3.5 py-2 text-xs">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? 'Copied' : 'Copy link'}</button>
          </div>
        </div>

        {ready && (
          <div className="glass mt-4 flex flex-wrap items-center gap-1 p-1.5">
            {EMOJIS.map((e) => (
              <button key={e} onClick={() => react(e)} className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-lg transition hover:scale-110 hover:bg-white/[0.06] active:scale-95" title={`React at ${clock(time)}`}>
                {e}{!!counts.get(e) && <span className="text-xs font-medium text-slate-400">{counts.get(e)}</span>}
              </button>
            ))}
            <span className="ml-auto hidden pr-2 text-xs text-slate-500 sm:block">Reactions show at this moment in the video</span>
          </div>
        )}

        {data.description && <Description text={data.description} />}
        {data.ai?.notes && <AiNotes ai={data.ai} slug={slug} headers={headers} time={time} seek={(t) => { seek(t); main.current?.play().catch(() => {}); }} />}
      </div>

      <Comments data={data} slug={slug} headers={headers} time={time} seek={(t) => { seek(t); main.current?.play().catch(() => {}); }} onComment={onComment} />
      <style>{'@keyframes rise{0%{opacity:0;transform:translateY(0) scale(.6)}15%{opacity:1;transform:translateY(-20px) scale(1.1)}100%{opacity:0;transform:translateY(-220px) scale(1)}}'}</style>
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} title={label} aria-label={label} className="grid h-9 w-9 place-items-center rounded-lg text-white/90 transition hover:bg-white/15 hover:text-white">{children}</button>;
}

function Scrubber({ time, total, seek, comments }: { time: number; total: number; seek: (t: number) => void; comments: Comment[] }) {
  const bar = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const at = (x: number) => {
    const r = bar.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (x - r.left) / r.width)) * total;
  };
  const drag = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    seek(at(e.clientX));
  };
  return (
    <div
      ref={bar}
      className="group/s relative flex h-4 cursor-pointer items-center"
      onPointerDown={drag}
      onPointerMove={(e) => { setHover(at(e.clientX)); if (e.buttons === 1) seek(at(e.clientX)); }}
      onPointerLeave={() => setHover(null)}
    >
      <div className="relative h-1 w-full overflow-visible rounded-full bg-white/25 transition-all group-hover/s:h-1.5">
        <div className="absolute inset-y-0 left-0 rounded-full bg-brand-400" style={{ width: `${(time / total) * 100}%` }} />
        {comments.filter((c) => c.atSec != null).map((c) => (
          <span key={c.id} className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 ring-2 ring-black/40" style={{ left: `${((c.atSec ?? 0) / total) * 100}%` }} title={`${c.name}: ${c.body.slice(0, 60)}`} />
        ))}
        <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition group-hover/s:opacity-100" style={{ left: `${(time / total) * 100}%` }} />
      </div>
      {hover !== null && (
        <span className="pointer-events-none absolute -top-7 -translate-x-1/2 rounded-md bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-white" style={{ left: `${(hover / total) * 100}%` }}>{clock(hover)}</span>
      )}
    </div>
  );
}

function Description({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <div className="glass mt-4 whitespace-pre-wrap p-4 text-sm leading-relaxed text-slate-300">
      {parts.map((p, i) => (/^https?:\/\//.test(p) ? <a key={i} href={p} target="_blank" rel="noopener noreferrer nofollow" className="text-brand-300 underline underline-offset-2">{p}</a> : <span key={i}>{p}</span>))}
    </div>
  );
}

/* ---------- Comments, each pinned to a moment if you like ---------- */

function Comments({ data, slug, headers, time, seek, onComment }: { data: Data; slug: string; headers: HeadersInit; time: number; seek: (t: number) => void; onComment: (c: Comment) => void }) {
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [pin, setPin] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { setName(store('rs_viewer_name') ?? ''); }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    setBusy(true);
    setError('');
    store('rs_viewer_name', name.trim());
    const r = await fetch(`${API_URL}/public/videos/${slug}/comments`, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), body: body.trim(), atSec: pin && data.src ? Math.round(time * 10) / 10 : null }),
    }).catch(() => null);
    setBusy(false);
    if (!r || !r.ok) {
      setError(r?.status === 429 ? 'Too many comments at once. Wait a minute and try again.' : 'Your comment wasn’t sent. Try again.');
      return;
    }
    onComment((await r.json()) as Comment);
    setBody('');
    setTimeout(() => list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }), 50);
  };

  const sorted = [...data.comments].sort((a, b) => (a.atSec ?? Infinity) - (b.atSec ?? Infinity) || +new Date(a.createdAt) - +new Date(b.createdAt));

  return (
    <aside className="glass flex max-h-[calc(100vh-7rem)] min-h-[360px] flex-col overflow-hidden lg:sticky lg:top-6">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <MessageSquare className="h-4 w-4 text-slate-400" />
        <h2 className="text-sm font-semibold text-white">Comments</h2>
        <span className="rounded-full bg-white/[0.06] px-2 text-xs text-slate-400">{data.comments.length}</span>
      </div>
      <div ref={list} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {!sorted.length && <p className="py-10 text-center text-sm text-slate-500">No comments yet. Ask a question or leave feedback at any moment of the video.</p>}
        {sorted.map((c) => (
          <div key={c.id} className="flex gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[11px] font-semibold text-slate-300">{initials(c.name)}</span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                <span className="font-medium text-slate-200">{c.name}</span>
                <span className="text-xs text-slate-500">{ago(c.createdAt)}</span>
              </p>
              <p className="mt-0.5 whitespace-pre-wrap break-words text-sm text-slate-300">
                {c.atSec != null && <button onClick={() => seek(c.atSec!)} className="mr-1.5 rounded-md bg-brand-500/15 px-1.5 py-px font-mono text-xs text-brand-300 transition hover:bg-brand-500/25">{clock(c.atSec)}</button>}
                {c.body}
              </p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="space-y-2 border-t border-white/[0.06] p-3">
        <div className="relative">
          <User className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="Your name" className="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2 pl-8 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-400" />
        </div>
        <textarea
          value={body} onChange={(e) => setBody(e.target.value)} maxLength={2000} rows={2} placeholder="Add a comment…"
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e); }}
          className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-400"
        />
        {error && <p className="text-xs text-rose-300">{error}</p>}
        <div className="flex items-center gap-2">
          {data.src && (
            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-400">
              <input type="checkbox" checked={pin} onChange={(e) => setPin(e.target.checked)} className="accent-indigo-400" />
              At <span className="font-mono">{clock(time)}</span>
            </label>
          )}
          <button disabled={busy || !name.trim() || !body.trim()} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-night transition hover:bg-brand-300 disabled:opacity-40">
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}Comment
          </button>
        </div>
      </form>
    </aside>
  );
}

/** The AI's notes on the video: a summary, chapters you can jump to, the transcript, and questions about it. */
function AiNotes({ ai, slug, headers, time, seek }: { ai: Ai; slug: string; headers: HeadersInit; time: number; seek: (t: number) => void }) {
  const n = ai.notes!;
  const [tab, setTab] = useState<'summary' | 'transcript'>('summary');
  const [q, setQ] = useState('');
  const [qa, setQa] = useState<{ q: string; a: string | null }[]>([]);
  const ask = async () => {
    const question = q.trim();
    if (!question) return;
    setQ('');
    setQa((x) => [...x, { q: question, a: null }]);
    const r = await fetch(`${API_URL}/public/videos/${slug}/ask`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ question }) }).catch(() => null);
    const d = r ? await r.json().catch(() => null) : null;
    const answer = r?.ok ? String(d?.answer ?? '') : r?.status === 429 ? 'Too many questions at once. Wait a minute and ask again.' : 'The question couldn’t be answered right now. Try again.';
    setQa((x) => x.map((it, i) => (i === x.length - 1 ? { ...it, a: answer } : it)));
  };
  return (
    <section className="glass mt-5 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <Sparkles className="h-4 w-4 text-brand-300" />
        <h2 className="flex-1 text-sm font-semibold text-white">AI notes</h2>
        {(['summary', 'transcript'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-md px-2.5 py-1 text-xs font-medium ${tab === t ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}>{t === 'summary' ? 'Summary' : 'Transcript'}</button>
        ))}
      </div>
      <div className="max-h-[420px] space-y-4 overflow-y-auto px-4 py-4 text-sm">
        {tab === 'summary' ? (
          <>
            {n.summary && <p className="leading-relaxed text-slate-200">{n.summary}</p>}
            {!!n.topics.length && (
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500"><ListVideo className="h-3.5 w-3.5" />Chapters</p>
                <ul className="grid gap-0.5 sm:grid-cols-2">
                  {n.topics.map((t, i) => {
                    const on = time >= t.startSec && (i === n.topics.length - 1 || time < n.topics[i + 1].startSec);
                    return <li key={i}><button onClick={() => seek(t.startSec)} className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition ${on ? 'bg-brand-500/15 text-white' : 'text-slate-300 hover:bg-white/[0.05]'}`}><span className="font-mono text-xs text-brand-300">{clock(t.startSec)}</span>{t.title}</button></li>;
                  })}
                </ul>
              </div>
            )}
            {!!n.keyPoints.length && (
              <ul className="space-y-1 text-slate-300">{n.keyPoints.map((x, i) => <li key={i} className="flex gap-2"><span className="text-slate-600">•</span>{x}</li>)}</ul>
            )}
            {!!n.actionItems.length && (
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">To do</p>
                <ul className="space-y-1 text-slate-300">{n.actionItems.map((a, i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>{a.task}{a.owner && <span className="text-slate-500"> · {a.owner}</span>}</span></li>)}</ul>
              </div>
            )}
            {qa.map((x, i) => (
              <div key={i} className="rounded-xl border border-brand-400/20 bg-brand-500/[0.08] p-3">
                <p className="text-xs font-medium text-brand-300">{x.q}</p>
                {x.a === null ? <Loader2 className="mt-2 h-4 w-4 animate-spin text-slate-400" /> : <p className="mt-1 whitespace-pre-wrap text-slate-200">{x.a}</p>}
              </div>
            ))}
          </>
        ) : (
          <ul className="space-y-0.5">
            {ai.transcript.map((l, i) => (
              <li key={i}><button onClick={() => seek(l.s)} className={`flex w-full gap-2.5 rounded-lg px-2 py-1.5 text-left transition ${time >= l.s && time < l.e ? 'bg-brand-500/15 text-white' : 'text-slate-300 hover:bg-white/[0.05]'}`}><span className="shrink-0 pt-0.5 font-mono text-xs text-brand-300">{clock(l.s)}</span><span className="leading-relaxed">{l.text}</span></button></li>
            ))}
          </ul>
        )}
      </div>
      {ai.canAsk && (
        <form className="border-t border-white/[0.06] p-3" onSubmit={(e) => { e.preventDefault(); void ask(); }}>
          <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 px-2 py-1.5 focus-within:border-brand-400/60">
            <Sparkles className="h-4 w-4 shrink-0 text-brand-300" />
            <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={1000} placeholder="Ask anything about this video…" className="min-w-0 flex-1 bg-transparent px-1 py-1 text-sm text-white outline-none placeholder:text-slate-500" />
            <button type="submit" disabled={!q.trim()} aria-label="Ask" className="grid h-7 w-7 place-items-center rounded-lg bg-white text-black disabled:opacity-40"><ArrowUp className="h-4 w-4" /></button>
          </div>
        </form>
      )}
    </section>
  );
}
