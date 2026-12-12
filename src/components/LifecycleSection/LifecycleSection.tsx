import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Phone, Calendar, Tablet, MessageSquare, BarChart3 } from 'lucide-react';
import './LifecycleSection.css';

const TABS = [
  {
    key: 'pre-visit',
    label: 'Before the visit',
    cards: [
      {
        icon: FileText,
        title: 'Referral AI',
        desc: 'Turns faxed and PDF requisitions into structured referrals, queued for staff approval, then sends the patient a one-time booking link.',
        benefit: '~5 min fax to booked',
        href: '/platform/referral-intake',
      },
      {
        icon: Phone,
        title: 'Voice AI Receptionist',
        desc: 'Answers every call in 14+ languages, books straight into your calendar and escalates to your team on rules you set.',
        benefit: '24/7 call coverage',
        href: '/platform/voice-ai',
      },
      {
        icon: Calendar,
        title: 'Intelligent Calendar',
        desc: 'Encodes modality rules, rooms, staff, prep windows and requisition prerequisites so every slot offered is one you can deliver.',
        benefit: 'Only valid slots offered',
        href: '/platform/scheduling-ai',
      },
    ],
  },
  {
    key: 'clinical-sync',
    label: 'Day of the visit',
    cards: [
      {
        icon: Tablet,
        title: 'Self Check-in Kiosk',
        desc: 'Patients check in in their own language and are called to the right room aloud.',
        benefit: 'Waiting room runs itself',
        href: '/roadmap/kiosks',
      },
      {
        icon: MessageSquare,
        title: 'Communication Suite',
        desc: 'Confirmations, prep reminders at one week, 48 hours and 24 hours, and no-show recovery.',
        benefit: 'Prepared patients',
        href: '/platform/patient-comms',
      },
      {
        icon: BarChart3,
        title: 'Today Board',
        desc: 'Bookings, calls and referrals on one screen — every action logged and attributable.',
        benefit: 'Full audit trail',
        href: '/platform',
      },
    ],
  },
];

export function LifecycleSection() {
  const [activeTab, setActiveTab] = useState(TABS[0].key);
  const active = TABS.find((t) => t.key === activeTab) ?? TABS[0];

  return (
    <section id="lifecycle-spine" className="lifecycle-section">
      <div className="container">
        <div className="lifecycle-header">
          <span className="lifecycle-subtitle">THE REFERRAL PATHWAY</span>
          <h2>From requisition to scanned patient — one connected flow.</h2>
          <p className="lifecycle-desc">
            HealthCo works in the administrative corridor between a requisition being sent and a patient being scanned — where nearly all the waste, lost revenue and patient frustration lives. Select a phase:
          </p>
          <div className="lifecycle-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className={`tab ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lifecycle-cards">
          {active.cards.map((card) => (
            <div className="lifecycle-card" key={card.title}>
              <div>
                <div className="lifecycle-icon"><card.icon size={20} /></div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
              <div className="lifecycle-card-footer">
                <div>
                  <p className="benefit-label">Core Benefit</p>
                  <p className="benefit-value">{card.benefit}</p>
                </div>
                <Link to={card.href} className="view-link">View page →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
