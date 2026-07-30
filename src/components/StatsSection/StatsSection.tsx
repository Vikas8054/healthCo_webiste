import { TrendingUp, DollarSign, Zap, ArrowRight } from 'lucide-react';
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
                Proven Results
              </span>
            </div>
            
            <h2>
              The numbers don't lie.<br/>
              <span className="text-gradient">HealthCo Delivers.</span>
            </h2>
            
            <p className="stats-desc">
              Our AI-powered platform eliminates administrative bottlenecks, turning complex clinical data into instant, evidence-backed clarity for patients and doctors alike.
            </p>
            
            <div className="stats-divider"></div>
            
            <div className="stats-list">
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <TrendingUp size={16} />
                </div>
                <p><strong>6–7X ROI</strong> Within 90 Days</p>
              </div>
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <DollarSign size={16} />
                </div>
                <p>Add on average <strong>$10K</strong> in additional monthly revenue</p>
              </div>
              <div className="stats-list-item">
                <div className="stats-icon-box">
                  <Zap size={16} />
                </div>
                <p><strong>Lightning Fast</strong> Implementation — Signup to automation in under 48 hrs</p>
              </div>
            </div>
            
            <a href="/contact" className="btn-glow btn-shadow">
              Book Demo <ArrowRight size={15} />
            </a>
          </div>
          
          <div className="stats-cards">
            <div className="stat-card">
              <h3>Avg. <CountUp end={6} duration={900} /><span>X</span></h3>
              <div className="stat-card-divider"></div>
              <p>ROI within 90 Days</p>
            </div>
            <div className="stat-card offset-card">
              <h3>&lt;<CountUp end={48} duration={900} /><span> Hrs</span></h3>
              <div className="stat-card-divider"></div>
              <p>Implementation Time</p>
            </div>
            <div className="stat-card">
              <h3><CountUp end={10} duration={900} prefix="$" /><span>K+</span></h3>
              <div className="stat-card-divider"></div>
              <p>Avg. Monthly Revenue Increase</p>
            </div>
            <div className="stat-card offset-card">
              <h3><CountUp end={94} duration={900} /><span>%</span></h3>
              <div className="stat-card-divider"></div>
              <p>Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
