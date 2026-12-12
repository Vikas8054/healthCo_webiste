import React from 'react';
import { Radiation, Waves, ScanLine, Bone, Activity, HeartPulse } from 'lucide-react';
import './Marquee.css';

const MODALITIES = [
  { Icon: Radiation, name: 'X-RAY', sub: 'WALK-INS HANDLED' },
  { Icon: Waves, name: 'ULTRASOUND', sub: 'PREP-AWARE BOOKING' },
  { Icon: ScanLine, name: 'MAMMOGRAPHY', sub: 'SCREENING & DIAGNOSTIC' },
  { Icon: Bone, name: 'BONE DENSITY', sub: 'BMD · DEXA' },
  { Icon: Activity, name: 'VASCULAR', sub: 'ULTRASOUND' },
  { Icon: HeartPulse, name: 'CARDIOLOGY', sub: 'ECHO · HOLTER · NUCLEAR' },
];

export function Marquee() {
  return (
    <section className="marquee-section">
      <span className="marquee-title">Built for every community imaging modality</span>
      <div className="container-sm">
        <div className="marquee-container">
          <div className="marquee-gradient-l"></div>
          <div className="marquee-gradient-r"></div>

          <div className="marquee-track">
            {/* Repeat twice for continuous marquee effect */}
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {MODALITIES.map(({ Icon, name, sub }) => (
                  <div className="marquee-item" key={name}>
                    <div className="marquee-icon-box"><Icon size={18} className="marquee-icon" /></div>
                    <div>
                      <span className="marquee-text-main">{name}</span>
                      <span className="marquee-text-sub">{sub}</span>
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
