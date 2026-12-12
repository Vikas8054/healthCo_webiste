import { ManagedIntakeHero } from '../../components/ManagedIntakeHero/ManagedIntakeHero';
import { DeploymentTimeline } from '../../components/DeploymentTimeline/DeploymentTimeline';

const DEPLOY_STEPS = [
  'We encode your rules and connect to your RIS through one account you provision.',
  'Calls, referrals and booking requests route to HealthCo; our operations team works them through the platform.',
  'Patients are booked straight into your calendar under your rules; anything needing your judgement comes to your team.',
  'A monthly invoice based on booked appointments, plus a quarterly KPI review.',
];

export function ManagedIntake() {
  return (
    <>
      <ManagedIntakeHero />
      <DeploymentTimeline heading="How it runs" steps={DEPLOY_STEPS} />
    </>
  );
}
