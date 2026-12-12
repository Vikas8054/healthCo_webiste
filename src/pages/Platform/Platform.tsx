import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, MessageCircle, Mic, Zap, Database, TrendingUp, Activity, ShieldCheck, ArrowRight } from 'lucide-react';
import { ProductShowcase } from '../../components/ProductShowcase/ProductShowcase';
import './Platform.css';

const MODULES = [
  {
    icon: FileText,
    color: 'green',
    title: 'Referral AI',
    desc: 'Faxed and PDF requisitions extracted, approved by your staff and sent to the patient as a one-time booking link.',
    href: '/platform/referral-intake',
  },
  {
    icon: Calendar,
    color: 'blue',
    title: 'Intelligent Calendar',
    desc: 'Your modality, room, staff, prep and requisition rules — so patients can book online safely, 24/7.',
    href: '/platform/scheduling-ai',
  },
  {
    icon: MessageCircle,
    color: 'purple',
    title: 'Communication Suite',
    desc: 'Two-way SMS and email: confirmations, prep instructions, reminders and no-show recovery.',
    href: '/platform/patient-comms',
  },
  {
    icon: Mic,
    color: 'pink',
    title: 'Voice AI Receptionist',
    desc: 'Answers every call 24/7 in 14+ languages and books straight into your calendar.',
    href: '/platform/voice-ai',
  },
];

const CAPABILITIES = [
  {
    tag: 'Automate',
    icon: Zap,
    title: 'Handle the routine, around the clock',
    desc: 'Online bookings, calls, faxed referrals, reminders and check-in — handled 24/7 through one rules engine.',
    note: 'Escalations land in a queue inside HealthCo, not a voicemail box, and every referral gets a staff review before it books.',
  },
  {
    tag: 'Integrate',
    icon: Database,
    title: 'Plugs into the RIS you already run',
    desc: 'Two-way sync of appointment data and technician schedules with Velox RIS, using one account your clinic provisions.',
    note: 'Signed agency agreement, narrow scope — never reports or images — and every action attributable to the person or agent who took it.',
  },
  {
    tag: 'Accelerate',
    icon: TrendingUp,
    title: 'Protect your referral base',
    desc: 'Referring offices send patients to whichever clinic books them fastest. About five minutes from fax to booked keeps them sending to you.',
    note: 'After-hours calls and online bookings capture demand that used to go to voicemail — or to another clinic.',
  },
];

const RIS_CARDS = [
  { name: 'Velox RIS', tag: 'Live · two-way sync', sub: 'Appointments & technician schedules' },
  { name: 'Referral inbound', tag: 'Fax fully supported', sub: 'PDFs, EMR messages, digital requisitions' },
  { name: 'Your phone system', tag: 'Keep your number', sub: 'Forward calls to the Voice AI' },
  { name: 'Other RIS & EMRs', tag: 'Approach is portable', sub: 'Not yet live on a non-Velox system' },
];

const IMPACT_METRICS = [
  { value: '~5 min', label: 'Fax to booked', sub: 'Down from up to one business day' },
  { value: '2,606', label: 'Bookings', sub: 'One Brampton clinic, Jan–Aug 2026' },
  { value: '848+', label: 'After-hours bookings', sub: 'Voice AI, no staff involved' },
  { value: '+13.3%', label: 'Online booking growth', sub: '4 Ontario clinics, two-month periods' },
];

export function Platform() {
  const [activeCapability, setActiveCapability] = useState(0);

  return (
    <>
      <section className="platform-hero">
        <div className="hero-glow-1"></div>
        <div className="container-sm">
          <div className="platform-hero-inner">
            <div className="hero-badge">
              <Activity size={14} />
              <span>The Platform</span>
            </div>
            <h1>
              One rules engine.<br />
              <span className="text-primary">Every way a patient books.</span>
            </h1>
            <p>
              HealthCo sits on top of the RIS you already run. An intelligent calendar holds your clinic's rules, and every
              surface — online booking, Voice AI, Referral AI, the kiosk and the Today Board — books through it.
            </p>
          </div>
        </div>
      </section>

      <section className="platform-modules">
        <div className="container">
          <div className="modules-grid">
            {MODULES.map((m) => (
              <div className="module-card" key={m.title}>
                <div className={`module-icon module-icon-${m.color}`}>
                  <m.icon size={20} />
                </div>
                <h4>{m.title}</h4>
                <p>{m.desc}</p>
                {'href' in m && m.href ? (
                  <Link to={m.href} className="module-explore">
                    Explore module <ArrowRight size={13} />
                  </Link>
                ) : (
                  <a href="#" className="module-explore">
                    Explore module <ArrowRight size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="platform-ops">
        <div className="container">
          <div className="ops-header">
            <span className="lifecycle-subtitle">HOW IT WORKS</span>
            <h2>Your operating partner, not another tool</h2>
            <p>
              HealthCo removes the repetitive booking, referral and phone load so your team handles the judgement calls.
            </p>
          </div>

          <div className="ops-grid">
            <div className="ops-content">
              <div className="capabilities-list">
                {CAPABILITIES.map((c, i) => (
                  <button
                    className={`capability-item ${activeCapability === i ? 'active' : ''}`}
                    key={c.title}
                    onClick={() => setActiveCapability(i)}
                  >
                    <div className="capability-top-row">
                      <span className="capability-tag">{c.tag.toUpperCase()}</span>
                      <div className="capability-item-icon">
                        <c.icon size={16} />
                      </div>
                    </div>
                    <h4>{c.title}</h4>
                    <p className="capability-desc">{c.desc}</p>
                    <p className="capability-note">{c.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="agent-console">
              {activeCapability === 0 && (
                <div className="console-screenshot">
                  <img
                    src="/referral-intake/queue-live.png"
                    alt="HealthCo referral queue showing pending review, processed, pending scheduling and scheduled referrals"
                    loading="lazy"
                  />
                </div>
              )}

              {activeCapability === 1 && (
                <div className="ehr-hub">
                  <div className="dark-panel-header">
                    <span>RIS &amp; Integrations</span>
                    <span className="dark-panel-header-sub">What HealthCo connects to</span>
                  </div>
                  <div className="ehr-hub-grid">
                    {RIS_CARDS.map((a) => (
                      <div className="ehr-adapter-card" key={a.name}>
                        <div className="ehr-adapter-top">
                          <span>{a.name}</span>
                          <span className="ehr-adapter-dot"></span>
                        </div>
                        <p className="ehr-adapter-tag">{a.tag}</p>
                        <p className="ehr-adapter-sub">{a.sub}</p>
                      </div>
                    ))}
                  </div>
                  <div className="dark-panel-footer">
                    <span>Live today: Velox RIS</span>
                    <span className="dark-panel-footer-accent">Built to PHIPA &amp; PIPEDA requirements</span>
                  </div>
                </div>
              )}

              {activeCapability === 2 && (
                <div className="impact-metrics">
                  <div className="dark-panel-header">
                    <span>Impact Metrics</span>
                    <span className="dark-panel-header-sub">Platform data</span>
                  </div>
                  <div className="impact-grid">
                    {IMPACT_METRICS.map((m) => (
                      <div className="impact-tile" key={m.label}>
                        <p className="impact-value">{m.value}</p>
                        <p className="impact-label">{m.label}</p>
                        <p className="impact-sub">{m.sub}</p>
                      </div>
                    ))}
                  </div>
                  <div className="dark-panel-footer">
                    <span>Measured at live Ontario clinics</span>
                    <span className="dark-panel-footer-accent">Jan–Aug 2026</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="platform-enterprise">
        <div className="container">
          <div className="enterprise-card">
            <div>
              <span className="enterprise-tag">
                <ShieldCheck size={13} /> Enterprise Grade
              </span>
              <h3>Two-way RIS sync, done properly</h3>
              <p>
                Appointment data and technician schedules stay aligned with Velox RIS through an account your clinic provisions, under a signed agreement naming HealthCo as your authorised agent. Our approach is portable to other systems — ask about yours.
              </p>
            </div>
            <a href="/contact" className="btn-glow enterprise-cta">
              Book Platform Demo <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
