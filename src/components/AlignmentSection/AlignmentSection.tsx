import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sliders, Headset } from 'lucide-react';
import './AlignmentSection.css';

const MODELS = [
  {
    icon: Sliders,
    badgeLeft: 'Software Licensing',
    badgeRight: '< 14 days integration',
    title: 'Self-Serve Platform',
    href: '/solutions/self-serve-platform',
    subtitle: 'DEPLOY CLINICAL AUTOMATION. YOUR TEAM STAYS IN CONTROL.',
    desc: 'Perfect for health networks with dedicated in-house teams. License any combination of our modules and let your staff oversee operations.',
    features: [
      'License only the modules you need (e.g., Scheduling + Patient Comms)',
      'Direct workspace access for administrative teams',
      'Integrates natively with Epic/Athena environments',
      'Technical account manager onboarding and support',
    ],
    priceLabel: 'SHAPE OF PRICING',
    price: '$1,200 - $4,500 / month',
    priceNote: 'Billed per active clinical site and module. No hidden usage fees.',
  },
  {
    icon: Headset,
    badgeLeft: 'Success-Fee Engagement',
    badgeRight: '< 48 hours setup',
    title: 'Fully-Managed Intake',
    href: '/solutions/managed-intake',
    subtitle: 'OFFLOAD YOUR ENTIRE FRONT DESK. PAY ONLY WHEN PATIENTS SHOW UP.',
    desc: 'Health.Co acts as your virtual front office. We configure the platform and deploy our success team to manage faxes, make calls, and book appointments. Pay only for completed visits.',
    features: [
      '100% success-fee alignment—only pay when patients complete visits',
      'No software licenses, no hiring, and no retention worries',
      'Full deployment of all platform modules managed by our specialists',
      'Empathetic patient recall support and rapid triage response included',
    ],
    priceLabel: 'SHAPE OF PRICING',
    price: '$12 - $18 / Completed Visit',
    priceNote: 'Zero setup fees. Zero subscription fees. If the patient does not show, you pay nothing.',
  },
];

export function AlignmentSection() {
  return (
    <section className="alignment-section">
      <div className="container-sm">
        <div className="alignment-header">
          <span className="alignment-tag">COMMERCIAL ALIGNMENT</span>
          <h2>How do you engage? Two alignment models</h2>
          <p>Choose whether to license the software or purchase the completed outcomes directly.</p>
        </div>

        <div className="alignment-grid">
          {MODELS.map((m) => (
            <div className="alignment-card" key={m.title}>
              <div className="alignment-badges">
                <span className="alignment-badge-left">{m.badgeLeft}</span>
                <span className="alignment-badge-right">{m.badgeRight}</span>
              </div>

              <h3>{m.title}</h3>
              <p className="alignment-subtitle">{m.subtitle}</p>
              <p className="alignment-desc">{m.desc}</p>

              <p className="alignment-features-label">FEATURES INCLUDE</p>
              <ul className="alignment-features">
                {m.features.map((f) => (
                  <li key={f}>
                    <Check size={15} className="alignment-check" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="alignment-bottom">
                <div className="alignment-pricing">
                  <p className="alignment-price-label">{m.priceLabel}</p>
                  <p className="alignment-price">{m.price}</p>
                  <p className="alignment-price-note">{m.priceNote}</p>
                </div>

                <Link to={m.href} className="btn-glow alignment-cta">
                  Explore Model <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
