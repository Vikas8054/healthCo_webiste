import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calendar, MessageCircle, Mic, Zap, Database, TrendingUp, Activity, ShieldCheck, ArrowRight, Printer, Cog } from 'lucide-react';
import './Platform.css';

const MODULES = [
  {
    icon: FileText,
    color: 'green',
    title: 'Referral AI',
    desc: 'Extract patient data from scanned faxes and incoming PDFs with EHR matching capabilities.',
    href: '/platform/referral-intake',
  },
  {
    icon: Calendar,
    color: 'blue',
    title: 'Scheduling AI',
    desc: 'Autonomously schedule patient slots based on clinic guidelines, rules, and provider preferences.',
    href: '/platform/scheduling-ai',
  },
  {
    icon: MessageCircle,
    color: 'purple',
    title: 'Patient Communication',
    desc: 'Reach out via SMS and WhatsApp to send pre-visit surveys, intake forms, and prep instructions.',
    href: '/platform/patient-comms',
  },
  {
    icon: Mic,
    color: 'pink',
    title: 'Voice AI Scribe',
    desc: 'Ambient intelligence capturing clinical calls and ambient doctor-patient consultations natively.',
    href: '/platform/voice-ai',
  },
];

const CAPABILITIES = [
  {
    tag: 'Automate',
    icon: Zap,
    title: 'Resolve Administrative Bottlenecks',
    desc: 'Fax processing, scheduling slots, waitlist matching, answering clinical calls, and EHR logging.',
    note: 'Our specialized medical AI agents operate 24/7 inside your systems, resolving tasks in seconds with zero delay.',
  },
  {
    tag: 'Integrate',
    icon: Database,
    title: 'Deep EMR & EHR Compatibility',
    desc: 'Full bi-directional synchronization with OSCAR Pro, Accuro, Telus PS Suite, and HL7/FHIR feeds.',
    note: 'Real-time bi-directional sync eliminates manual re-entry and keeps every clinical system perfectly aligned.',
  },
  {
    tag: 'Accelerate',
    icon: TrendingUp,
    title: 'Unleash Clinical Expansion',
    desc: 'Boost booking rates, prevent referral drop-offs, and fill vacant calendar slots instantly.',
    note: 'Instant response outreach prevents patient leakage, keeping calendars full and roster revenue optimized.',
  },
];

const CONSOLE_LOG = [
  { time: '14:32:01', icon: Printer, text: 'Ingesting fax: Referral Document #4928', color: 'default' },
  { time: '14:32:03', icon: Cog, text: 'Processing OCR & Entities Extraction...', color: 'blue' },
  { indent: true, text: 'Parsed: Clara Alvarez (DOB: 10/12/1982)' },
  { indent: true, text: 'ICD-10 Code identified: M54.5 (Lumbago)' },
  { time: '14:32:05', icon: Database, text: 'EHR database matched. No duplication.', color: 'green' },
  { time: '14:32:07', icon: Calendar, text: 'Scheduling solver: Checking provider slots...', color: 'default' },
  { time: '14:32:08', icon: MessageCircle, text: 'SMS sent: Welcome intake link dispatched.', color: 'blue' },
];

const EHR_ADAPTERS = [
  { name: 'OSCAR Pro', tag: 'HL7 Integration', sub: 'FHIR v4.0.1' },
  { name: 'Accuro EMR', tag: 'Bi-directional Sync', sub: 'Secure Database' },
  { name: 'Telus PS Suite', tag: 'API Adapter', sub: 'REST Client' },
  { name: 'PointClickCare', tag: 'Facility Feed', sub: 'HL7 Feed' },
];

const IMPACT_METRICS = [
  { value: '+35%', label: 'Patient Throughput', sub: 'More slots filled weekly' },
  { value: '99.9%', label: 'Parsing Accuracy', sub: 'No manual duplicate faxes' },
  { value: '-80%', label: 'Outreach Delay', sub: 'Instant patient response' },
  { value: '20+ hrs', label: 'Saved Weekly', sub: 'Per office coordinator' },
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
              <span>Intelligent Core</span>
            </div>
            <h1>
              The Healthcare AI<br />
              <span className="text-primary">Operating Platform</span>
            </h1>
            <p>
              A secure, unified middle layer that sits on top of your existing clinical records, automating
              administrative loops and freeing patient coordinators.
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
                    Explore Module <ArrowRight size={13} />
                  </Link>
                ) : (
                  <a href="#" className="module-explore">
                    Explore Module <ArrowRight size={13} />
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
            <span className="lifecycle-subtitle">AI OPERATIONS</span>
            <h2>Healthcare's AI Growth Partner</h2>
            <p>
              Health.Co automates administrative friction in clinical front offices, freeing staff to focus on
              patient care.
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
                <>
                  <div className="dark-panel-header">
                    <span className="console-title"><span className="console-status-dot"></span> AI Agent Console</span>
                    <span className="dark-panel-header-sub">Live Process Logs</span>
                  </div>
                  <div className="console-body">
                    {CONSOLE_LOG.map((line, i) =>
                      line.indent ? (
                        <p key={i} className="console-line console-line-indent">• {line.text}</p>
                      ) : (
                        <p key={i} className={`console-line console-line-${line.color}`}>
                          <span className="console-time">[{line.time}]</span>
                          {line.icon && <line.icon size={13} className="console-line-icon" />}
                          {line.text}
                        </p>
                      )
                    )}
                  </div>
                  <div className="dark-panel-footer">
                    <span>Task Status: COMPLETED</span>
                    <span className="dark-panel-footer-accent-blue">99.9% accuracy</span>
                  </div>
                </>
              )}

              {activeCapability === 1 && (
                <div className="ehr-hub">
                  <div className="dark-panel-header">
                    <span>EHR Adapter Hub</span>
                    <span className="dark-panel-header-sub">Secure FHIR &amp; HL7 Feeds</span>
                  </div>
                  <div className="ehr-hub-grid">
                    {EHR_ADAPTERS.map((a) => (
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
                    <span>Active adapters: 4/4</span>
                    <span className="dark-panel-footer-accent">PHIPA &amp; HIPAA Compliant</span>
                  </div>
                </div>
              )}

              {activeCapability === 2 && (
                <div className="impact-metrics">
                  <div className="dark-panel-header">
                    <span>Impact Metrics</span>
                    <span className="dark-panel-header-sub">Aggregate Results</span>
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
                    <span>Performance: OPTIMIZED</span>
                    <span className="dark-panel-footer-accent">Unleash Clinical Growth</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="platform-enterprise">
        <div className="container">
          <div className="enterprise-card">
            <div>
              <span className="enterprise-tag">
                <ShieldCheck size={13} /> Enterprise Grade
              </span>
              <h3>Bi-directional HIPAA Sync</h3>
              <p>
                Our modules synchronize scheduling data and clinical metadata directly to EMR ledgers using
                bi-directional FHIR adapters, HL7 feeds, and secure database connections.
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
