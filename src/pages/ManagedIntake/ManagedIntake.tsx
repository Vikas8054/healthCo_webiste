import { ManagedIntakeHero } from '../../components/ManagedIntakeHero/ManagedIntakeHero';
import { DeploymentTimeline } from '../../components/DeploymentTimeline/DeploymentTimeline';

const DEPLOY_STEPS = [
  'You route clinical faxes, phone lines, and waitlist requests to HealthCo',
  'HealthCo utilizes the full Platform and dedicated support managers to triage faxes, dial recalls, and message patients',
  'Our team books patients directly into your EHR based on your pre-approved calendars',
  'We invoice you at the end of the month based strictly on verified completed clinical encounters',
];

export function ManagedIntake() {
  return (
    <>
      <ManagedIntakeHero />
      <DeploymentTimeline steps={DEPLOY_STEPS} />
    </>
  );
}
