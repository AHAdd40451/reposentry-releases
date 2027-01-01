import type { Metadata } from 'next';
import { pageSeo } from '@/lib/seo';
import { Legal } from '@/components/Legal';
import { CONTACT_EMAIL, PLAN } from '@/lib/config';

export const metadata: Metadata = pageSeo({ title: 'Refund policy · RepoSentry', description: 'Free trial, cancelling and refunds for RepoSentry.', path: '/refunds' });

export default function RefundsPage() {
  return (
    <Legal
      title="Refund policy"
      intro={<p>We want you to be sure before you pay, which is why every plan starts with a free trial. This page explains when you are charged and when you can get money back.</p>}
      sections={[
        {
          id: 'trial', title: 'The free trial',
          body: <p>Your first plan starts with {PLAN.trialDays} days free, with no card needed. Nothing is charged during the trial; if you don’t add a card before it ends, you pay nothing at all. Another company you start later has no free trial and starts when you add a card.</p>,
        },
        {
          id: 'monthly', title: 'Monthly payments',
          body: (
            <>
              <p>After the trial the plan is billed monthly in advance. You can cancel any time; the plan stays active until the end of the month you paid for and is not charged again.</p>
              <p>We do not refund part of a month or unused seats, except as described below or where the law requires it.</p>
            </>
          ),
        },
        {
          id: 'seats', title: 'Adding and removing seats',
          body: <p>Seats you add are charged at once for the rest of the month. If you remove seats, the unused part of the month is credited to your next invoice rather than paid back to your card.</p>,
        },
        {
          id: 'ai', title: 'AI token packs',
          body: <p>If you buy extra AI tokens and use none of them, you can ask for a refund within 14 days of buying. Once some have been used, packs are not refundable.</p>,
        },
        {
          id: 'problems', title: 'If something went wrong on our side',
          body: <p>If you were charged by mistake, charged twice, or could not use RepoSentry for a long time because of a problem on our side, email us within 30 days of the charge and we will put it right, including a refund where that is fair.</p>,
        },
        {
          id: 'consumers', title: 'If you are a consumer in the UK',
          body: <p>RepoSentry is sold to businesses. If you buy as an individual for personal use, you have the right to cancel within 14 days of your first payment. Because the service starts straight away at your request, we may keep a share of the price for the days you used it.</p>,
        },
        {
          id: 'how', title: 'How to ask for a refund',
          body: <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the account owner’s address with your company name and the date of the charge. We reply within two working days, and approved refunds go back to the card you paid with, usually within 5 to 10 days. Please contact us before opening a dispute with your bank; it is almost always faster.</p>,
        },
      ]}
    />
  );
}
