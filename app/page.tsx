import {
  ArrowRight, Bot, CalendarClock, Check, Cpu, Download as DownloadIcon, Eye, FolderGit2, Github, KanbanSquare, KeyRound, LifeBuoy, Lock,
  MessagesSquare, Milestone, NotebookPen, PackageX, ScanSearch, ShieldCheck, Sparkles, Users, Video, Clapperboard, Landmark,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Pricing } from '@/components/Pricing';
import { DownloadCount } from '@/components/Download';
import {
  AiCheckCard, AiWriteCard, AppHeader, AppWindow, BoardMock, CallMock, ChatMock, CloneCheck, MilestoneMock, NotesMock, OverviewMock,
  ProtectionMock, SecurityMock, VideoMock, FinanceMock, TeamsMock,
} from '@/components/Mockups';
import { CONTACT_EMAIL, PLAN, START_URL } from '@/lib/config';
import { AiNotesMock, Trust, TrustBadges } from '@/components/Trust';

export default function Home() {
  return (
    <>
      <Nav />
      <main className="overflow-hidden">
        <Hero />
        <Strip />
        <Trust />
        <Tour />
        <Security />
        <More />
        <Steps />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="relative pb-24 pt-36 sm:pt-44">
      <div className="aurora pointer-events-none absolute inset-0" />
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <a href="#product" className="eyebrow animate-pop"><Lock className="h-3.5 w-3.5" />New: end-to-end encrypted chat and notes</a>
          <h1 className="mt-6 animate-pop text-balance text-[42px] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: '60ms' }}>
            Run your software team in <span className="gradient-text">one secure app</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-pop text-pretty text-lg leading-relaxed text-slate-400" style={{ animationDelay: '120ms' }}>
            Built in Rust, with chat and notes encrypted end to end. Tickets the AI writes and checks against real code, calls with AI notes, a portal for your clients, and protection that stops malicious repos before they run.
          </p>
          <div className="animate-pop" style={{ animationDelay: '150ms' }}><TrustBadges /></div>
          <div className="mt-9 flex animate-pop flex-wrap items-center justify-center gap-3" style={{ animationDelay: '180ms' }}>
            <a href={START_URL} className="btn-primary">Start your {PLAN.trialDays}-day free trial <ArrowRight className="h-4 w-4" /></a>
            <a href="#product" className="btn-ghost">See the product</a>
          </div>
          <div className="mt-5 flex animate-pop flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-500" style={{ animationDelay: '240ms' }}>
            <span>Windows · Mac coming soon</span><span className="hidden sm:inline">·</span>
            <span>${PLAN.baseDollars}/month for {PLAN.baseSeats} people</span>
            <DownloadCount className="sm:ml-1" />
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl animate-pop" style={{ animationDelay: '300ms' }}>
          <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 rounded-[48px] bg-gradient-to-b from-indigo-500/20 via-sky-500/5 to-transparent blur-2xl" />
          <AppWindow className="relative">
            <AppHeader active="board" />
            <BoardMock />
          </AppWindow>
          <AiCheckCard className="absolute -right-16 top-24 hidden animate-float xl:block" />
          <ProtectionMock className="absolute -bottom-24 -left-28 hidden animate-float [animation-delay:1.5s] xl:block" />
        </div>
      </div>
    </section>
  );
}

const PARTS = [
  { icon: KanbanSquare, label: 'Board' },
  { icon: Bot, label: 'AI checks' },
  { icon: MessagesSquare, label: 'Chat' },
  { icon: Video, label: 'Calls' },
  { icon: CalendarClock, label: 'Meetings' },
  { icon: Milestone, label: 'Milestones' },
  { icon: Clapperboard, label: 'Videos' },
  { icon: Landmark, label: 'Finance and invoices' },
  { icon: Users, label: 'Teams' },
  { icon: Sparkles, label: 'AI notes and assistant' },
  { icon: NotebookPen, label: 'Notes' },
  { icon: Lock, label: 'End-to-end encryption' },
  { icon: ShieldCheck, label: 'Security' },
];

function Strip() {
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015] py-8">
      <div className="container-x">
        <p className="text-center text-sm text-slate-500">Everything a software house needs, in one app your whole team and your clients use</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {PARTS.map((p) => (
            <span key={p.label} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-300"><p.icon className="h-4 w-4 text-indigo-300" />{p.label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Product tour ---------------- */

function Tour() {
  return (
    <section id="product" className="scroll-mt-24 py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The product</p>
          <h2 className="h2 mt-4">Built for how software teams actually work</h2>
          <p className="mt-4 text-lg text-slate-400">Plan it, build it, talk about it, show it to the client, and keep every computer safe while you do.</p>
        </div>

        <div className="mt-20 space-y-32">
          <Row
            kicker="Board and AI"
            title="Plan the work. The AI checks it got done."
            text="Write a few lines or paste a screenshot and the AI turns them into clear tickets. Every day it reads your team’s pushes and tells you which tickets are really done."
            points={['AI writes tickets from notes and screenshots', 'AI checks each ticket against the code that was pushed', 'Flags tickets moved to Done without code', 'Your own columns, drag and drop, files on every ticket']}
            picture={
              <div className="relative">
                <AppWindow><BoardMock columns={3} /></AppWindow>
                <AiWriteCard className="relative z-10 -mt-14 ml-auto mr-[-12px] hidden sm:block" />
              </div>
            }
          />
          <Row
            flip
            kicker="Projects"
            title="Every project, at a glance"
            text="Each product has an overview: the phase it’s in, from planning to the final wrap-up, how far the work is, who is on what, and what’s due next."
            points={['Phases you name and move along in one click', 'Progress, overdue work and due dates', 'Who’s on it and how much is open', 'Linked GitHub repos for the AI checks']}
            picture={<AppWindow><OverviewMock /></AppWindow>}
          />
          <Row
            kicker="Chat, calls and meetings"
            title="Talk where the work is, privately"
            text="A chat for every project, direct messages and groups, end-to-end encrypted so only the people in them can read them. HD calls with screen sharing start from any chat. Schedule meetings, repeat them every day, and let people in from a waiting room."
            points={['End-to-end encrypted messages, files and pictures', 'Replies, reactions, files and read receipts', 'See who’s online, or when they were last seen; block anyone', 'Calls with video, screen share and in-call chat', 'Daily standups and meetings with a waiting room']}
            picture={
              <div className="relative">
                <AppWindow><ChatMock /></AppWindow>
                <CallMock className="relative z-10 -mt-6 ml-[-16px] hidden w-72 sm:block" />
              </div>
            }
          />
          <Row
            flip
            kicker="AI on your team’s work"
            title="Every call and video leaves notes behind"
            text="Turn on AI notes in a call and get the summary, decisions and action items with owners when it ends. Videos get a transcript and chapters. Ask AI answers from what you’re allowed to see, and the standup writes itself."
            points={['AI notes in calls: live notes, then a summary, decisions and a follow-up email', 'Videos get a transcript, chapters and answers to questions', 'Action items become tickets in one click', 'A spoken daily standup, and a weekly client update the AI drafts for you']}
            picture={<AppWindow title="AI notes"><AiNotesMock /></AppWindow>}
          />
          <Row
            kicker="Clients"
            title="Bring your clients in. Keep your team’s work private."
            text="Clients get the app for free. They see their project’s board, the phase it’s in and its milestones, and they chat and meet with you. You choose whether they see your team."
            points={['Upwork-style milestones with price and due date', 'Submit work; the client approves or asks for changes', 'Read-only board of the client’s own project', 'Client accounts never use a paid seat']}
            picture={<AppWindow><MilestoneMock /></AppWindow>}
          />
          <Row
            flip
            kicker="Videos"
            title="Record it once. Share a link anyone can watch."
            text="Record your screen, your camera or both, right from the app. The link is ready the moment you stop, plays in any browser, and people comment and react at the exact moment they mean."
            points={['Screen and camera bubble, at your screen’s full sharpness', 'Trim the start and end, or cut parts out of the middle', 'Comments and reactions pinned to moments, with a password if you want', 'Watch in the app or in any browser; you get a note for every comment']}
            picture={<AppWindow title="Checkout walkthrough"><VideoMock /></AppWindow>}
          />
          <Row
            kicker="Finance and invoices"
            title="Bill clients and see what came in"
            text="Write an invoice from one sentence and the AI fills it in. Send it with a milestone; the client opens the PDF, pays with your link and marks it paid. Revenue over any dates, as a PDF too."
            points={['Invoices from a sentence, or by hand, each with its own PDF', 'Sent with the milestone’s work; clients pay and mark it paid', 'Revenue by month and by client, for any dates', 'Overdue and waiting at a glance']}
            picture={<AppWindow><FinanceMock /></AppWindow>}
          />
          <Row
            flip
            kicker="Teams and roles"
            title="Teams with their own lead"
            text="Group people into teams with a team lead. Give a project to a team and everyone on it gets the board, the tickets and the chat. Owners, team leads, members and clients each see what fits their role, with a short guide the first time."
            points={['Teams with one or more leads, made in seconds', 'Projects follow the team as people join or leave', 'Team leads run the day to day; owners keep billing and roles', 'A getting-started guide for every role']}
            picture={<AppWindow><TeamsMock /></AppWindow>}
          />
        </div>
      </div>
    </section>
  );
}

function Row({ kicker, title, text, points, picture, flip }: { kicker: string; title: string; text: string; points: string[]; picture: React.ReactNode; flip?: boolean }) {
  return (
    <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <div>
        <p className="text-sm font-medium text-indigo-300">{kicker}</p>
        <h3 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-[34px]">{title}</h3>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-slate-400">{text}</p>
        <ul className="mt-7 space-y-3">
          {points.map((p) => <li key={p} className="flex gap-3 text-slate-300"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-500/15"><Check className="h-3 w-3 text-indigo-300" /></span>{p}</li>)}
        </ul>
      </div>
      <div>{picture}</div>
    </div>
  );
}

/* ---------------- Security ---------------- */

const GUARDS = [
  { icon: ScanSearch, title: 'Every clone checked first', text: 'Repos are scanned on the computer before npm install, an editor or a script can run them.' },
  { icon: PackageX, title: 'Install scripts blocked', text: 'The hidden install code behind most fake job tests never gets to run.' },
  { icon: KeyRound, title: 'Secrets stay out of git', text: 'Keys and .env files can’t be committed, and bad pushes are stopped.' },
  { icon: Github, title: 'Malware pushes undone', text: 'GitHub Watch catches force-pushes and malware on your repos and restores them.' },
  { icon: Cpu, title: 'Running programs explained', text: 'See what runs on each computer by kind, ask the AI what any program is, stop it in one click.' },
  { icon: LifeBuoy, title: 'Recovery when it’s too late', text: 'Clear steps to stop what started, remove it from startup and replace what it could have stolen.' },
];

function Security() {
  return (
    <section id="security" className="relative scroll-mt-24 py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-rose-500/[0.07] blur-[120px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow border-rose-400/30 bg-rose-500/10 text-rose-200"><ShieldCheck className="h-3.5 w-3.5" />Security built in</p>
            <h2 className="h2 mt-4">And it keeps every computer safe</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">
              Fake job tests and poisoned repos run malware the moment you install or open them. RepoSentry checks every repo first, watches your GitHub, and shows you everything on one Security page.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {GUARDS.map((g) => (
                <div key={g.title}>
                  <g.icon className="h-5 w-5 text-rose-300" />
                  <h3 className="mt-3 font-semibold text-white">{g.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{g.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <AppWindow><SecurityMock /></AppWindow>
            <CloneCheck className="relative z-10 -mt-6 ml-auto mr-[-12px] hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Notes, free check, privacy ---------------- */

function More() {
  return (
    <section className="py-24">
      <div className="container-x grid gap-5 lg:grid-cols-3">
        <div className="glass-strong overflow-hidden lg:col-span-2">
          <div className="p-8 pb-0">
            <p className="text-sm font-medium text-amber-300">Notes</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">Your own notes, right beside the work</h3>
            <p className="mt-2 max-w-lg text-slate-400">Folders, checklists, tables and pictures, end-to-end encrypted so only you can read them. Lock a note for a second password on top.</p>
          </div>
          <div className="mt-6 px-8"><AppWindow className="rounded-b-none border-b-0"><NotesMock /></AppWindow></div>
        </div>
        <div className="grid gap-5">
          <a href="/scan" className="glass group p-7 transition hover:border-white/20">
            <Eye className="h-5 w-5 text-sky-300" />
            <h3 className="mt-3 font-semibold text-white">Free GitHub check</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">Paste any public repo link and see if it hides malware, before you clone it.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-white">Check a repo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
          </a>
          <div className="glass p-7">
            <Lock className="h-5 w-5 text-emerald-300" />
            <h3 className="mt-3 font-semibold text-white">Your code stays yours</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">Repos are scanned on your computer. Only the few suspicious lines are sent for an AI verdict, never your codebase. Companies see results, never code.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Steps ---------------- */

function Steps() {
  const steps = [
    { icon: DownloadIcon, title: 'Download the app', text: 'Install RepoSentry and start your free trial right in the app: your company, how many people, and your card.' },
    { icon: Users, title: 'Bring in your team', text: 'Add your team members and your clients. Each one signs in on their own computer and is protected straight away.' },
    { icon: FolderGit2, title: 'Link your projects', text: 'Create a product, link its GitHub repos and write the first tickets with AI. The AI checks start the same day.' },
  ];
  return (
    <section id="how" className="scroll-mt-24 py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Getting started</p>
          <h2 className="h2 mt-4">Up and running in ten minutes</h2>
        </div>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="glass relative p-7">
              <span className="absolute right-6 top-6 text-5xl font-semibold tracking-tight text-white/[0.06]">{i + 1}</span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500/15"><s.icon className="h-5 w-5 text-indigo-300" /></span>
              <h3 className="mt-5 font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

function Faq() {
  const qs = [
    ['How do I buy RepoSentry?', `Download the app and choose “Start a ${PLAN.trialDays}-day free trial”. Enter your company, how many people are on your team and your card. Nothing is charged for ${PLAN.trialDays} days.`],
    ['What does it cost?', `$${PLAN.baseDollars} a month covers ${PLAN.baseSeats} people: you and ${PLAN.baseSeats - 1} teammates. Each extra person is $${PLAN.seatDollars} a month. Clients are free. Cancel any time.`],
    ['Does RepoSentry upload my code?', 'No. Repos are scanned on your computer. Only the few lines that look suspicious are sent for an AI verdict, never the whole project.'],
    ['Can my company see my code?', 'No. Owners see check results, alerts, repo and branch names and, if the company turns it on, commit titles. Never the contents of your code. The app shows each person exactly what is shared.'],
    ['What do clients see?', 'Their own project’s board, its phase and its milestones, and the chats and meetings they’re part of. The owner chooses whether clients can see the rest of the team.'],
    ['Can RepoSentry read our chats and notes?', 'No. They’re end-to-end encrypted on your computers before they’re sent. Our servers store them but have no key to open them. Tickets, milestones and videos stay readable so the AI can help with them.'],
    ['Why Rust?', 'Security software must not become the weak spot. RepoSentry’s engine is written in Rust, which rules out whole classes of memory bugs that attackers use, and it runs fast and light in the background.'],
    ['What if I get a new computer?', 'Sign in and enter the recovery key you saved when you set up RepoSentry. Your chats and notes open again. We can’t reset it for you, because we never have it.'],
    ['Are calls recorded?', 'Only when someone in the call turns on AI notes or records it, and everyone in the call sees that it’s on. Otherwise calls pass through RepoSentry’s own call server and are not kept.'],
    ['What happens when AI checks run out?', `You stay protected: repos are still checked with local rules. Only AI explanations pause until next month, or you can add ${PLAN.aiPack.checks} more for $${PLAN.aiPack.dollars}.`],
    ['Which computers does it run on?', 'Windows 10 and 11 today, with Git installed. The Mac app is coming soon.'],
  ];
  return (
    <section id="faq" className="scroll-mt-24 py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-4">Questions, answered</h2>
          <p className="mt-4 text-slate-400">Something else? <a className="text-white underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>Email us</a>.</p>
        </div>
        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {qs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                {q}
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-relaxed text-slate-400">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final call to action ---------------- */

function FinalCta() {
  return (
    <section className="pb-28 pt-8">
      <div className="container-x">
        <div className="glass-strong relative overflow-hidden px-6 py-16 text-center sm:px-16">
          <div className="aurora pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">Your team, your clients and your code. In one safe place.</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">Try everything free for {PLAN.trialDays} days. ${PLAN.baseDollars} a month after that for {PLAN.baseSeats} people.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={START_URL} className="btn-primary"><DownloadIcon className="h-4 w-4" />Download RepoSentry</a>
              <a href="#pricing" className="btn-ghost">See pricing</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

