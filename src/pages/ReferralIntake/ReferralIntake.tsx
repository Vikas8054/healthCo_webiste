import { ReferralHero } from '../../components/ReferralHero/ReferralHero';
import { ReferralWalkthrough } from '../../components/ReferralWalkthrough/ReferralWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';

const REFERRAL_TESTIMONIALS = [
  {
    name: 'David Ross',
    role: 'Director of Intake — Apex Specialty Clinic',
    quote: 'Referral AI has completely eliminated manual faxes. We parse PDFs in seconds and match them with existing records with 99% accuracy.',
  },
  {
    name: 'Dr. Clara Alvarez',
    role: 'EMR Lead Architect — Unity Health Group',
    quote: 'The patient entity matching algorithm is exceptionally secure. It automatically prevents duplicate record creation in our EHR ledger.',
  },
  {
    name: 'Sophie G.',
    role: 'Lead Intake Registrar — Crestview Ortho',
    quote: 'No more transcription errors or scanning paper signatures. The OCR parses and structures incoming fax text perfectly.',
  },
  {
    name: 'James Vance',
    role: 'Operations Chief — Tri-State Rehabilitation',
    quote: 'Triage automation prioritizes urgent spine cases instantly. Our referral-to-treatment delay dropped by nearly 3 days.',
  },
];

export function ReferralIntake() {
  return (
    <>
      <ReferralHero />
      <ReferralWalkthrough />
      <TestimonialsSection testimonials={REFERRAL_TESTIMONIALS} />
    </>
  );
}
