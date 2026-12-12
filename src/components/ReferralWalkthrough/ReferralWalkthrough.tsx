import { useEffect, useRef, useState } from 'react';
import './ReferralWalkthrough.css';

const STEPS = [
  {
    title: "Referral queue",
    heading: "One queue for every referral",
    alt: "Referral queue",
    image: "/referral-intake/queue-live.png",
    caption: "Faxes, PDFs, EMR messages and digital requisitions land in one referral queue inside HealthCo, badged with a count so nothing waits unseen."
  },
  {
    title: "AI extraction",
    heading: "Read, even when it's handwritten",
    alt: "AI extraction",
    image: "/referral-intake/step2-ocr.png",
    caption: "Patient demographics, modality and exam, preparation requirements, referring physician details and clinical notes are extracted — handwritten and poor-quality faxes included."
  },
  {
    title: "Staff review",
    heading: "A person approves every referral",
    alt: "Staff review",
    image: "/referral-intake/step3-review.png",
    caption: "A named member of your team checks the extracted record, corrects it if needed and approves. Clinically safer, and what owners and regulators expect."
  },
  {
    title: "Patient books",
    heading: "The clinic never makes the call",
    alt: "Patient booking link",
    image: "/referral-intake/step4-sms.png",
    caption: "The approved referral is matched to the right modality, location and prep window. The patient gets a one-time booking link and books themselves. Every step is logged."
  }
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
                    <img src={s.image} alt={s.alt} />
                  </div>
                </div>
                <div className="walkthrough-card-caption">
                  <h3 className="walkthrough-mobile-title">{s.title}</h3>
                  <h4 className="walkthrough-heading">{s.heading}</h4>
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
