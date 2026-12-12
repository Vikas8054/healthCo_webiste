import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import './PatientCommsHero.css';

const IMPACT_ITEMS = [
  'Sends one-time booking, reschedule and cancellation links',
  'Reminders at confirmation, one week, 48 hours and 24 hours',
  'No-show recovery sequences that rebook missed appointments',
  'Every message tied to the patient record and the audit log',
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
              <span>Communication Suite</span>
            </div>

            <h1>
              Prepared patients.<br />
              <span className="text-primary">Fewer empty rooms.</span>
            </h1>

            <p>
              Two-way SMS and email anchored to the patient record and appointment status — replacing the three or four
              separate tools most clinics run. Confirmations, preparation instructions and reminders go out
              automatically, and patients can reply.
            </p>

            <a href="/contact" className="btn-glow">
              Book a Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="patient-impact-card">
            <span className="patient-impact-label">Status</span>
            <div className="patient-impact-stat">
              <span className="patient-impact-number">New</span>
              <span className="patient-impact-desc">Live with early cohort clinics, launched August 2026</span>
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
