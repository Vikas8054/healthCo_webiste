import { useState, type FormEvent } from 'react';
import { Clock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import './WaitlistCard.css';

type WaitlistCardProps = {
  target: string;
  productName: string;
};

export function WaitlistCard({ target, productName }: WaitlistCardProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="waitlist-card">
      <span className="waitlist-target"><Clock size={13} /> Target: {target}</span>

      {submitted ? (
        <div className="waitlist-success">
          <div className="waitlist-success-icon"><ShieldCheck size={22} /></div>
          <h3>You're on the list!</h3>
          <p>We have registered {email}. We'll reach out as soon as our private beta begins.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3 className="waitlist-heading">Secure Early Beta Access</h3>
          <p className="waitlist-desc">Enter your work email to register for the {productName} private preview waitlist.</p>

          <div className="waitlist-input-wrap">
            <Mail size={16} />
            <input
              type="email"
              placeholder="doctor@practice.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="waitlist-submit">
            Join waitlist <ArrowRight size={16} />
          </button>
        </form>
      )}
    </div>
  );
}
