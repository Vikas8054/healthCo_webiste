import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Share2 } from 'lucide-react';
import { WaitlistCard } from '../WaitlistCard/WaitlistCard';
import './ReferralCoHero.css';

const FEATURES = [
  'Direct booking while the patient is still in the room',
  'One-time links: single-use, short expiry, no health information visible in the URL',
  "Referring offices stop fielding 'what happened to my referral?' calls",
  'Free for referring offices — always. Introduced by the imaging clinics they already refer to.',
];

type ReferralCoHeroProps = {
  /** Replaces the pilot-list card on the right (e.g. the Add to Chrome sign-up). */
  card?: ReactNode;
};

export function ReferralCoHero({ card }: ReferralCoHeroProps) {
  return (
    <section className="rco-hero">
      <div className="container">
        <Link to="/platform" className="rco-back">
          <ArrowLeft size={15} /> Back to Platform
        </Link>

        <div className="rco-grid">
          <div className="rco-content">
            <div className="hero-badge">
              <Share2 size={14} />
              <span>ReferralCo · In build</span>
            </div>

            <h1>
              Your patient leaves<br />
              <span className="text-primary">with an appointment.</span>
            </h1>

            <p>
              ReferralCo lets a referring office's MOA create a referral and book the patient straight into your calendar — or send a one-time booking link — in under 30 seconds, with no training. It runs as a Chrome extension with a plain web fallback.
            </p>

            <ul className="rco-features">
              {FEATURES.map((f) => (
                <li key={f}>
                  <Check size={16} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a href="/contact" className="btn-glow">
              Book a 30-minute walkthrough <ArrowRight size={16} />
            </a>

          </div>

          <div className="rco-pilot">
            {card ?? (
              <WaitlistCard
                statusLabel="Status:"
                statusValue="Piloting with existing clients' referring offices · date TBC"
                heading="Join the pilot list"
                blurb="Enter your work email and we'll tell you when ReferralCo pilots in your area."
                button="Join the pilot list"
                successTitle="You're on the pilot list!"
                successText="We'll tell {email} when ReferralCo pilots in your area."
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
