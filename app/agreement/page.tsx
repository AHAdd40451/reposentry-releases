import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { COMPANY, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Security Agreement · RepoSentry', description: 'What RepoSentry does on your computer and with your GitHub login when malware uses it, and what you agree to when you sign up.', path: '/agreement' });

/** Shown to people at signup ("I agree to the RepoSentry Security Agreement"). Change AGREEMENT_VERSION in the backend when this changes. */
export default function AgreementPage() {
  return (
    <Legal
      title="Security Agreement"
      intro={
        <>
          <p>Version 19 December 2026. This agreement is between {COMPANY.name} (“we”) and you, the person who uses RepoSentry on a computer. It sits next to our <a href="/terms">Terms of service</a> and <a href="/privacy">Privacy policy</a>.</p>
          <p><strong>In short:</strong> if malware on your computer uses your GitHub login, RepoSentry stops it right away, without waiting for you. It makes you read-only on your company’s repos, switches off every GitHub token saved on that computer for good, and stops pushes from that computer until your company unlocks it. You accept this when you tick the box at signup.</p>
        </>
      }
      sections={[
        {
          id: 'why', title: 'Why this exists',
          body: (
            <>
              <p>Some malware spreads through GitHub. It hides in a project, runs when someone starts that project (for example with <code>npm run dev</code>), then uses that person’s saved GitHub login to put itself into every repo they can push to. Everyone who runs one of those repos gets infected next.</p>
              <p>Stopping it has to happen in minutes, not when someone gets round to it. That is why the steps below run by themselves.</p>
            </>
          ),
        },
        {
          id: 'always', title: 'What RepoSentry does on your computer all the time',
          body: (
            <ul>
              <li>Checks repos you clone or pull for malware, on your computer. Your code is not uploaded; at most a few flagged lines go to our AI check.</li>
              <li>Uses git hooks to check commits and pushes before they leave your computer.</li>
              <li>Looks at running programs for ones that behave like malware.</li>
              <li>If you are in a company: your company’s owner connects their GitHub so RepoSentry can watch pushes to the company’s repos, and your GitHub username is linked to your RepoSentry account so your pushes show under your name.</li>
            </ul>
          ),
        },
        {
          id: 'trigger', title: 'When the steps below happen',
          body: (
            <p>Only when RepoSentry finds malware in a push made with your GitHub login to one of your company’s repos. Unusual code, a maybe or a warning is not enough: it has to be code that harms the people who run it.</p>
          ),
        },
        {
          id: 'automatic', title: 'What happens automatically, without asking you first',
          body: (
            <ol>
              <li><strong>The malware push is undone.</strong> The branch goes back to how it was.</li>
              <li><strong>You become read-only on the company’s repos.</strong> You can still pull and read; you can’t push. What each repo’s access was is kept, so your company can give it back in one click.</li>
              <li><strong>Every GitHub token on that computer is switched off for good.</strong> RepoSentry looks for GitHub tokens saved by git, the GitHub CLI, GitHub Desktop, VS Code, Cursor and similar editors, settings files (such as <code>.env</code>, <code>.npmrc</code>, <code>.netrc</code> and Docker settings) and terminal history, and sends them to GitHub’s public revoke service. GitHub switches them off everywhere, including copies the malware already sent away, and emails you about it. Switched-off tokens can’t be turned back on; you sign in again and make new ones once your computer is clean.</li>
              <li><strong>This computer is signed out of GitHub.</strong> Saved GitHub logins are removed from git, the GitHub CLI and <code>.git-credentials</code>.</li>
              <li><strong>Pushing from this computer is locked</strong> until your company gives your access back.</li>
            </ol>
          ),
        },
        {
          id: 'not', title: 'What RepoSentry does not do',
          body: (
            <ul>
              <li>It does not delete your files, projects or anything other than GitHub logins and tokens.</li>
              <li>Token values are never stored and never sent to us or to your company. They go only to GitHub. Your company sees how many were switched off and where they were found (for example “Cursor, terminal history”), not the tokens.</li>
              <li>It can’t delete your SSH keys or your tokens on other computers. You do that on github.com.</li>
              <li>On a Mac, reading saved logins may show a system prompt asking you to allow it.</li>
            </ul>
          ),
        },
        {
          id: 'mistakes', title: 'If it was a mistake',
          body: (
            <p>Your company can give your write access back at any time, and pushing from your computer unlocks with it. Switched-off tokens stay off; making new ones on GitHub takes a minute. If you think RepoSentry was wrong, tell your company and email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          ),
        },
        {
          id: 'choice', title: 'Your choice',
          body: (
            <p>Accepting this agreement is part of using RepoSentry, because the protection only works if it can act straight away. You can stop at any time by uninstalling the RepoSentry app and asking your company to remove you, or by deleting your account. When this agreement changes, the app asks you to accept the new version.</p>
          ),
        },
      ]}
    />
  );
}
