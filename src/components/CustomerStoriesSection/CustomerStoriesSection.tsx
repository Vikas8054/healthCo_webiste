import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import './CustomerStoriesSection.css';

const STORIES = [
  {
    tag: 'Gastroenterology Group',
    roi: '6.4x ROI',
    title: 'Huron Gastro',
    desc: 'Referral lag time plummeted from 14 days to 4 minutes. Over 180 diagnostic slots were recovered in the first month, increasing monthly clinic revenue by $84,000 without recruiting additional administrative staff.',
    savings: '$14,200/mo',
  },
  {
    tag: 'Radiology & Imaging',
    roi: '7.1x ROI',
    title: 'Valley Imaging Diagnostics',
    desc: 'No-show rates decreased from 14% to a record 2.2% in under 6 weeks. The Voice AI agent recovered 42 idle scanner hours monthly, driving $54,000 in monthly incremental procedure revenue.',
    savings: '$9,800/mo',
  },
  {
    tag: 'Orthopedic Group',
    roi: '5.8x ROI',
    title: 'Cascade Orthopedics',
    desc: 'Outbound contact latency was slashed from 3 days to under 10 minutes. Lead-to-appointment conversion surged by 41%, and the orthopedic practice booked 88 additional joint replacement candidates in the first 90 days.',
    savings: '$11,500/mo',
  },
];

export function CustomerStoriesSection() {
  return (
    <section className="stories-section">
      <div className="container-sm">
        <div className="stories-header">
          <div>
            <span className="stories-tag">CLIENT SUCCESS STORIES</span>
            <h2>Proven Operational Excellence</h2>
            <p>
              See how leading healthcare groups deploy Health.Co to automate workflows, capture referrals, and
              recover diagnostic slot capacity.
            </p>
          </div>
          <Link to="/resources/customers" className="stories-explore">
            Explore all customer stories <ArrowRight size={14} />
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
                <span className="story-savings">Savings: {s.savings}</span>
                <Link to="/resources/customers" className="story-link">
                  Read Study <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
