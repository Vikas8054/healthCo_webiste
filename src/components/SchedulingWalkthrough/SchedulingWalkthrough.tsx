import { useEffect, useRef, useState } from 'react';
import './SchedulingWalkthrough.css';

const STEPS = [
  {
    title: "Your rules, encoded",
    heading: "Captured during onboarding",
    alt: "Clinic rules setup",
    image: "/scheduling-ai/step1-dashboard.png",
    caption: "Exam durations, room-to-modality mapping, staff competencies and shifts, prep windows, requisition prerequisites, multi-exam sequencing, buffers and walk-in capacity."
  },
  {
    title: "Only valid slots offered",
    heading: "Every request checked against every rule",
    alt: "Available slots",
    image: "/scheduling-ai/step2-conflict.png",
    caption: "When a patient, the Voice AI or the kiosk asks for availability, the engine returns only slots that satisfy every constraint — two-exam visits included."
  },
  {
    title: "Rooms and staff, as they really are",
    heading: "Capacity follows the roster",
    alt: "Rooms and staff capacity",
    image: "/scheduling-ai/step3-device.png",
    caption: "Three ultrasound rooms but two sonographers on Thursday afternoon means capacity is two. The calendar knows."
  }
];

export function SchedulingWalkthrough() {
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
                  <div className={`walkthrough-window ${"narrow" in s && s.narrow ? 'walkthrough-window-narrow' : ''}`}>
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
