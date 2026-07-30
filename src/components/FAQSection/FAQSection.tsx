import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQSection.css';

type FAQItem = { q: string; a: string };

type FAQSectionProps = {
  items: FAQItem[];
};

export function FAQSection({ items }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section">
      <div className="container-sm faq-section-header">
        <span className="lifecycle-subtitle">FAQ</span>
        <h2>Common Questions</h2>
      </div>

      <div className="container-sm faq-accordion">
        {items.map((item, i) => (
          <div className="faq-accordion-item" key={item.q}>
            <button
              className="faq-accordion-question"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              {item.q}
              <ChevronDown size={16} className={`faq-chevron ${openIndex === i ? 'open' : ''}`} />
            </button>
            {openIndex === i && <p className="faq-accordion-answer">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
