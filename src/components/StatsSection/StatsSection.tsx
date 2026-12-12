import { TrendingUp, Clock, Moon, ArrowRight } from 'lucide-react';
import { CountUp } from './CountUp';
import './StatsSection.css';

export function StatsSection() {
  return (
    <section id="stats" className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stats-content">
            <div className="stats-badge-container">
              <span className="stats-badge">
                Measured on live clinics
              </span>
            </div>

            <h2>
              Real clinics. Real volume.<br/>
              <span className="text-gradient">Measured, not modelled.</span>
            </h2>

            <p className="stats-desc">
              Every figure here comes from platform data at a live Ontario imaging clinic running the full HealthCo platform, January–August 2026. No projections, no borrowed averages.
            </p>

            <div className="stats-divider"></div>

            <div className="stats-list">
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <TrendingUp size={16} />
                </div>
                <p><strong>2,600+ appointments</strong> booked with zero staff time — online, by voice or by booking link</p>
              </div>
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <Clock size={16} />
                </div>
                <p><strong>~5 minutes</strong> from faxed referral to booked appointment, down from up to a business day</p>
              </div>
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <Moon size={16} />
                </div>
                <p><strong>848+ bookings</strong> completed by Voice AI after hours and on holidays, while the clinic was closed</p>
              </div>
            </div>

            <a href="/contact" className="btn-glow btn-shadow">
              Book a Demo <ArrowRight size={15} />
            </a>
          </div>

          <div className="stats-cards">
            <div className="stat-card">
              <h3><CountUp end={2600} duration={900} /><span>+</span></h3>
              <div className="stat-card-divider"></div>
              <p>Zero-touch bookings at one clinic</p>
            </div>
            <div className="stat-card offset-card">
              <h3>~<CountUp end={5} duration={900} /><span> min</span></h3>
              <div className="stat-card-divider"></div>
              <p>Referral to booked</p>
            </div>
            <div className="stat-card">
              <h3><CountUp end={3391} duration={900} /></h3>
              <div className="stat-card-divider"></div>
              <p>After-hours &amp; holiday calls answered</p>
            </div>
            <div className="stat-card offset-card">
              <h3><CountUp end={14} duration={900} /><span>+</span></h3>
              <div className="stat-card-divider"></div>
              <p>Languages spoken</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
