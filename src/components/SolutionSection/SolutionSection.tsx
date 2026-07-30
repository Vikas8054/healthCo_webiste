import { useEffect, useRef, useState } from 'react';
import { Phone, FileText, UserCheck, MessageSquare, TrendingUp, X, Check, ArrowRight } from 'lucide-react';
import './SolutionSection.css';

const STEPS = [
  {
    icon: Phone,
    title: 'Voice AI',
    badge: 'Voice transcription',
    accent: '#10b981',
    accentBg: '#ecfdf5',
    desc: "Health.Co's conversational Voice AI answers calls 24/7, schedules appointments, and handles reminders with human-like empathy.",
    without: [
      { title: 'Busy Hotline Queues', desc: 'Patients wait on hold or get dropped, leading to a 35% drop-off rate.' },
      { title: 'Manual Reminders', desc: 'Schedulers spend 3+ hours daily making outreach calls that end in voicemail.' },
      { title: 'No After-Hours Support', desc: 'Patients cannot schedule or verify appointments outside of clinic hours.' },
    ],
    withHealth: [
      { title: '24/7 Empathetic Response', desc: 'Conversational Voice AI answers calls instantly, resolving queries in real-time.' },
      { title: 'Smart Outbound Outreach', desc: 'Autonomously checks compliance and delivers pre-procedure fasting advice.' },
      { title: 'Instant Voice Booking', desc: 'Patients can reschedule their slot live via phone call with immediate sync.' },
    ],
  },
  {
    icon: FileText,
    title: 'Referral AI',
    badge: 'Automated parsing',
    accent: '#ef4444',
    accentBg: '#fef2f2',
    desc: 'AI/OCR extracts patient data from PDFs, scanned faxes, and medical records with 99.8% parsing accuracy.',
    without: [
      { title: 'Manual Referral Intake', desc: 'Staff manually transcribes data from faxes and scanned PDFs, creating delays.' },
      { title: 'Error-Prone Triaging', desc: 'Misread doctor notes or missing fields cause intake mistakes and delays.' },
      { title: 'Disconnected EHR Systems', desc: 'Manual copy-pasting of patient records between disconnected platforms.' },
    ],
    withHealth: [
      { title: '99.8% AI Intake Accuracy', desc: 'Instant OCR extraction extracts clinical details automatically from PDFs.' },
      { title: 'Clinical Data Validation', desc: 'Intelligently checks files for required fields and signatures before routing.' },
      { title: 'Referral Dashboard', desc: 'Track intake progress and receive automated confirmation receipts.' },
    ],
  },
  {
    icon: UserCheck,
    title: 'Clinic Calendar Rules',
    badge: 'Conflict resolution',
    accent: '#f59e0b',
    accentBg: '#fffbeb',
    desc: 'Applies customized calendar rules, provider requirements, and working hours to schedule slots efficiently.',
    without: [
      { title: 'Scheduling Bottlenecks', desc: 'Endless back-and-forth phone calls and manual clinician/room matches.' },
      { title: 'Provider Shift Chaos', desc: 'Tracking complex shift rules, doctor preferences, and hours on spreadsheets.' },
      { title: 'Lost Calendar Slots', desc: 'Cancelled slots remain empty due to slow manual waitlist coordination.' },
    ],
    withHealth: [
      { title: 'Smart Rules Engine', desc: 'Automated scheduling balances rules, slots, and modalities with zero conflict.' },
      { title: 'Calendar Optimization', desc: 'Intelligently matches provider, technician, room, and equipment requirements.' },
      { title: 'Dynamic Capacity', desc: 'Reclaims idle clinic hours and maintains high volume efficiency.' },
    ],
  },
  {
    icon: MessageSquare,
    title: 'Public Partner Booking',
    badge: 'Patient self-book',
    accent: '#6366f1',
    accentBg: '#eef2ff',
    desc: 'Provides a secure, unauthenticated booking wizard for patients arriving via referral links or SMS short codes.',
    without: [
      { title: 'Phone Tag Back-and-Forth', desc: 'Patients must call during business hours to book or change slots.' },
      { title: 'High Login Friction', desc: 'Legacy patient portals require passwords, causing high drop-off rates.' },
      { title: 'Under-Utilized Slots', desc: 'No way for waitlisted patients to claim last-minute cancellations.' },
    ],
    withHealth: [
      { title: 'Secure Self-Booking', desc: 'Patients secure slots via a tokenized SMS link without logging in.' },
      { title: 'Frictionless Wizard', desc: 'A modern, step-by-step wizard guides patients through scheduling.' },
      { title: 'Waitlist Auto-Filling', desc: 'Automatically texts next-in-line patients booking links when slots open.' },
    ],
  },
  {
    icon: TrendingUp,
    title: 'Resource & Rooms Planning',
    badge: 'Resource optimized',
    accent: '#3b82f6',
    accentBg: '#eff6ff',
    desc: 'Manages technician schedules and room availability across ultrasound, MRI, and general modalities with drag-and-drop calendars.',
    without: [
      { title: 'Modality Clashes', desc: 'Booking specialized gear (like MRI, Ultrasound) without verifying tech availability.' },
      { title: 'Shift Rostering Fatigue', desc: 'Tracking technician certifications and shift rules in spreadsheets.' },
      { title: 'Wasted Room Hours', desc: 'Clinical rooms sit empty due to lack of coordination between tools and staff.' },
    ],
    withHealth: [
      { title: 'Device Matching', desc: 'Locks rooms, equipment, and certified technician slots simultaneously during booking.' },
      { title: 'Dynamic Roster Sync', desc: 'Integrates tech shift preferences and vacation calendars automatically.' },
      { title: 'Drag-and-Drop View', desc: 'Gives operations managers a unified, visual timeline across all modalities.' },
    ],
  },
];

export function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STEPS[activeIndex];
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    };
  }, []);

  const handleHover = (i: number) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => setActiveIndex(i), 100);
  };

  const handleSelect = (i: number) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current); 
    setActiveIndex(i);
  };

  return (
    <section className="solution-section">
      <div className="container">
        <div className="solution-grid">
          <div className="solution-stepper">
            <span className="solution-tag">THE SOLUTION</span>

            <div className="stepper-track">
              <div className="stepper-line"></div>

              {STEPS.map((step, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    className="stepper-item"
                    key={step.title}
                    onMouseEnter={() => handleHover(i)}
                    onClick={() => handleSelect(i)}
                  >
                    <div
                      className={`stepper-dot ${isActive ? 'stepper-dot-active' : ''}`}
                      style={isActive ? { backgroundColor: step.accent, borderColor: step.accent } : undefined}
                    >
                      {isActive ? <step.icon size={14} /> : i + 1}
                    </div>

                    {isActive ? (
                      <div className="stepper-card stepper-card-active">
                        <div className="stepper-card-head">
                          <div className="stepper-icon" style={{ backgroundColor: step.accentBg, color: step.accent }}>
                            <step.icon size={16} />
                          </div>
                          <h4>{step.title}</h4>
                          <span className="stepper-badge">{step.badge}</span>
                        </div>
                        <p>{step.desc}</p>
                      </div>
                    ) : (
                      <div className="stepper-card">
                        <h4>{step.title}</h4>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="solution-content">
            <h2>
              One Platform.<br />
              Every Workflow.<br />
              <span className="text-primary">Powered by AI.</span>
            </h2>
            <p className="solution-desc">
              Health.Co connects every step of the patient journey and automates the complex, so your team can
              focus on care.
            </p>

            <div className="comparison-grid">
              <div className="comparison-card comparison-without">
                <div className="comparison-head">
                  <X size={14} />
                  <span>Without Health.Co</span>
                </div>
                <div className="comparison-items" key={`without-${activeIndex}`}>
                  {active.without.map((item) => (
                    <div className="comparison-item" key={item.title}>
                      <X size={13} className="comparison-icon" />
                      <div>
                        <p className="comparison-item-title">{item.title}</p>
                        <p className="comparison-item-desc">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="comparison-card comparison-with">
                <div className="comparison-head">
                  <Check size={14} />
                  <span>With Health.Co</span>
                </div>
                <div className="comparison-items" key={`with-${activeIndex}`}>
                  {active.withHealth.map((item) => (
                    <div className="comparison-item" key={item.title}>
                      <Check size={13} className="comparison-icon" />
                      <div>
                        <p className="comparison-item-title">{item.title}</p>
                        <p className="comparison-item-desc">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a href="/contact" className="btn-glow">
              Get Started Now <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
