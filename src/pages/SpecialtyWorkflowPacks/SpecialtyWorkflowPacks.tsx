import { Layers } from 'lucide-react';
import { RoadmapItemHero } from '../../components/RoadmapItemHero/RoadmapItemHero';

const FEATURES = [
  'Monthly owner report, emailed automatically, in dollars',
  'Daily work-saved summary for front-desk staff',
  'Utilisation, no-show and throughput trends by site',
  'Built on the Today Board data your team already sees',
];

export function SpecialtyWorkflowPacks() {
  return (
    <RoadmapItemHero
      icon={Layers}
      badge="Owner Reports · Next on the roadmap"
      titleLine1="See the value"
      titleLine2="without a meeting."
      description={'Two reports on our near-term roadmap: an automatic, dollar-denominated monthly report for clinic owners, and a daily work-saved summary for the front desk — for example, "your assistant handled 61 calls and 14 rebookings for you today."'}
      features={FEATURES}
      card={{
        statusLabel: 'Status:',
        statusValue: 'Next on the roadmap · date TBC',
        heading: 'Get notified',
        blurb: "Enter your work email and we'll tell you when owner reports go live.",
        button: 'Notify me',
        successTitle: "You're on the list!",
        successText: "We'll let {email} know when owner reports go live.",
      }}
    />
  );
}
