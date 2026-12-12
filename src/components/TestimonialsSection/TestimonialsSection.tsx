import { Quote } from 'lucide-react';
import './TestimonialsSection.css';

export type Testimonial = { name: string; role: string; quote: string; tag?: string };

// Name = card title, quote = card text, role = attribution (all platform data, per the content sheet).
const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    name: 'After hours',
    role: 'Brampton, ON · Jan–Aug 2026 · platform data',
    quote: 'Between closing and opening, the phone used to go to voicemail. At one Brampton clinic the Voice AI completed at least 848 bookings after hours and on holidays — about one in two callers who stayed on the line.',
  },
  {
    name: 'Referrals',
    role: 'Brampton, ON · Jun–Aug 2026 · platform data',
    quote: 'A faxed requisition used to wait up to a business day to be read, keyed and phoned through. Now it is extracted, approved by staff and sent to the patient as a booking link — about five minutes end to end.',
  },
  {
    name: 'Online booking',
    role: '4 Ontario clinics · Mar–Aug 2026 · platform data',
    quote: 'Four Ontario clinics using online booking alone took 1,303 appointments without a phone call — and volume rose 13.3% between consecutive two-month periods after two-way RIS sync went live.',
  },
  {
    name: 'Staff time',
    role: 'Brampton, ON · Jan–Aug 2026 · internal estimate',
    quote: 'Booking automation and referral extraction gave one front desk back an estimated 437 hours over seven and a half months — time now spent on the calls that need a person.',
  },
];

function TestimonialCard({ t, tag }: { t: Testimonial; tag: string }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <span className="testimonial-tag">{t.tag ?? tag}</span>
      </div>
      <h4>{t.name}</h4>
      <p className="testimonial-quote">{t.quote}</p>
      <div className="testimonial-footer">
        <span className="testimonial-role">{t.role}</span>
        <Quote size={14} className="testimonial-quote-icon" />
      </div>
    </div>
  );
}

type TestimonialsSectionProps = {
  testimonials?: Testimonial[];
  heading?: string;
  eyebrow?: string;
  tag?: string;
};

export function TestimonialsSection({
  testimonials = DEFAULT_TESTIMONIALS,
  heading = 'What changes in a clinic',
  eyebrow = 'FROM THE FRONT DESK',
  tag = 'Platform data',
}: TestimonialsSectionProps) {
  const reversed = [...testimonials].reverse();

  return (
    <section className="testimonials-section">
      <div className="container-sm testimonials-header">
        <span className="lifecycle-subtitle">{eyebrow}</span>
        <h2>{heading}</h2>
      </div>

      <div className="testimonial-row">
        <div className="testimonial-track testimonial-track-forward">
          {[...Array(3)].map((_, i) => (
            <div className="testimonial-group" key={i}>
              {testimonials.map((t) => (
                <TestimonialCard t={t} tag={tag} key={`${i}-${t.name}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="testimonial-row">
        <div className="testimonial-track testimonial-track-reverse">
          {[...Array(3)].map((_, i) => (
            <div className="testimonial-group" key={i}>
              {reversed.map((t) => (
                <TestimonialCard t={t} tag={tag} key={`${i}-${t.name}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
