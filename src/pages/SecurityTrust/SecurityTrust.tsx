import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, BadgeCheck, Lock, Database, Check, X } from 'lucide-react';
import { FAQSection } from '../../components/FAQSection/FAQSection';
import './SecurityTrust.css';

const COMPLIANCE_CARDS = [
  {
    icon: ShieldCheck,
    title: 'SOC 2 Type II',
    status: 'In Progress',
    statusClass: 'status-progress',
    desc: 'Full encryption for Protected Health Information (PHI) at rest (AES-256) and in transit (TLS 1.2).',
  },
  {
    icon: BadgeCheck,
    title: 'PIPEDA Compliant',
    status: 'Compliant',
    statusClass: 'status-compliant',
    desc: 'Aligned with federal Canadian privacy standards governing electronic documents and personal data protection.',
  },
  {
    icon: Lock,
    title: 'PHIPA Compliant',
    status: 'Compliant',
    statusClass: 'status-compliant',
    desc: "Purpose-built to support Ontario's Personal Health Information Protection Act parameters.",
  },
  {
    icon: Database,
    title: 'Data Residency',
    status: 'Local',
    statusClass: 'status-local',
    desc: 'All clinical logs and patient database records are stored and processed entirely within Canada.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'AES-256 & TLS 1.2 Encryption',
    other: true,
    healthco: true,
    why: 'Encrypts all clinical files and communications in transit and at rest.',
  },
  {
    feature: 'Dedicated PHI Isolation',
    other: false,
    healthco: true,
    why: 'Strict patient data separation prevents cross-clinic log leakage.',
  },
  {
    feature: 'HIPAA & PIPEDA Compliance',
    other: true,
    healthco: true,
    why: 'Guarantees complete legal compliance for US and Canadian practices.',
  },
  {
    feature: 'Audit Log Exporting',
    other: false,
    healthco: true,
    why: 'Enables administrators to inspect clinical access logs on demand.',
  },
];

const FAQS = [
  {
    q: 'Is HealthCo HIPAA and PIPEDA compliant?',
    a: 'Yes. HealthCo is fully compliant with HIPAA (US) and PIPEDA/PHIPA (Canada). We sign Business Associate Agreements (BAAs) with all clinical groups during onboarding.',
  },
  {
    q: 'Where is our patient data stored?',
    a: 'All clinical logs and patient database records are stored and processed entirely within Canada, meeting data residency requirements for regulated healthcare organizations.',
  },
  {
    q: 'How does the EMR synchronization work securely?',
    a: 'We connect bi-directionally using secure FHIR v4 APIs or HTTPS database bridges, applying TLS 1.3 encryption and IP-whitelisted endpoint permissions.',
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
              <span>Trust Center</span>
            </div>

            <h1>
              Clinical-Grade<br />
              <span className="text-primary">Security &amp; Privacy</span>
            </h1>

            <p>We protect clinical data with gold-standard security frameworks, maintaining full compliance with US and Canadian healthcare laws.</p>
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
              <span>Detailed Security Comparison</span>
              <span className="security-table-badge">FHIR v4 Security Approved</span>
            </div>

            <div className="security-table">
              <div className="security-table-row security-table-head">
                <span>Security Feature</span>
                <span>Other Platforms</span>
                <span>HealthCo OS</span>
                <span>Why It Matters For PHI Integrity</span>
              </div>
              {COMPARISON_ROWS.map((r) => (
                <div className="security-table-row" key={r.feature}>
                  <span className="security-feature-name">{r.feature}</span>
                  <span>{r.other ? <Check size={16} /> : <X size={16} className="security-x" />}</span>
                  <span><span className="security-check-circle"><Check size={12} /></span></span>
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
