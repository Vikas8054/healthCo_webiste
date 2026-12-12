import { useEffect, useRef, useState } from 'react';
import { Phone, FileText, Share2, UserCheck, MessageSquare, TrendingUp, X, Check, ArrowRight } from 'lucide-react';
import './SolutionSection.css';

const STEPS = [
  {
    icon: Phone,
    title: 'Voice AI',
    badge: '24/7 receptionist',
    accent: '#10b981',
    accentBg: '#ecfdf5',
    desc: 'Answers every call, day or night, in 14+ languages. Books, reschedules and cancels directly in your calendar, answers prep and directions questions, and escalates to your team on rules you set.',
    without: [
      { title: 'Saturated morning lines', desc: 'At 7:40am callers outnumber staff; the overflow hangs up and is never counted.' },
      { title: 'Prep questions all day', desc: 'Staff repeat fasting and full-bladder instructions call after call.' },
      { title: 'No after-hours booking', desc: 'From 5pm to 8am calls go to voicemail — or to another clinic.' },
    ],
    withHealth: [
      { title: 'Every call answered', desc: 'Up to 20 calls at once, 24/7/365, in English, French, Punjabi, Hindi and more.' },
      { title: 'Prep answered correctly', desc: 'Exam-specific preparation, hours and directions, every time.' },
      { title: 'Books into your calendar', desc: 'Through the same rules-safe path as online booking — what it commits to, you can deliver.' },
    ],
  },
  {
    icon: FileText,
    title: 'Referral AI',
    badge: 'Fax to booked',
    accent: '#ef4444',
    accentBg: '#fef2f2',
    desc: 'Reads faxed and PDF requisitions — handwritten ones included — extracts patient, exam, prep and referring physician, and queues each for a quick staff review. On approval the patient gets a one-time booking link.',
    without: [
      { title: 'Fax tray backlog', desc: 'Requisitions wait for someone to read and key them.' },
      { title: 'Phone tag', desc: 'Staff call, the patient misses it, staff call again.' },
      { title: 'Referrers notice', desc: 'Offices send patients to whichever clinic books fastest.' },
    ],
    withHealth: [
      { title: 'Extracted in seconds', desc: 'Demographics, modality, exam, prep and clinical notes pulled from the document.' },
      { title: 'Your staff approve', desc: 'A named person reviews every referral before it books.' },
      { title: 'Patient books themselves', desc: 'A one-time SMS or email link — about five minutes end to end.' },
    ],
  },
  {
    icon: Share2,
    title: 'ReferralCo',
    badge: 'Referrer booking',
    accent: '#14b8a6',
    accentBg: '#f0fdfa',
    desc: "Lets a referring office book the patient straight into your clinic's calendar while they're still in the room — or send a one-time booking link. Free for referrers.",
    without: [
      { title: 'Fax-only referrals', desc: 'Requisitions wait for someone to read and key them.' },
      { title: 'Phone tag', desc: 'Staff call the patient, the patient misses it, staff call again.' },
      { title: 'Referrers notice', desc: 'Offices send patients to whichever clinic books fastest.' },
    ],
    withHealth: [
      { title: 'Booked in the room', desc: "The referring office books straight into your calendar while the patient is still there." },
      { title: 'One-time booking link', desc: 'Or send the patient a link so they book themselves.' },
      { title: 'Free for referrers', desc: 'No cost to the referring office.' },
    ],
  },
  {
    icon: UserCheck,
    title: 'Intelligent Calendar',
    badge: 'Rules engine',
    accent: '#f59e0b',
    accentBg: '#fffbeb',
    desc: 'Encodes how your clinic actually runs — exam durations by modality, rooms, technologist and sonographer competencies and shifts, prep windows, requisition prerequisites and multi-exam sequencing.',
    without: [
      { title: 'Generic 30-minute slots', desc: "A calendar that can't tell a thyroid ultrasound from an abdominal one." },
      { title: "Rules in people's heads", desc: 'Only trained staff can book safely.' },
      { title: 'Multi-site re-keying', desc: 'Holds and reschedules reconciled by hand between sites.' },
    ],
    withHealth: [
      { title: 'Only valid slots offered', desc: 'Every surface sees only appointments you can genuinely deliver.' },
      { title: 'Two exams, one visit', desc: 'Sequenced correctly in adjacent slots.' },
      { title: 'Two-way RIS sync', desc: 'Appointments and technician schedules stay aligned with Velox.' },
    ],
  },
  {
    icon: MessageSquare,
    title: 'Online Booking',
    badge: 'Patients book 24/7',
    accent: '#6366f1',
    accentBg: '#eef2ff',
    desc: 'The first practical way for imaging patients to book themselves without staff checking each booking. Prep instructions appear before the booking commits, and a requisition is required where the exam needs one.',
    without: [
      { title: 'Phone-only booking', desc: 'Imaging has never been able to put a booking button on its website.' },
      { title: 'Lost evening demand', desc: "Patients looking for you at night can't book." },
      { title: 'Every change is a call', desc: 'Reschedules and cancellations tie up the phone.' },
    ],
    withHealth: [
      { title: 'Book, reschedule, cancel online', desc: 'Real-time slots across every site.' },
      { title: 'Prep before commit', desc: 'Patients see fasting or bladder instructions before they confirm.' },
      { title: 'Language chosen once', desc: 'It follows the patient through reminders and check-in.' },
    ],
  },
  {
    icon: TrendingUp,
    title: 'Self Check-in Kiosk',
    badge: 'Newly launched',
    accent: '#3b82f6',
    accentBg: '#eff6ff',
    desc: 'Patients check themselves in on an iPad in their own language. Arrival updates the calendar automatically, and when a room is ready one click calls the next patient aloud — in English and their language.',
    without: [
      { title: 'Clipboard and queue', desc: 'Paper forms and a line at reception.' },
      { title: 'Calling names', desc: 'Staff walk out to the waiting room.' },
      { title: 'Re-keying arrivals', desc: 'Status typed into the system by hand.' },
    ],
    withHealth: [
      { title: 'Multilingual check-in', desc: '14+ languages, written and spoken.' },
      { title: 'Called in their language', desc: "Announced in English and the patient's language, with the right room." },
      { title: 'Status updates itself', desc: 'Visible on the Today Board and synced to the RIS.' },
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
              One calendar that knows your rules.<br />
              Every channel books through it.<br />
              <span className="text-primary">Your team handles the judgement calls.</span>
            </h2>
            <p className="solution-desc">
              Online booking, Voice AI, Referral AI and the kiosk all read from the same intelligent calendar — so a patient booking at 11pm, a caller speaking Punjabi and a faxed referral are held to exactly the rules your staff would apply.
            </p>

            <div className="comparison-grid">
              <div className="comparison-card comparison-without">
                <div className="comparison-head">
                  <X size={14} />
                  <span>Without <span className="brand-name">HealthCo</span></span>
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
                  <span>With <span className="brand-name">HealthCo</span></span>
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
              Book a Demo <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
