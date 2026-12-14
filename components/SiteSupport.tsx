'use client';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

type Msg = { id: string; sender: 'user' | 'staff' | 'system'; body: string; createdAt: string };
type Thread = { id: string; staffJoinedAt: string | null; staffName: string | null; messages: Msg[] };

const KEY = 'rs_support_site';
const time = (iso: string) => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

/**
 * The support chat, a round button in the corner of every page except shared videos (it would sit over the comments).
 * Messages reach the team's support inbox right away; when someone joins, the visitor sees it here, and gets the
 * answer by email if they've left.
 *
 * Its CSS is its own (rsc-…): the home page doesn't have the Tailwind the other pages use.
 */
export function SiteSupport({ api }: { api: string }) {
  const path = usePathname() ?? '';
  return /^\/v(\/|$)/.test(path) ? null : <Chat api={api} />;
}

function Chat({ api }: { api: string }) {
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [thread, setThread] = useState<Thread | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [unread, setUnread] = useState(0);
  const count = useRef<number | null>(null);
  const isOpen = useRef(open);
  isOpen.current = open;
  const log = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try { setToken(localStorage.getItem(KEY)); } catch { /* private mode */ }
    if (new URLSearchParams(window.location.search).get('support') === 'open') setOpen(true);
  }, []);

  const show = useCallback((t: Thread) => {
    const fresh = count.current === null ? [] : t.messages.slice(count.current);
    const news = fresh.filter((m) => m.sender !== 'user').length;
    if (news && !isOpen.current) setUnread((u) => u + news);
    count.current = t.messages.length;
    setThread(t);
  }, []);

  // Often while the chat is open, slower in the background (the badge still lights up).
  useEffect(() => {
    if (!token) return;
    const load = async () => {
      const r = await fetch(`${api}/support/threads/${token}`).catch(() => null);
      if (r?.status === 404) {
        try { localStorage.removeItem(KEY); } catch { /* ignore */ }
        count.current = null;
        setToken(null);
        setThread(null);
      } else if (r?.ok) show(((await r.json()) as { thread: Thread }).thread);
    };
    void load();
    const id = setInterval(load, open ? 4000 : 20000);
    return () => clearInterval(id);
  }, [api, token, open, show]);

  useEffect(() => {
    if (!open) return;
    setUnread(0);
    first.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [open, thread?.messages.length]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const body = text.trim();
    if (!body || busy) return;
    setBusy(true);
    setError('');
    try {
      const r = await fetch(`${api}/support/threads${token ? `/${token}/messages` : ''}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(token ? { body } : { name: name.trim(), email: email.trim(), message: body, source: 'website' }),
      }).catch(() => { throw new Error('Can’t reach us right now. Check your internet and try again.'); });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((Array.isArray(d.message) ? d.message[0] : d.message) ?? 'Couldn’t send. Try again in a moment.');
      if (d.token) {
        try { localStorage.setItem(KEY, d.token); } catch { /* ignore */ }
        setToken(d.token);
      }
      show(d.thread);
      setText('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const joined = !!thread?.staffJoinedAt;
  return (
    <div className="rsc">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {open && (
        <div className="rsc-panel" role="dialog" aria-label="Support chat">
          <div className="rsc-head">
            <img src="/brand/reposentry-icon.svg" alt="" width={36} height={36} />
            <div>
              <b>RepoSentry support</b>
              <span>{joined ? `${thread?.staffName ?? 'Support'} is here` : 'A real person answers, here or by email'}</span>
            </div>
            <button type="button" onClick={() => { setOpen(false); button.current?.focus(); }} aria-label="Close chat"><Cross /></button>
          </div>
          <div className="rsc-log" role="log" ref={log} data-lenis-prevent>
            {!thread && <p className="rsc-them">Hi! Ask us anything about RepoSentry: setup, pricing, or a repo you’re not sure about.</p>}
            {thread?.messages.map((m) => m.sender === 'system'
              ? <p key={m.id} className="rsc-note">{m.body}</p>
              : (
                <div key={m.id} className={m.sender === 'user' ? 'rsc-me' : 'rsc-them'}>
                  {m.body}
                  <small>{m.sender === 'staff' ? `${thread.staffName ?? 'Support'} · ` : ''}{time(m.createdAt)}</small>
                </div>
              ))}
            {thread && !joined && <p className="rsc-note">Message sent. The answer shows up here, and in your email.</p>}
          </div>
          <form className="rsc-form" onSubmit={send}>
            {!token && (
              <div className="rsc-who">
                <input ref={first} value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} placeholder="Your name" aria-label="Your name" autoComplete="name" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder="Email" aria-label="Email" autoComplete="email" />
              </div>
            )}
            <div className="rsc-row">
              <textarea
                ref={token ? first : undefined} rows={2} value={text} maxLength={4000} placeholder="Write a message" aria-label="Message"
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
              />
              <button type="submit" disabled={busy || !text.trim()}>{busy ? 'Sending' : 'Send'}</button>
            </div>
            {error && <p className="rsc-err" role="alert">{error}</p>}
          </form>
        </div>
      )}
      <button ref={button} type="button" className="rsc-fab" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close support chat' : unread ? `Open support chat, ${unread} new` : 'Open support chat'}>
        {open ? <Cross /> : (
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
        )}
        {!open && unread > 0 && <i>{unread}</i>}
      </button>
    </div>
  );
}

const Cross = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>;

const CSS = `
.rsc, .rsc * { box-sizing: border-box; }
.rsc { font: 400 15px/1.45 "Host Grotesk", var(--font-sans), system-ui, sans-serif; letter-spacing: 0; color: #121212; text-align: left; }
.rsc button, .rsc input, .rsc textarea { font: inherit; color: inherit; margin: 0; }
.rsc button { cursor: pointer; border: 0; }
.rsc p { margin: 0; }
.rsc :focus-visible { outline: 2px solid #2568f3; outline-offset: 2px; }
.rsc-fab { position: fixed; right: 20px; bottom: 20px; z-index: 90; display: grid; place-items: center; width: 56px; height: 56px; padding: 0; border-radius: 50%; background: #2568f3; color: #fff !important; box-shadow: 0 10px 28px -8px rgb(0 0 0 / .4); transition: background .15s; }
.rsc-fab:hover { background: #1a57d8; }
.rsc-fab i { position: absolute; top: -3px; right: -3px; min-width: 21px; height: 21px; padding: 0 6px; border-radius: 11px; background: #d92d20; color: #fff; font: 600 12px/21px system-ui, sans-serif; text-align: center; }
.rsc-panel { position: fixed; right: 20px; bottom: 88px; z-index: 90; display: flex; flex-direction: column; width: min(380px, calc(100vw - 40px)); height: min(540px, calc(100dvh - 108px)); overflow: hidden; border: 1px solid #e2e2e2; border-radius: 18px; background: #fff; box-shadow: 0 24px 64px -20px rgb(0 0 0 / .38); color-scheme: light; }
.rsc-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-bottom: 1px solid #ebebeb; }
.rsc-head img { border-radius: 10px; }
.rsc-head div { flex: 1; min-width: 0; }
.rsc-head b { display: block; font-weight: 600; }
.rsc-head span { display: block; font-size: 13px; color: #666; }
.rsc-head button { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border-radius: 9px; background: none; color: #555; }
.rsc-head button:hover { background: #f1f1f1; }
.rsc-log { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 16px; overflow-y: auto; overscroll-behavior: contain; }
.rsc-them, .rsc-me { max-width: 84%; padding: 10px 14px; border-radius: 16px; white-space: pre-wrap; overflow-wrap: anywhere; }
.rsc-them { align-self: flex-start; background: #f1f2f4; border-bottom-left-radius: 5px; }
.rsc-me { align-self: flex-end; background: #2568f3; color: #fff; border-bottom-right-radius: 5px; }
.rsc-them small, .rsc-me small { display: block; margin-top: 3px; font-size: 11.5px; color: #666; }
.rsc-me small { color: #e3ecff; }
.rsc-note { align-self: center; max-width: 92%; font-size: 13px; color: #666; text-align: center; }
.rsc-form { display: grid; gap: 8px; padding: 12px; border-top: 1px solid #ebebeb; }
.rsc-who { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.rsc-form input, .rsc-form textarea { width: 100%; min-width: 0; padding: 9px 12px; border: 1px solid #d6d6d6; border-radius: 10px; background: #fff; font-size: 16px; resize: none; }
.rsc-form ::placeholder { color: #737373; opacity: 1; }
.rsc-row { display: flex; align-items: flex-end; gap: 8px; }
.rsc-row button { flex: none; height: 42px; padding: 0 18px; border-radius: 10px; background: #2568f3; color: #fff; font-weight: 600; }
.rsc-row button:disabled { background: #e6e8ec; color: #6b6b6b; cursor: default; }
.rsc-err { font-size: 13px; color: #b42318; }
@media print { .rsc { display: none; } }
`;
