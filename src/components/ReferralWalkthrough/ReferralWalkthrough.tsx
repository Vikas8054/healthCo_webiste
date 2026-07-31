import { useEffect, useRef, useState } from 'react';
import './ReferralWalkthrough.css';

const STEPS = [
  {
    title: 'Referral Queue & Ingestion',
    image: '/referral-intake/step1-queue.png',
    caption: 'Incoming faxes, e-faxes, emails, and physical scanned documents are consolidated into a centralized clinical dashboard queue. The AI automatically registers incoming requests, ready for processing.',
  },
  {
    title: 'Advanced OCR & Classification',
    image: '/referral-intake/step2-ocr.png',
    caption: 'The AI scanner automatically runs high-fidelity clinical optical character recognition (OCR). It maps hand-written signatures, clinical logs, and structured fields, classifying the incoming documents automatically.',
  },
  {
    title: 'Manual Review & Update Information',
    image: '/referral-intake/step3-review.png',
    caption: "The intake specialist reviews the extracted data and clicks 'Approve Referral.' The system automatically sends a secure appointment link to the patient via SMS.",
  },
  {
    title: 'Approved & Send SMS',
    image: '/referral-intake/step4-sms.png',
    caption: 'The system automatically sends a secure appointment link to the patient via SMS. The patient clicks the link and self-schedules their appointment in seconds.',
  },
];

export function ReferralWalkthrough() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.current.findIndex((el) => el === entry.target);
            if (index !== -1) setActiveStep(index);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="walkthrough-section">
      <div className="container walkthrough-grid">
        <div className="walkthrough-sticky-col">
          <div className="walkthrough-sticky">
            {STEPS.map((s, i) => (
              <p key={s.title} className={`walkthrough-step-label ${activeStep === i ? 'active' : ''}`}>
                {activeStep === i && <span className="walkthrough-arrow">↳</span>}
                {s.title}
              </p>
            ))}
          </div>
        </div>

        <div className="walkthrough-steps-col">
          {STEPS.map((s, i) => (
            <div
              className="walkthrough-step"
              key={s.title}
              ref={(el) => { stepRefs.current[i] = el; }}
            >
              <div className={`walkthrough-card ${activeStep === i ? 'active' : ''}`}>
                <div className="walkthrough-mockup-frame">
                  <div className="walkthrough-window">
                    <img src={s.image} alt={s.title} />
                  </div>
                </div>
                <div className="walkthrough-card-caption">
                  <h3 className="walkthrough-mobile-title">{s.title}</h3>
                  <p className="walkthrough-caption">{s.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
