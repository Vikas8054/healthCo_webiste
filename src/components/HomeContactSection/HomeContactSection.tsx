import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Send, Check, CheckCircle2, Heart, Award, Calendar } from 'lucide-react';
import './HomeContactSection.css';

const REASONS = [
  {
    title: 'Personalized Walkthrough',
    desc: 'See how our AI scribe and custom auto-scheduler fit your specific clinic workflow.',
  },
  {
    title: 'Tailored to Your Goals',
    desc: 'We customize fields, templates, and EHR integrations for your medical group.',
  },
  {
    title: 'No Obligation Consultation',
    desc: 'Try it out with no upfront commitment, guided by our clinical operations experts.',
  },
  {
    title: 'Secure & Compliant',
    desc: 'Fully HIPAA compliant, SOC2 certified, and secure end-to-end data encryption.',
  },
];

const STATS = [
  { icon: Heart, label: 'VITALS', value: '120/80 mmHg', accent: '#ef4444', bg: '#fef2f2', filled: true },
  { icon: Award, label: 'SECURITY', value: 'HIPAA Certified', accent: '#10b981', bg: '#ecfdf5', filled: false },
  { icon: Calendar, label: 'SCHEDULE', value: '10:30 AM Rivera', accent: '#3b82f6', bg: '#eff6ff', filled: false },
];

export function HomeContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const revertTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (revertTimeout.current) clearTimeout(revertTimeout.current);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (revertTimeout.current) clearTimeout(revertTimeout.current);
    revertTimeout.current = setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="home-contact-section">
      <div className="container-sm home-contact-grid">
        <div className="home-contact-card">
          <h3>Let's Talk About Your Needs</h3>
          <p className="home-contact-subtitle">Fill out the form and our team will get back to you.</p>

          {submitted ? (
            <div className="home-contact-success">
              <Check size={32} />
              <p className="home-contact-success-title">Request Received!</p>
              <p className="home-contact-success-desc">
                Thank you. A Health.Co integration specialist will email you shortly.
              </p>
            </div>
          ) : (
          <form className="home-contact-form" onSubmit={handleSubmit}>
            <div className="home-contact-row">
              <div className="home-contact-field">
                <label htmlFor="hc-name">Full Name</label>
                <input id="hc-name" type="text" placeholder="John Doe" required />
              </div>
              <div className="home-contact-field">
                <label htmlFor="hc-email">Work Email</label>
                <input id="hc-email" type="email" placeholder="john@clinic.org" required />
              </div>
            </div>

            <div className="home-contact-row">
              <div className="home-contact-field">
                <label htmlFor="hc-org">Organization</label>
                <input id="hc-org" type="text" placeholder="St. Mary's General" />
              </div>
              <div className="home-contact-field">
                <label htmlFor="hc-phone">Phone Number</label>
                <input id="hc-phone" type="tel" placeholder="+1 (555) 019-2834" />
              </div>
            </div>

            <div className="home-contact-field">
              <label htmlFor="hc-size">Clinic Size</label>
              <select id="hc-size" defaultValue="">
                <option value="" disabled>Select size...</option>
                <option value="1-5">1-5 providers</option>
                <option value="6-20">6-20 providers</option>
                <option value="21-100">21-100 providers</option>
                <option value="100+">100+ providers</option>
              </select>
            </div>

            <div className="home-contact-field">
              <label htmlFor="hc-message">Message</label>
              <textarea id="hc-message" rows={3} placeholder="Write your clinic automation goals here..." />
            </div>

            <button type="submit" className="home-contact-submit">
              <Send size={16} /> Request Demo
            </button>
          </form>
          )}
        </div>

        <div className="home-contact-why">
          <h3>Why Health.Co?</h3>

          <div className="why-list">
            {REASONS.map((r) => (
              <div className="why-item" key={r.title}>
                <CheckCircle2 size={17} className="why-check" />
                <div>
                  <p className="why-title">{r.title}</p>
                  <p className="why-desc">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="why-stats">
            {STATS.map((s) => (
              <div className="why-stat" key={s.label}>
                <div className="why-stat-icon" style={{ backgroundColor: s.bg, color: s.accent }}>
                  <s.icon size={16} fill={s.filled ? 'currentColor' : 'none'} />
                </div>
                <p className="why-stat-label" style={{ color: s.accent }}>{s.label}</p>
                <p className="why-stat-value">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
