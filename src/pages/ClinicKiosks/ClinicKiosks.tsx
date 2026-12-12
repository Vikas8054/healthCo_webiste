import { Monitor } from 'lucide-react';
import { RoadmapItemHero } from '../../components/RoadmapItemHero/RoadmapItemHero';

const FEATURES = [
  'Self check-in in 14+ languages, written and spoken',
  "Called aloud in English and the patient's language, with room directions",
  'Separates true walk-ins from exams that need a booking — and books the next slot on the spot',
  'Arrival status updates the calendar, the Today Board and your RIS automatically',
];

export function ClinicKiosks() {
  return (
    <RoadmapItemHero
      icon={Monitor}
      badge="Self Check-in Kiosk"
      titleLine1="Your waiting room"
      titleLine2="runs itself."
      description="Patients check themselves in at an iPad in their own language. Arrival updates the calendar automatically, and when a room is ready one click calls the next patient aloud — in English and in their language — and directs them to the right room."
      features={FEATURES}
      card={{
        statusLabel: 'Status:',
        statusValue: 'Live with early cohort clinics · from C$399/month',
        heading: 'Ask about the kiosk',
        blurb: "Enter your work email and we'll send details and pricing. Requires Tier 1 or above, or a Managed Operations engagement; iPad and display supplied at cost.",
        button: 'Send me details',
        successTitle: 'Thanks — details on the way',
        successText: "We'll send kiosk details and pricing to {email}.",
      }}
    />
  );
}
