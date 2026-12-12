import { useEffect, useRef, useState } from 'react';
import './VoiceWalkthrough.css';

const STEPS = [
  {
    title: "Every call answered",
    heading: "On the first ring, any hour",
    alt: "Call answered",
    image: "/voice-ai/dashboard-live.png",
    caption: "The Voice AI picks up at 7:40am or 11pm, greets the caller in their language and works out what they need."
  },
  {
    title: "Booked against your rules",
    heading: "Only slots you can deliver",
    alt: "Appointment booked",
    image: "/voice-ai/step2-appointments.png",
    caption: "It answers prep and logistics questions, offers only slots your calendar allows, and books, reschedules or cancels — following mid-call changes without restarting."
  },
  {
    title: "Logged or escalated",
    heading: "Nothing disappears into voicemail",
    alt: "Call logged or escalated",
    image: "/voice-ai/step3-transcription.png",
    caption: "Every call, action and outcome is logged against the patient and appointment. Calls that need a person land in an escalation queue inside HealthCo."
  }
];

export function VoiceWalkthrough() {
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
