import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import './SchedulingHero.css';

const FEATURES = [
  {
    title: 'Context-Aware Appointment Matching',
    desc: 'Matches appropriate clinical conditions to the correct provider skillsets, room types, and scheduling blocks.',
  },
  {
    title: 'Multi-Site Schedule Optimization',
    desc: 'Coordinates schedules across multiple physical locations, minimizing provider travel and maximizing utilization.',
  },
  {
    title: 'Staff Overrides & Rules Engine',
    desc: 'Staff retain complete control. Edit provider preferences, lock specific slots, or override AI recommendations in one click.',
  },
  {
    title: 'Calendar AI Engine',
    desc: 'Calendar AI works on a customized logic engine so patients can book appointments through multiple ways.',
  },
];

export function SchedulingHero() {
  return (
    <section className="scheduling-hero">
      <div className="container">
        <Link to="/platform" className="referral-back">
          <ArrowLeft size={15} /> Back to Platform Hub
        </Link>

        <div className="scheduling-hero-grid">
          <div className="scheduling-hero-content">
            <div className="hero-badge">
              <Calendar size={14} />
              <span>Intelligent Scheduling</span>
            </div>

            <h1>
              Intelligent<br />
              <span className="text-primary">Scheduling Engine</span>
            </h1>

            <p>
              Go beyond rigid calendar rules. HealthCo understands clinical contexts, doctor preferences, procedure
              slot widths, and equipment restrictions. It automatically contacts waitlisted patients to backfill
              short-notice cancellations without staff intervention.
            </p>

            <a href="/contact" className="btn-glow">
              Book a Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="scheduling-feature-card">
            {FEATURES.map((f) => (
              <div className="scheduling-feature-item" key={f.title}>
                <div className="scheduling-feature-icon">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
