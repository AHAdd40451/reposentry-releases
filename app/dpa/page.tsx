import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { COMPANY, CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Data processing terms · RepoSentry', description: 'How RepoSentry processes personal data for the companies that use it (UK GDPR Article 28).', path: '/dpa' });

export default function DpaPage() {
  return (
    <Legal
      title="Data processing terms"
      intro={<p>These terms apply when {COMPANY.name} (company number {COMPANY.number}, registered office {COMPANY.address}; “we”, the processor) processes personal data for a company that uses RepoSentry (“you”, the controller). They meet Article 28 of the UK GDPR, form part of our <a href="/terms">terms of service</a>, and apply automatically to every company plan. If you need a signed copy, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
      sections={[
        {
          id: 'details', title: 'What we process for you',
          body: (
            <table>
              <tbody>
                <tr><th>Subject and purpose</th><td>Providing RepoSentry to you: the team workspace, calls, client access and the protection of your team’s computers, as described in the terms.</td></tr>
                <tr><th>Duration</th><td>While your plan is active, then up to 30 days for export and deletion (and 14 days in rolling backups).</td></tr>
                <tr><th>People concerned</th><td>Your owners, team members, contractors and clients who use RepoSentry, and people mentioned in your content.</td></tr>
                <tr><th>Kinds of data</th><td>Names, emails, profile details; device details; repo check results and suspicious code snippets; git activity (repo, branch, push time and, if you turn it on, commit titles); program names, locations and redacted command lines; alerts; tickets, comments, messages, files, meetings, milestones and notes; call participation.</td></tr>
                <tr><th>Special categories</th><td>None are needed. Please do not put special category data (such as health information) into RepoSentry.</td></tr>
              </tbody>
            </table>
          ),
        },
        {
          id: 'instructions', title: 'Your instructions',
          body: <p>We process your personal data only on your documented instructions, which are these terms, your settings in RepoSentry and what your owners do in the app, unless the law requires otherwise, in which case we will tell you first if the law allows. We will tell you if we think an instruction breaks data protection law.</p>,
        },
        {
          id: 'your-duties', title: 'Your responsibilities',
          body: (
            <ul>
              <li>Have a lawful basis for the processing, and tell your team members and clients what RepoSentry does and what owners can see, before it is installed on their computers.</li>
              <li>Follow the employment and monitoring rules that apply to you, including the ICO’s guidance on monitoring workers where it applies.</li>
              <li>Use the settings RepoSentry gives you, such as whether commit titles are shared and whether clients can see your team, to collect no more than you need.</li>
            </ul>
          ),
        },
        {
          id: 'confidential', title: 'Confidentiality and security',
          body: (
            <>
              <p>Everyone at {COMPANY.short} who can reach your data is bound to keep it confidential. We keep appropriate technical and organisational measures in place, including:</p>
              <ul>
                <li>encryption in transit (TLS) and encrypted file storage, with files opened only through short-lived signed links;</li>
                <li>separation of each customer’s data, and access limited to the people who need it;</li>
                <li>hashed passwords, and notes that people lock encrypted on their own computer;</li>
                <li>scanning on the computer itself, so codebases are not uploaded;</li>
                <li>daily backups kept for 14 days, and monitoring of our systems.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'subprocessors', title: 'Sub-processors',
          body: (
            <>
              <p>You allow us to use the sub-processors below. We have written contracts with each that protect your data at least as well as these terms. We will give you at least 14 days’ notice by email before adding or replacing one, and you may object on reasonable data protection grounds; if we cannot resolve it, you may end your plan and we will refund any prepaid amount for the time after it ends.</p>
              <table>
                <thead><tr><th>Sub-processor</th><th>Purpose</th><th>Location</th></tr></thead>
                <tbody>
                  <tr><td>Amazon Web Services</td><td>Hosting, database, file storage, call server</td><td>Australia</td></tr>
                  <tr><td>Alibaba Cloud (Model Studio)</td><td>AI checks</td><td>Singapore</td></tr>
                  <tr><td>Anthropic</td><td>AI checks</td><td>United States</td></tr>
                  <tr><td>Namecheap (Private Email)</td><td>Service emails</td><td>United States</td></tr>
                  <tr><td>Stripe</td><td>Payments (billing contact details only)</td><td>United States and EU</td></tr>
                </tbody>
              </table>
              <p>Services you connect yourself, such as GitHub, Slack, Microsoft Teams or Discord, receive data on your instruction and are not our sub-processors.</p>
            </>
          ),
        },
        {
          id: 'transfers', title: 'International transfers',
          body: <p>Where your data is transferred outside the UK to a country without a UK adequacy decision, we rely on the UK International Data Transfer Agreement or the UK Addendum to the EU Standard Contractual Clauses with the recipient.</p>,
        },
        {
          id: 'help', title: 'Helping you',
          body: <p>Taking into account what we process, we will help you answer requests from people exercising their rights, and with security, breach notifications, data protection impact assessments and consultations with the ICO. RepoSentry lets owners remove people, files and content themselves; for anything else, email us.</p>,
        },
        {
          id: 'breaches', title: 'Personal data breaches',
          body: <p>We will tell you without undue delay, and within 48 hours of becoming aware, of a personal data breach affecting your data, with the information we have about what happened, the likely effects and what we are doing about it, and we will keep you updated.</p>,
        },
        {
          id: 'end', title: 'When the plan ends',
          body: <p>When your plan ends you can ask us to export your data within 30 days. After that we delete it, and it leaves our rolling backups within a further 14 days, unless the law requires us to keep it.</p>,
        },
        {
          id: 'audits', title: 'Information and audits',
          body: <p>We will give you the information you reasonably need to show these obligations are met. Once a year, or after a breach, you may audit our compliance with 30 days’ notice, at your cost, in a way that keeps other customers’ data and our security safe; we may answer with written answers and documents where that is enough.</p>,
        },
      ]}
    />
  );
}
