import { useState } from 'react';
import { BookingFormEmbed } from '../../components/BookingFormEmbed/BookingFormEmbed';
import { Mail, Activity, MapPin, ShieldCheck, ChevronDown, Sparkles, Lock, CheckCircle2, Clock } from 'lucide-react';
import './Contact.css';

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    iconClass: 'channel-icon-blue',
    label: 'Sales',
    desc: 'Report Cards, demos, pricing and group pilots.',
    value: 'sales@healthco.ai',
    href: 'mailto:sales@healthco.ai',
  },
  {
    icon: Activity,
    iconClass: 'channel-icon-green',
    label: 'Call us',
    desc: 'Our own Voice AI answers — try it.',
    value: '+1 (437) 247-7419',
    href: 'tel:+14372477419',
  },
  {
    icon: MapPin,
    iconClass: 'channel-icon-gray',
    label: 'Office',
    desc: 'HealthCo',
    value: '5200 Yonge Street, North York, ON M2N 5P6',
    href: '',
  },
];

const COMPLIANCE_BADGES = [
  { icon: Lock, label: 'Data in Canada' },
  { icon: CheckCircle2, label: 'PHIPA & PIPEDA' },
  { icon: Clock, label: 'Full audit trail' },
];

const FAQS = [
  {
    q: 'How long does onboarding take?',
    a: "Roughly 8–14 hours of our team's work per site, across discovery, integration, configuration and training. We onboard eight locations a month, so start dates follow our cohort schedule — ask how many seats are left this month.",
  },
  {
    q: 'How do you protect patient privacy?',
    a: "All data stays in Canada, encrypted at rest and in transit, isolated per clinic, with every action logged. We're built and operated to PHIPA and PIPEDA requirements and act as your clinic's authorised agent under a signed agreement.",
  },
  {
    q: 'Can we start small?',
    a: 'Yes. Tiers are cumulative — Online Booking from C$799, Pro Document C$1,290, Pro Voice C$1,990, All-Inclusive C$2,990 per clinic per month — and the kiosk is an add-on from C$399. Many clinics start with the 60-Day Referral Rescue: one site, Referral AI plus the calendar, C$499 a month for 60 days with no setup fee.',
  },
];

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="contact-section">
      <div className="container-sm">
        <div className="contact-header">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Contact <span className="brand-name">HealthCo</span></span>
          </div>

          <h1>
            Let's find the bookings<span className="text-primary"> you're losing.</span>
          </h1>
          <p>
            Talk to a founder about your clinic, request your free Patient Access Report Card, or ask us anything
            about integration, privacy or pricing.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div>
              <span className="contact-info-label">Reach us directly</span>
              <div className="contact-channels">
                {CONTACT_CHANNELS.map((c) => (
                  <div className="contact-channel" key={c.label}>
                    <div className={`channel-icon ${c.iconClass}`}>
                      <c.icon size={18} />
                    </div>
                    <div>
                      <p className="channel-label">{c.label}</p>
                      <p className="channel-desc">{c.desc}</p>
                      <p className="channel-value">{c.href ? <a href={c.href}>{c.value}</a> : c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="compliance-card">
              <div className="compliance-header">
                <ShieldCheck size={16} />
                <span>Privacy &amp; security</span>
              </div>
              <p>All data held in Canada. Built and operated to PHIPA and PIPEDA requirements, with every action logged and attributable.</p>
              <div className="compliance-badges">
                {COMPLIANCE_BADGES.map((b) => (
                  <span className="compliance-badge" key={b.label}>
                    <b.icon size={12} /> {b.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="faq-list">
              <span className="contact-info-label">Common questions</span>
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
            <BookingFormEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
