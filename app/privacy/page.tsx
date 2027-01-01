import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { COMPANY, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Privacy policy · RepoSentry', description: 'What RepoSentry collects, why, who processes it, how long it is kept and your rights.', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy policy"
      intro={<p>This policy explains what personal data RepoSentry collects, why, who helps us process it, how long we keep it and the rights you have. RepoSentry is made by {COMPANY.name} (“we”, “us”), a company registered in {COMPANY.country} with company number {COMPANY.number} and its registered office at {COMPANY.address}.</p>}
      sections={[
        {
          id: 'who', title: 'Who is responsible',
          body: (
            <>
              <p><strong>For your account, billing and this website</strong>, {COMPANY.name} is the controller of your personal data.</p>
              <p><strong>For a company’s team workspace</strong> (its tickets, chats, files, meetings, milestones, alerts, and the checks that run on its people’s computers), the company that bought RepoSentry is the controller and we process that data on its behalf, under our <a href="/dpa">data processing terms</a>. If you use RepoSentry through your employer or as a client of one of our customers, they decide what is collected about you; please contact them first.</p>
              <p>You can reach us about privacy at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or by post at {COMPANY.name}, {COMPANY.address}.</p>
            </>
          ),
        },
        {
          id: 'what', title: 'What we collect',
          body: (
            <>
              <h3>Account and company</h3>
              <ul>
                <li>Your name, email address and password (stored only as a one-way hash), your company’s name, your role (owner, team member or client) and the profile details you choose to add, such as a job title, phone number and photo.</li>
                <li>If you sign in with Google or connect GitHub, the account identifier and the details those services share with us.</li>
              </ul>
              <h3>Billing</h3>
              <ul>
                <li>Your plan, number of seats, billing status and invoices. Card details are taken and stored by Stripe; we never see or store your card number.</li>
              </ul>
              <h3>Computers and protection</h3>
              <ul>
                <li>The name and operating system of each computer, a device identifier, the app version, which protections are on and when the computer was last seen.</li>
                <li><strong>Repo checks:</strong> repos are scanned on your computer. We receive the repo’s name and address, the result, and only the few lines that look suspicious, which are sent for an AI verdict. Your codebase is never uploaded.</li>
                <li><strong>Git activity</strong> (company plans): repo and branch names, push times and, only if the company turns it on, commit titles. Never the contents of your code.</li>
                <li><strong>Running programs:</strong> programs are checked on your computer. A program’s name, location and command line, with passwords and tokens removed, are sent to us only when someone asks the AI about it or the company requires these checks.</li>
                <li>Alerts, such as a blocked push, a malicious repo or a program that looks dangerous, which are shown to you and, on company plans, to the company’s owners.</li>
              </ul>
              <h3>The phone app (iPhone and Android)</h3>
              <ul>
                <li>The phone’s name, its system (iOS or Android), a device identifier made by the app, and when it was last used, so your company can see which devices are signed in.</li>
                <li>The microphone is used during calls and meetings you join, and when you record a voice message or speak instead of typing. The camera is used when you turn it on in a call or take a picture to send, and your photos and files are opened only when you choose one to send. The app asks for the camera and microphone first, and you can turn them off in your phone’s settings.</li>
                <li>If you allow notifications, they reach your phone through Google’s or Apple’s notification service. We give it an address for your phone and the text to show, such as who wrote to you and what. We remove the address when you sign out or delete your account.</li>
                <li>The app does not read your contacts or location, uses no advertising identifier, and does not track you across other apps or websites.</li>
              </ul>
              <h3>Team workspace</h3>
              <ul>
                <li><strong>Notes, chats, project documents and the vault are encrypted in transit and at rest.</strong> See <a href="#e2e">What we can and can’t see</a>.</li>
                <li>Tickets, comments, milestones, invoices, meetings and their files, which the company’s people (and, where the owner allows, its clients) work on together.</li>
                <li>Calls run on our own call server. Audio, video and screens pass through it to reach the other people in the call. A call is recorded only when someone in it turns on AI notes or records it, and everyone in the call sees that it is.</li>
                <li>Screen and camera recordings you save in Videos, with their comments, and the transcript and AI notes made from them.</li>
                <li>Daily standup updates you write or speak, and what you ask the AI assistant.</li>
              </ul>
              <h3>Support and this website</h3>
              <ul>
                <li>Messages you send to our support chat or by email.</li>
                <li>This website uses no advertising and no tracking cookies. We count page visits ourselves, with no outside analytics company: the page, the site that linked to it, a campaign tag if the link had one, and the type of device. To count a visitor once a day, your IP address and browser are turned into a scrambled code with a key that is thrown away every day, so the code can’t be traced back to you or linked to another day. Your IP address is not saved with it. If your browser asks sites not to track you, your visit isn’t counted. We also count how many times the app is downloaded, with the browser type, and without recording who downloaded it. Our servers keep short-lived logs, including IP addresses, to keep the service secure.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'e2e', title: 'What we can and can’t see',
          body: (
            <>
              <p>Your notes, chats, project documents and the vault are encrypted in transit and at rest on our servers, so they open at once on every device. Our server can open them to show them to the people allowed to see them and for the AI features. Notes are shown only to the person who wrote them: your company’s owner can’t open them. A note you lock with a notes password is encrypted on your own device first, and we can’t read what you wrote in it. A full description is on our <a href="/security">security page</a>.</p>
              <table>
                <thead><tr><th>We can’t read</th><th>Our server can open (to run the service)</th></tr></thead>
                <tbody>
                  <tr>
                    <td>
                      <ul>
                        <li>What you wrote in a locked note</li>
                        <li>Your notes password</li>
                        <li>Your password</li>
                      </ul>
                    </td>
                    <td>
                      <ul>
                        <li>Notes that aren’t locked, and the titles and pictures of locked ones</li>
                        <li>Chat messages and the files and pictures sent in chat</li>
                        <li>Project documents and vault items</li>
                        <li>Your account, company, people and roles</li>
                        <li>Tickets, comments, milestones, invoices and their files</li>
                        <li>Meetings, recordings in Videos, and AI notes from calls and videos</li>
                        <li>Standup updates and questions to the AI assistant</li>
                        <li>Computer checks, alerts and git activity described above</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
              <h3>How notes, chats, documents and the vault are protected</h3>
              <ul>
                <li>They travel over HTTPS (TLS) and are encrypted with AES-256-GCM before they are saved, so the database holds only unreadable text.</li>
                <li>The key that does this is locked by Amazon Web Services Key Management Service (KMS) and kept only in our server’s memory. Every use of it is recorded in an audit log.</li>
                <li>Files are stored in a private bucket encrypted with a KMS key and opened only through short-lived signed links.</li>
                <li>Our staff do not look at your content, except when you ask us to for support or when the law requires it.</li>
              </ul>
              <h3>How locked notes work</h3>
              <ul>
                <li>The app makes a key from your notes password on your device (PBKDF2, 210,000 rounds) and encrypts the note with AES-256-GCM before it is sent. We keep the encrypted text, and a check value that only tells a right password from a wrong one.</li>
                <li><strong>We can’t recover a notes password.</strong> If you forget it, nobody can open your locked notes, including us. Resetting it deletes them.</li>
              </ul>
              <h3>Older chats and notes</h3>
              <p>Chats were end-to-end encrypted until 18 December 2026, and notes until 21 December 2026. When a member of a chat opens an up-to-date app, it gives our server that chat’s key, and our server opens the older messages and files once and stores them with the encryption described above. Your older notes are opened by your own app and sent back once, to be kept the same way. Chats and notes whose keys are lost can’t be opened by anyone.</p>
              <h3>Limits you should know about</h3>
              <ul>
                <li><strong>This is not end-to-end encryption.</strong> Apart from what you write in locked notes, our server holds the key it needs to run the service.</li>
                <li><strong>Your own device can read them.</strong> The app keeps recent messages and notes on your device to open quickly, and anyone who can use your unlocked device can see them.</li>
                <li><strong>What you take out of a locked note isn’t locked any more.</strong> Turning it into a ticket or copying its text elsewhere sends that text to us like any other ticket or message.</li>
                <li><strong>Speaking instead of typing</strong> sends the recording to be written out. The recording is not kept.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'why', title: 'Why we use it, and on what basis',
          body: (
            <table>
              <thead><tr><th>Purpose</th><th>Lawful basis (UK GDPR)</th></tr></thead>
              <tbody>
                <tr><td>Creating your account and providing RepoSentry: protection, alerts, the team workspace, calls and support</td><td>Contract</td></tr>
                <tr><td>Billing, invoices and tax records</td><td>Contract and legal obligation</td></tr>
                <tr><td>Keeping RepoSentry and its users secure, preventing abuse and fraud, fixing problems</td><td>Legitimate interests</td></tr>
                <tr><td>Service emails: alerts, receipts, summaries and changes to the service</td><td>Contract and legitimate interests</td></tr>
                <tr><td>Processing a company’s team data on its instructions</td><td>The company’s own lawful basis (we act as its processor)</td></tr>
              </tbody>
            </table>
          ),
        },
        {
          id: 'ai', title: 'AI checks',
          body: (
            <>
              <p>Some features use AI models: the verdict on suspicious code, writing tickets from screenshots, checking tickets against pushed code, summaries, and explaining running programs. Each request carries only what that check needs, such as a few lines of code, a ticket and the names of changed files, or a program’s name and location.</p>
              <p><strong>AI notes, transcription and the assistant</strong> run on brainOS, our own AI platform. When someone turns on AI notes in a call, records a video, speaks instead of typing, gives a standup update, asks the assistant or drafts a client update, the audio or text needed for it is sent there. The assistant answers only from what the person asking is allowed to see, and it isn’t given chats or notes.</p>
              <p>We use these providers’ business services, which process the data to give us an answer. We do not sell your data and we do not use your content to train AI models.</p>
            </>
          ),
        },
        {
          id: 'github-login', title: 'When malware uses your GitHub login',
          body: (
            <>
              <p>If RepoSentry finds malware in a push made with your GitHub login to your company’s repos, and you accepted the <a href="/agreement">Security Agreement</a>, the RepoSentry app on your computer finds the GitHub tokens saved there (by git, the GitHub CLI, GitHub Desktop, VS Code, Cursor and similar editors, settings files such as .env, and terminal history) and sends them to GitHub’s revoke service so they stop working. This happens automatically, without asking first.</p>
              <p>Token values are read only for this, go only to GitHub, and are never stored or sent to us or your company. We keep how many were switched off and where they were found (for example “Cursor, terminal history”), and your company sees that on the alert. GitHub emails you about the switched-off tokens under its own privacy policy.</p>
            </>
          ),
        },
        {
          id: 'share', title: 'Who we share it with',
          body: (
            <>
              <p>We share personal data only with the service providers who help us run RepoSentry, under contracts that require them to protect it, and only as much as they need:</p>
              <table>
                <thead><tr><th>Provider</th><th>What for</th><th>Where</th></tr></thead>
                <tbody>
                  <tr><td>Amazon Web Services</td><td>Servers, database, file storage and the call server</td><td>Australia</td></tr>
                  <tr><td>Stripe</td><td>Payments and invoices</td><td>United States and EU</td></tr>
                  <tr><td>Namecheap (Private Email)</td><td>Sending service emails</td><td>United States</td></tr>
                  <tr><td>brainOS (run by {COMPANY.name} on Amazon Web Services)</td><td>AI notes, transcription, standups and the assistant</td><td>Australia</td></tr>
                  <tr><td>Alibaba Cloud (Model Studio)</td><td>AI checks</td><td>Singapore</td></tr>
                  <tr><td>Anthropic</td><td>AI checks</td><td>United States</td></tr>
                  <tr><td>Google (Firebase Cloud Messaging)</td><td>Notifications on Android phones</td><td>United States</td></tr>
                  <tr><td>Apple (Push Notification service)</td><td>Notifications and ringing on iPhone and iPad</td><td>United States</td></tr>
                  <tr><td>GitHub, Google</td><td>Only if you connect them or sign in with them</td><td>United States</td></tr>
                  <tr><td>Slack, Microsoft Teams, Discord</td><td>Only if a company sends alerts there</td><td>United States</td></tr>
                </tbody>
              </table>
              <p>Within a company, owners see the information described in this policy for their team. We may also share data if the law requires it, or with a buyer if our business is sold, in which case this policy continues to apply.</p>
            </>
          ),
        },
        {
          id: 'transfers', title: 'International transfers',
          body: <p>Our servers are in Australia and some providers are in other countries, so your data may be processed outside the UK. Where a country is not covered by a UK adequacy decision, we rely on the UK International Data Transfer Agreement or the UK Addendum to the EU Standard Contractual Clauses, together with the providers’ security measures.</p>,
        },
        {
          id: 'keep', title: 'How long we keep it',
          body: (
            <ul>
              <li><strong>Account and workspace data:</strong> while the account is active. When an account or company is closed we delete it within 30 days, unless you ask us to export it first.</li>
              <li><strong>Deleting your account yourself:</strong> in the phone app, go to You, Settings, then Delete my account, or ask us by email (<a href="/delete-account">the steps</a>). Your name, email, password, photo, profile, encryption keys, devices, notes, notifications and GitHub connection are erased straight away and the account can no longer sign in. Messages, tickets and comments you wrote stay in your company’s workspace, shown as “Deleted user”, because they are part of your team’s shared work. A company’s owner first makes someone else owner, or asks us to close the company.</li>
              <li><strong>Encryption keys:</strong> the keys your app made for older chats and notes are deleted with your account.</li>
              <li><strong>Deleted notes:</strong> kept in Recently Deleted for 30 days so they can be restored, then removed.</li>
              <li><strong>Backups:</strong> database backups are deleted within 45 days.</li>
              <li><strong>Billing records:</strong> six years, as UK tax law requires.</li>
              <li><strong>Server logs:</strong> up to 30 days.</li>
            </ul>
          ),
        },
        {
          id: 'security', title: 'How we protect it',
          body: (
            <ul>
              <li>Notes, chats, project documents and the vault are encrypted at rest with AES-256-GCM, with the key held in AWS Key Management Service (see <a href="#e2e">What we can and can’t see</a>).</li>
              <li>All traffic is encrypted in transit (HTTPS/TLS).</li>
              <li>Files are kept in a private storage bucket encrypted at rest (AES-256) and opened only through short-lived signed links.</li>
              <li>Our servers’ disks and nightly database backups are encrypted, backups are kept in a separate storage bucket and tested by restoring them every month, and every action on our cloud account is recorded in an audit log. More on our <a href="/security">security page</a>.</li>
              <li>Passwords are stored as one-way hashes. Sign-in tokens and encryption keys on your computer are kept in the operating system’s keychain.</li>
              <li>Each company’s data is kept apart from every other company’s, and access inside our team is limited to those who need it.</li>
            </ul>
          ),
        },
        {
          id: 'rights', title: 'Your rights',
          body: (
            <>
              <p>You can delete your account at any time from Settings in the phone app or by email: see <a href="/delete-account">Delete your account</a>.</p>
              <p>Under UK data protection law you can ask to access, correct, delete or export your personal data, to restrict or object to how we use it, and to withdraw consent where we rely on it. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>; we reply within one month.</p>
              <p>If your data is part of a company’s workspace, we will pass your request to that company, as it decides about that data.</p>
              <p>You can also complain to the Information Commissioner’s Office at <a href="https://ico.org.uk">ico.org.uk</a>. We would appreciate the chance to help first.</p>
            </>
          ),
        },
        {
          id: 'children', title: 'Children',
          body: <p>RepoSentry is a business service for adults: you must be at least 18 to create an account. We do not knowingly collect data from children.</p>,
        },
        {
          id: 'changes', title: 'Changes to this policy',
          body: <p>If we change this policy in a way that matters, we will tell account owners by email or in the app before the change takes effect. The date at the top shows when it last changed.</p>,
        },
      ]}
    />
  );
}
