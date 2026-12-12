import { ReferralHero } from '../../components/ReferralHero/ReferralHero';
import { ReferralWalkthrough } from '../../components/ReferralWalkthrough/ReferralWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';

const REFERRAL_PROOF = [
  {
    name: "3,308 documents",
    quote: "Faxes and PDFs processed at one Brampton clinic since Referral AI launched in June 2026 — 2,464 of them true referrals.",
    role: "Brampton, ON · Jun–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "~5 minutes",
    quote: "From referral received to booked appointment, down from up to one business day.",
    role: "Brampton, ON · Jun–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "10 minutes saved",
    quote: "Per referral reviewed, compared with keying the requisition by hand.",
    role: "Brampton, ON · internal estimate",
    tag: "Internal estimate"
  },
  {
    name: "Human checkpoint",
    quote: "Every extracted referral is reviewed by a named staff member before anything books — and every step is logged and attributable.",
    role: "How Referral AI is designed",
    tag: "By design"
  }
];

export function ReferralIntake() {
  return (
    <>
      <ReferralHero />
      <ReferralWalkthrough />
      <TestimonialsSection testimonials={REFERRAL_PROOF} eyebrow="MEASURED AT A LIVE CLINIC" heading="What Referral AI has done so far" />
    </>
  );
}
