import { ArrowRight } from 'lucide-react';
import './ModuleCTA.css';

type ModuleCTAProps = {
  moduleName: string;
};

export function ModuleCTA({ moduleName }: ModuleCTAProps) {
  return (
    <section className="module-cta-section">
      <div className="container">
        <div className="module-cta-card">
          <div>
            <h3>Interested in implementing "{moduleName}"?</h3>
            <p>License this module individually under our Self-Serve Platform or outsource the outcome under Managed Intake.</p>
          </div>
          <a href="/contact" className="module-cta-btn">
            Book operational walkthrough <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
