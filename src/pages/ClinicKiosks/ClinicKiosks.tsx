import { Monitor } from 'lucide-react';
import { RoadmapItemHero } from '../../components/RoadmapItemHero/RoadmapItemHero';

const FEATURES = [
  'Unauthenticated digital patient check-in screens',
  'Collects signatures for HIPAA documents and clinic consent forms',
  'Interactive payment terminals for in-clinic patient copays',
  'Syncs check-in status directly to EHR provider timelines',
];

export function ClinicKiosks() {
  return (
    <RoadmapItemHero
      icon={Monitor}
      badge="Clinic Kiosks"
      titleLine1="Physical Check-In"
      titleLine2="Tablet Kiosks"
      description="Replace physical clipboards with high-fidelity clinic kiosks. Automate pre-registrations, signed forms, and insurance updates at check-in."
      features={FEATURES}
      target="Q4 2026 Launch"
      productName="Clinic Kiosks"
    />
  );
}
