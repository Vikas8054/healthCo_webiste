import { Link } from 'react-router-dom';
import { Tablet, Share2, Stethoscope, ArrowRight } from 'lucide-react';
import './Roadmap.css';

const PHASES = [
  {
    icon: Share2,
    title: 'ReferralCo Networks',
    phase: 'Phase 1 — In Development',
    target: 'Q3 2026',
    desc: 'Autonomously build and track outbound referral flows to network providers, thanking referrers and securing diagnostic slots.',
    href: '/roadmap/referralco',
  },
  {
    icon: Tablet,
    title: 'Clinic Kiosks',
    phase: 'Phase 2 — Design',
    target: 'Q4 2026',
    desc: 'Physical clinic tablets for automated, unauthenticated patient check-in, consent signing, and copay pre-registration.',
    href: '/roadmap/kiosks',
  },
  {
    icon: Stethoscope,
    title: 'EHR Specialty Workflow Packs',
    phase: 'Phase 3 — Planning',
    target: 'Q1 2027',
    desc: 'Pre-built operational maps and LLM guidelines optimized for specific specialties (e.g. gastroenterology, orthopedics).',
    href: '/roadmap/specialties',
  },
];

export function Roadmap() {
  return (
    <section className="roadmap-section">
      <div className="container-sm">
        <div className="roadmap-header">
          <span className="lifecycle-subtitle">FUTURE ROADMAP</span>
          <h1>Platform Growth &amp; Incoming Features</h1>
          <p>
            Explore upcoming modules and expand your clinic operations pipeline. Join waitlists to secure early
            beta access.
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
                  Join Waitlist <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
