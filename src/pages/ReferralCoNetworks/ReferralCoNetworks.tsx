import { Send } from 'lucide-react';
import { ReferralCoHero } from '../../components/ReferralCoHero/ReferralCoHero';
import { ProductShowcase, type ShowcaseShot } from '../../components/ProductShowcase/ProductShowcase';
import { GetStartedSection } from '../../components/GetStartedSection/GetStartedSection';
import { AddToChromeCard } from '../../components/AddToChromeCard/AddToChromeCard';
import { isSignUpEnabled } from '../../config/env';

const REFERRALCO_SHOTS: ShowcaseShot[] = [
  {
    id: 'referralco-list',
    icon: Send,
    label: 'ReferralCo referrals',
    title: 'Every link, open and booking — tracked',
    desc: 'See each referral a partner office sends: when the booking link went out, whether the patient opened it, whether they booked, and which ones need a follow-up before the link expires.',
    image: '/referralco/referrals-list.png',
    alt: 'HealthCo ReferralCo referrals list showing links sent, opened, booked and needing follow-up',
  },
];

export function ReferralCoNetworks() {
  return (
    <>
      {/* Falls back to the waitlist card when no sign-up API is configured. */}
      <ReferralCoHero card={isSignUpEnabled ? <AddToChromeCard /> : undefined} />
      <ProductShowcase
        shots={REFERRALCO_SHOTS}
        eyebrow="SEE IT IN THE PRODUCT"
        heading="Your side of every ReferralCo booking"
        intro="The imaging clinic sees every referral a partner office sends, from link sent to appointment booked."
      />
      <GetStartedSection />
    </>
  );
}
