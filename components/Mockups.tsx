import {
  Activity, AlertTriangle, Bell, Bot, CalendarClock, Check, ChevronRight, FileText, KanbanSquare, KeyRound, Lock,
  MessagesSquare, Mic, Milestone, MonitorUp, NotebookPen, PackageX, Paperclip, PhoneOff, Pin, Plus, ScanSearch, Search, Send,
  ShieldAlert, ShieldCheck, Smile, Sparkles, Upload, Undo2, Video, Users, Landmark, Clapperboard, Crown, Scissors, Play, Download, Eye, Circle,
} from 'lucide-react';

/* Pictures of the app, drawn with the same layout as the real thing so they stay sharp at any size. */

const AVATAR: Record<string, string> = {
  A: 'bg-rose-500/80', B: 'bg-sky-500/80', S: 'bg-emerald-500/80', O: 'bg-amber-500/80', N: 'bg-violet-500/80', M: 'bg-teal-500/80',
};
export function Face({ n, size = 'h-5 w-5 text-[9px]' }: { n: string; size?: string }) {
  return <span className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ${size} ${AVATAR[n[0]] ?? 'bg-slate-500/80'}`}>{n[0]}</span>;
}

/** A desktop window: the frame every picture sits in. */
export function AppWindow({ children, title = 'RepoSentry', className = '' }: { children: React.ReactNode; title?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e16]/95 shadow-[0_40px_120px_-30px_rgba(79,70,229,.45),inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl ${className}`}>
      <div className="flex h-9 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center text-[11px] font-medium text-slate-500">{title}</span>
        <span className="w-12" />
      </div>
      {children}
    </div>
  );
}

export const TABS = [
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'people', label: 'People', icon: Users },
  { id: 'finance', label: 'Finance', icon: Landmark },
  { id: 'board', label: 'Board', icon: KanbanSquare },
  { id: 'milestones', label: 'Milestones', icon: Milestone },
  { id: 'chat', label: 'Chat', icon: MessagesSquare },
  { id: 'meetings', label: 'Meetings', icon: CalendarClock },
  { id: 'videos', label: 'Videos', icon: Clapperboard },
  { id: 'notes', label: 'Notes', icon: NotebookPen },
  { id: 'security', label: 'Security', icon: ShieldCheck },
];

/** The app's top bar and centred tabs. */
export function AppHeader({ active }: { active: string }) {
  return (
    <div className="border-b border-white/[0.06] px-4 pb-3 pt-3">
      <div className="flex items-center gap-2.5">
        <img src="/brand/reposentry-icon.svg" alt="" className="h-7 w-7 rounded-lg ring-1 ring-white/10" />
        <span className="leading-tight"><span className="block text-[12px] font-semibold text-white">RepoSentry</span><span className="block text-[10px] text-slate-500">Acme Studio</span></span>
        <span className="ml-auto grid h-7 w-7 place-items-center rounded-full border border-white/10 text-slate-400"><Bell className="h-3.5 w-3.5" /></span>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 py-0.5 pl-0.5 pr-2.5 text-[10px] text-slate-300"><Face n="A" />Acme admin</span>
      </div>
      <div className="mt-3 flex justify-center">
        <div className="flex gap-0.5 overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5">
          {TABS.map((t) => (
            <span key={t.id} className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] ${t.id === active ? 'bg-white font-semibold text-[#0b0e16]' : 'text-slate-400'}`}>
              <t.icon className="h-3 w-3" />{t.label}
              {t.id === 'security' && <span className="rounded-full bg-rose-500 px-1 text-[8.5px] font-semibold leading-[13px] text-white">2</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Board ---------- */

const COLS = [
  { name: 'To do', dot: 'bg-slate-400', bg: 'bg-white/[0.025]', cards: [
    { t: 'Pricing page with seat calculator', who: 'O', tag: 'Design' },
    { t: 'Invite emails for new clients', who: 'S', tag: 'Feature' },
    { t: 'Dark mode for settings', who: 'N', tag: 'Improvement' },
  ] },
  { name: 'In progress', dot: 'bg-sky-400', bg: 'bg-sky-500/[0.05]', cards: [
    { t: 'Export video as MP4', who: 'B', tag: 'Feature', ai: 64 },
    { t: 'Timeline zoom with pinch', who: 'A', tag: 'Feature', ai: 35 },
  ] },
  { name: 'In review', dot: 'bg-amber-400', bg: 'bg-amber-500/[0.05]', cards: [
    { t: 'Login with magic link', who: 'S', tag: 'Feature', ai: 92 },
    { t: 'Fix crash on empty project', who: 'M', tag: 'Bug', ai: 100 },
  ] },
  { name: 'Done', dot: 'bg-emerald-400', bg: 'bg-emerald-500/[0.05]', cards: [
    { t: 'Onboarding checklist', who: 'O', tag: 'Feature', ai: 100 },
  ] },
];

export function BoardMock({ columns = 4 }: { columns?: number }) {
  return (
    <div className="p-4">
      <div className="flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
        <span className="text-[17px] font-bold tracking-tight text-white">Atlas App</span>
        <span className="flex rounded-md bg-white/[0.06] p-0.5 text-[10px]"><span className="rounded px-2 py-0.5 text-slate-400">Overview</span><span className="rounded bg-white/10 px-2 py-0.5 font-medium text-white">Board</span></span>
        <span className="ml-auto flex items-center gap-1.5 text-slate-500"><Search className="h-3.5 w-3.5" /><MessagesSquare className="h-3.5 w-3.5" /></span>
        <span className="flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-[10.5px] font-semibold text-white"><Plus className="h-3 w-3" />New</span>
      </div>
      <div className={`mt-3 grid grid-cols-2 gap-2.5 ${columns === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
        {COLS.slice(0, columns).map((c, i) => (
          <div key={c.name} className={`rounded-xl p-1.5 ${c.bg} ${i >= 2 ? 'hidden sm:block' : ''}`}>
            <div className="flex items-center gap-1.5 px-1 py-1.5 text-[10.5px] font-medium text-slate-300">
              <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />{c.name}<span className="text-slate-500">{c.cards.length}</span>
            </div>
            <div className="space-y-1.5">
              {c.cards.map((k) => (
                <div key={k.t} className="rounded-lg border border-white/[0.06] bg-white/[0.04] p-2.5">
                  <p className="text-[11px] font-medium leading-snug text-slate-100">{k.t}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="rounded bg-white/[0.06] px-1.5 py-px text-[9px] text-slate-400">{k.tag}</span>
                    {'ai' in k && k.ai !== undefined && (
                      <span className={`flex items-center gap-0.5 rounded px-1.5 py-px text-[9px] ${k.ai >= 90 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-sky-500/15 text-sky-300'}`}><Bot className="h-2.5 w-2.5" />{k.ai}%</span>
                    )}
                    <span className="ml-auto"><Face n={k.who} size="h-4 w-4 text-[8px]" /></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The AI's check of one ticket against the person's pushes. */
export function AiCheckCard({ className = '' }: { className?: string }) {
  return (
    <div className={`w-64 rounded-xl border border-white/10 bg-[#121624]/90 p-3.5 shadow-2xl backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-2 text-[11px]">
        <Bot className="h-3.5 w-3.5 text-slate-400" /><span className="font-semibold text-white">Looks done</span><span className="ml-auto font-semibold text-white">92%</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[92%] rounded-full bg-emerald-400" /></div>
      <p className="mt-2 text-[10.5px] leading-relaxed text-slate-400">The magic-link login, its email and the tests are in Sara’s last 3 pushes.</p>
      <p className="mt-1.5 truncate font-mono text-[9.5px] text-slate-500">auth/magic-link.ts · emails/login.tsx</p>
    </div>
  );
}

/** "Write with AI": notes and a screenshot become tickets. */
export function AiWriteCard({ className = '' }: { className?: string }) {
  return (
    <div className={`w-72 rounded-xl border border-white/10 bg-[#121624]/90 p-3.5 shadow-2xl backdrop-blur-xl ${className}`}>
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white"><Sparkles className="h-3.5 w-3.5 text-indigo-300" />Write with AI</p>
      <p className="mt-2 rounded-lg bg-white/[0.04] p-2 text-[10.5px] leading-relaxed text-slate-300">checkout breaks on safari, Omar can fix today. also we need dark mode in settings</p>
      <div className="mt-2 flex gap-1.5">
        <span className="h-9 w-14 rounded-md bg-gradient-to-br from-slate-600/60 to-slate-800/60 ring-1 ring-white/10" />
        <span className="text-[9.5px] leading-tight text-slate-500">screenshot.png<br />read by the AI</span>
      </div>
      <div className="mt-2.5 space-y-1">
        {[['Fix checkout on Safari', 'Bug · High · Omar'], ['Dark mode in settings', 'Improvement · Medium']].map(([t, m]) => (
          <div key={t} className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1.5">
            <Check className="h-3 w-3 text-emerald-400" /><span className="text-[10.5px] text-slate-100">{t}</span><span className="ml-auto text-[9px] text-slate-500">{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Overview and phases ---------- */

const PHASES = ['Planning', 'Design', 'Development', 'Testing', 'Final wrap-up'];
export function OverviewMock() {
  const at = 2;
  return (
    <div className="space-y-3 p-4">
      <div className="rounded-xl border border-white/[0.07] p-4">
        <p className="text-[10px] text-slate-500">Current phase</p>
        <p className="mt-0.5 flex items-baseline gap-2"><span className="text-[18px] font-semibold text-white">Development</span><span className="text-[10.5px] text-slate-500">Step 3 of 5 · since 2 Dec</span></p>
        <ol className="mt-4 flex">
          {PHASES.map((p, i) => (
            <li key={p} className="relative flex flex-1 flex-col items-center">
              {i > 0 && <span className={`absolute right-1/2 top-2.5 h-px w-full ${i <= at ? 'bg-white/50' : 'bg-white/10'}`} />}
              <span className={`relative grid h-5 w-5 place-items-center rounded-full text-[9px] font-semibold ${i === at ? 'bg-sky-500 text-white ring-4 ring-sky-500/20' : i < at ? 'bg-white text-[#0b0e16]' : 'border border-white/15 bg-[#0b0e16] text-slate-500'}`}>
                {i < at ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className={`mt-1.5 text-[9.5px] ${i === at ? 'font-semibold text-white' : 'text-slate-500'}`}>{p}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <p className="text-[10.5px] text-slate-400"><span className="font-semibold text-white">Progress</span> · 18 of 31 done · 58%</p>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[58%] rounded-full bg-white/60" /></div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5">
          {[['To do', '6'], ['In progress', '4'], ['In review', '3'], ['Overdue', '1']].map(([l, v]) => (
            <div key={l} className="rounded-lg border border-white/[0.07] px-2.5 py-2">
              <p className="text-[9px] text-slate-500">{l}</p><p className={`text-[15px] font-semibold ${l === 'Overdue' ? 'text-rose-400' : 'text-white'}`}>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Chat and calls ---------- */

export function ChatMock() {
  const chats = [['# atlas-app', 'Bilal: pushed the export fix', true], ['Sara', 'sounds good 👍', false], ['Design team', 'Omar: new mockups are up', false], ['Northwind (client)', 'You: phase 2 starts Monday', false]] as const;
  return (
    <div className="grid grid-cols-[150px_1fr]">
      <div className="space-y-0.5 border-r border-white/[0.06] p-2">
        {chats.map(([n, last, on]) => (
          <div key={n} className={`rounded-lg px-2 py-1.5 ${on ? 'bg-white/[0.06]' : ''}`}>
            <p className="truncate text-[10.5px] font-medium text-slate-100">{n}</p>
            <p className="truncate text-[9.5px] text-slate-500">{last}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col p-3">
        <p className="text-[11px] font-semibold text-white"># atlas-app</p>
        <div className="mt-2 flex-1 space-y-2">
          <Bubble who="B" name="Bilal" text="Pushed the MP4 export fix, the AI check is at 64% now." />
          <div className="flex gap-2">
            <Face n="S" />
            <div>
              <p className="text-[9.5px] text-slate-500"><span className="font-medium text-slate-300">Sara</span> 10:42</p>
              <div className="mt-0.5 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1.5">
                <FileText className="h-3.5 w-3.5 text-slate-400" /><span className="text-[10.5px] text-slate-200">export-spec.pdf</span><span className="text-[9px] text-slate-500">240 KB</span>
              </div>
              <span className="mt-1 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-1.5 text-[9.5px]">👍 2</span>
            </div>
          </div>
          <div className="ml-auto max-w-[80%] rounded-xl rounded-br-sm bg-indigo-500/90 px-2.5 py-1.5 text-[10.5px] text-white">Great. Let’s ship it in tomorrow’s build.</div>
        </div>
        <div className="mt-2 rounded-lg border border-amber-400/25 bg-amber-400/[0.07] px-2.5 py-1.5 text-[9.5px] text-amber-200">
          <KeyRound className="mr-1 inline h-3 w-3" />This message has what looks like an API key. <span className="font-semibold underline">Hide it</span> before sending?
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-slate-500">
          <Paperclip className="h-3.5 w-3.5" /><Smile className="h-3.5 w-3.5" /><span className="flex-1 text-[10.5px]">Write a message…</span><Send className="h-3.5 w-3.5 text-slate-300" />
        </div>
      </div>
    </div>
  );
}
function Bubble({ who, name, text }: { who: string; name: string; text: string }) {
  return (
    <div className="flex gap-2">
      <Face n={who} />
      <div><p className="text-[9.5px] text-slate-500"><span className="font-medium text-slate-300">{name}</span> 10:41</p><p className="mt-0.5 rounded-xl rounded-tl-sm bg-white/[0.06] px-2.5 py-1.5 text-[10.5px] text-slate-200">{text}</p></div>
    </div>
  );
}

export function CallMock({ className = 'w-80' }: { className?: string }) {
  const people = [['Sara', 'from-emerald-500/40 to-teal-700/40'], ['Bilal', 'from-sky-500/40 to-indigo-700/40'], ['Omar', 'from-amber-500/40 to-rose-700/40'], ['Ayesha', 'from-violet-500/40 to-fuchsia-700/40']];
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12]/95 shadow-2xl backdrop-blur-xl ${className}`}>
      <div className="flex items-center gap-2 px-3 py-2 text-[10.5px] text-white"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /><span className="font-medium">Daily standup</span><span className="ml-auto text-slate-500">12:04</span></div>
      <div className="grid grid-cols-2 gap-1 px-1">
        {people.map(([n, g]) => (
          <div key={n} className={`relative grid aspect-video place-items-center rounded-lg bg-gradient-to-br ${g}`}>
            <Face n={n} size="h-8 w-8 text-[12px]" />
            <span className="absolute bottom-1 left-1.5 text-[9px] text-white/80">{n}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5 py-2.5">
        {[Mic, Video, MonitorUp, MessagesSquare].map((I, k) => <span key={k} className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white"><I className="h-3.5 w-3.5" /></span>)}
        <span className="grid h-7 w-9 place-items-center rounded-full bg-rose-600 text-white"><PhoneOff className="h-3.5 w-3.5" /></span>
      </div>
    </div>
  );
}

/* ---------- Clients and milestones ---------- */

export function MilestoneMock() {
  const ms = [
    { t: 'Discovery and wireframes', p: '$2,000', s: 'Completed', c: 'bg-emerald-500/15 text-emerald-300' },
    { t: 'Design system and screens', p: '$3,500', s: 'Completed', c: 'bg-emerald-500/15 text-emerald-300' },
    { t: 'Checkout and payments', p: '$3,000', s: 'In review', c: 'bg-amber-500/15 text-amber-300', open: true },
    { t: 'Launch and handover', p: '$3,500', s: 'Active', c: 'bg-white/[0.07] text-slate-300' },
  ];
  return (
    <div className="p-4">
      <p className="text-[10px] text-slate-500">Client · Northwind Foods</p>
      <p className="text-[17px] font-bold tracking-tight text-white">Atlas App</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[['Project price', '$12,000'], ['In review', '$3,000'], ['Paid', '$5,500']].map(([l, v]) => (
          <div key={l} className="rounded-lg border border-white/[0.07] px-2.5 py-2"><p className="text-[9px] text-slate-500">{l}</p><p className="text-[14px] font-semibold text-white">{v}</p></div>
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {ms.map((m, i) => (
          <div key={m.t} className={`rounded-lg border px-3 py-2 ${m.open ? 'border-amber-400/25 bg-amber-400/[0.04]' : 'border-white/[0.06] bg-white/[0.02]'}`}>
            <div className="flex items-center gap-2">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-white/10 text-[8.5px] text-slate-300">{i + 1}</span>
              <span className="text-[11px] font-medium text-slate-100">{m.t}</span>
              <span className="ml-auto text-[10.5px] font-semibold text-white">{m.p}</span>
              <span className={`rounded-full px-1.5 py-px text-[9px] ${m.c}`}>{m.s}</span>
            </div>
            {m.open && (
              <div className="mt-2 flex items-center gap-2 border-t border-white/[0.06] pt-2">
                <span className="text-[9.5px] text-slate-400">Submitted by Acme · waiting for Northwind</span>
                <span className="ml-auto rounded-md bg-white px-2 py-0.5 text-[9.5px] font-semibold text-[#0b0e16]">Approve</span>
                <span className="rounded-md border border-white/15 px-2 py-0.5 text-[9.5px] text-slate-200">Ask for changes</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Security ---------- */

export function SecurityMock() {
  const alerts = [
    { i: Upload, t: 'Push blocked', w: 'Bilal in atlas/api', c: 'text-rose-300 bg-rose-500/15', when: '12m', unread: true },
    { i: ShieldAlert, t: 'Malicious code found', w: 'Omar in job-test-repo', c: 'text-rose-300 bg-rose-500/15', when: '1h', unread: true },
    { i: Undo2, t: 'Malware push undone', w: 'RepoSentry restored atlas/web', c: 'text-emerald-300 bg-emerald-500/15', when: '3h' },
  ];
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center gap-2 rounded-lg bg-rose-500/[0.08] px-3 py-2 text-[11px]"><ShieldAlert className="h-3.5 w-3.5 text-rose-400" /><span className="font-medium text-white">2 things need a look</span></div>
      <div className="flex justify-center"><div className="flex gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5 text-[10px]">
        {['Alerts', 'Protection', 'Repos', 'Programs'].map((t, i) => <span key={t} className={`rounded-full px-2.5 py-0.5 ${i === 0 ? 'bg-white font-semibold text-[#0b0e16]' : 'text-slate-400'}`}>{t}</span>)}
      </div></div>
      <div className="divide-y divide-white/[0.05] rounded-lg border border-white/[0.07]">
        {alerts.map((a) => (
          <div key={a.t} className={`flex items-center gap-2 px-3 py-2 ${a.unread ? 'bg-rose-500/[0.04]' : ''}`}>
            <span className={`grid h-5 w-5 place-items-center rounded-md ${a.c}`}><a.i className="h-3 w-3" /></span>
            <span className="text-[10.5px] font-medium text-slate-100">{a.t}</span><span className="truncate text-[10px] text-slate-500">{a.w}</span>
            {a.unread && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-rose-400" />}<span className={`${a.unread ? '' : 'ml-auto'} text-[9.5px] text-slate-500`}>{a.when}</span>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-white/[0.07] p-3">
        <div className="flex items-center gap-2">
          <span className="text-[10.5px] font-medium text-slate-100">node</span><span className="text-[9.5px] text-slate-500">~/.npm/.cache/main.js</span>
          <span className="ml-auto flex items-center gap-1 rounded-md border border-white/10 px-1.5 py-0.5 text-[9.5px] text-slate-300"><Sparkles className="h-2.5 w-2.5" />Check with AI</span>
          <span className="rounded-md bg-rose-600 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">Stop</span>
        </div>
        <div className="mt-2 flex gap-2 rounded-md bg-white/[0.03] p-2">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-rose-500/15 text-rose-300"><ShieldAlert className="h-3 w-3" /></span>
          <p className="text-[10px] leading-relaxed text-slate-300"><span className="font-semibold text-white">Dangerous.</span> A script hidden in npm’s cache, where malware from fake job tests hides. Stop it and clear the cache.</p>
        </div>
      </div>
    </div>
  );
}

/** The four protections, each on or off. */
export function ProtectionMock({ className = '' }: { className?: string }) {
  const rows = [[ScanSearch, 'New code is checked', true], [PackageX, 'Install scripts blocked', true], [KeyRound, 'Secrets stay out of git', true], [Upload, 'Bad pushes are stopped', true]] as const;
  return (
    <div className={`w-64 space-y-1.5 rounded-xl border border-white/10 bg-[#121624]/90 p-3 shadow-2xl backdrop-blur-xl ${className}`}>
      {rows.map(([I, t, on]) => (
        <div key={t} className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5">
          <I className="h-3.5 w-3.5 text-emerald-300" /><span className="text-[10.5px] text-slate-100">{t}</span><span className="ml-auto text-[9.5px] font-semibold text-emerald-300">{on ? 'On' : 'Off'}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Notes ---------- */

export function NotesMock() {
  return (
    <div className="grid grid-cols-[130px_1fr]">
      <div className="space-y-1 border-r border-white/[0.06] p-2">
        {[['Release checklist', true, false], ['Client call notes', false, false], ['Server passwords', false, true], ['Ideas', false, false]].map(([t, on, lock]) => (
          <div key={t as string} className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] ${on ? 'bg-amber-400/15 text-white' : 'text-slate-400'}`}>
            {on ? <Pin className="h-3 w-3 text-amber-300" /> : lock ? <Lock className="h-3 w-3" /> : <NotebookPen className="h-3 w-3" />}{t as string}
          </div>
        ))}
      </div>
      <div className="p-3">
        <p className="text-[13px] font-semibold text-white">Release checklist</p>
        <ul className="mt-2 space-y-1.5 text-[10.5px]">
          {[['Bump version to 2.4', true], ['Run the AI check on open tickets', true], ['Send the build to Northwind', false], ['Write the release notes', false]].map(([t, d]) => (
            <li key={t as string} className="flex items-center gap-2">
              <span className={`grid h-3.5 w-3.5 place-items-center rounded ${d ? 'bg-amber-400 text-[#0b0e16]' : 'border border-white/25'}`}>{d && <Check className="h-2.5 w-2.5" />}</span>
              <span className={d ? 'text-slate-500 line-through' : 'text-slate-200'}>{t as string}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A thin repo row, for the "every clone checked" picture. */
export function CloneCheck({ className = '' }: { className?: string }) {
  return (
    <div className={`w-72 rounded-xl border border-rose-400/25 bg-[#1a1016]/90 p-3.5 shadow-2xl backdrop-blur-xl ${className}`}>
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white"><AlertTriangle className="h-3.5 w-3.5 text-rose-400" />Dangerous repo stopped</p>
      <p className="mt-1.5 font-mono text-[9.5px] text-slate-400">git clone github.com/hiring-test/take-home</p>
      <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-300">postinstall downloads and runs a hidden script that reads your saved passwords.</p>
      <div className="mt-2.5 flex gap-1.5">
        <span className="rounded-md bg-white px-2 py-0.5 text-[9.5px] font-semibold text-[#0b0e16]">Clean it up</span>
        <span className="flex items-center gap-0.5 rounded-md border border-white/15 px-2 py-0.5 text-[9.5px] text-slate-200">See what it does<ChevronRight className="h-2.5 w-2.5" /></span>
      </div>
    </div>
  );
}


/* ---------- Videos ---------- */

/** A recorded video playing: the screen, the camera bubble, comments pinned to moments, and the trim bar. */
export function VideoMock() {
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-[1fr_150px]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500/30 via-[#111827] to-sky-500/20 ring-1 ring-white/10">
          <div className="absolute inset-x-4 top-4 space-y-1.5">
            <div className="h-2 w-2/3 rounded bg-white/25" /><div className="h-2 w-1/2 rounded bg-white/15" /><div className="h-16 rounded-lg bg-white/[0.06]" />
          </div>
          <span className="absolute bottom-10 left-3 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-amber-300 text-[13px] font-bold text-white ring-2 ring-white/40">A</span>
          <span className="absolute right-6 top-8 text-lg">🔥</span>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6">
            <div className="relative h-1 rounded-full bg-white/25"><div className="h-full w-[42%] rounded-full bg-sky-400" /><span className="absolute left-[30%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-300" /><span className="absolute left-[64%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-300" /></div>
            <div className="mt-1.5 flex items-center gap-2 text-white"><Play className="h-3 w-3 fill-current" /><span className="font-mono text-[9px] text-white/80">1:12 / 2:48</span><span className="ml-auto text-[9px]">1.5×</span></div>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex h-6 flex-1 overflow-hidden rounded-md ring-1 ring-amber-400/70"><span className="w-[38%] bg-sky-500/35" /><span className="w-[14%] bg-[repeating-linear-gradient(45deg,rgba(239,68,68,.45)_0,rgba(239,68,68,.45)_4px,transparent_4px,transparent_8px)]" /><span className="flex-1 bg-sky-500/35" /></span>
          <span className="inline-flex items-center gap-1 rounded-md border border-white/15 px-1.5 py-1 text-[9px] text-slate-200"><Scissors className="h-2.5 w-2.5" />Trim</span>
        </div>
      </div>
      <div className="space-y-1.5">
        <p className="flex items-center gap-1 text-[10px] font-semibold text-white"><MessagesSquare className="h-3 w-3" />Comments</p>
        {[['Sam', '0:52', 'Can we make this button bigger?'], ['Nora', '1:47', 'Love the new flow 👏']].map(([n, t, c]) => (
          <div key={t} className="rounded-lg bg-white/[0.04] px-2 py-1.5 text-[9.5px] text-slate-300"><span className="font-semibold text-white">{n}</span> <span className="rounded bg-sky-500/20 px-1 font-mono text-[8.5px] text-sky-200">{t}</span><p className="mt-0.5 leading-snug">{c}</p></div>
        ))}
        <div className="flex items-center gap-1 text-[9px] text-slate-500"><Eye className="h-3 w-3" />24 views</div>
      </div>
    </div>
  );
}

/* ---------- Finance ---------- */

/** Revenue at a glance and an invoice written from one sentence. */
export function FinanceMock() {
  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-1.5">
        {[['Revenue', '$18,400', 'from-emerald-500/20 border-emerald-500/25'], ['Waiting', '$3,200', 'from-amber-500/20 border-amber-500/25'], ['Overdue', '$450', 'from-rose-500/20 border-rose-500/25']].map(([l, v, c]) => (
          <div key={l} className={`rounded-xl border bg-gradient-to-br to-transparent px-2.5 py-2 ${c}`}><p className="text-[9px] text-slate-400">{l}</p><p className="text-[15px] font-semibold text-white">{v}</p></div>
        ))}
      </div>
      <div className="mt-3 flex items-end gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 pb-2 pt-3">
        {[40, 55, 35, 70, 62, 88].map((h, i) => <span key={i} className="flex-1 rounded-t bg-emerald-400/60" style={{ height: `${h * 0.5}px` }} />)}
      </div>
      <div className="mt-3 rounded-xl border border-indigo-400/25 bg-indigo-500/[0.06] p-2.5">
        <p className="flex items-center gap-1 text-[9.5px] text-indigo-200"><Sparkles className="h-3 w-3" />“Invoice Northwind for checkout $3,000, due in 2 weeks”</p>
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5">
          <FileText className="h-3.5 w-3.5 text-slate-400" /><span className="text-[10.5px] font-medium text-white">INV-0042 · Checkout and payments</span>
          <span className="ml-auto text-[10.5px] font-semibold text-white">$3,000</span>
          <span className="rounded-full bg-amber-500/15 px-1.5 text-[9px] text-amber-300">Waiting</span>
          <Download className="h-3 w-3 text-slate-400" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Teams ---------- */

/** Teams with their lead, and a project given to a team. */
export function TeamsMock() {
  const teams = [
    { n: 'Mobile', c: '#0ea5e9', lead: 'Sara', m: ['Ali', 'Omar', 'Nora'], p: ['Atlas App'] },
    { n: 'Web', c: '#8b5cf6', lead: 'Bilal', m: ['Maya', 'Sam'], p: ['Shop site', 'Dashboard'] },
  ];
  return (
    <div className="space-y-2 p-4">
      {teams.map((t) => (
        <div key={t.n} className="rounded-xl border px-3 py-2.5" style={{ borderColor: `${t.c}55`, background: `${t.c}12` }}>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: t.c, boxShadow: `0 0 8px ${t.c}` }} />
            <span className="text-[12px] font-semibold text-white">{t.n}</span>
            <span className="text-[9.5px] text-slate-400">· {t.m.length + 1} people</span>
            <span className="ml-auto flex -space-x-1.5">{[t.lead, ...t.m].map((x) => <Face key={x} n={x} size="h-5 w-5 text-[8px] ring-2 ring-[#0b0e16]" />)}</span>
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-300"><Crown className="h-3 w-3 text-amber-400" />Team lead: <span className="font-medium text-white">{t.lead}</span><span className="text-slate-500"> · Members: {t.m.join(', ')}</span></p>
          <p className="mt-1 flex flex-wrap gap-1">{t.p.map((x) => <span key={x} className="rounded-full bg-white/10 px-1.5 py-px text-[9px] text-slate-200">{x}</span>)}</p>
        </div>
      ))}
      <p className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[9.5px] text-slate-400"><Circle className="h-2.5 w-2.5 fill-emerald-400 text-emerald-400" /><span>New project given to <span className="font-medium text-white">Mobile</span>: everyone on it can open it</span></p>
    </div>
  );
}
