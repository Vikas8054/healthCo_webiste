import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import './PatientCommsHero.css';

const IMPACT_ITEMS = [
  'Reaches out automatically via SMS or WhatsApp upon referral sync',
  'Collects digital consent, clinical intake forms, and copays prior to visits',
  'Parses uploaded insurance cards and runs real-time checks',
  'Logs full conversation logs directly inside patient charts',
];

export function PatientCommsHero() {
  return (
    <section className="patient-hero">
      <div className="container">
        <Link to="/platform" className="referral-back">
          <ArrowLeft size={15} /> Back to Platform Hub
        </Link>

        <div className="patient-hero-grid">
          <div className="patient-hero-content">
            <div className="hero-badge">
              <MessageCircle size={14} />
              <span>Intelligent Communications</span>
            </div>

            <h1>
              Patient<br />
              <span className="text-primary">Communications</span>
            </h1>

            <p>
              Autonomously dispatch SMS or WhatsApp updates to guide patients through insurance captures, copays,
              pre-visit surveys, and clinical preps.
            </p>

            <a href="/contact" className="btn-glow">
              Book a Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="patient-impact-card">
            <span className="patient-impact-label">Impact Metric</span>
            <div className="patient-impact-stat">
              <span className="patient-impact-number">85%</span>
              <span className="patient-impact-desc">Forms Completion Rate</span>
            </div>

            <div className="patient-impact-list">
              {IMPACT_ITEMS.map((item) => (
                <div className="patient-impact-item" key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
