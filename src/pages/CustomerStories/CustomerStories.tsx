import { Link } from 'react-router-dom';
import { ArrowLeft, Star, ArrowRight } from 'lucide-react';
import './CustomerStories.css';

const CASE_STUDIES = [
  {
    code: 'BR',
    roi: '2,606 bookings',
    name: 'Brampton community imaging clinic',
    category: 'Full platform',
    desc: 'Founding client since January 2026, running online booking, Voice AI, Referral AI, the Communication Suite and the kiosk. 2,606 appointments booked with zero staff booking time; the Voice AI completed at least 848 bookings after hours and on holidays.',
    location: 'Brampton, Ontario',
  },
  {
    code: 'ON',
    roi: '+13.3%',
    name: 'Four-clinic Ontario cohort',
    category: 'Online booking only',
    desc: 'Four clinics using online booking alone took 1,303 appointments without a phone call between March and August 2026. Volume rose 13.3% between consecutive two-month periods after two-way RIS sync went live.',
    location: 'Greater Toronto Area, Ontario',
  },
  {
    code: 'RF',
    roi: '~5 min',
    name: 'Referral AI at Brampton',
    category: 'Referral AI',
    desc: 'Since June 2026: 3,308 documents processed, 2,464 true referrals, and referral-to-booked time down from up to a business day to about five minutes. Staff save about 10 minutes per referral reviewed.',
    location: 'Brampton, Ontario',
  },
];

export function CustomerStories() {
  return (
    <section className="customers-hero">
      <div className="container">
        <Link to="/" className="referral-back">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="customers-header">
          <div className="hero-badge">
            <Star size={14} />
            <span>Results</span>
          </div>

          <h1>
            Measured on<br />
            <span className="text-primary">live clinics.</span>
          </h1>

          <p>HealthCo has been live in Ontario imaging clinics since January 2026. Here is what the platform data shows, with the period for every number. Named case studies are added as Founding Partner Cohort clinics sign off their results.</p>
        </div>

        <div className="customers-grid">
          {CASE_STUDIES.map((c) => (
            <div className="customer-card" key={c.code}>
              <div className="customer-card-top">
                <span className="customer-code">{c.code}</span>
                <span className="customer-roi">{c.roi}</span>
              </div>
              <h3>{c.name}</h3>
              <span className="customer-category">{c.category.toUpperCase()}</span>
              <p>{c.desc}</p>
              <div className="customer-card-footer">
                <span className="customer-location">{c.location}</span>
                <a href="/contact" className="customer-read-link">
                  Ask for the full data <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
