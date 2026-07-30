import { TrendingUp } from 'lucide-react';
import { RoadmapItemHero } from '../../components/RoadmapItemHero/RoadmapItemHero';

const FEATURES = [
  'Tracks outbound referral metrics across clinics',
  'Generates secure referral links for doctors to share',
  'Sends WhatsApp outreach to patients directly upon provider referrals',
  'Pre-integrates with major clinical insurance guidelines',
];

export function ReferralCoNetworks() {
  return (
    <RoadmapItemHero
      icon={TrendingUp}
      badge="ReferralCo Networks"
      titleLine1="Outbound Referral"
      titleLine2="Tracking & Leads"
      description="Autonomously manage referral loops to outbound clinics. Track status conversions, verify check-ins, and keep referring doctors thanked."
      features={FEATURES}
      target="Q3 2026 Launch"
      productName="ReferralCo"
    />
  );
}
