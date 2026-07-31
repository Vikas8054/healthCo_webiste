import { useEffect, useState } from 'react';
import { Mail, Activity, MapPin, ShieldCheck, ChevronDown, Sparkles, Lock, CheckCircle2, Clock } from 'lucide-react';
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

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://app.healthco.co/js/form_embed.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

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

          <div className="contact-form contact-form-embed">
            <iframe
              src="https://app.healthco.co/widget/form/nKmikf6oVdGuujND33xc"
              style={{ width: '100%', maxWidth: '100%', height: '774px', border: 'none', borderRadius: '3px', display: 'block' }}
              id="inline-nKmikf6oVdGuujND33xc"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Book Demo Form(without address field) - Website"
              data-height="774"
              data-layout-iframe-id="inline-nKmikf6oVdGuujND33xc"
              data-form-id="nKmikf6oVdGuujND33xc"
              title="Book Demo Form(without address field) - Website"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
