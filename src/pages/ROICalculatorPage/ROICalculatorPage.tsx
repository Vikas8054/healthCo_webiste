import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator } from 'lucide-react';
import { ROICalculatorSection } from '../../components/ROICalculatorSection/ROICalculatorSection';
import { FAQSection } from '../../components/FAQSection/FAQSection';
import './ROICalculatorPage.css';

const FAQS = [
  {
    q: 'Does HealthCo work with our RIS?',
    a: 'Yes, if you run Velox: two-way sync of appointment data and technician schedules through one account you provision, under a signed agency agreement. We never touch reports or images. On another system? Our approach is portable — ask us and we\'ll tell you honestly where we are.',
  },
  {
    q: 'Are you compliant with Canadian privacy law?',
    a: 'HealthCo is built and operated to PHIPA and PIPEDA requirements, and all data is held in Canada. Your clinic remains the health information custodian; we act as your authorised agent under a signed agreement. No certification exists for PHIPA, so we show you our controls instead.',
  },
  {
    q: 'How is the managed service priced?',
    a: 'Per booked appointment — C$1.20 to C$1.50 depending on volume — plus C$2,500 one-time setup, on a one-year agreement. We compare it with a front-desk hire (C$45–55k a year loaded), not with our software tiers.',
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
              <span>Value Calculator</span>
            </div>

            <h1>
              Estimate it with<br />
              <span className="text-primary">your own numbers.</span>
            </h1>

            <p>See the staff time and after-hours bookings HealthCo could return to your clinic. Every assumption comes from measured data at a live Ontario clinic and is shown under the calculator.</p>
          </div>
        </div>
      </section>

      <ROICalculatorSection />
      <FAQSection items={FAQS} />
    </>
  );
}
