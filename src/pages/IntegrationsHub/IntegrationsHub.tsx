import { useState } from 'react';
import { Database, Search, ArrowRight } from 'lucide-react';
import { AdapterSpecDrawer, type Adapter } from '../../components/AdapterSpecDrawer/AdapterSpecDrawer';
import './IntegrationsHub.css';

const CATEGORIES = ['All', 'Standards', 'Messaging', 'File Sync', 'Webhooks', 'Direct Database', 'Imaging', 'Custom APIs', 'Billing'];

const ADAPTERS: Adapter[] = [
  { code: 'FH', title: 'FHIR APIs', subtitle: 'Database Adapter', desc: 'Bi-directional patient database and scheduling sync using standard FHIR JSON payloads.', specs: 'HL7 FHIR v4 compliant, OAuth 2.0 security, bi-directional writeback.', category: 'Standards' },
  { code: 'H7', title: 'HL7 Feeds', subtitle: 'Messaging Adapter', desc: 'Real-time clinical messages and event triggers routed via HL7 ADT/SIU feeds.', specs: 'HL7 v2.x ADT/SIU message sets, TCP/MLLP transport, real-time event triggers.', category: 'Messaging' },
  { code: 'SF', title: 'SFTP File Sync', subtitle: 'File Sync Adapter', desc: 'Secure automated file transfers for batch daily appointment roster loads.', specs: 'SFTP/SSH encrypted transfer, scheduled batch jobs, CSV/HL7 file formats.', category: 'File Sync' },
  { code: 'WH', title: 'Webhooks Stream', subtitle: 'Webhook Adapter', desc: 'Real-time HTTP push events notifying external rosters about booking statuses.', specs: 'HTTPS POST callbacks, HMAC signature verification, configurable retry policy.', category: 'Webhooks' },
  { code: 'DB', title: 'Database Bridge', subtitle: 'Direct Database Adapter', desc: 'Direct secure SQL and ODBC pipeline connections for on-prem clinic databases.', specs: 'Direct SQL/ODBC connection, read/write access, VPN or private network tunnel required.', category: 'Direct Database' },
  { code: 'DI', title: 'DICOM Mapping', subtitle: 'Imaging Adapter', desc: 'Metadata scanning and technician scheduling rules for radiology imaging groups.', specs: 'DICOM C-FIND/C-STORE support, PACS metadata sync, modality worklist integration.', category: 'Imaging' },
  { code: 'RT', title: 'Restful API', subtitle: 'Custom API Adapter', desc: 'Modern REST API endpoints enabling bespoke clinical applications to writeback charts.', specs: 'REST/JSON endpoints, API key or OAuth2 auth, full CRUD access to scheduling records.', category: 'Custom APIs' },
  { code: 'ED', title: 'EDI Gateway', subtitle: 'Billing Adapter', desc: 'Electronic Data Interchange gateway sync for automated eligibility reviews.', specs: 'X12 EDI 270/271/276/277 transaction sets, clearinghouse routing, automated eligibility checks.', category: 'Billing' },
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
          Secure EHR &amp;<br />
          <span className="text-primary">API Adapters</span>
        </h1>

        <p>Explore our technical database adapters, file transfer sync systems, and real-time interface webhooks.</p>

        <div className="integrations-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search EMR adapters, standards, API protocols..."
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
                  View Specs <ArrowRight size={13} />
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
