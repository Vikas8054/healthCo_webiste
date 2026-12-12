import { Link } from 'react-router-dom';
import { Check, Users, Clock, ArrowLeft } from 'lucide-react';
import './SelfServeHero.css';

const TIERS = [
  { tier: 'Tier 1', name: 'Online Booking', price: 'from C$799', unit: '/clinic/month', desc: 'Intelligent calendar, online patient booking, Today Board, basic reporting · 1 location' },
  { tier: 'Tier 2', name: 'Pro Document', price: 'C$1,290', unit: '/clinic/month', desc: 'Adds Referral AI and referral automation, unlimited appointments · up to 3 locations' },
  { tier: 'Tier 3', name: 'Pro Voice', price: 'C$1,990', unit: '/clinic/month', desc: 'Adds the inbound Voice AI receptionist · up to 5 locations', featured: true },
  { tier: 'Tier 4', name: 'All-Inclusive', price: 'C$2,990', unit: '/clinic/month', desc: 'Adds outbound voice and advanced analytics' },
];

const ADD_ONS = ['Self Check-in Kiosk from C$399/month', 'SMS C$0.03 each', 'Two-way email included'];

export function SelfServeHero() {
  return (
    <section className="selfserve-hero">
      <div className="container">
        <Link to="/" className="referral-back">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="selfserve-hero-grid">
          <div className="selfserve-hero-content">
            <div className="hero-badge">
              <span>Self-Serve Platform (SaaS)</span>
            </div>

            <h1>Self-Serve Platform</h1>

            <p>
              Your team runs HealthCo; the routine runs itself. For clinics and groups with an in-house front desk that
              want patients booking online, every call answered and referrals booked in minutes. Tiers are
              cumulative — start where your biggest gap is.
            </p>

            <span className="selfserve-section-label">What's included, by tier</span>

            <div className="tier-grid">
              {TIERS.map((t) => (
                <div className={`tier-card ${t.featured ? 'tier-card-featured' : ''}`} key={t.tier}>
                  <div className="tier-card-top">
                    <span className="tier-card-tier">{t.tier}</span>
                    {t.featured && <span className="tier-card-chip">Recommended</span>}
                  </div>
                  <h3 className="tier-card-name">{t.name}</h3>
                  <p className="tier-card-price">
                    {t.price} <span>{t.unit}</span>
                  </p>
                  <p className="tier-card-desc">{t.desc}</p>
                </div>
              ))}
              <div className="tier-addons">
                <span className="tier-addons-label">Add-ons</span>
                <div className="tier-addons-list">
                  {ADD_ONS.map((a) => (
                    <span className="tier-addon" key={a}><Check size={13} /> {a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="selfserve-price-card">
            <span className="selfserve-price-label">Pricing</span>
            <div className="selfserve-price-value">
              C$799 – C$2,990 <span>/ clinic / month</span>
            </div>
            <p className="selfserve-price-note">Plus C$2,000 one-time setup (onboarding, integration, training). Month to month. Prices in CAD, excluding HST.</p>

            <div className="selfserve-price-divider"></div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Users size={17} /></div>
              <div>
                <h4>Who it's for</h4>
                <p>Community imaging clinics running X-ray, ultrasound, mammography, BMD, vascular or cardiology — from single sites to groups of 25. Groups of six or more start with a two-site pilot.</p>
              </div>
            </div>

            <div className="selfserve-price-item">
              <div className="selfserve-price-icon"><Clock size={17} /></div>
              <div>
                <h4>Onboarding</h4>
                <p>Live in days, not a quarter. We onboard eight locations a month.</p>
              </div>
            </div>

            <a href="/contact" className="selfserve-btn-dark">Book a walkthrough</a>
            <a href="/contact" className="selfserve-btn-outline">Ask about group pricing</a>
          </div>
        </div>
      </div>
    </section>
  );
}
