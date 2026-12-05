'use client';
import { useState } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { CONTACT_EMAIL, PLAN, START_URL, monthly } from '@/lib/config';

const INCLUDED = [
  'Board with AI-written tickets and AI work checks',
  'Project overview with phases',
  'Chat, HD calls with screen share, meetings',
  'Client portal and milestones',
  'Personal notes, with locked notes',
  'Repo checks before anything runs',
  'Secret and push guards, install-script block',
  'GitHub Watch: malware pushes undone',
  'Running programs checked and explained by AI',
  `${PLAN.aiChecksPerSeat} AI checks per seat each month, shared by the team`,
  'Alerts in Slack, Teams and Discord',
  'Company policies for every computer',
];

/** The one plan, with a seat counter that shows the monthly price. */
export function Pricing() {
  const [seats, setSeats] = useState<number>(PLAN.baseSeats);
  const set = (n: number) => setSeats(Math.max(PLAN.baseSeats, Math.min(500, Math.round(n) || PLAN.baseSeats)));
  const extra = seats - PLAN.baseSeats;
  return (
    <section id="pricing" className="scroll-mt-24 py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="h2 mt-4">One plan. Everything in it.</h2>
          <p className="mt-4 text-lg text-slate-400">Pay for the people on your team. Clients are always free.</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="glass-strong relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative">
              <p className="text-sm font-medium text-indigo-300">Team</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight text-white">${monthly(seats)}</span>
                <span className="text-slate-400">/ month</span>
              </p>
              <p className="mt-2 text-sm text-slate-400">
                ${PLAN.baseDollars} covers {PLAN.baseSeats} people (you and {PLAN.baseSeats - 1} teammates). Each extra seat ${PLAN.seatDollars}.
              </p>

              <div className="mt-8">
                <p className="text-sm text-slate-300">How many people on your team, you included?</p>
                <div className="mt-3 flex items-center gap-3">
                  <button onClick={() => set(seats - 1)} disabled={seats <= PLAN.baseSeats} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10 disabled:opacity-40" aria-label="Fewer people"><Minus className="h-4 w-4" /></button>
                  <input type="number" min={PLAN.baseSeats} max={500} value={seats} onChange={(e) => set(Number(e.target.value))} aria-label="People on your team"
                    className="h-10 w-20 rounded-xl border border-white/10 bg-white/[0.04] text-center text-lg font-semibold text-white outline-none focus:border-indigo-400/60" />
                  <button onClick={() => set(seats + 1)} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10" aria-label="More people"><Plus className="h-4 w-4" /></button>
                </div>
                <input type="range" min={PLAN.baseSeats} max={100} value={Math.min(seats, 100)} onChange={(e) => set(Number(e.target.value))} aria-label="People on your team" className="mt-5 w-full accent-indigo-400" />
                <p className="mt-2 text-xs text-slate-500">
                  {extra > 0 ? `$${PLAN.baseDollars} + ${extra} extra seat${extra === 1 ? '' : 's'} × $${PLAN.seatDollars}` : `${PLAN.baseSeats} seats included`} · {seats * PLAN.aiChecksPerSeat} AI checks a month · clients free
                </p>
              </div>

              <a href={START_URL} className="btn-primary mt-8 w-full sm:w-auto">Start your {PLAN.trialDays}-day free trial <ArrowRight className="h-4 w-4" /></a>
              <p className="mt-3 text-xs text-slate-500">Card needed to start. Nothing is charged for {PLAN.trialDays} days. Cancel any time before and you pay nothing.</p>
            </div>
          </div>

          <div className="glass p-8">
            <p className="text-sm font-semibold text-white">Everything is included</p>
            <ul className="mt-5 space-y-3 text-sm">
              {INCLUDED.map((f) => <li key={f} className="flex gap-2.5 text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />{f}</li>)}
            </ul>
            <div className="mt-7 border-t border-white/[0.07] pt-5 text-sm text-slate-400">
              More AI checks: {PLAN.aiPack.checks} for ${PLAN.aiPack.dollars}, any time.
              <br />Over 100 people? <a href={`mailto:${CONTACT_EMAIL}?subject=RepoSentry%20for%20a%20large%20team`} className="text-white underline-offset-4 hover:underline">Talk to us</a>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
