import { SelfServeHero } from '../../components/SelfServeHero/SelfServeHero';
import { DeploymentTimeline } from '../../components/DeploymentTimeline/DeploymentTimeline';

const DEPLOY_STEPS = [
  'We encode your rules: modality durations, rooms, staff, prep windows and requisition prerequisites.',
  'You sign the agency agreement and provision one account; we set up and validate two-way RIS sync.',
  'We configure online booking, Voice AI, Referral AI and messages, then train your team — with a named champion at each site.',
  'Go live with a monitored first week, then 30- and 60-day reviews. Billed monthly, month to month.',
];

export function SelfServePlatform() {
  return (
    <>
      <SelfServeHero />
      <DeploymentTimeline heading="How we get you live" steps={DEPLOY_STEPS} />
    </>
  );
}
