import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator } from 'lucide-react';
import { ROICalculatorSection } from '../../components/ROICalculatorSection/ROICalculatorSection';
import { FAQSection } from '../../components/FAQSection/FAQSection';
import './ROICalculatorPage.css';

const FAQS = [
  {
    q: 'Does HealthCo integrate with my current EMR?',
    a: 'Yes. We interface natively with major EHR/EMR platforms using standard HL7 feeds, FHIR Version 4 APIs, and secure database adapters to ensure bi-directional record and calendar synchronization.',
  },
  {
    q: 'Is patient data secure during the ROI calculations?',
    a: 'Absolutely. The calculator is a client-side calculator that runs entirely inside your browser. No clinic operational data, referrals counts, or physician numbers are transmitted or stored on our servers.',
  },
  {
    q: 'Is HealthCo compliant with Canadian health data laws?',
    a: 'Yes. HealthCo is fully compliant with HIPAA, PIPEDA, and PHIPA regulations. All clinical logs, call transcript files, and database records are processed and stored exclusively within Canada.',
  },
  {
    q: 'What is the success-fee engagement model?',
    a: 'Rather than licensing software with static upfront fees, HealthCo acts as your virtual front-office. We configure the entire platform and deploy specialists to check faxes and book slots. You are billed a flat transaction fee ($12 - $18) ONLY for patients who complete their visits.',
  },
];

export function ROICalculatorPage() {
  return (
    <>
      <section className="roicalc-hero">
        <div className="roicalc-glow"></div>
        <div className="container-sm">
          <Link to="/" className="referral-back">
            <ArrowLeft size={15} /> Back to Home
          </Link>

          <div className="roicalc-header">
            <div className="hero-badge">
              <Calculator size={14} />
              <span>ROI Assessment</span>
            </div>

            <h1>
              Calculate Your Clinic's<br />
              <span className="text-primary">Operational Yield</span>
            </h1>

            <p>Estimate the clinical coordinator hours reclaimed and revenue leakage plugged by HealthCo's automated OS.</p>
          </div>
        </div>
      </section>

      <ROICalculatorSection />
      <FAQSection items={FAQS} />
    </>
  );
}
