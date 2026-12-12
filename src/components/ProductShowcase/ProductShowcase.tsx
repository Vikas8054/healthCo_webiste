import { useState, type ReactNode } from 'react';
import { BarChart3, Layers, FileText, Phone, type LucideIcon } from 'lucide-react';
import './ProductShowcase.css';

export type ShowcaseShot = {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
};

// Real HealthCo product screens (dev environment, demo data, patient details masked).
const PLATFORM_SHOTS: ShowcaseShot[] = [
  {
    id: 'overview',
    icon: BarChart3,
    label: 'Operations overview',
    title: 'Every booking channel, one view',
    desc: 'Appointments, automation rate and how much of your volume now books through HealthCo instead of being keyed into the RIS by hand.',
    image: '/platform/analytics-overview.png',
    alt: 'HealthCo analytics dashboard showing platform appointments, automation rate, booking share and an adoption trendline',
  },
  {
    id: 'referrals',
    icon: FileText,
    label: 'Referral queue',
    title: 'Every referral in one queue',
    desc: 'Faxed and emailed requisitions land in one queue — pending review, processed, pending scheduling and scheduled — with modality, scans and referring physician already extracted.',
    image: '/referral-intake/queue-live.png',
    alt: 'HealthCo Referral AI queue with pending review, processed, pending scheduling and scheduled counts',
  },
  {
    id: 'voice',
    icon: Phone,
    label: 'Voice AI',
    title: 'Every call, hour by hour',
    desc: 'Inbound call volume across the day, success rate, average call length and transfers to staff — including the early-morning and evening calls that used to hit voicemail.',
    image: '/voice-ai/dashboard-live.png',
    alt: 'HealthCo Voice AI dashboard showing total inbound calls, success rate, average duration and hourly call volume',
  },
  {
    id: 'channels',
    icon: Layers,
    label: 'Channels & conversion',
    title: 'See where bookings come from',
    desc: 'Volume by channel — online, Voice AI, Referral AI, ReferralCo, kiosk walk-ins and RIS sync — next to the referral pathway from fax received to confirmed appointment.',
    image: '/platform/booking-channels.png',
    alt: 'HealthCo booking volume by method and Referral AI conversion steps',
  },
];

type ProductShowcaseProps = {
  shots?: ShowcaseShot[];
  eyebrow?: ReactNode;
  heading?: string;
  intro?: string;
};

export function ProductShowcase({
  shots = PLATFORM_SHOTS,
  eyebrow = <>INSIDE <span className="brand-name">HealthCo</span></>,
  heading = 'The Today Board your team actually works from',
  intro = 'One screen for bookings, calls and referrals across every location — with every action, human or AI, logged and attributable.',
}: ProductShowcaseProps) {
  const [active, setActive] = useState(0);
  const shot = shots[active] ?? shots[0];

  return (
    <section className="showcase-section">
      <div className="container">
        <div className="showcase-header">
          <span className="lifecycle-subtitle">{eyebrow}</span>
          <h2>{heading}</h2>
          <p>{intro}</p>
        </div>

        {shots.length > 1 && (
          <div className="showcase-tabs" role="tablist" aria-label="Product screens">
            {shots.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`showcase-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <s.icon size={15} />
                {s.label}
              </button>
            ))}
          </div>
        )}

        <div className="showcase-stage">
          <div className="showcase-glow" aria-hidden="true"></div>
          <div className="showcase-window">
            <div className="showcase-window-bar">
              <span className="showcase-dot showcase-dot-red"></span>
              <span className="showcase-dot showcase-dot-yellow"></span>
              <span className="showcase-dot showcase-dot-green"></span>
              <span className="showcase-window-title">HealthCo · {shot.label}</span>
            </div>
            <div className="showcase-image-wrap">
              <img key={shot.id} src={shot.image} alt={shot.alt} className="showcase-image" loading="lazy" />
            </div>
          </div>
          <div className="showcase-caption">
            <h3>{shot.title}</h3>
            <p>{shot.desc}</p>
            <span className="showcase-note">Product screenshot · demo data, patient details masked</span>
          </div>
        </div>
      </div>
    </section>
  );
}
