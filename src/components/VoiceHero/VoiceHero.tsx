import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, CheckCircle2, ArrowRight, User, Activity } from 'lucide-react';
import './VoiceHero.css';

const FEATURES = [
  'Responds to clinical inquiries in real-time',
  'Understands complex medical modalities, procedures, and doctor schedules',
  'Fills cancellation slots proactively by calling waitlisted patients',
  'Attaches call audio logs and transcription notes back to the EMR',
];

const MESSAGES = [
  { type: 'patient', tag: 'Patient (Inbound)', text: 'Hello, I need to book a diagnostic scan for next week with Dr. Jenkins.' },
  { type: 'ai', tag: 'HealthCo AI', text: 'Hi! I can help you with that. Roster query shows openings for next Tuesday, April 14, at 9:30 AM and 11:00 AM. Do either of those work?' },
  { type: 'patient', tag: 'Patient (Inbound)', text: '9:30 AM works. Also, do I need to fast before the scan?' },
  { type: 'ai', tag: 'HealthCo AI', text: "Great! 9:30 AM is reserved. For Dr. Jenkins' scan, please do not eat or drink anything other than water for 4 hours prior. I've sent these details via SMS." },
] as const;

const CYCLE_LENGTH = MESSAGES.length + 1 + 2; // + EHR badge step + 2 hold ticks before reset

export function VoiceHero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % CYCLE_LENGTH);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="voice-hero">
      <div className="container">
        <Link to="/platform" className="referral-back">
          <ArrowLeft size={15} /> Back to Platform Hub
        </Link>

        <div className="voice-hero-grid">
          <div className="voice-hero-content">
            <div className="hero-badge">
              <Phone size={14} />
              <span>Conversational Voice AI</span>
            </div>

            <h1>
              Voice AI<br />
              <span className="text-primary">Agent Scribe</span>
            </h1>

            <p>
              AI Voice Agent with 14+ languages, 20+ concurrent calls and flexible scheduling acts as both an
              expert inbound receptionist — managing complex schedules and ensuring zero missed calls with a
              personal touch — and a proactive outbound assistant.
            </p>

            <ul className="voice-feature-list">
              {FEATURES.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={16} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a href="/contact" className="btn-glow">
              Book a Demo <ArrowRight size={16} />
            </a>
          </div>

          <div className="voice-phone-frame">
            <div className="voice-phone-notch"></div>

            <div className="voice-phone-mockup">
              <div className="voice-phone-header">
                <span className="voice-phone-dot"></span>
                <div>
                  <p className="voice-phone-title">Voice Call Active</p>
                  <p className="voice-phone-subtitle">Secure AI Receptionist</p>
                </div>
                {/* <div className="voice-phone-wave">
                  <span></span>
                  <span></span>
                </div> */}
              </div>

              <div className="voice-phone-body">
                {MESSAGES.map((m, i) => step > i && (
                  <div
                    key={i}
                    className={`voice-msg-row voice-msg-row-${m.type}`}
                  >
                    {m.type === 'patient' && <span className="voice-avatar"><User size={12} /></span>}
                    <div className={`voice-bubble voice-bubble-${m.type}`}>
                      <span className="voice-bubble-tag">{m.tag}</span>
                      <p>{m.text}</p>
                    </div>
                    {m.type === 'ai' && <span className="voice-avatar voice-avatar-ai"><Activity size={12} /></span>}
                  </div>
                ))}

                {step > MESSAGES.length && (
                  <div className="voice-ehr-badge">
                    <CheckCircle2 size={13} /> Scheduled &amp; committed to Epic EHR ID #9412
                  </div>
                )}
              </div>

              <div className="voice-phone-footer">
                <span className="voice-live-badge">
                  <span className="voice-live-dot"></span> Live Sync
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
