import { useEffect, useRef, useState } from 'react';
import './PatientCommsWalkthrough.css';

const STEPS = [
  {
    title: 'Automated SMS',
    image: '/patient-comms/step1-sms.png',
    caption: 'The AI agent instantly triggers personalized SMS as soon as a referral is received, introducing the practice and starting the intake workflow without staff intervention.',
  },
  {
    title: 'Interactive Appointment Scheduling',
    image: '/patient-comms/step2-scheduling.png',
    caption: 'Patients reschedule or select new appointment slots directly through the secure link, choosing from real-time available scan and provider time slots.',
  },
  {
    title: 'Centralized Practice Dashboard',
    image: '/patient-comms/step3-dashboard.png',
    caption: 'Every SMS, email, and booking event is logged automatically inside a centralized activity timeline, giving staff full visibility into each patient interaction.',
  },
  {
    title: 'Patient Journey Tracker',
    image: '/patient-comms/step4-tracker.png',
    caption: "Track each patient's complete journey — from initial referral sync to confirmed appointment — with a full audit trail of every automated touchpoint.",
  },
];

export function PatientCommsWalkthrough() {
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
