import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, BadgeCheck, Lock, Database, Check } from 'lucide-react';
import { FAQSection } from '../../components/FAQSection/FAQSection';
import './SecurityTrust.css';

const COMPLIANCE_CARDS = [
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II',
    status: 'Planned',
    statusClass: 'status-progress',
    desc: "Not yet held. Until then, every statement on this page is a documented self-attestation, and we'll walk your IT team through the evidence.",
  },
  {
    icon: BadgeCheck,
    title: 'PIPEDA',
    status: 'Built to',
    statusClass: 'status-compliant',
    desc: 'Operated to federal private-sector privacy requirements.',
  },
  {
    icon: Lock,
    title: 'PHIPA',
    status: 'Built to',
    statusClass: 'status-compliant',
    desc: "Operated to Ontario's health privacy requirements as your clinic's authorised agent. No PHIPA certification exists — we document our controls instead.",
  },
  {
    icon: Database,
    title: 'Data residency',
    status: 'Canada',
    statusClass: 'status-local',
    desc: 'All data is stored and maintained in Canada.',
  },
];

const CONTROL_ROWS = [
  {
    feature: 'Encryption',
    detail: 'AES-256 at rest, TLS 1.2+ in transit, SSL on every endpoint',
    why: 'Protects data stored and moving between systems.',
  },
  {
    feature: 'Per-clinic isolation',
    detail: 'Multi-tenant architecture with client-specific isolation; database locked with no routine access path',
    why: "One clinic's data never appears in another's.",
  },
  {
    feature: 'Access & credentials',
    detail: 'Google Secret Manager with MFA, OAuth for integrations, access policies and IP blocklists, 24/7 automated monitoring and alerting',
    why: 'Credentials for your systems are vaulted and watched.',
  },
  {
    feature: 'Full audit trail',
    detail: 'Every action by a person or AI agent logged and attributable, visible to your team inside HealthCo',
    why: "Answers 'who did this, and when?' for any record.",
  },
];

const FAQS = [
  {
    q: 'Are you PHIPA and PIPEDA compliant?',
    a: "We are built and operated to PHIPA and PIPEDA requirements. No certification exists for PHIPA, so we don't claim one — we document our controls and walk your IT provider through them. HIPAA is a US law and doesn't apply to Canadian clinics.",
  },
  {
    q: 'Where is our patient data stored?',
    a: 'In Canada. HealthCo is hosted on Google Cloud in a Canadian region with encryption at rest. Our subprocessors are named and we hold data processing agreements with each — the list is available on request.',
  },
  {
    q: 'How does the RIS sync work?',
    a: 'Your clinic signs an agreement naming HealthCo as its authorised agent for appointment data and provisions one account for us. We sync appointment data and technician schedules only — never reports, images or clinical documents — and log every action to the person or agent who took it.',
  },
];

export function SecurityTrust() {
  return (
    <>
      <section className="security-hero">
        <div className="container-sm">
          <Link to="/" className="referral-back">
            <ArrowLeft size={15} /> Back to Home
          </Link>

          <div className="security-header">
            <div className="hero-badge">
              <ShieldCheck size={14} />
              <span>Security &amp; Privacy</span>
            </div>

            <h1>
              Your patients' data<br />
              <span className="text-primary">stays in Canada.</span>
            </h1>

            <p>HealthCo is built and operated to PHIPA and PIPEDA requirements. Your clinic remains the health information custodian; we act as your authorised agent under a signed agreement — and we'll show you exactly how we protect the data.</p>
          </div>
        </div>

        <div className="container security-cards-grid">
          {COMPLIANCE_CARDS.map((c) => (
            <div className="security-card" key={c.title}>
              <div className="security-card-icon"><c.icon size={18} /></div>
              <div className="security-card-title-row">
                <h4>{c.title}</h4>
                <span className={`security-status ${c.statusClass}`}>{c.status.toUpperCase()}</span>
              </div>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="container">
          <div className="security-table-card">
            <div className="security-table-header">
              <span>How we protect your data</span>
              <span className="security-table-badge">Self-attested · evidence on request</span>
            </div>

            <div className="security-table">
              <div className="security-table-row security-table-head">
                <span>Control</span>
                <span>Status</span>
                <span>How <span className="brand-name">HealthCo</span> does it</span>
                <span>Why it matters</span>
              </div>
              {CONTROL_ROWS.map((r) => (
                <div className="security-table-row" key={r.feature}>
                  <span className="security-feature-name">{r.feature}</span>
                  <span><span className="security-check-circle"><Check size={12} /></span> In place</span>
                  <span className="security-why">{r.detail}</span>
                  <span className="security-why">{r.why}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} />
    </>
  );
}
