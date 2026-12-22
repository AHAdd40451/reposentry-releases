'use client';
import { useEffect, useState } from 'react';
import { AlertTriangle, ArrowRight, ExternalLink, Github, Loader2, Search, ShieldCheck } from 'lucide-react';
import { API_URL, START_URL } from '@/lib/config';

type Result = {
  user: { login: string; avatar: string; name: string | null };
  scanned: number;
  total: number;
  infected: { repo: string; url: string; pushedAt: string; signs: { rule: string; file: string; line?: number }[] }[];
};

// Plain words for each sign the scanner can find.
const PLAIN: [RegExp, string][] = [
  [/New "init" file/, 'A hidden loader file called "init"'],
  [/npm script runs a hidden file/, '"npm run dev" secretly runs the loader first'],
  [/runs by itself when the folder/, 'VS Code runs it automatically when the folder is opened'],
  [/Script hidden in the \.vscode/, 'A script hidden in the .vscode folder'],
  [/hidden far to the right/, 'Code hidden far off-screen at the end of a normal line'],
  [/repo secrets/, 'A workflow that steals the repo\'s secrets'],
  [/bare IP|exfil/, 'Sends data to an unknown server'],
];
const plain = (rule: string) => PLAIN.find(([re]) => re.test(rule))?.[1] ?? rule;

/** What the check looks for, shown before a check is run. */
const LOOKS_FOR = [
  ['A hidden loader', 'A file called "init", with no extension, added to the repo.'],
  ['npm scripts that run it', '"npm run dev" or "install" quietly runs the loader first.'],
  ['Editor auto-run', 'A VS Code task that runs by itself when the folder opens.'],
  ['Code pushed off-screen', 'Malware hidden far to the right of a normal-looking line.'],
];

const STEPS = [
  ['Don\'t run these repos', 'No npm install, npm run dev, or opening them in VS Code until they\'re cleaned.'],
  ['Check your own computer', 'If you ran one, the worm may have your GitHub token. Revoke tokens at github.com/settings/tokens and scan your machine.'],
  ['Clean and lock your repos', 'RepoSentry finds every infected push, undoes it in one click, and alerts you the moment it comes back.'],
];

export function FreeScan() {
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  // Shareable link: /scan?u=username runs the check straight away.
  useEffect(() => {
    const u = new URLSearchParams(window.location.search).get('u');
    if (u) { setName(u); run(u); }
  }, []);

  async function run(raw: string) {
    const username = raw.trim().replace(/^@/, '').replace(/^https?:\/\/github\.com\//, '').split('/')[0];
    if (!username) return;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`${API_URL}/public/github-scan`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username }) });
      const body = await res.json();
      if (!res.ok) throw new Error(Array.isArray(body.message) ? body.message[0] : body.message || 'Something went wrong. Try again.');
      setResult(body);
      window.history.replaceState(null, '', `/scan?u=${encodeURIComponent(username)}`);
    } catch (e) {
      setError(res429(e as Error));
    } finally {
      setBusy(false);
    }
  }
  const res429 = (e: Error) => (/429|Too Many/i.test(e.message) ? 'Too many checks from your network. Wait a minute and try again.' : e.message);

  const bad = result?.infected.length ?? 0;
  return (
    <>
      <section className="wrap rs-check__hero" aria-labelledby="scan-h">
        <p className="rs-check__eyebrow"><ShieldCheck aria-hidden="true" />Free · no sign-up</p>
        <h1 id="scan-h" className="rs-check__title">Is your GitHub <span>infected?</span></h1>
        <p className="rs-check__lead">
          A worm is spreading through developers&apos; repos. It hides a loader that runs when someone types <code>npm run dev</code> or opens the folder in VS Code, then pushes itself into every repo they can reach. Check any GitHub account in seconds.
        </p>

        <form className="rs-check__form" onSubmit={(e) => { e.preventDefault(); run(name); }}>
          <Github className="rs-check__gh" aria-hidden="true" />
          <input
            placeholder="GitHub username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="GitHub username"
          />
          <button className="btn btn--primary rs-check__go" disabled={busy || !name.trim()}>
            {busy ? <Loader2 className="rs-spin" aria-hidden="true" /> : <Search aria-hidden="true" />}{busy ? 'Checking…' : 'Check'}
          </button>
        </form>
        <p className="rs-check__fine">Reads public repos only. Nothing is stored and you don&apos;t need to sign in.</p>
        {busy && <p className="rs-check__busy" role="status">Reading up to 40 of the most recently updated repos. This takes 10 to 20 seconds…</p>}
        {error && <p className="rs-check__error" role="alert">{error}</p>}
      </section>

      {!result && !busy && (
        <section className="wrap rs-check__looks" aria-labelledby="looks-h">
          <h2 id="looks-h" className="rs-check__h2">What it looks for</h2>
          <ol className="rs-check__grid">
            {LOOKS_FOR.map(([t, d], i) => (
              <li key={t} className="rs-check__card"><span className="rs-check__n">0{i + 1}</span><p className="rs-check__ct">{t}</p><p className="rs-check__cd">{d}</p></li>
            ))}
          </ol>
        </section>
      )}

      {result && (
        <section className="wrap rs-check__result" aria-live="polite">
          <div className={`rs-check__sum ${bad ? 'is-bad' : 'is-ok'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.user.avatar} alt="" className="rs-check__avatar" />
            <div className="rs-check__sumtext">
              <p className="rs-check__who">@{result.user.login}{result.user.name ? ` · ${result.user.name}` : ''}</p>
              <p className="rs-check__verdict">{bad ? `${bad} infected repo${bad === 1 ? '' : 's'} found` : 'No infection found'}</p>
              <p className="rs-check__count">Checked {result.scanned} of {result.total} public repos{result.total > result.scanned ? ' (the most recently updated)' : ''}.</p>
            </div>
            {bad > 0 ? <AlertTriangle className="rs-check__mark" aria-hidden="true" /> : <ShieldCheck className="rs-check__mark" aria-hidden="true" />}
          </div>

          {bad > 0 && (
            <>
              <ul className="rs-check__repos">
                {result.infected.map((r) => (
                  <li key={r.repo} className="rs-check__repo">
                    <div className="rs-check__repohead">
                      <p className="rs-check__reponame">{r.repo}</p>
                      <a href={r.url} target="_blank" rel="noreferrer">Open <ExternalLink aria-hidden="true" /></a>
                    </div>
                    <ul className="rs-check__signs">
                      {[...new Map(r.signs.map((s) => [plain(s.rule), s])).entries()].map(([text, s]) => (
                        <li key={text}><AlertTriangle aria-hidden="true" /><span>{text}<code>{s.file}{s.line ? `:${s.line}` : ''}</code></span></li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <div className="rs-check__todo">
                <h2 className="rs-check__h2">What to do now</h2>
                <ol className="rs-check__grid rs-check__grid--3">
                  {STEPS.map(([t, d], i) => (
                    <li key={t} className="rs-check__card"><span className="rs-check__n">0{i + 1}</span><p className="rs-check__ct">{t}</p><p className="rs-check__cd">{d}</p></li>
                  ))}
                </ol>
              </div>
            </>
          )}

          <div className="rs-check__cta">
            <div>
              <p className="rs-check__ctat">{bad ? 'Clean it up and stop it coming back.' : 'Keep it that way.'}</p>
              <ul className="rs-calc__perks">
                {['Alerts the moment malware lands on your GitHub', 'Bad pushes undone in one click', 'Infected repos blocked before npm install'].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <a href={START_URL} className="btn btn--primary rs-calc__btn">Download RepoSentry <ArrowRight aria-hidden="true" /></a>
          </div>
        </section>
      )}
    </>
  );
}
