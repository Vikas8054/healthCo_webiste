import { useEffect, useRef, useState } from 'react';
import './PatientCommsWalkthrough.css';

const STEPS = [
  {
    title: "Confirmation & prep",
    heading: "Ready before they arrive",
    alt: "Confirmation SMS",
    image: "/patient-comms/inbox-live.png",
    caption: "The moment an appointment is booked, the patient gets a confirmation and exam-specific prep instructions in their chosen language."
  },
  {
    title: "Self-reschedule & cancel",
    heading: "The slot comes back, not a no-show",
    alt: "Self-reschedule link",
    image: "/patient-comms/step2-scheduling.png",
    caption: "Patients use secure links to reschedule or cancel themselves, so the slot returns to the calendar instead of sitting empty."
  },
  {
    title: "Two-way conversations",
    heading: "Patients can reply",
    alt: "Two-way messages",
    image: "/patient-comms/step3-dashboard.png",
    caption: "Patients reply by SMS or email with questions or change requests. Automation handles the routine; your team steps in where needed."
  },
  {
    title: "Follow-up & recall",
    heading: "After the visit, too",
    alt: "Follow-up timeline",
    image: "/patient-comms/step4-tracker.png",
    caption: "Post-visit check-ins, recall nudges for interval exams such as bone density, and re-engagement for missed visits — all logged against the record."
  }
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
