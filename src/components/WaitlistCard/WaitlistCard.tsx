import { useState, type FormEvent } from 'react';
import { Clock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import './WaitlistCard.css';

type WaitlistCardProps = {
  statusLabel: string;
  statusValue: string;
  heading: string;
  blurb: string;
  button: string;
  successTitle: string;
  successText: string;
  placeholder?: string;
};

export function WaitlistCard({
  statusLabel,
  statusValue,
  heading,
  blurb,
  button,
  successTitle,
  successText,
  placeholder = 'you@yourclinic.ca',
}: WaitlistCardProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="waitlist-card">
      <span className="waitlist-target"><Clock size={13} /> {statusLabel} {statusValue}</span>

      {submitted ? (
        <div className="waitlist-success">
          <div className="waitlist-success-icon"><ShieldCheck size={22} /></div>
          <h3>{successTitle}</h3>
          <p>{successText.replace('{email}', email)}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3 className="waitlist-heading">{heading}</h3>
          <p className="waitlist-desc">{blurb}</p>

          <div className="waitlist-input-wrap">
            <Mail size={16} />
            <input
              type="email"
              placeholder={placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="waitlist-submit">
            {button} <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
