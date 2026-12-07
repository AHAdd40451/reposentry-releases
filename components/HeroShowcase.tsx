'use client';
import { useEffect, useRef, useState } from 'react';
import { Bell, CalendarDays, Copy, Eye, FileCode2, FileText, FolderTree, GitBranch, KeyRound, Lock, LockKeyhole, Paperclip, Plus, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import {
  AiCheckCard, BoardMock, CallMock, ChatMock, Face, FinanceMock, MilestoneMock, NotesMock, ProtectionMock, SecurityMock, TABS, VideoMock,
} from '@/components/Mockups';
import { AiNotesMock } from '@/components/Trust';

type Slide = { tab: string; title: string; caption: string; body: React.ReactNode; side?: React.ReactNode };

/** A product's vault: paste anything and it's sorted, named and put in its folder; values stay hidden. */
function VaultMock() {
  const env = ['DATABASE_URL', 'STRIPE_SECRET_KEY', 'JWT_SECRET', 'REDIS_URL'];
  return (
    <div className="p-4">
      <ProductBar active="Vault" />
      <div className="mt-3 grid gap-3 sm:grid-cols-[200px_1fr]">
        <div className="space-y-2.5">
          <div className="rounded-xl border border-emerald-400/15 bg-emerald-500/[0.06] p-3">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/15"><ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /></span>
            <p className="mt-2 text-[12px] font-semibold text-white">Atlas App vault</p>
            <p className="mt-0.5 text-[10px] leading-snug text-slate-400">Encrypted on your computer. We store only what we can’t read.</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
            <p className="text-[10px] text-slate-500">Who can open · 3</p>
            {[['A', 'Ahad'], ['S', 'Sara'], ['B', 'Bilal']].map(([n, name]) => <p key={n} className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-200"><Face n={n} />{name}</p>)}
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
            <p className="font-mono text-[10px] text-slate-500">NEXT_PUBLIC_API_URL=https://api.atlas.app<br />NEXT_PUBLIC_STRIPE_KEY=pk_••••••</p>
            <div className="mt-2.5 flex items-center gap-2 border-t border-white/[0.06] pt-2.5 text-[10.5px]">
              <Sparkles className="h-3 w-3 text-violet-300" /><span className="text-slate-400">Found 1 item:</span>
              <span className="font-medium text-white">.env.local</span>
              <span className="flex items-center gap-1 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9.5px] text-sky-300"><FolderTree className="h-2.5 w-2.5" />frontend</span>
              <span className="ml-auto rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0b0e16]">Save encrypted</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-[11px]"><FileCode2 className="h-3.5 w-3.5 text-sky-300" /><span className="font-semibold text-white">.env.production</span>
              <span className="flex items-center gap-1 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9.5px] text-sky-300"><FolderTree className="h-2.5 w-2.5" />backend</span>
              <span className="text-slate-500">4 variables</span><span className="ml-auto flex gap-2 text-slate-500"><Eye className="h-3.5 w-3.5" /><Copy className="h-3.5 w-3.5" /></span></div>
            <div className="mt-2 space-y-1 rounded-lg bg-black/30 p-2.5 font-mono text-[10px] text-slate-400">
              {env.map((k) => <p key={k}>{k}=<span className="tracking-widest text-slate-600">••••••••••</span></p>)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[[KeyRound, 'Stripe live key', 'text-amber-300 bg-amber-500/15'], [UserRound, 'AWS console', 'text-violet-300 bg-violet-500/15'], [Lock, 'Contract.pdf', 'text-rose-300 bg-rose-500/15']].map(([I, t, c]) => {
              const Icon = I as typeof KeyRound;
              return (
                <div key={t as string} className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2 text-[10.5px]">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${c}`}><Icon className="h-3 w-3" /></span>
                  <span className="truncate text-slate-200">{t as string}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A project's name and its Overview / Board / Vault switch. */
function ProductBar({ active }: { active: 'Overview' | 'Vault' }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
      <span className="text-[17px] font-bold tracking-tight text-white">Atlas App</span>
      <span className="flex rounded-md bg-white/[0.06] p-0.5 text-[10px]">
        {['Overview', 'Board', 'Vault'].map((t) => (
          <span key={t} className={`flex items-center gap-1 rounded px-2 py-0.5 ${t === active ? 'bg-white/10 font-medium text-white' : 'text-slate-400'}`}>{t === 'Vault' && <LockKeyhole className="h-2.5 w-2.5" />}{t}</span>
        ))}
      </span>
      <span className="ml-auto flex -space-x-1.5"><Face n="A" /><Face n="S" /><Face n="B" /></span>
    </div>
  );
}

/** A project's own pages, like a Notion page: a card on the left, pages as tabs, files on the right. */
function ProductPageMock() {
  return (
    <div className="p-4">
      <ProductBar active="Overview" />
      <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr] lg:grid-cols-[180px_1fr_150px]">
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.02]">
          <div className="h-10 bg-gradient-to-r from-indigo-500/40 to-transparent" />
          <div className="-mt-5 px-3 pb-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-500 text-[13px] font-bold text-white">A</span>
            <p className="mt-1.5 text-[12px] font-semibold text-white">Atlas App</p>
            <p className="text-[9.5px] text-slate-500">Booking app for repair shops</p>
            <p className="mt-2.5 text-[9.5px] text-slate-500">Progress</p>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[58%] rounded-full bg-white/60" /></div>
            <p className="mt-2.5 flex items-center gap-1 text-[9.5px] text-slate-500"><CalendarDays className="h-2.5 w-2.5" />Started</p>
            <p className="text-[10.5px] text-slate-200">2 Dec 2026 · 3 months</p>
            <p className="mt-2 flex items-center gap-1 text-[9.5px] text-slate-500"><GitBranch className="h-2.5 w-2.5" />Repos</p>
            <p className="mt-0.5 inline-block rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9.5px] text-slate-300">acme/atlas-api</p>
            <p className="mt-2 text-[9.5px] text-slate-500">Contributors</p>
            <span className="mt-1 flex -space-x-1.5"><Face n="A" /><Face n="S" /><Face n="B" /><Face n="O" /></span>
          </div>
        </div>
        <div className="min-w-0">
          <div className="flex gap-1.5 overflow-hidden">
            {['Overview', 'Developer guide', 'Investor guide'].map((t, i) => (
              <span key={t} className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] ${i === 1 ? 'border-indigo-400/50 bg-indigo-500/20 text-white' : 'border-indigo-400/15 bg-indigo-500/[0.06] text-slate-400'}`}><span className="h-1 w-1 rounded-full bg-indigo-400" />{t}</span>
            ))}
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-dashed border-white/15 px-2.5 py-1 text-[10px] text-slate-500"><Plus className="h-2.5 w-2.5" />Page</span>
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/[0.07] px-2 py-1 text-[10px] text-slate-400">
            <span className="flex items-center gap-1 text-violet-300"><Sparkles className="h-3 w-3" />Write with AI</span>
            <span className="ml-auto flex items-center gap-1 text-emerald-300/80"><Lock className="h-2.5 w-2.5" />Saved · encrypted</span>
          </div>
          <p className="mt-3 text-[13px] font-semibold text-white">Run it locally</p>
          <div className="mt-1.5 rounded-lg bg-black/40 p-2.5 font-mono text-[10px] leading-relaxed text-slate-300">git clone acme/atlas-api<br />npm install && npm run dev</div>
          <p className="mt-3 text-[13px] font-semibold text-white">Tech stack</p>
          <div className="mt-1.5 grid grid-cols-2 overflow-hidden rounded-lg border border-white/[0.07] text-[10px]">
            {[['API', 'NestJS · Postgres'], ['App', 'Next.js'], ['Keys', 'In the Vault']].flatMap(([a, b]) => [
              <span key={`${a}-k`} className="border-b border-white/[0.06] px-2.5 py-1.5 text-slate-400">{a}</span>,
              <span key={`${a}-v`} className="border-b border-l border-white/[0.06] px-2.5 py-1.5 text-slate-200">{b}</span>,
            ])}
          </div>
        </div>
        <div className="hidden rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5 lg:block">
          <p className="flex items-center gap-1 text-[10.5px] font-semibold text-white"><Paperclip className="h-3 w-3" />Files</p>
          {[['Pitch deck.pdf', 'PDF · 2.1 MB', 'text-rose-300'], ['Logo.svg', 'SVG · 8 KB', 'text-sky-300'], ['Brand kit.zip', 'ZIP · 14 MB', 'text-amber-300']].map(([n, m, c]) => (
            <div key={n} className="mt-2 flex items-center gap-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/[0.07] bg-white/[0.03]"><FileText className={`h-3.5 w-3.5 ${c}`} /></span>
              <span className="min-w-0"><span className="block truncate text-[10px] text-slate-200">{n}</span><span className="block text-[9px] text-slate-500">{m}</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function E2eChip({ text }: { text: string }) {
  return (
    <div className="w-60 rounded-xl border border-emerald-400/20 bg-[#0f1a17] p-3.5 shadow-2xl">
      <div className="flex items-center gap-2 text-[11px] font-semibold text-white"><Lock className="h-3.5 w-3.5 text-emerald-300" />End-to-end encrypted</div>
      <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-400">{text}</p>
      <p className="mt-2 truncate font-mono text-[9.5px] text-emerald-300/70">e1:QdV/699Zl/ySobXevQFuzPM8kF…</p>
    </div>
  );
}

const SLIDES: Slide[] = [
  { tab: 'board', title: 'Board', caption: 'Tickets the AI checks against real code', body: <BoardMock />, side: <AiCheckCard /> },
  { tab: 'board', title: 'Overview', caption: 'Each project’s pages, guides and files, like a Notion page', body: <ProductPageMock /> },
  { tab: 'chat', title: 'Chat', caption: 'Team and client chat, encrypted end to end', body: <ChatMock />, side: <E2eChip text="Only the people in this chat can read it. Not us, not anyone who breaks into a server." /> },
  { tab: 'meetings', title: 'Calls', caption: 'Calls with AI notes, decisions and action items', body: <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1.1fr]"><CallMock className="w-full" /><div className="rounded-2xl border border-white/[0.07] bg-white/[0.02]"><AiNotesMock /></div></div> },
  { tab: 'board', title: 'Vault', caption: 'Paste a .env or a key: sorted, named and locked', body: <VaultMock /> },
  { tab: 'milestones', title: 'Milestones', caption: 'Milestones and payments your clients follow', body: <MilestoneMock /> },
  { tab: 'videos', title: 'Videos', caption: 'Screen recordings with a transcript and summary', body: <VideoMock /> },
  { tab: 'notes', title: 'Notes', caption: 'Notes only you can read', body: <NotesMock /> },
  { tab: 'security', title: 'Security', caption: 'Malicious repos stopped before they run', body: <SecurityMock />, side: <ProtectionMock /> },
  { tab: 'finance', title: 'Finance', caption: 'Invoices and what every project earns', body: <FinanceMock /> },
];
const STEP = 4800;

/**
 * The hero's picture of the app: it walks through the main parts by itself. Each one is the top card of a deck: the
 * next comes up from the stack behind it while the last slides away. Tabs and dots pick one; hovering pauses.
 */
export function HeroShowcase() {
  const [at, setAt] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = (i: number) => {
    if (i === at) return;
    setPrev(at);
    setAt(i);
    setTick((t) => t + 1);
  };
  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => go((at + 1) % SLIDES.length), STEP);
    return () => clearTimeout(timer.current);
  }, [at, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), 750);
    return () => clearTimeout(t);
  }, [prev, tick]);
  // Someone who asked for less motion sees the parts change without the movement.
  const [still, setStill] = useState(false);
  useEffect(() => { setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);

  const next = () => go((at + 1) % SLIDES.length);
  const back = () => go((at - 1 + SLIDES.length) % SLIDES.length);

  // Swipe the picture (finger or mouse) or scroll sideways on a trackpad to move between the parts.
  const drag = useRef<{ x: number; y: number } | null>(null);
  const wheel = useRef({ sum: 0, until: 0 });
  const onPointerDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) (dx < 0 ? next : back)();
  };
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const w = wheel.current;
    const now = Date.now();
    if (now < w.until) return;
    w.sum += e.deltaX;
    if (Math.abs(w.sum) > 60) { (w.sum > 0 ? next : back)(); w.sum = 0; w.until = now + 700; }
  };

  // Seen from above: wide at the top and narrower at the bottom, settling flatter as it scrolls up the page.
  const box = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState(10);
  useEffect(() => {
    if (still) { setTilt(0); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      // 1 while its top is low on the screen, 0 once it's near the top.
      const k = Math.min(1, Math.max(0, (r.top - window.innerHeight * 0.1) / (window.innerHeight * 0.6)));
      setTilt(Math.round(10 * k * 10) / 10);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [still]);

  const s = SLIDES[at];
  return (
    <div ref={box} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} style={{ perspective: '1800px' }}>
      <div className="relative" style={{ transform: tilt > 0.2 ? `rotateX(${-tilt}deg)` : 'none', transformOrigin: '50% 0%', transition: 'transform 120ms linear' }}>
      {/* The deck: the next parts waiting behind the window, nudged up each time one is dealt. Click one to bring it up. */}
      <div className="relative">
        <button type="button" key={`d2-${tick}`} onClick={() => go((at + 2) % SLIDES.length)} aria-label={`Show ${SLIDES[(at + 2) % SLIDES.length].title}`} title={SLIDES[(at + 2) % SLIDES.length].title}
          className="absolute inset-x-12 -top-6 h-24 cursor-pointer rounded-2xl border border-white/[0.06] bg-[#0b0e16]/60 transition-transform duration-300 animate-deck2 hover:-translate-y-1.5 hover:border-white/20" />
        <button type="button" key={`d1-${tick}`} onClick={next} aria-label={`Show ${SLIDES[(at + 1) % SLIDES.length].title}`} title={SLIDES[(at + 1) % SLIDES.length].title}
          className="absolute inset-x-6 -top-3 h-24 cursor-pointer rounded-2xl border border-white/[0.08] bg-[#0b0e16]/80 transition-transform duration-300 animate-deck1 hover:-translate-y-1.5 hover:border-white/25" />

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e16] shadow-[0_40px_120px_-30px_rgba(79,70,229,.45),inset_0_1px_0_rgba(255,255,255,.06)]">
          <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="flex-1 text-center text-[11px] font-medium text-slate-500">RepoSentry</span>
            <span className="w-12" />
          </div>
          {/* Top bar and tabs, the open one following along. */}
          <div className="border-b border-white/[0.06] px-4 pb-3 pt-3">
            <div className="flex items-center gap-2.5">
              <img src="/brand/reposentry-icon.svg" alt="" className="h-7 w-7 rounded-lg ring-1 ring-white/10" />
              <span className="leading-tight"><span className="block text-[12px] font-semibold text-white">RepoSentry</span><span className="block text-[10px] text-slate-500">Acme Studio</span></span>
              <span key={`cap-${at}`} className="ml-4 hidden animate-line truncate text-[11px] text-slate-400 md:block">{s.caption}</span>
              <span className="ml-auto grid h-7 w-7 place-items-center rounded-full border border-white/10 text-slate-400"><Bell className="h-3.5 w-3.5" /></span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 py-0.5 pl-0.5 pr-2.5 text-[10px] text-slate-300"><Face n="A" />Acme admin</span>
            </div>
            <div className="mt-3 flex justify-center">
              <div className="flex gap-0.5 overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5">
                {TABS.map((t) => {
                  const on = t.id === s.tab;
                  const target = SLIDES.findIndex((x) => x.tab === t.id);
                  return (
                    <button key={t.id} type="button" onClick={() => target >= 0 && go(target)} disabled={target < 0}
                      className={`relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] transition-all duration-500 ${on ? 'bg-white font-semibold text-[#0b0e16] shadow-[0_0_20px_rgba(255,255,255,.25)]' : 'text-slate-400 enabled:hover:text-white'}`}>
                      <t.icon className="h-3 w-3" />{t.label}
                      {t.id === 'security' && <span className="rounded-full bg-rose-500 px-1 text-[8.5px] font-semibold leading-[13px] text-white">2</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* The cards: the open one on top, the last one sliding off, the rest waiting below. */}
          <div className="relative h-[470px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing sm:h-[440px]"
            onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { drag.current = null; }} onWheel={onWheel}
            onDragStart={(e) => e.preventDefault()}>
            {SLIDES.map((x, i) => {
              const state = i === at ? 'in' : i === prev ? 'out' : 'wait';
              return (
                <div key={x.title} aria-hidden={state !== 'in'}
                  className={`absolute inset-0 ${still ? 'transition-opacity duration-300' : 'transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]'} ${
                    state === 'in' ? 'z-20 translate-y-0 scale-100 opacity-100 blur-0'
                      : state === 'out' ? 'z-30 -translate-y-3 translate-x-[-6%] -rotate-[1.5deg] scale-[0.97] opacity-0 blur-[2px]'
                        : 'pointer-events-none z-10 translate-y-10 scale-[0.95] opacity-0'}`}>
                  {x.body}
                </div>
              );
            })}
          </div>

          {/* Where we are, and how long until the next one. */}
          <div className="flex items-center justify-center border-t border-white/[0.06] py-1">
            {SLIDES.map((x, i) => (
              // A big target around a small dot.
              <button key={x.title} type="button" onClick={() => go(i)} aria-label={x.title} title={x.title} className="group grid h-7 place-items-center px-1">
                <span className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${i === at ? 'w-10 bg-white/15' : 'w-1.5 bg-white/20 group-hover:w-3 group-hover:bg-white/50'}`}>
                  {i === at && <span key={`p-${tick}-${paused}`} className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ animation: paused ? 'none' : `rs-progress ${STEP}ms linear forwards`, width: paused ? '100%' : undefined }} />}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* The card floating beside it changes with the part. */}
        <div className="absolute -right-16 top-28 z-40 hidden xl:block">
          {SLIDES.map((x, i) => x.side && (
            <div key={x.title} className={`absolute right-0 top-0 transition-all duration-700 ${i === at ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'}`}>
              <div className="animate-float">{x.side}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
