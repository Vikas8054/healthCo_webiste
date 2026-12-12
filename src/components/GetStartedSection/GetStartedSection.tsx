import { ArrowRight } from 'lucide-react';
import './GetStartedSection.css';

export function GetStartedSection() {
  return (
    <section className="get-started-section">
      <div className="container-sm">
        <div className="get-started-card">
          <div className="get-started-text">
            <span className="get-started-tag">FOUNDING PARTNER COHORT</span>
            <h2>We onboard eight clinic locations a month.</h2>
            <p>
              Start with a free Patient Access Report Card: we call your clinic as a patient would at five different times, check your online booking, and send you the results on one page. Then a 30-minute walkthrough — no deck. Cohort members get setup waived and a 24-month price lock.
            </p>
          </div>
          <a href="/contact" className="get-started-cta">
            Get my free Report Card <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
