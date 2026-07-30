import { Layers } from 'lucide-react';
import { RoadmapItemHero } from '../../components/RoadmapItemHero/RoadmapItemHero';

const FEATURES = [
  'Pre-configured LLM rules matching specific specialty fields',
  'Specialized symptom extraction (e.g. orthopedic vs gastroenterology fields)',
  'Integration templates mapped to specialty EHR modules',
  'Optimized patient pathways for modalities like Ultrasound, MRI, CT',
];

export function SpecialtyWorkflowPacks() {
  return (
    <RoadmapItemHero
      icon={Layers}
      badge="EHR Specialty Workflow Packs"
      titleLine1="Pre-Mapped"
      titleLine2="Specialty Rules"
      description="Boost clinical efficiency with rules pre-configured for your specialty registry. No setup required to begin routing diagnostics and specialized procedures."
      features={FEATURES}
      target="Q1 2027 Launch"
      productName="EHR Specialty Workflow Packs"
    />
  );
}
