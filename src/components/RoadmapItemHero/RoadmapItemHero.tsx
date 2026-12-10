import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowLeft, Check, type LucideIcon } from 'lucide-react';
import { WaitlistCard } from '../WaitlistCard/WaitlistCard';
import './RoadmapItemHero.css';

type RoadmapItemHeroProps = {
  icon: LucideIcon;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  features: string[];
  target: string;
  productName: string;
  /** Replaces the default waitlist card on the right. */
  card?: ReactNode;
};

export function RoadmapItemHero({ icon: Icon, badge, titleLine1, titleLine2, description, features, target, productName, card }: RoadmapItemHeroProps) {
  return (
    <section className="roadmap-item-hero">
      <div className="container">
        <Link to="/roadmap" className="referral-back">
          <ArrowLeft size={15} /> Back to Roadmap Hub
        </Link>

        <div className="roadmap-item-grid">
          <div className="roadmap-item-content">
            <div className="hero-badge">
              <Icon size={14} />
              <span>{badge}</span>
            </div>

            <h1>
              {titleLine1}<br />
              <span className="text-primary">{titleLine2}</span>
            </h1>

            <p>{description}</p>

            <div className="roadmap-item-features">
              {features.map((f) => (
                <div className="roadmap-item-feature" key={f}>
                  <Check size={16} />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {card ?? <WaitlistCard target={target} productName={productName} />}
        </div>
      </div>
    </section>
  );
}
