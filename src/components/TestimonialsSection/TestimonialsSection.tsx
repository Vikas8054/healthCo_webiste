import { Star, Quote } from 'lucide-react';
import './TestimonialsSection.css';

export type Testimonial = { name: string; role: string; quote: string };

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Tyler K.',
    role: 'Operations Manager — Apex Diagnostics',
    quote: 'Room and device matching ensures MRI scans are fully booked and never idle. Clinic efficiency has improved by 35% since launch.',
  },
  {
    name: 'Dr. Clara Alvarez, MD',
    role: 'Medical Director — Unity Health',
    quote: 'Schedules are built in seconds while maintaining strict compliance with shift rules. It balances technician skills automatically.',
  },
  {
    name: 'Amy J.',
    role: 'Patient Coordinator',
    quote: 'Autonomously backfilling open slots from waitlists saved us from lost revenue. The interface is incredibly simple to monitor.',
  },
  {
    name: 'Melissa Chang',
    role: 'Lead Scheduler — Beacon Orthopedics',
    quote: 'Autonomously solving scheduling conflicts and backfilling cancellations has saved our clinic 15+ hours weekly. The staff can finally focus entirely on patient care.',
  },
];

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-header">
        <span className="testimonial-tag">Clinical Review</span>
        <div className="testimonial-stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={12} fill="currentColor" />
          ))}
        </div>
      </div>
      <h4>{t.name}</h4>
      <p className="testimonial-quote">"{t.quote}"</p>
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
};

export function TestimonialsSection({ testimonials = DEFAULT_TESTIMONIALS, heading = 'What Clinicians Say' }: TestimonialsSectionProps) {
  const reversed = [...testimonials].reverse();

  return (
    <section className="testimonials-section">
      <div className="container-sm testimonials-header">
        <span className="lifecycle-subtitle">FEEDBACK</span>
        <h2>{heading}</h2>
      </div>

      <div className="testimonial-row">
        <div className="testimonial-track testimonial-track-forward">
          {[...Array(3)].map((_, i) => (
            <div className="testimonial-group" key={i}>
              {testimonials.map((t) => (
                <TestimonialCard t={t} key={`${i}-${t.name}`} />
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
                <TestimonialCard t={t} key={`${i}-${t.name}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
