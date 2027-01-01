import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';

export const metadata: Metadata = pageSeo({ title: 'Cookies · RepoSentry', description: 'RepoSentry’s website uses no tracking cookies.', path: '/cookies' });

export default function CookiesPage() {
  return (
    <Legal
      title="Cookies"
      intro={<p>Short version: this website uses no cookies for tracking, analytics or advertising, so there is nothing to accept or decline.</p>}
      sections={[
        {
          id: 'site', title: 'This website',
          body: (
            <ul>
              <li>We do not use analytics, advertising or tracking cookies, and we do not recognise you from one day to the next.</li>
              <li>We count page visits on our own server without cookies and without saving anything in your browser. The <a href="/privacy">privacy policy</a> says what is counted.</li>
              <li>If you use the support chat, your browser keeps a small token in its local storage so the conversation is still there when you come back. You can clear it at any time in your browser’s settings.</li>
              <li>The download page asks GitHub for the latest version of the app, and the download button counts the download without recording who you are. GitHub may keep its own logs of that request.</li>
            </ul>
          ),
        },
        {
          id: 'app', title: 'The RepoSentry app',
          body: <p>The app keeps you signed in with a token stored in your operating system’s secure storage (Keychain on Mac, Credential Manager on Windows), and keeps a few settings, such as your last open tab, on your computer. These are not cookies and are never shared for tracking.</p>,
        },
        {
          id: 'others', title: 'Other sites',
          body: <p>When you pay, you go to Stripe’s checkout page, and Stripe may set its own cookies there to keep payments secure. Links to other sites, such as GitHub, are covered by those sites’ own policies.</p>,
        },
        {
          id: 'changes', title: 'Changes',
          body: <p>If we ever add cookies that need your consent, we will ask for it first and update this page.</p>,
        },
      ]}
    />
  );
}
