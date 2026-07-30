import { ArrowRight, Sparkles, ShieldCheck, Database, Clock } from 'lucide-react';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>
      
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>AI-Powered Healthcare Operations Platform</span>
            </div>
            
            <h1 className="hero-title">
              From <span className="text-primary">Appointment</span><br />
              to Outcome.
            </h1>
            
            <p className="hero-desc">
              The AI operating system that automates appointments, referrals, scheduling, patient communications, and clinic operations—so you can focus on what matters.
            </p>
            
            <div className="hero-buttons">
              <a href="/contact" className="btn-glow">
                Book a Demo <ArrowRight size={16} />
              </a>
              {/* <a href="#features" className="btn-outline">
                Watch Product Tour
              </a> */}
            </div>
            
            <div className="compliance-badges">
              <div className="compliance-badge">
                <ShieldCheck size={16} />
                <span>PIPEDA Compliant</span>
              </div>
              <div className="compliance-badge">
                <Database size={16} />
                <span>Canadian Residency Compliance</span>
              </div>
              <div className="compliance-badge">
                <Clock size={16} />
                <span>PHIPA Compliant</span>
              </div>
            </div>
          </div>
          
          <div className="dashboard-preview-wrapper">
            <div className="dashboard-frame">
              <div className="dashboard-header">
                <div className="window-controls">
                  <div className="window-control wc-red"></div>
                  <div className="window-control wc-yellow"></div>
                  <div className="window-control wc-green"></div>
                </div>
                <span className="workspace-title">HealthCo Core Workspace</span>
                <div className="sync-badge">
                  <span className="sync-dot"></span>
                  Active Sync
                </div>
              </div>
              <div className="dashboard-img-container">
                <img 
                  src="https://premium-henna.vercel.app/stepsDemo/main_dashboard.png" 
                  alt="Health.Co Appointments Calendar UI" 
                  className="dashboard-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
