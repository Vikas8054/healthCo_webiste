import { Link } from 'react-router-dom';
import { FileText, Calendar, MessageCircle, Phone, Database, BarChart3, Share2, Tablet, Layers, ArrowRight } from 'lucide-react';
import './ModuleGridSection.css';

const CORE_MODULES = [
  {
    icon: FileText,
    title: 'Referral Intake & Triage',
    metricLabel: 'Triage Time Reduction',
    metric: '92%',
    desc: 'Automate inbound clinical faxes and clinical intake pipelines into clean, actionable referrals in 25 seconds.',
    tag: 'Pre Visit',
    link: 'Explore',
    href: '/platform/referral-intake',
  },
  {
    icon: Calendar,
    title: 'AI Scheduling',
    metricLabel: 'Cancellation Fill Rate',
    metric: '88%',
    desc: 'Self-correcting scheduling algorithms that fill slots, resolve cancellations, and match the right clinician.',
    tag: 'Pre Visit',
    link: 'Explore',
    href: '/platform/scheduling-ai',
  },
  {
    icon: MessageCircle,
    title: 'Patient Communication',
    metricLabel: 'Patient Prep Compliance',
    metric: '98.5%',
    desc: 'Bi-directional, context-rich SMS & Email conversational assistant that acts like an empathetic staff member.',
    tag: 'Pre Visit',
    link: 'Explore',
    href: '/platform/patient-comms',
  },
  {
    icon: Phone,
    title: 'Voice AI Agent',
    metricLabel: 'Phone Line Relief',
    metric: '72%',
    desc: 'Empathic, ultra-low latency conversational phone agents that answer inquiries and schedule outbound recourses.',
    tag: 'During Visit',
    link: 'Explore',
    href: '/platform/voice-ai',
  },
  {
    icon: Database,
    title: 'EHR / EMR Sync',
    metricLabel: 'Data Accuracy',
    metric: '99.9%',
    desc: 'Seamless, robust integrations with Epic, Athena, eCW, and 40+ EHRs via bi-directional FHIR and database connectors.',
    tag: 'During Visit',
    link: 'Explore',
    href: '/roadmap/integrations',
  },
  {
    icon: BarChart3,
    title: 'Operational Insights',
    metricLabel: 'Referral Leakage Cut',
    metric: '45%',
    desc: 'Real-time dashboard tracking referral conversion bottlenecks, clinic utilization trends, and leakages.',
    tag: 'During Visit',
    link: 'Explore',
    href: '/resources/roi-calculator',
  },
];

const PREVIEW_MODULES = [
  {
    icon: Share2,
    title: 'ReferralCo Network',
    metricLabel: 'Coming Soon',
    metric: 'Q4 2026',
    desc: 'Transforming clinical referrals from paper silos to a digital network. ReferralCo provides a lightweight, secure hub for connecting clinics to specialists.',
    tag: 'Preview',
    link: 'Waitlist Details',
    href: '/roadmap/referralco',
  },
  {
    icon: Tablet,
    title: 'Patient Check-in Kiosks',
    metricLabel: 'Coming Soon',
    metric: 'Q1 2027',
    desc: "Extending HealthCo's seamless digital intake experience to the physical lobby. iPad-based smart kiosks for on-site check-in.",
    tag: 'Preview',
    link: 'Waitlist Details',
    href: '/roadmap/kiosks',
  },
  {
    icon: Layers,
    title: 'Specialty Workflow Packs',
    metricLabel: 'Coming Soon',
    metric: 'Q2 2027',
    desc: 'Pre-configured workflow rules, SMS preparation templates, and intake guidelines customized for specific specialties.',
    tag: 'Preview',
    link: 'Waitlist Details',
    href: '/roadmap/specialties',
  },
];

export function ModuleGridSection() {
  return (
    <section className="module-grid-section">
      <div className="container">
        <div className="module-grid-header">
          <span className="module-grid-tag">9-MODULE SYSTEM GRID</span>
          <h2>A cohesive system of record and action</h2>
          <p>
            Our 6 core modules combined with 3 preview features provide a robust framework that grows with your
            practice.
          </p>
        </div>

        <div className="module-grid">
          {[...CORE_MODULES, ...PREVIEW_MODULES].map((m) => (
            <div className={`module-grid-card ${m.tag === 'Preview' ? 'module-grid-card-preview' : ''}`} key={m.title}>
              <div className="module-grid-card-top">
                <div className="module-grid-icon">
                  <m.icon size={18} />
                </div>
                <div className="module-grid-metric-block">
                  <span className="module-grid-metric-label">{m.metricLabel}</span>
                  <span className="module-grid-metric">{m.metric}</span>
                </div>
              </div>
              <h4>{m.title}</h4>
              <p className="module-grid-desc">{m.desc}</p>
              <div className="module-grid-footer">
                <span className="module-grid-tag-pill">{m.tag}</span>
                <Link to={m.href} className="module-grid-link">
                  {m.link} <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
