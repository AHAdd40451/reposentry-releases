import { Check, Cpu, FileLock2, KeyRound, Lock, ShieldCheck, Sparkles } from 'lucide-react';

/** The three promises, right under the headline. */
export function TrustBadges() {
  const items = [
    { icon: Cpu, text: 'Built in Rust' },
    { icon: Lock, text: 'End-to-end encrypted chat and notes' },
    { icon: ShieldCheck, text: 'Repos checked on your computer' },
  ];
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
      {items.map((i) => (
        <span key={i.text} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/[0.07] px-3.5 py-1.5 text-sm text-emerald-100">
          <i.icon className="h-4 w-4 text-emerald-300" />{i.text}
        </span>
      ))}
    </div>
  );
}

const RUST = [
  'The engine that checks repos, watches programs and guards Git is native Rust: memory-safe, with no garbage collector and no runtime to exploit',
  'Small and fast: it checks a whole repo in seconds and runs quietly in the background',
  'Sign-in tokens and encryption keys live in your system’s keychain, handled by Rust, never in plain files',
  'Release builds are optimized and stripped, so they’re hard to pick apart',
];

const E2E = [
  'Messages, files and pictures are locked on your computer before they’re sent',
  'Only the people in a chat can read it. Only you can read your notes',
  'AES-256-GCM with P-256 keys: the same well-tested methods banks and messengers use',
  'Someone leaves a chat or the company? The next message uses a new key they never get',
];

/** Why it's safe: a Rust core, and chat and notes even we can't read. */
export function Trust() {
  return (
    <section id="trust" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.06] blur-[120px]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow border-emerald-400/30 bg-emerald-500/10 text-emerald-200"><ShieldCheck className="h-3.5 w-3.5" />Secure by design</p>
          <h2 className="h2 mt-4">Built in Rust. Encrypted end to end.</h2>
          <p className="mt-4 text-lg text-slate-400">Your team’s conversations and notes are readable only by your team. Not by us, not by anyone who breaks into a server.</p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="glass-strong p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-500/15"><Cpu className="h-5 w-5 text-orange-300" /></span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">A Rust core on every computer</h3>
            <p className="mt-2 text-slate-400">Security software has to be safe itself. RepoSentry’s protection runs in Rust, the language chosen for browsers, operating systems and cloud infrastructure because whole classes of bugs can’t happen in it.</p>
            <ul className="mt-6 space-y-3">{RUST.map((p) => <Point key={p} text={p} tone="orange" />)}</ul>
          </div>

          <div className="glass-strong p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15"><Lock className="h-5 w-5 text-emerald-300" /></span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">Chat and notes we can’t read</h3>
            <p className="mt-2 text-slate-400">Every chat has its own key, shared only with the people in it. Our servers store and deliver your messages, but all they ever hold is this:</p>
            <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[12px] leading-relaxed">
              <p className="text-slate-500">// what you send</p>
              <p className="text-emerald-200">“Launch moves to Friday. Keys are in the vault.”</p>
              <p className="mt-2 text-slate-500">// what our server stores</p>
              <p className="break-all text-slate-400">e1:QdV/699Zl/ySobXevQFuzPM8kFXMoZpXnLgRDx3uT0kq9Wv+Hc2bLmA7…</p>
            </div>
            <ul className="mt-6 space-y-3">{E2E.map((p) => <Point key={p} text={p} tone="emerald" />)}</ul>
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Small icon={KeyRound} title="Your recovery key" text="A key only you have opens everything on a new computer. We can’t see it and can’t reset it." />
          <Small icon={FileLock2} title="Files locked one by one" text="Every file and picture gets its own key before it’s uploaded. Even its name is hidden." />
          <Small icon={Sparkles} title="Honest about the rest" text={<>Tickets, milestones and videos stay readable so the AI can help. <a href="/privacy#e2e" className="text-white underline-offset-4 hover:underline">See what we can and can’t see</a>.</>} />
        </div>
      </div>
    </section>
  );
}

function Point({ text, tone }: { text: string; tone: 'orange' | 'emerald' }) {
  return (
    <li className="flex gap-3 text-slate-300">
      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${tone === 'orange' ? 'bg-orange-500/15' : 'bg-emerald-500/15'}`}>
        <Check className={`h-3 w-3 ${tone === 'orange' ? 'text-orange-300' : 'text-emerald-300'}`} />
      </span>
      {text}
    </li>
  );
}

function Small({ icon: Icon, title, text }: { icon: typeof Lock; title: string; text: React.ReactNode }) {
  return (
    <div className="glass p-6">
      <Icon className="h-5 w-5 text-emerald-300" />
      <h3 className="mt-3 font-semibold text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
    </div>
  );
}

/** AI notes: what a call leaves behind. */
export function AiNotesMock() {
  return (
    <div className="space-y-3 p-5 text-[12px]">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-500/20"><Sparkles className="h-3.5 w-3.5 text-indigo-300" /></span>
        <div><p className="font-semibold text-white">Sprint planning · AI notes</p><p className="text-[10.5px] text-slate-500">32 min · 4 people · transcript ready</p></div>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">Done</span>
      </div>
      <p className="leading-relaxed text-slate-300">The team agreed to ship checkout on Friday and move the payments rework to next sprint. Sara is blocked on the Stripe keys.</p>
      <div>
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Chapters</p>
        {[['00:00', 'Last sprint'], ['07:42', 'Checkout release'], ['19:05', 'Payments rework']].map(([t, x]) => (
          <p key={t} className="flex gap-2.5 py-0.5 text-slate-300"><span className="font-mono text-sky-300">{t}</span>{x}</p>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
        <div className="mb-1 flex items-center"><p className="flex-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">Action items</p><span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-[10px] text-indigo-200">Make 3 tickets</span></div>
        {['Sara: get the live Stripe keys · Wed', 'Ali: fix the coupon bug · Thu', 'Release checkout · Fri'].map((x) => (
          <p key={x} className="flex gap-2 py-0.5 text-slate-300"><Check className="mt-0.5 h-3 w-3 text-emerald-300" />{x}</p>
        ))}
      </div>
    </div>
  );
}
