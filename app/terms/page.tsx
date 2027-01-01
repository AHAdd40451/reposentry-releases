import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { COMPANY, CONTACT_EMAIL, PERSONAL, PLAN } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Terms of service · RepoSentry', description: 'The terms for using RepoSentry.', path: '/terms' });

export default function TermsPage() {
  return (
    <Legal
      title="Terms of service"
      intro={<p>These terms are an agreement between {COMPANY.name}, a company registered in {COMPANY.country} with company number {COMPANY.number}, whose registered office is at {COMPANY.address} (“we”, “us”), and the business or person that creates a RepoSentry account (“you”). By starting a trial or using RepoSentry you accept them. If you accept for a company, you confirm you may bind it.</p>}
      sections={[
        {
          id: 'service', title: 'The service',
          body: (
            <>
              <p>RepoSentry is a desktop app and online service for software teams. It includes a team workspace (board, AI ticket writing and checks, project overviews, chat, calls, meetings, client access, milestones and notes) and protection for the computers it is installed on (repo checks, secret and push guards, GitHub Watch, program checks and alerts).</p>
              <p>RepoSentry is a business service. You must be at least 18 to create an account.</p>
            </>
          ),
        },
        {
          id: 'accounts', title: 'Accounts and seats',
          body: (
            <ul>
              <li>The person who starts the plan is its owner and can add team members and clients and make other people owners.</li>
              <li>On the team plan, each team member, including owners, uses one seat. Clients do not use seats.</li>
              <li>The personal plan is for one person working on their own: it has no team members and no seats, and covers up to {PERSONAL.computers} computers. You can add clients, and you can start a team plan for a company at any time.</li>
              <li>Keep passwords safe and do not share accounts. You are responsible for what happens under your accounts, and for telling us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you think one was misused.</li>
            </ul>
          ),
        },
        {
          id: 'trial', title: 'Free trial, price and payment',
          body: (
            <>
              <ul>
                <li>Your first plan starts with a {PLAN.trialDays}-day free trial. No card is needed to start it; add one before the trial ends to keep going. If you don’t, nothing is charged and the plan stops. Another company you start later has no free trial: it starts when you add a card.</li>
                <li>After the trial, plans are billed monthly in advance in US dollars, plus any tax that applies:
                  <ul>
                    <li>Team: ${PLAN.baseDollars} a month for {PLAN.baseSeats} seats, plus ${PLAN.seatDollars} a month for each extra seat.</li>
                    <li>Personal: ${PERSONAL.dollars} a month for one person, on up to {PERSONAL.computers} computers.</li>
                  </ul>
                </li>
                <li>On the team plan, seats you add are charged straight away for the rest of the current month. If you remove seats, the unused part of the month is credited to your next invoice.</li>
                <li>Each person gets {PLAN.aiTokensPerPerson} AI tokens a month; unused monthly tokens do not carry over. When someone has used theirs, the AI features stop for them until the next month or until more are bought; everything else keeps working. The account’s owner (the company’s owner, or the person on a personal plan) can buy extra AI tokens in packs: on a team plan they are shared by the company. Packs are used after a person’s monthly tokens and do not expire while the plan is active. Where an AI service does not report how many tokens it used, we estimate them from the length of the text.</li>
                <li>Payments are handled by Stripe. If a payment fails, protection and the workspace may pause until it is fixed.</li>
                <li>We may change prices with at least 30 days’ notice. A change applies from your next billing month after the notice.</li>
              </ul>
              <p>Refunds are covered by our <a href="/refunds">refund policy</a>.</p>
            </>
          ),
        },
        {
          id: 'cancel', title: 'Cancelling',
          body: <p>You can cancel any time from billing in the app. The plan stays active until the end of the month you have paid for and does not renew after that.</p>,
        },
        {
          id: 'your-data', title: 'Your content and data',
          body: (
            <>
              <p>You own everything you and your team put into RepoSentry: tickets, messages, files, notes and the rest. You give us permission to store, process and show it only as needed to run RepoSentry for you.</p>
              <p>When we process personal data for your company we do so as your processor under our <a href="/dpa">data processing terms</a>, which form part of these terms. Our <a href="/privacy">privacy policy</a> explains what we collect.</p>
              <p>After a plan ends you can ask us to export your data within 30 days. After that we delete it, except what the law requires us to keep.</p>
            </>
          ),
        },
        {
          id: 'monitoring', title: 'Using RepoSentry fairly with your team',
          body: (
            <>
              <p>RepoSentry shows owners information about their team’s computers and work: check results, alerts, git activity and, if you turn it on, commit titles. If you use it with members, contractors or clients:</p>
              <ul>
                <li>tell them clearly what RepoSentry does and what you can see, before you install it on their computers;</li>
                <li>have a lawful reason to use it, and follow the employment and data protection laws that apply to you;</li>
                <li>use it only for running your projects and protecting your systems, never to watch people in a way the law does not allow.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'acceptable', title: 'What you must not do',
          body: (
            <ul>
              <li>Break the law, or use RepoSentry to harm, harass or spy on anyone.</li>
              <li>Upload malware on purpose, attack or overload the service, or try to reach other customers’ data.</li>
              <li>Copy, resell or reverse-engineer the app, except where the law allows it.</li>
              <li>Use the free GitHub check or the AI features to build a competing product or to get around their limits.</li>
            </ul>
          ),
        },
        {
          id: 'security', title: 'What security software can and cannot do',
          body: <p>RepoSentry greatly lowers the risk from malicious repos, packages and programs, but no security product catches everything. AI verdicts and work checks can be wrong. Keep backups, keep your systems updated and use your own judgement before running code you do not trust.</p>,
        },
        {
          id: 'availability', title: 'Availability and changes',
          body: <p>We work to keep RepoSentry available and secure, but we do not promise it will never be interrupted, for example during maintenance. We improve RepoSentry often and may change or remove features; if we remove something important to a paid plan, we will tell you first.</p>,
        },
        {
          id: 'ip', title: 'Our software',
          body: <p>RepoSentry, its app, design and content belong to {COMPANY.name}. While your plan is active we give you a non-exclusive, non-transferable right to install and use the app for your business. If you send us ideas or feedback, we may use them without owing you anything.</p>,
        },
        {
          id: 'liability', title: 'Liability',
          body: (
            <>
              <p>RepoSentry is provided “as is”. To the extent the law allows, we give no other promises, including that it will meet every need or be free of errors.</p>
              <p>We are not liable for indirect or consequential loss, or for loss of profit, revenue, data or goodwill. Our total liability under these terms in any 12 months is limited to the amount you paid us in those 12 months.</p>
              <p>Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else the law does not allow us to limit.</p>
              <p>You are responsible for claims against us that arise from how you use RepoSentry with your team, including using it without the notice or lawful reason described above.</p>
            </>
          ),
        },
        {
          id: 'ending', title: 'Suspension and ending',
          body: <p>We may suspend or close an account that breaks these terms or puts the service or other customers at risk, and we will explain why unless the law prevents us. You can stop using RepoSentry at any time.</p>,
        },
        {
          id: 'law', title: 'Law and disputes',
          body: <p>These terms are governed by the law of {COMPANY.country}, and its courts have exclusive jurisdiction. If something goes wrong, please email us first; most problems are fixed quickest that way.</p>,
        },
        {
          id: 'changes', title: 'Changes to these terms',
          body: <p>We may update these terms. If a change matters, we will tell account owners at least 30 days before it applies. Continuing to use RepoSentry after that means you accept the new terms.</p>,
        },
      ]}
    />
  );
}
