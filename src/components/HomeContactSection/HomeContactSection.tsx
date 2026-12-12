import { CheckCircle2, Heart, Award, Calendar } from 'lucide-react';
import { BookingFormEmbed } from '../BookingFormEmbed/BookingFormEmbed';
import './HomeContactSection.css';

const REASONS = [
  {
    title: 'Your Report Card first',
    desc: 'We test your phone lines and online booking and send you the results — free.',
  },
  {
    title: '30 minutes, no deck',
    desc: 'We walk through your results and show one fix for your biggest gap.',
  },
  {
    title: 'Works with your RIS',
    desc: 'Two-way Velox sync under a signed agency agreement — live in days, not a quarter.',
  },
  {
    title: 'Data stays in Canada',
    desc: 'Built and operated to PHIPA and PIPEDA requirements, with every action logged.',
  },
];

const STATS = [
  { icon: Heart, label: 'TODAY', value: 'Booked online', accent: '#ef4444', bg: '#fef2f2', filled: true },
  { icon: Award, label: 'DATA', value: 'Held in Canada', accent: '#10b981', bg: '#ecfdf5', filled: false },
  { icon: Calendar, label: 'NEXT', value: '10:30 AM · Ultrasound · Room 2', accent: '#3b82f6', bg: '#eff6ff', filled: false },
];

export function HomeContactSection() {
  return (
    <section className="home-contact-section">
      <div className="container-sm home-contact-grid">
        <div className="home-contact-card">
          <h3>Book a 30-minute walkthrough</h3>
          <p className="home-contact-subtitle">Tell us about your clinic. A founder replies within one business day.</p>

          <BookingFormEmbed />
        </div>

        <div className="home-contact-why">
          <h3>What happens next</h3>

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
