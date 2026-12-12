import type { ComponentProps } from 'react';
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
  card: Omit<ComponentProps<typeof WaitlistCard>, 'placeholder'>;
  /** Replaces the waitlist card on the right (e.g. the Add to Chrome sign-up). */
  cardSlot?: ReactNode;
};

export function RoadmapItemHero({ icon: Icon, badge, titleLine1, titleLine2, description, features, card, cardSlot }: RoadmapItemHeroProps) {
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

          {cardSlot ?? <WaitlistCard {...card} />}
        </div>
      </div>
    </section>
  );
}
