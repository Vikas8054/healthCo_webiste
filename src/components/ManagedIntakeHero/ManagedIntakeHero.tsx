import { Link } from 'react-router-dom';
import { Users, Clock, ArrowLeft, Info, CalendarCheck, FileText, Moon, BarChart3, KeyRound } from 'lucide-react';
import './ManagedIntakeHero.css';

const KEY_PROPOSITIONS = [
  { icon: CalendarCheck, title: 'Booking desk', desc: 'Booking, rescheduling and cancellations, run by our team against your calendar' },
  { icon: FileText, title: 'Referral intake', desc: 'Referral AI run end to end, escalating only where your review is required' },
  { icon: Moon, title: 'After-hours coverage', desc: 'After-hours voice, chat and email coverage' },
  { icon: BarChart3, title: 'Quarterly reviews', desc: 'Reviews against agreed KPIs: no-shows, referral turnaround, call capacity' },
  { icon: KeyRound, title: 'One account', desc: 'One account your clinic provisions — fewer system logins in fewer hands' },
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
              <span>Managed Operations</span>
            </div>

            <h1>Managed Operations</h1>

            <p className="managed-intro">We run the booking load. You pay per booked appointment.</p>

            <p>
              If you're short on front-desk staff or about to hire, our trained operations team can take on the work —
              inside HealthCo, on your calendar, under your rules. We handle booking, rescheduling and cancellations,
              referral intake and coordination, reminders and follow-up, and after-hours coverage, with everything in
              your calendar by morning.
            </p>

            <span className="selfserve-section-label">What we take on</span>

            <div className="takeon-grid">
              {KEY_PROPOSITIONS.map((p) => (
                <div className="takeon-card" key={p.title}>
                  <span className="takeon-icon"><p.icon size={18} /></span>
                  <div>
                    <h3 className="takeon-title">{p.title}</h3>
                    <p className="takeon-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="selfserve-price-card">
            <span className="selfserve-price-label">Pricing</span>
            <div className="selfserve-price-value">
              C$1.20 – C$1.50 <span>/ booked appointment</span>
            </div>
            <p className="selfserve-price-note">C$2,500 one-time setup. One-year agreement. Final rate depends on monthly volume. Compare it with a front-desk hire at C$45–55k a year loaded.</p>

            <div className="selfserve-price-divider"></div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Users size={17} /></div>
              <div>
                <h4>Who it's for</h4>
                <p>Imaging clinics hiring for the front desk, struggling to keep booking staff, or wanting after-hours coverage no single hire can provide.</p>
              </div>
            </div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Clock size={17} /></div>
              <div>
                <h4>Onboarding</h4>
                <p>Joins our monthly cohort of eight locations.</p>
              </div>
            </div>

            <a href="/contact" className="selfserve-btn-dark">Book a walkthrough</a>
            <a href="/contact" className="selfserve-btn-outline">Compare with a front-desk hire</a>

            <div className="managed-alignment-box">
              <Info size={15} />
              <div>
                <h5>Before we start</h5>
                <p>Every engagement begins with a signed agency agreement naming HealthCo as your authorised agent for appointment data, and a review of your volumes so the per-appointment rate fits.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
