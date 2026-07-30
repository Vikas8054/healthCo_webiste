import { ArrowRight } from 'lucide-react';
import './GetStartedSection.css';

export function GetStartedSection() {
  return (
    <section className="get-started-section">
      <div className="container-sm">
        <div className="get-started-card">
          <div className="get-started-text">
            <span className="get-started-tag">GET STARTED TODAY</span>
            <h2>Ready to reclaim your idle diagnostic capacity?</h2>
            <p>
              Book a live 20-minute operational walkthrough. We will benchmark your current clinical referral
              latency, no-show rate, scheduler hours, and design a custom AI Operating System simulation for your
              clinic.
            </p>
          </div>
          <a href="/contact" className="get-started-cta">
            Schedule Demo <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
