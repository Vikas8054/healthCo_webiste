import { VoiceHero } from '../../components/VoiceHero/VoiceHero';
import { VoiceWalkthrough } from '../../components/VoiceWalkthrough/VoiceWalkthrough';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';
import { ModuleCTA } from '../../components/ModuleCTA/ModuleCTA';

const VOICE_PROOF = [
  {
    name: "3,391 calls",
    quote: "After-hours and holiday calls handled at one Brampton clinic.",
    role: "Brampton, ON · Jan–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "848+ bookings",
    quote: "Completed by the Voice AI while the clinic was closed, with no staff involved.",
    role: "Brampton, ON · Jan–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "About 1 in 2",
    quote: "Callers who stayed on the line past the first minute completed a booking. Around half of all after-hours callers hung up within a minute, likely to call back during opening hours.",
    role: "Brampton, ON · Jan–Aug 2026 · platform data",
    tag: "Platform data"
  },
  {
    name: "~5 minutes",
    quote: "Average time from call start to confirmed appointment.",
    role: "Brampton, ON · Jan–Aug 2026 · platform data",
    tag: "Platform data"
  }
];

export function VoiceAI() {
  return (
    <>
      <VoiceHero />
      <VoiceWalkthrough />
      <TestimonialsSection testimonials={VOICE_PROOF} eyebrow="AFTER HOURS, MEASURED" heading="What Voice AI has done so far" />
      <ModuleCTA moduleName="Voice AI" />
    </>
  );
}
