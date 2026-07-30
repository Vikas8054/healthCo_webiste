import { VoiceHero } from '../../components/VoiceHero/VoiceHero';
import { VoiceWalkthrough } from '../../components/VoiceWalkthrough/VoiceWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';
import { ModuleCTA } from '../../components/ModuleCTA/ModuleCTA';

const VOICE_TESTIMONIALS = [
  {
    name: 'Chloe Simmons, NP',
    role: 'Nurse Practitioner — Lakeside Health',
    quote: 'The ambient scribe separates speaker roles accurately. I can focus completely on my patients rather than looking at my computer screen.',
  },
  {
    name: 'Dr. Neil Patel',
    role: 'Cardiologist — Metro Heart Center',
    quote: 'Speech-to-text is extremely fast with specialized medical terms and drug modalities. The EHR sync is practically instantaneous.',
  },
  {
    name: 'Rebecca L.',
    role: 'Clinic Owner — Apex Clinical Care',
    quote: 'Our answer rates are up and patient drop-off is down because the automated Voice Agent covers lines 24/7. Highly recommended.',
  },
  {
    name: 'Dr. Arthur Vance, MD',
    role: 'Lead Physician — Valley Family Medicine',
    quote: 'The Voice AI ambient scribe captures phone consults and updates scheduling ledgers automatically with incredible accuracy. It saves me hours of dictation every day.',
  },
];

export function VoiceAI() {
  return (
    <>
      <VoiceHero />
      <VoiceWalkthrough />
      <TestimonialsSection testimonials={VOICE_TESTIMONIALS} />
      <ModuleCTA moduleName="Voice AI" />
    </>
  );
}
