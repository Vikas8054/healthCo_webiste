import { Link } from 'react-router-dom';
import { Check, Users, Clock, ArrowLeft, Info } from 'lucide-react';
import './ManagedIntakeHero.css';

const KEY_PROPOSITIONS = [
  '100% success-based alignment—we only succeed when patients complete their appointments',
  'No software licenses, no scheduler hiring, no coordinator retention worries',
  'Full deployment of all 6 platform modules managed by HealthCo specialists',
  'Empathic call-center support, outbound recall campaigns, and rapid triage response included',
  'Ideal for filling idle diagnostic or specialty provider capacity quickly',
];

export function ManagedIntakeHero() {
  return (
    <section className="selfserve-hero">
      <div className="container">
        <Link to="/" className="referral-back">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="selfserve-hero-grid">
          <div className="selfserve-hero-content">
            <div className="hero-badge">
              <span>Success-Fee Engagement</span>
            </div>

            <h1>Fully-Managed Intake</h1>

            <p className="managed-intro">Offload your entire front desk. Pay only when patients show up.</p>

            <p>
              The ultimate commercial differentiator. If you face scheduler recruitment shortages or want to
              guarantee results, HealthCo acts as your virtual front-office. We configure the entire platform and
              deploy our specialized customer success team to manage faxes, make calls, and book appointments. We
              absorb the risk and are paid a fee ONLY for completed visits.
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
              $12 - $18 <span>/ Completed Visit</span>
            </div>
            <p className="selfserve-price-note">Zero setup fees. Zero subscription fees. If the patient does not show up, you pay nothing.</p>

            <div className="selfserve-price-divider"></div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Users size={17} /></div>
              <div>
                <h4>Target Audience</h4>
                <p>Growth-minded specialty practices (e.g., gastroenterology, orthopedics, cardiology) wanting maximum volume with zero administrative overhead.</p>
              </div>
            </div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Clock size={17} /></div>
              <div>
                <h4>Onboarding &amp; Deployment Time</h4>
                <p>&lt; 48 hours setup</p>
              </div>
            </div>

            <a href="/contact" className="selfserve-btn-dark">Book Onboarding Evaluation Call</a>
            <a href="/contact" className="selfserve-btn-outline">View Comprehensive Pricing Structures</a>

            <div className="managed-alignment-box">
              <Info size={15} />
              <div>
                <h5>Success Alignment Check</h5>
                <p>Under the success-fee model, HealthCo assumes 100% of the operational risk. Because of this, we audit clinic capacity during onboarding to ensure we can achieve target scheduling yields together.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
