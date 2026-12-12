import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, CheckCircle2, ArrowRight, User, Activity } from 'lucide-react';
import './VoiceHero.css';

const FEATURES = [
  'Answers hours, directions, what to bring and exam prep questions',
  "Books through your calendar's rules, so what it commits to you can deliver",
  'Escalates on rules you set — into a queue inside HealthCo, not voicemail',
  'Logs every call, action and outcome against the patient and appointment',
];

const MESSAGES = [
  { type: 'patient', tag: 'Patient (Inbound)', text: 'Hi, my doctor faxed a requisition for an abdominal ultrasound. Can I book for next week?' },
  { type: 'ai', tag: 'HealthCo Voice AI', text: 'I can help with that. I have openings next Tuesday at 9:30 AM and 11:00 AM. Would either work?' },
  { type: 'patient', tag: 'Patient (Inbound)', text: '9:30 AM works. Do I need to fast before the scan?' },
  { type: 'ai', tag: 'HealthCo Voice AI', text: "Great, 9:30 AM is booked. For an abdominal ultrasound, please fast for 8 hours beforehand. I've sent the details by SMS." },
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
              <span>Voice AI Receptionist</span>
            </div>

            <h1>
              Your front desk<br />
              <span className="text-primary">never sleeps.</span>
            </h1>

            <p>
              A 24/7 multilingual receptionist that answers every call, handles bookings, reschedules and cancellations
              directly in your calendar, and escalates to your team only when a call needs a person. Up to 20 calls at
              once, in 14+ languages including English, French, Punjabi and Hindi.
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
                  <p className="voice-phone-title">Call in progress · 7:42 PM</p>
                  <p className="voice-phone-subtitle">HealthCo Voice AI</p>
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
                    <CheckCircle2 size={13} /> Booked in your calendar
                  </div>
                )}
              </div>

              <div className="voice-phone-footer">
                <span className="voice-live-badge">
                  <span className="voice-live-dot"></span> Booked in calendar
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
