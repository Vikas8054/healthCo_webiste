import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import './CustomerStoriesSection.css';

const STORIES = [
  {
    tag: 'Full platform · Brampton, ON',
    roi: '2,606 bookings',
    title: 'Brampton community imaging clinic',
    desc: 'Our founding client since January 2026. 2,606 appointments booked with zero staff booking time through online booking, Voice AI and referral links — at least 848 of them by Voice AI after hours and on holidays.',
    savings: 'Staff time returned: ~437 hours (Jan–Aug)',
    cta: 'See the data',
  },
  {
    tag: 'Online booking only · 4 Ontario clinics',
    roi: '+13.3%',
    title: 'Ontario online-booking cohort',
    desc: 'Four clinics running online booking alone took 1,303 appointments without a phone call. Volume rose 13.3% between consecutive two-month paid periods after two-way RIS sync went live.',
    savings: 'Bookings: 1,303 (Mar–Aug 2026)',
    cta: 'See the data',
  },
  {
    tag: 'Referral AI · Brampton, ON',
    roi: '~5 min',
    title: 'Referral turnaround',
    desc: 'Since Referral AI went live in June 2026, faxed referrals go from receipt to booked appointment in about five minutes, down from up to a business day. 3,308 documents processed.',
    savings: 'Staff save ~10 min per referral reviewed',
    cta: 'See the data',
  },
];

export function CustomerStoriesSection() {
  return (
    <section className="stories-section">
      <div className="container-sm">
        <div className="stories-header">
          <div>
            <span className="stories-tag">RESULTS FROM LIVE CLINICS</span>
            <h2>What we've measured so far</h2>
            <p>
              Results from HealthCo clinics in Ontario, taken from platform data with the period shown. Named case studies follow as our Founding Partner Cohort reaches its 60-day mark.
            </p>
          </div>
          <Link to="/resources/customers" className="stories-explore">
            See all results <ArrowRight size={14} />
          </Link>
        </div>

        <div className="stories-grid">
          {STORIES.map((s) => (
            <div className="story-card" key={s.title}>
              <div className="story-card-top">
                <span className="story-tag">{s.tag}</span>
                <span className="story-roi">{s.roi}</span>
              </div>
              <h4>{s.title}</h4>
              <p className="story-desc">{s.desc}</p>
              <div className="story-footer">
                <span className="story-savings">{s.savings}</span>
                <Link to="/resources/customers" className="story-link">
                  {s.cta} <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
