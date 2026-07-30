import React from 'react';
import { Activity, Shield, Heart, Sparkles, Plus, UserCheck } from 'lucide-react';
import './Marquee.css';

export function Marquee() {
  return (
    <section className="marquee-section">
      <span className="marquee-title">Trusted by Healthcare Leaders</span>
      <div className="container-sm">
        <div className="marquee-container">
          <div className="marquee-gradient-l"></div>
          <div className="marquee-gradient-r"></div>
          
          <div className="marquee-track">
            {/* Repeat twice for continuous marquee effect */}
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><Activity size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">HealthPlus</span>
                    <span className="marquee-text-sub">CLINICS</span>
                  </div>
                </div>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><Shield size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">MediCare</span>
                    <span className="marquee-text-sub">GROUP</span>
                  </div>
                </div>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><Heart size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">LifeLine</span>
                    <span className="marquee-text-sub">HEALTH NETWORK</span>
                  </div>
                </div>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><Sparkles size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">PrimeDiag</span>
                    <span className="marquee-text-sub">DIAGNOSTICS</span>
                  </div>
                </div>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><Plus size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">CorePoint</span>
                    <span className="marquee-text-sub">MEDICAL CENTRES</span>
                  </div>
                </div>
                <div className="marquee-item">
                  <div className="marquee-icon-box"><UserCheck size={18} className="marquee-icon" /></div>
                  <div>
                    <span className="marquee-text-main">WellMed</span>
                    <span className="marquee-text-sub">HEALTH GROUP</span>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
