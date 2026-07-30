import { Link } from 'react-router-dom';
import { ArrowLeft, Star, ArrowRight } from 'lucide-react';
import './CustomerStories.css';

const CASE_STUDIES = [
  {
    code: 'HG',
    roi: '6.4x ROI',
    name: 'Huron Gastro',
    category: 'Gastroenterology Group',
    desc: 'Huron Gastro faced high receptionist turnover and a persistent backlog of over 1,200 un-triaged referral faxes, resulting in...',
    location: 'Michigan, USA',
  },
  {
    code: 'VI',
    roi: '7.1x ROI',
    name: 'Valley Imaging Diagnostics',
    category: 'Radiology & Imaging',
    desc: 'High diagnostic cancellations and patient "no-shows" for expensive MRI and CT procedures (averaging 14% rate) were...',
    location: 'California, USA',
  },
  {
    code: 'CO',
    roi: '5.8x ROI',
    name: 'Cascade Orthopedics',
    category: 'Orthopedic Group',
    desc: 'Inefficient surgical scheduling and slow primary care provider feedback. Referrals from local GPs took days to call back, leadi...',
    location: 'Washington, USA',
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
            <span>Customer Success</span>
          </div>

          <h1>
            Operational ROI &amp;<br />
            <span className="text-primary">Case Studies</span>
          </h1>

          <p>Explore how leading diagnostic networks, multi-site practices, and orthopedic clinics leverage HealthCo to reclaim administrative margins.</p>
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
                  Read Case Study <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
