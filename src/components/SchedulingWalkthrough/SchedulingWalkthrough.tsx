import { useEffect, useRef, useState } from 'react';
import './SchedulingWalkthrough.css';

const STEPS = [
  {
    title: 'Clinic & Roster Dashboard',
    image: '/scheduling-ai/step1-dashboard.png',
    caption: 'A comprehensive grid panel displaying active physician roster configurations, calendar slot optimization percentages, and quick access to scheduling rules.',
  },
  {
    title: 'Conflict Optimization & Backfilling',
    image: '/scheduling-ai/step2-conflict.png',
    caption: 'The AI solver scans the patient waitlist and backfills any cancellation events instantly, resolving appointment conflicts in seconds while adhering to clinician guidelines.',
  },
  {
    title: 'Device & Room Allocation Matrix',
    image: '/scheduling-ai/step3-device.png',
    caption: 'Ensures precise allocation of specialized clinical assets like scan rooms or hardware devices, matching their real-time availability with matching provider shifts.',
  },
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
