import { useState } from 'react';
import { Database, Search, ArrowRight } from 'lucide-react';
import { AdapterSpecDrawer, type Adapter } from '../../components/AdapterSpecDrawer/AdapterSpecDrawer';
import './IntegrationsHub.css';

const CATEGORIES = ['All', 'RIS', 'Referrals', 'Telephony', 'Messaging', 'Hosting', 'Security', 'Other systems', 'Out of scope'];

const ADAPTERS: Adapter[] = [
  { code: 'VX', title: 'Velox RIS — live', subtitle: 'RIS integration', desc: 'Two-way sync of appointment data and technician schedules, through an account your clinic provisions under a signed agency agreement. Not a vendor-certified interface.', specs: 'Your clinic signs an agreement naming HealthCo as its authorised agent for appointment data and provisions one account for us. We sync appointment data and technician schedules only — never reports, images or clinical documents — and log every action to the person or agent who took it.', category: 'RIS' },
  { code: 'RF', title: 'Referral inbound', subtitle: 'Referral intake', desc: 'Faxes, PDFs, EMR messages and digital requisitions flow into Referral AI. Fax fully supported.', specs: 'Referrals arrive in one queue inside HealthCo, are extracted by AI, reviewed and approved by a named staff member, then sent to the patient as a one-time booking link.', category: 'Referrals' },
  { code: 'PH', title: 'Your phone system', subtitle: 'Telephony', desc: 'Keep your number. Forward calls to the Voice AI from your existing phone or VoIP provider — no phone system replacement.', specs: 'Call forwarding from your existing phone or VoIP provider to the HealthCo Voice AI. No change to your published number.', category: 'Telephony' },
  { code: 'MS', title: 'SMS & email', subtitle: 'Patient messaging', desc: 'Two-way patient messaging, tied to the patient record and the audit log.', specs: 'Two-way SMS (C$0.03 per message, pay per use) and email (included). Every message is tied to the patient record and the audit log.', category: 'Messaging' },
  { code: 'CA', title: 'Hosted in Canada', subtitle: 'Hosting', desc: 'Google Cloud, Canadian region. Private VPC, AES-256 at rest, TLS 1.2+ in transit, per-clinic isolation.', specs: 'Hosted on Google Cloud in a Canadian region. Private VPC, AES-256 encryption at rest, TLS 1.2+ in transit and per-clinic isolation.', category: 'Hosting' },
  { code: 'AL', title: 'Audit log', subtitle: 'Security', desc: 'Every action by a person or an AI agent logged and attributable against the patient and appointment.', specs: 'Every action is logged and attributable, and visible to your team inside HealthCo.', category: 'Security' },
  { code: 'OT', title: 'Other RIS & EMRs', subtitle: 'Other systems', desc: 'Our integration approach is portable. Not yet live on a non-Velox system — ask us about yours.', specs: 'Our approach is portable to other RIS and EMR platforms. We are not yet live on a non-Velox system — tell us what you run and we will tell you honestly where we are.', category: 'Other systems' },
  { code: 'NO', title: 'Billing, reports & images', subtitle: 'Out of scope', desc: 'Deliberately out of scope. We never touch billing, radiology reports or images — your RIS and PACS keep those.', specs: 'HealthCo never touches billing, radiology reports or images. Your RIS and PACS keep those.', category: 'Out of scope' },
];

export function IntegrationsHub() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedAdapter, setSelectedAdapter] = useState<Adapter | null>(null);

  const filtered = ADAPTERS.filter((a) => {
    const matchesCategory = activeCategory === 'All' || a.category === activeCategory;
    const matchesQuery = query.trim() === '' || a.title.toLowerCase().includes(query.toLowerCase()) || a.desc.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="integrations-hero">
      <div className="container-sm integrations-header">
        <div className="hero-badge">
          <Database size={14} />
          <span>Integrations Hub</span>
        </div>

        <h1>
          Works with the RIS<br />
          <span className="text-primary">you already run.</span>
        </h1>

        <p>HealthCo runs a live two-way sync with Velox RIS, the dominant RIS in Canadian community imaging. Our approach is portable to other RIS and EMR platforms — tell us what you run and we'll tell you honestly where we are.</p>

        <div className="integrations-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search RIS, referrals, telephony, hosting..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="integrations-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`integrations-filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="integrations-grid">
          {filtered.map((a) => (
            <div className="integration-card" key={a.code}>
              <span className="integration-code">{a.code}</span>
              <h4>{a.title}</h4>
              <p>{a.desc}</p>
              <div className="integration-card-footer">
                <span className="integration-tag">{a.category.toUpperCase()}</span>
                <button className="integration-view-specs" onClick={() => setSelectedAdapter(a)}>
                  How it works <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AdapterSpecDrawer adapter={selectedAdapter} onClose={() => setSelectedAdapter(null)} />
    </section>
  );
}
