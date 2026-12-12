import { ArrowRight, Sparkles, ShieldCheck, Database } from 'lucide-react';
import { HeroVideo } from '../HeroVideo/HeroVideo';
import './HeroSection.css';

const VIDEO_ID = 'k1TudO0BO94';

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
              <span>For Canadian community diagnostic imaging clinics</span>
            </div>
            
            <h1 className="hero-title">
              Every patient<br />
              <span className="text-primary">who tries to book,</span><br />
              books.
            </h1>

            <p className="hero-desc">
              Patients book their own X-ray, ultrasound, mammography, bone density, vascular and cardiology appointments online — safely, 24/7. Every call is answered in 14+ languages, faxed referrals are booked in minutes, and your waiting room runs itself. All inside the RIS you already use.
            </p>
            
            <div className="hero-buttons">
              <a href="/contact" className="btn-glow">
                Book a 30-minute walkthrough <ArrowRight size={16} />
              </a>
              {/* <a href="#features" className="btn-outline">
                Watch Product Tour
              </a> */}
            </div>
            
            <div className="compliance-badges">
              <div className="compliance-badge">
                <ShieldCheck size={16} />
                <span>Built to PHIPA &amp; PIPEDA</span>
              </div>
              <div className="compliance-badge">
                <Database size={16} />
                <span>All data held in Canada</span>
              </div>
            </div>
          </div>
          
          <div className="dashboard-preview-wrapper">
            <HeroVideo videoId={VIDEO_ID} title="the HealthCo explainer video" />
          </div>
        </div>
      </div>
    </section>
  );
}
