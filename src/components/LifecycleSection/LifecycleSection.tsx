import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Phone, Calendar, Database, BarChart3, Layers } from 'lucide-react';
import './LifecycleSection.css';

const TABS = [
  {
    key: 'pre-visit',
    label: 'Pre-Visit Pipelines',
    cards: [
      {
        icon: FileText,
        title: 'Referral AI',
        desc: 'Scans and extracts incoming referral forms and faxes using specialized medical NLP, translating them into structured EHR logs.',
        benefit: '1.2s Triage Speed',
        href: '/platform/referral-intake',
      },
      {
        icon: Phone,
        title: 'Voice AI Receptionist',
        desc: 'Automates patient hotlines and receptionist tasks with a warm, low-latency conversational agent that schedules slots.',
        benefit: '24/7 Front-desk uptime',
        href: '/platform/voice-ai',
      },
      {
        icon: Calendar,
        title: 'Intelligent Scheduling',
        desc: 'Aligns provider calendars, clinical parameters, and patient requirements to build optimized weekly schedules.',
        benefit: '85% Completion Rate',
        href: '/platform/scheduling-ai',
      },
    ],
  },
  {
    key: 'clinical-sync',
    label: 'Clinical Sync',
    cards: [
      {
        icon: Database,
        title: 'Seamless Integration to any EHR',
        desc: 'Ensures real-time FHIR and HL7 database compatibility directly mapping clinical logs back to your EHR with seamless integration.',
        benefit: '99.9% Sync Accuracy',
        href: '/roadmap/integrations',
      },
      {
        icon: BarChart3,
        title: 'Operational Insights',
        desc: 'Real-time command center that visualizes AI productivity, resource utilization, and patient flow analytics for immediate operational decisions.',
        benefit: 'Real-time Dashboard Access',
        href: '/platform',
      },
      {
        icon: Layers,
        title: 'Resource Planner',
        desc: 'Autonomously manages staff schedules, room allocation, and equipment deployment, optimizing clinic operations.',
        benefit: '24/7 Resource availability',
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
          <span className="lifecycle-subtitle">THE LIFECYCLE ORGANIZING SPINE</span>
          <h2>One unified flow, Pre-Visit to EHR Completion.</h2>
          <p className="lifecycle-desc">
            Unlike competitor point solutions, Health.Co structures the entire clinical operations loop. Select a lifecycle phase below:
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
