import { Link } from 'react-router-dom';
import { Tablet, Share2, Stethoscope, ArrowRight } from 'lucide-react';
import './Roadmap.css';

const PHASES = [
  {
    icon: Share2,
    title: 'ReferralCo',
    phase: 'In build',
    target: 'Pilot date TBC',
    desc: "Referring offices create a referral and book the patient straight into your calendar while they're still in the room — or send a one-time booking link. Free for referrers, always.",
    cta: 'Join the pilot list',
    href: '/roadmap/referralco',
  },
  {
    icon: Tablet,
    title: 'Self Check-in Kiosk',
    phase: 'Newly launched',
    target: 'Launched August 2026',
    desc: "Multilingual self check-in with spoken call-ins in the patient's own language and automatic status updates. Live with early cohort clinics.",
    cta: 'See kiosk details',
    href: '/roadmap/kiosks',
  },
  {
    icon: Stethoscope,
    title: 'Owner Reports & Work-Saved Summary',
    phase: 'Next',
    target: 'Date TBC',
    desc: 'An automatic monthly report showing owners the value delivered in dollars, and a daily summary showing your front desk the calls and rebookings handled for them.',
    cta: 'Get notified',
    href: '/roadmap/specialties',
  },
];

export function Roadmap() {
  return (
    <section className="roadmap-section">
      <div className="container-sm">
        <div className="roadmap-header">
          <span className="lifecycle-subtitle">ROADMAP</span>
          <h1>What's new, and what's next</h1>
          <p>
            We deepen what already works before building anything new. Here's what has just launched and what's in build.
          </p>
        </div>

        <div className="roadmap-cards">
          {PHASES.map((p) => (
            <div className="roadmap-card" key={p.title}>
              <div className="roadmap-icon">
                <p.icon size={22} />
              </div>
              <span className="roadmap-phase">{p.phase}</span>
              <h3>{p.title}</h3>
              <p className="roadmap-desc">{p.desc}</p>
              <div className="roadmap-footer">
                <span className="roadmap-target">{p.target}</span>
                <Link to={p.href} className="roadmap-cta">
                  {p.cta} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
