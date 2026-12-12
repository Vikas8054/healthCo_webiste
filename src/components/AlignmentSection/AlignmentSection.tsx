import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sliders, Headset } from 'lucide-react';
import './AlignmentSection.css';

const MODELS = [
  {
    icon: Sliders,
    badgeLeft: 'Self-Serve Platform (SaaS)',
    badgeRight: 'Live in days, not a quarter',
    title: 'Self-Serve Platform',
    href: '/solutions/self-serve-platform',
    subtitle: 'YOUR TEAM RUNS IT. THE ROUTINE RUNS ITSELF.',
    desc: 'For clinics with an in-house front desk that want patients booking online, every call answered and referrals booked in minutes. Choose a tier; tiers are cumulative.',
    features: [
      'Four tiers, from online booking to the full platform',
      'Today Board and full audit trail for your team',
      'Two-way sync with Velox RIS',
      'White-glove onboarding and staff training included',
    ],
    priceLabel: 'SHAPE OF PRICING',
    price: 'C$799 – C$2,990 / clinic / month',
    priceNote: 'Plus C$2,000 one-time setup. Month to month. SMS C$0.03; email included. Prices exclude HST.',
    cta: 'Explore Self-Serve',
  },
  {
    icon: Headset,
    badgeLeft: 'Managed Operations',
    badgeRight: 'Priced per booked appointment',
    title: 'Managed Operations',
    href: '/solutions/managed-intake',
    subtitle: 'WE RUN THE BOOKING LOAD. YOU PAY PER BOOKED APPOINTMENT.',
    desc: 'Our trained operations team works inside HealthCo on your behalf — booking, rescheduling, referral coordination, reminders and after-hours coverage — so your team can focus on the patients in front of them.',
    features: [
      'Pay per booked appointment — no software subscription',
      'Covers the booking, referral and after-hours load for a fraction of a front-desk hire',
      'Full platform included, operated by HealthCo',
      'Quarterly reviews on no-shows, referral turnaround and call coverage',
    ],
    priceLabel: 'SHAPE OF PRICING',
    price: 'C$1.20 – C$1.50 / booked appointment',
    priceNote: 'Plus C$2,500 one-time setup. One-year agreement. Final rate depends on monthly volume.',
    cta: 'Explore Managed Operations',
  },
];

export function AlignmentSection() {
  return (
    <section id="commercial" className="alignment-section">
      <div className="container-sm">
        <div className="alignment-header">
          <span className="alignment-tag">TWO WAYS TO WORK WITH US</span>
          <h2>Run it yourself, or have us run it</h2>
          <p>License the software and your team operates it — or let our operations team run your booking, referral and after-hours load for you.</p>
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
                  {m.cta} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
