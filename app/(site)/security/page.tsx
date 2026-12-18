import type { Metadata } from 'next';
import {
  Bot, Cloud, CreditCard, Database, FileLock2, GitBranch, KeyRound, Laptop, Lock, MessagesSquare, Phone, ShieldCheck, UserCheck,
} from 'lucide-react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CopyForAi } from '@/components/CopyForAi';
import { COMPANY, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Security at RepoSentry: how every part keeps you safe',
  description:
    'How RepoSentry protects your computers, your account, your chats, files, notes, calls and code: what we use, how it is built, and what we can and can’t see.',
};

/** Who can read what, in one table. */
const AT_A_GLANCE: [string, string, string][] = [
  ['Notes', 'End-to-end encrypted on your device (AES-256-GCM, P-256 keys)', 'Only you'],
  ['Chat messages and files', 'Encrypted in transit (TLS) and at rest (AES-256-GCM, key held in AWS KMS)', 'The people in the chat. Our server opens them only to deliver them to you'],
  ['Project docs and vault', 'Encrypted in transit and at rest (AES-256-GCM, key held in AWS KMS)', 'The people in the project'],
  ['Tickets, milestones, invoices', 'Encrypted in transit, on an encrypted disk', 'Your team and invited clients; the AI, to check tickets'],
  ['Your code', 'Never uploaded. Checked on your own computer', 'Only you. At most a few suspicious lines go to the AI'],
  ['Your password', 'Never stored. Only a salted hash of a proof made from it', 'Nobody, not even us'],
  ['Card details', 'Handled only by Stripe', 'Stripe. We never see the card number'],
];

type Part = { id: string; icon: typeof Lock; title: string; lead: string; points: string[] };

const PARTS: Part[] = [
  {
    id: 'computer', icon: Laptop, title: 'Your computer: every repo checked before it runs',
    lead: 'The protection runs in the desktop app, in an engine written in Rust. Your code never leaves your computer.',
    points: [
      'Repos you check are cloned into a quarantine folder first, with git hooks, submodules and symbolic links turned off, so nothing from the repo can run while it is being checked.',
      'Every clone and pull is scanned on your computer for install scripts, hidden or scrambled code, and files that read passwords, keys or wallets. You get a plain warning that shows what the code does.',
      'Blocks npm, pnpm and Yarn install scripts (preinstall and postinstall), where most fake job tests and poisoned packages hide their malware.',
      'One-click clean-up removes only what is safe to remove automatically, and backs up every file it touches first.',
      'Before a push leaves your computer the commits are checked, and a commit with an API key, private key, token or .env file is stopped before it reaches git history.',
      '“Ask me before push and pull”: git has to get your Touch ID, Mac password or Windows Hello before it can use your GitHub login. Unlike a hook, --no-verify can’t skip it.',
      'A process monitor flags running programs that behave like malware, and “I think I ran it” finds processes still running from a repo and new programs set to start automatically.',
      'Your sign-in and keys on the computer live in the macOS Keychain or Windows Credential Manager, never in plain files.',
    ],
  },
  {
    id: 'github', icon: GitBranch, title: 'GitHub: watched for you',
    lead: 'Connect GitHub and RepoSentry watches your organisation for the changes attackers make.',
    points: [
      'Alerts when someone force-pushes, deletes a branch, adds a collaborator, a deploy key, an SSH key or a webhook.',
      'A force-push that overwrote good work can be put back.',
      'Your GitHub token is stored encrypted (AES-256-GCM) and used only for the checks you turned on.',
      'The free check at /scan looks at public repos only and needs no sign-in.',
    ],
  },
  {
    id: 'account', icon: UserCheck, title: 'Your account and sign-in',
    lead: 'We built sign-in so that we never hold your password.',
    points: [
      'The app turns your password into a key with PBKDF2 (210,000 rounds of SHA-256). Half of it stays on your device to lock your encryption key; the other half is a “proof” used to sign in.',
      'Our server keeps only a bcrypt hash of that proof (cost 12). It can check a sign-in but can’t learn your password or open your key.',
      'Sign in with email, Google or GitHub. Sessions last 7 days, and signing out everywhere or removing someone from a company ends every session they have at once.',
      'Every request is rate limited (60 a minute, tighter on sign-in and sensitive actions) to stop password guessing, and the server sends strict security headers.',
      'On phones, your session is kept in the iPhone Keychain or Android Keystore.',
    ],
  },
  {
    id: 'chat', icon: MessagesSquare, title: 'Chat, project docs and the vault',
    lead: 'Encrypted on the way and encrypted where they are stored, with the key kept in a hardware-backed key service.',
    points: [
      'Everything travels over HTTPS (TLS).',
      'Before a message, project doc or vault item is saved, our server encrypts it with AES-256-GCM. The database holds only unreadable text.',
      'The key that does this is itself locked by AWS Key Management Service (KMS), whose keys never leave AWS’s hardware security modules. Our server unlocks it into memory at start-up; it is never written to disk. The KMS key rotates every year.',
      'Every use of the key is recorded in AWS CloudTrail, so who used it and when can be checked afterwards.',
      'Each company’s data is kept apart from every other company’s, and every request is checked against the person’s company, project and role.',
      'Older chats that were end-to-end encrypted are opened once by your own app and moved to this encryption automatically.',
    ],
  },
  {
    id: 'files', icon: FileLock2, title: 'Files, pictures and videos',
    lead: 'Stored in a private bucket, encrypted, and opened only through links that expire.',
    points: [
      'Files are kept in a private Amazon S3 bucket encrypted with a KMS key (SSE-KMS). Nothing in it is public.',
      'A file opens only through a signed link made for the person allowed to see it. Viewing links stop working after 12 hours; upload links after 1 hour.',
      'Shared videos can be locked with a password, which is stored only as a hash.',
    ],
  },
  {
    id: 'notes', icon: KeyRound, title: 'Notes: end-to-end encrypted',
    lead: 'Your notes are the one place where even our server can’t read anything.',
    points: [
      'Notes are encrypted on your device with AES-256-GCM before they are sent. Titles, text, folder names and pictures included.',
      'Each person has a P-256 key pair made on their own device. The private key stays in the device’s keychain.',
      'A copy of it is stored with us locked by a recovery key that only you have, so a new computer can open your notes. We can’t see that key and can’t reset it.',
      'Notes can also be locked with a second password of their own.',
    ],
  },
  {
    id: 'calls', icon: Phone, title: 'Calls, meetings and AI notes',
    lead: 'Calls run on our own call server, and nothing is recorded unless someone turns it on in front of everyone.',
    points: [
      'Audio, video and screen sharing run on our own LiveKit server, not a third-party meeting service. Media is encrypted in transit (WebRTC: DTLS-SRTP).',
      'A call is recorded or written out only when someone turns on AI notes or recording, and everyone in the call sees it.',
      'Transcripts and AI notes are made by brainOS, our own AI platform, run by us on AWS.',
      'Guests booked by email join in the browser through a link for that one meeting.',
    ],
  },
  {
    id: 'ai', icon: Bot, title: 'The AI',
    lead: 'The AI sees only what it needs for the job you asked it to do.',
    points: [
      'Repo checks: your code stays on your computer. Only the few suspicious lines go to the AI for a second opinion.',
      'Ticket checks compare a ticket with the commits that were pushed for it. Owners see the result, never your code.',
      'AI checks run on Alibaba Cloud Model Studio (Singapore) or Anthropic (United States). AI notes, transcripts and the assistant run on brainOS.',
      'We don’t use your data to train AI models.',
    ],
  },
  {
    id: 'servers', icon: Database, title: 'Our servers',
    lead: 'Hosted on Amazon Web Services in Australia, set up the way compliance standards expect.',
    points: [
      'The server’s disk is encrypted with a KMS key, so a copy of it is unreadable on its own.',
      'The database is backed up every night to a separate, encrypted (SSE-KMS), versioned bucket and kept for 35 days. The server can add backups but can’t delete them.',
      'Every month a backup is restored into a test database and checked against the live one automatically, and the result is kept as a record.',
      'Passwords and keys the server needs (database, payments, email) live in AWS Secrets Manager and are loaded into memory only, not kept in files on the disk.',
      'AWS CloudTrail records every action on our AWS account in every region, with tamper-evident log files kept for 400 days.',
      'HTTPS certificates are issued and renewed automatically. The database is not reachable from the internet.',
    ],
  },
  {
    id: 'payments', icon: CreditCard, title: 'Payments',
    lead: 'Card details never touch our servers.',
    points: [
      'Payments and invoices are handled by Stripe. Your card number goes straight to Stripe; we only keep your plan, seats and billing status.',
    ],
  },
];

const LIMITS = [
  'Chats, project docs, the vault and tickets are encrypted on our servers, not end to end: our server can open them to show them to you and for the AI features. Notes are the end-to-end encrypted part.',
  'If you lose your recovery key and every device you use, nobody can open your old notes, including us.',
  'Anyone who can use your unlocked computer or phone can see what the app shows.',
  'The repo checker finds the tricks used in real attacks, but no scanner catches everything. Keep install scripts blocked and read its warnings.',
];

/** Everything above as plain text, to paste into an AI assistant. Keep it in step with the page. */
const AI_SUMMARY = `RepoSentry security overview (from ${'https://reposentry.coderivals.ltd/security'})

WHAT REPOSENTRY IS
RepoSentry is a desktop app (Windows and Mac) and phone app (iPhone and Android) for software houses: a ticket board with AI checks, team and client chat, calls and meetings with AI notes, project docs and a vault, a client portal with milestones and invoices, and protection that checks every code repository on a developer's computer before it can run. Made by ${COMPANY.name} (${COMPANY.country}).

WHO CAN READ WHAT
${AT_A_GLANCE.map(([what, how, who]) => `- ${what}: ${how}. Readable by: ${who}.`).join('\n')}

${PARTS.map((p) => `${p.title.toUpperCase()}\n${p.lead}\n${p.points.map((x) => `- ${x}`).join('\n')}`).join('\n\n')}

TECHNOLOGY USED
- Desktop app: Tauri with a Rust engine for scanning, process monitoring and git protection; React interface.
- Phone app: React Native (Expo).
- Server: Node.js (NestJS) with PostgreSQL, on Amazon Web Services in Australia.
- Encryption: AES-256-GCM; P-256 elliptic-curve keys and HKDF for notes; PBKDF2-SHA256 and bcrypt for sign-in; TLS for all traffic.
- AWS services: KMS (keys), S3 with SSE-KMS (files and backups), encrypted EBS disk, Secrets Manager, CloudTrail.
- Calls: LiveKit (self-hosted), WebRTC.
- AI: Alibaba Cloud Model Studio and Anthropic for AI checks; brainOS (${COMPANY.name}'s own platform) for transcripts, AI notes and the assistant. Customer data is not used to train AI models.
- Payments: Stripe.

HONEST LIMITS
${LIMITS.map((x) => `- ${x}`).join('\n')}

REPORT A SECURITY PROBLEM
Email ${CONTACT_EMAIL}. Privacy policy: https://reposentry.coderivals.ltd/privacy. Data processing terms: https://reposentry.coderivals.ltd/dpa.`;

export default function SecurityPage() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden pb-24 pt-36">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow border-emerald-400/30 bg-emerald-500/10 text-emerald-200"><ShieldCheck className="h-3.5 w-3.5" />Security</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">How RepoSentry keeps you safe</h1>
            <p className="mt-4 text-lg text-slate-400">
              Every part of the app, what protects it, and what we use behind the scenes. Plainly, including what we can and can’t see.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl"><CopyForAi text={AI_SUMMARY} /></div>

          <section id="glance" className="mx-auto mt-20 max-w-5xl scroll-mt-28">
            <h2 className="h2 text-center">Who can read what</h2>
            <div className="glass mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="text-slate-400">
                  <tr className="border-b border-white/[0.08]"><th className="px-5 py-3 font-medium">What</th><th className="px-5 py-3 font-medium">How it’s protected</th><th className="px-5 py-3 font-medium">Who can read it</th></tr>
                </thead>
                <tbody>
                  {AT_A_GLANCE.map(([what, how, who]) => (
                    <tr key={what} className="border-b border-white/[0.05] last:border-0">
                      <td className="px-5 py-3.5 font-medium text-white">{what}</td>
                      <td className="px-5 py-3.5 text-slate-300">{how}</td>
                      <td className="px-5 py-3.5 text-slate-400">{who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <nav aria-label="Parts of the app" className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-2">
            {PARTS.map((p) => (
              <a key={p.id} href={`#${p.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-slate-300 transition hover:border-white/20 hover:text-white">
                <p.icon className="h-3.5 w-3.5 text-emerald-300" />{p.title.split(':')[0]}
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            {PARTS.map((p) => (
              <section key={p.id} id={p.id} className="glass scroll-mt-28 p-7">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15"><p.icon className="h-5 w-5 text-emerald-300" /></span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-white">{p.title}</h2>
                <p className="mt-1.5 text-slate-400">{p.lead}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.points.map((x) => (
                    <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />{x}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section id="limits" className="mx-auto mt-20 max-w-3xl scroll-mt-28">
            <h2 className="h2 text-center">Honest limits</h2>
            <p className="mt-3 text-center text-slate-400">What this doesn’t do, so you can decide with the full picture.</p>
            <ul className="glass mt-8 space-y-3 p-7">
              {LIMITS.map((x) => (
                <li key={x} className="flex gap-2.5 text-slate-300"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />{x}</li>
              ))}
            </ul>
          </section>

          <section id="report" className="mx-auto mt-20 max-w-3xl scroll-mt-28 text-center">
            <Cloud className="mx-auto h-6 w-6 text-emerald-300" />
            <h2 className="h2 mt-3">Found a security problem?</h2>
            <p className="mt-3 text-slate-400">
              Email <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline-offset-4 hover:underline">{CONTACT_EMAIL}</a> with what you found and how to see it. Please give us a chance to fix it before telling others.
              More detail in our <a href="/privacy" className="text-white underline-offset-4 hover:underline">privacy policy</a> and <a href="/dpa" className="text-white underline-offset-4 hover:underline">data processing terms</a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
