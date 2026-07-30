import { SelfServeHero } from '../../components/SelfServeHero/SelfServeHero';
import { DeploymentTimeline } from '../../components/DeploymentTimeline/DeploymentTimeline';

const DEPLOY_STEPS = [
  'Staff set calendar parameters, slot rules, and escalation preferences',
  'HealthCo modules operate autonomously within those parameters',
  'Your schedulers monitor faxes and handle complex patient escalations via the unified dashboard',
  'Billed as a straightforward monthly software-as-a-service subscription',
];

export function SelfServePlatform() {
  return (
    <>
      <SelfServeHero />
      <DeploymentTimeline steps={DEPLOY_STEPS} />
    </>
  );
}
