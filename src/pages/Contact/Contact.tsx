import { useState } from 'react';
import { Mail, Activity, MapPin, ShieldCheck, ChevronDown, Send, Sparkles, Lock, CheckCircle2, Clock } from 'lucide-react';
import './Contact.css';

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    iconClass: 'channel-icon-blue',
    label: 'Sales & Integrations',
    desc: 'For custom EHR bridge setups and enterprise pricing inquiries.',
    value: 'sales@healthco.org',
  },
  {
    icon: Activity,
    iconClass: 'channel-icon-green',
    label: '24/7 Operations Support',
    desc: 'Active client hotline for system updates and emergency ticket dispatch.',
    value: '+1 (800) 555-0190',
  },
  {
    icon: MapPin,
    iconClass: 'channel-icon-gray',
    label: 'Headquarters',
    desc: 'Health.Co Inc. Office and Clinical R&D Lab.',
    value: 'One Medical Plaza, Suite 400, Boston, MA 02111',
  },
];

const COMPLIANCE_BADGES = [
  { icon: Lock, label: 'SOC2 Type II' },
  { icon: CheckCircle2, label: 'HIPAA Certified' },
  { icon: Clock, label: '99.9% Uptime SLA' },
];

const PRACTICE_SIZES = [
  '1-5 providers (Small Practice)',
  '6-20 providers (Mid-sized Group)',
  '21-100 providers (Regional Health Net)',
  '100+ providers (Enterprise Health System)',
];

const MODULE_INTERESTS = [
  { title: 'Calendar AI', subtitle: 'Smart Scheduler' },
  { title: 'Referral AI', subtitle: 'Fax/PDF Data Intake' },
  { title: 'Voice AI', subtitle: '24/7 Telephone Agent' },
  { title: 'Patient Comms', subtitle: 'Context SMS Pathways' },
];

const FAQS = [
  {
    q: 'How long does onboarding take?',
    a: 'Most clinics go from signup to a fully automated workflow in under 48 hours, with a dedicated integrations specialist guiding EHR/EMR connection and staff setup.',
  },
  {
    q: 'Is Health.Co fully HIPAA compliant?',
    a: 'Yes. Health.Co is SOC2 Type II and HIPAA certified, with bi-directional FHIR/HL7 sync and a 99.9% uptime SLA backing every module.',
  },
  {
    q: 'Can I choose which modules to license?',
    a: 'Yes. Modules are licensed independently, so you can start with one — like Referral AI or Voice AI — and add others as your clinic scales.',
  },
];

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  const toggleModule = (title: string) => {
    setSelectedModules((prev) => (prev.includes(title) ? prev.filter((m) => m !== title) : [...prev, title]));
  };

  return (
    <section className="contact-section">
      <div className="container-sm">
        <div className="contact-header">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Connect with Health.Co</span>
          </div>

          <h1>
            Let's Automate Your<span className="text-primary"> Clinical Workflows</span>
          </h1>
          <p>
            Get in touch with our clinical operations experts to explore custom integrations, request specific
            modules, or book a guided trial tailored to your practice size.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div>
              <span className="contact-info-label">Direct Contact Channels</span>
              <div className="contact-channels">
                {CONTACT_CHANNELS.map((c) => (
                  <div className="contact-channel" key={c.label}>
                    <div className={`channel-icon ${c.iconClass}`}>
                      <c.icon size={18} />
                    </div>
                    <div>
                      <p className="channel-label">{c.label}</p>
                      <p className="channel-desc">{c.desc}</p>
                      <p className="channel-value">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="compliance-card">
              <div className="compliance-header">
                <ShieldCheck size={16} />
                <span>Compliance Standards</span>
              </div>
              <p>Health.Co is built with absolute security in mind. Our workflows align perfectly with major EHR privacy criteria.</p>
              <div className="compliance-badges">
                {COMPLIANCE_BADGES.map((b) => (
                  <span className="compliance-badge" key={b.label}>
                    <b.icon size={12} /> {b.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="faq-list">
              <span className="contact-info-label">Common Questions</span>
              {FAQS.map((f, i) => (
                <div className="faq-item" key={f.q}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    {f.q}
                    <ChevronDown size={16} className={`faq-chevron ${openFaq === i ? 'open' : ''}`} />
                  </button>
                  {openFaq === i && <p className="faq-answer">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <h2 className="contact-form-heading">Let's Discuss Practice Automation</h2>
            <p className="contact-form-instruction">Fill out this consultation brief and our team will get in touch.</p>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" type="text" placeholder="Dr. Samantha Mercer" required />
              </div>
              <div className="form-field">
                <label htmlFor="email">Work Email</label>
                <input id="email" name="email" type="email" placeholder="samantha@mercerhealth.com" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="org">Clinic / Organization</label>
                <input id="org" name="org" type="text" placeholder="Mercer Cardiology Group" required />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" placeholder="+1 (555) 012-3456" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="size">Practice / Clinic Size</label>
              <select id="size" name="size" defaultValue="">
                <option value="" disabled>Select total providers...</option>
                {PRACTICE_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Modules of Interest (Optional)</label>
              <div className="module-grid">
                {MODULE_INTERESTS.map((m) => (
                  <button
                    type="button"
                    className={`module-option ${selectedModules.includes(m.title) ? 'selected' : ''}`}
                    key={m.title}
                    onClick={() => toggleModule(m.title)}
                  >
                    <span className="module-option-title">{m.title}</span>
                    <span className="module-option-subtitle">{m.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="notes">Workflow Obstacles / Custom Needs</label>
              <textarea id="notes" name="notes" rows={3} placeholder="Tell us what bottlenecks your practice faces, or specific EHR systems you need to align..." />
            </div>

            <button type="submit" className="btn-glow form-submit">
              <Send size={16} /> Submit Consultation Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
