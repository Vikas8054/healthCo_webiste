import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import './SchedulingHero.css';

const FEATURES = [
  {
    title: 'Modality-aware slots',
    desc: 'Exam durations by modality and sub-type, room mapping, and technologist and sonographer competencies and shifts.',
  },
  {
    title: 'Multi-site, in real time',
    desc: 'Appointments, holds and reschedules sync across every location instantly.',
  },
  {
    title: 'Prep windows & prerequisites',
    desc: 'Fasting and full-bladder windows, and requisition requirements, enforced before a booking commits.',
  },
  {
    title: 'Two-way RIS sync',
    desc: 'Appointments and technician schedules stay aligned with Velox RIS.',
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
              <span>Intelligent Calendar &amp; Online Booking</span>
            </div>

            <h1>
              The only calendar<br />
              <span className="text-primary">that learns your logic.</span>
            </h1>

            <p>
              Imaging clinics have never been able to let patients book themselves — one wrong slot means a wasted room
              or an unprepared patient. HealthCo's calendar holds your rules, so patients can book, reschedule and
              cancel online 24/7 and only ever see appointments you can deliver.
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
