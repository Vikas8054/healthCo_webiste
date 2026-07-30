import { Link } from 'react-router-dom';
import { Check, Users, Clock, ArrowLeft } from 'lucide-react';
import './SelfServeHero.css';

const KEY_PROPOSITIONS = [
  'License only the modules you need (e.g., Scheduling + Patient Comms)',
  'Direct workspace software access for your administrative teams',
  'Integrates natively with your current Epic/Athena environments',
  'Comprehensive onboarding with technical account manager support',
  'Detailed administrative yield metrics dashboard',
];

export function SelfServeHero() {
  return (
    <section className="selfserve-hero">
      <div className="container">
        <Link to="/" className="referral-back">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="selfserve-hero-grid">
          <div className="selfserve-hero-content">
            <div className="hero-badge">
              <span>Software Licensing</span>
            </div>

            <h1>Self-Serve Platform</h1>

            <p>
              Deploy clinical automation. Your team stays in control. Perfect for health networks and specialty
              groups with dedicated in-house operations teams who want to upgrade their current workflows with
              advanced AI. License any combination of our 6 modules and let your staff oversee the dashboards.
            </p>

            <span className="selfserve-section-label">Key Propositions</span>

            <div className="selfserve-props-grid">
              {KEY_PROPOSITIONS.map((p) => (
                <div className="selfserve-prop-card" key={p}>
                  <span className="selfserve-prop-check"><Check size={13} /></span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="selfserve-price-card">
            <span className="selfserve-price-label">Commercial Shape</span>
            <div className="selfserve-price-value">
              $1,200 - $4,500 <span>/ month</span>
            </div>
            <p className="selfserve-price-note">Billed per active clinical site and module. No hidden usage fees.</p>

            <div className="selfserve-price-divider"></div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Users size={17} /></div>
              <div>
                <h4>Target Audience</h4>
                <p>Multi-site specialty practices, regional diagnostic groups, and health systems with existing clinical schedulers and operations coordinators.</p>
              </div>
            </div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Clock size={17} /></div>
              <div>
                <h4>Onboarding &amp; Deployment Time</h4>
                <p>&lt; 14 days integration</p>
              </div>
            </div>

            <a href="/contact" className="selfserve-btn-dark">Book Onboarding Evaluation Call</a>
            <a href="/contact" className="selfserve-btn-outline">View Comprehensive Pricing Structures</a>
          </div>
        </div>
      </div>
    </section>
  );
}
