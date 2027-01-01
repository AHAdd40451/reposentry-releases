import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { COMPANY, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Delete your account · RepoSentry', description: 'How to delete your RepoSentry account, in the app or by email: what is erased, what stays and for how long.', path: '/delete-account' });

/**
 * Google Play links here from the app's page (Data safety). It asks for the app's and the company's name, the steps, what
 * is deleted, what is kept and for how long, and a way to delete some data only (#some-data, linked by itself).
 */
export default function DeleteAccountPage() {
  return (
    <Legal
      title="Delete your account"
      intro={<p>How to delete your account in RepoSentry, the app made by {COMPANY.name}, and what happens to your data. You can do it yourself in the phone app, or ask us by email.</p>}
      sections={[
        {
          id: 'in-the-app', title: 'In the phone app',
          body: (
            <>
              <ol>
                <li>Open RepoSentry on your iPhone or Android phone and sign in.</li>
                <li>Tap <strong>You</strong>, then <strong>Settings</strong>.</li>
                <li>Tap <strong>Delete my account</strong>.</li>
                <li>Read what is deleted, type your password and confirm.</li>
              </ol>
              <p>Your account is deleted straight away. This can’t be undone.</p>
            </>
          ),
        },
        {
          id: 'by-email', title: 'Without the app',
          body: <p>Email <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20account`}>{CONTACT_EMAIL}</a> from the address you sign in with and ask us to delete your account. We check that it is you, delete it within 30 days and write back when it is done.</p>,
        },
        {
          id: 'first', title: 'If you own a company or pay for a plan',
          body: (
            <ul>
              <li><strong>You own a company on RepoSentry:</strong> make someone else its owner in the app first, or email us to close the company and delete its data.</li>
              <li><strong>You have a personal plan:</strong> cancel it first, so you aren’t charged again.</li>
            </ul>
          ),
        },
        {
          id: 'deleted', title: 'What is deleted',
          body: (
            <ul>
              <li>Your name, email address and password</li>
              <li>Your photo and profile details, such as your phone number and job title</li>
              <li>The list of computers and phones you signed in on, and the address your phone gets notifications through</li>
              <li>Your notes, with their folders and pictures</li>
              <li>Your notifications, your encryption keys and your GitHub connection</li>
              <li>Your place in every project, team and chat</li>
            </ul>
          ),
        },
        {
          id: 'kept', title: 'What stays, and for how long',
          body: (
            <ul>
              <li><strong>Messages, tickets, comments and files you shared with a team</strong> stay in that company’s workspace, shown as “Deleted user”, because they are part of the team’s work. They are deleted when the company deletes them or closes its account.</li>
              <li><strong>Billing records:</strong> six years, as UK tax law requires.</li>
              <li><strong>Backups:</strong> what you delete is gone from our encrypted backups within 45 days.</li>
              <li><strong>Server logs:</strong> up to 30 days.</li>
            </ul>
          ),
        },
        {
          id: 'some-data', title: 'Delete some of your data and keep your account',
          body: (
            <>
              <p>In the app you can delete the messages you sent, your notes, your screen recordings, your photo and the details in your profile at any time.</p>
              <p>For anything else, email <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20some%20of%20my%20data`}>{CONTACT_EMAIL}</a> from the address you sign in with and tell us what to delete. We do it within 30 days, and it is gone from our backups within 45 days after that. If it belongs to a company’s workspace, we pass your request to that company, as it decides about that data.</p>
            </>
          ),
        },
      ]}
    />
  );
}
