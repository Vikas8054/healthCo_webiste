import { Link } from 'react-router-dom';
import { FileText, Calendar, MessageCircle, Phone, Database, BarChart3, Share2, Tablet, Layers, ArrowRight } from 'lucide-react';
import './ModuleGridSection.css';

const CORE_MODULES = [
  {
    icon: FileText,
    title: 'Referral AI',
    metricLabel: 'Fax to booked',
    metric: '~5 min',
    desc: 'Extracts patient, exam, prep and referring physician from faxed and PDF requisitions, queues them for staff approval, then sends a one-time booking link.',
    tag: 'Before the visit',
    link: 'Explore',
    href: '/platform/referral-intake',
  },
  {
    icon: Calendar,
    title: 'Intelligent Calendar & Online Booking',
    metricLabel: 'Zero-touch bookings',
    metric: '2,600+',
    desc: 'Patients book, reschedule and cancel themselves 24/7 — shown only slots that satisfy your modality, room, staff, prep and requisition rules.',
    tag: 'Before the visit',
    link: 'Explore',
    href: '/platform/scheduling-ai',
  },
  {
    icon: MessageCircle,
    title: 'Communication Suite',
    metricLabel: 'Status',
    metric: 'Newly launched',
    desc: 'Two-way SMS and email anchored to the patient record: confirmations, prep instructions, reminders at one week, 48 hours and 24 hours, and no-show recovery.',
    tag: 'Before the visit',
    link: 'Explore',
    href: '/platform/patient-comms',
  },
  {
    icon: Share2,
    title: 'ReferralCo',
    metricLabel: 'In build',
    metric: 'Date TBC',
    desc: "Lets a referring office book the patient straight into your calendar while they're still in the room — or send a one-time booking link. Free for referrers.",
    tag: 'Before the visit',
    link: 'Explore',
    href: '/roadmap/referralco',
  },
  {
    icon: Phone,
    title: 'Voice AI Receptionist',
    metricLabel: 'After-hours calls answered',
    metric: '3,391',
    desc: 'Answers up to 20 calls at once, 24/7, in 14+ languages. Books through the same rules-safe path as online booking and escalates on rules you set.',
    tag: 'Every call',
    link: 'Explore',
    href: '/platform/voice-ai',
  },
  {
    icon: Database,
    title: 'Velox RIS Sync',
    metricLabel: 'Integration',
    metric: 'Two-way',
    desc: 'Two-way sync of appointment data and technician schedules with Velox RIS, under a signed agency agreement, using one account your clinic provisions. We never touch reports or images.',
    tag: 'Foundation',
    link: 'Explore',
    href: '/roadmap/integrations',
  },
  {
    icon: BarChart3,
    title: 'Today Board & Reporting',
    metricLabel: 'Audit trail',
    metric: 'Every action',
    desc: "One screen for today's bookings, calls and referrals, plus utilisation, no-show and throughput reporting. Every action — human or AI — logged and attributable.",
    tag: 'Every day',
    link: 'Explore',
    href: '/platform',
  },
];

const PREVIEW_MODULES = [
  {
    icon: Tablet,
    title: 'Self Check-in Kiosk',
    metricLabel: 'Newly launched',
    metric: 'Early cohort',
    desc: 'Multilingual iPad check-in that updates arrival status automatically and calls patients aloud in their own language. From C$399/month.',
    tag: 'Early',
    link: 'Kiosk details',
    href: '/roadmap/kiosks',
  },
  {
    icon: Layers,
    title: 'Owner Reports',
    metricLabel: 'Next',
    metric: 'Date TBC',
    desc: 'An automatic, dollar-denominated monthly report for owners, and a daily work-saved summary for your front desk.',
    tag: 'Next',
    link: 'Roadmap details',
    href: '/roadmap/specialties',
  },
];

export function ModuleGridSection() {
  return (
    <section className="module-grid-section">
      <div className="container">
        <div className="module-grid-header">
          <span className="module-grid-tag">THE PLATFORM</span>
          <h2>Seven modules live today. One rules engine underneath.</h2>
          <p>
            Seven modules are live in Ontario clinics now, alongside what has just launched and what comes next — each reading from the same intelligent calendar.
          </p>
        </div>

        <div className="module-grid">
          {[...CORE_MODULES, ...PREVIEW_MODULES].map((m) => (
            <div className={`module-grid-card ${PREVIEW_MODULES.some((p) => p.title === m.title) ? 'module-grid-card-preview' : ''}`} key={m.title}>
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
