import { ArrowRight } from 'lucide-react';
import './ModuleCTA.css';

type ModuleCTAProps = {
  moduleName: string;
  lead?: string;
  trail?: string;
  body?: string;
  cta?: string;
};

export function ModuleCTA({
  moduleName,
  lead = 'Want every call answered?',
  trail = 'is ready when you are.',
  body = 'Voice AI is included from Tier 3 (Pro Voice, C$1,990 per clinic per month) and in every Managed Operations engagement.',
  cta = 'Book a walkthrough',
}: ModuleCTAProps) {
  return (
    <section className="module-cta-section">
      <div className="container">
        <div className="module-cta-card">
          <div>
            <h3>{lead} <span className="text-primary">{moduleName}</span> {trail}</h3>
            <p>{body}</p>
          </div>
          <a href="/contact" className="module-cta-btn">
            {cta} <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
