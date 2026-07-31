import { useEffect, useRef, useState } from 'react';
import './VoiceWalkthrough.css';

const STEPS = [
  {
    title: 'Incoming Call Detection & Routing',
    image: '/voice-ai/step1-call-detection.png',
    caption: 'When a patient calls the clinic, the Voice AI agent picks up, greeting them warmly and identifying the nature of their inquiry using HIPAA-compliant validation.',
  },
  {
    title: 'Real-Time Conversation & Scheduling',
    image: '/voice-ai/step2-appointments.png',
    caption: "The agent answers questions about clinical preps, matches open slots on the provider's calendar, and books appointments autonomously based on predefined workflow rules.",
  },
  {
    title: 'Ambient Transcription',
    image: '/voice-ai/step3-transcription.png',
    caption: "During the call, the conversation is transcribed in real-time. Immediately upon hanging up, the clean audio log and structured notes are synchronized directly back to the patient's chart.",
  },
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
