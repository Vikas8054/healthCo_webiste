import { Check, Mail, Puzzle } from 'lucide-react';
import { env } from '../../../config/env';

interface SuccessStepProps {
  email?: string;
  firstName?: string;
}

/** After the account is created: what to do next, in order. */
export function SuccessStep({ email, firstName }: SuccessStepProps) {
  return (
    <div className="su-success">
      <div className="su-success-visual" aria-hidden="true">
        <span className="su-success-ring su-success-ring-outer" />
        <span className="su-success-ring su-success-ring-inner" />
        <div className="su-success-orb">
          <Mail size={26} />
        </div>
        <span className="su-success-badge">
          <Check size={13} strokeWidth={3} />
        </span>
      </div>

      <div className="su-anim-up su-delay-1">
        <span className="su-pill su-pill-animated">
          <span className="su-pill-dot" /> Account created
        </span>
      </div>

      <div className="su-anim-up su-delay-2">
        <p className="su-lead su-success-lead">
          {firstName ? `Thank you, ${firstName}. ` : 'Thank you. '}
          {email ? (
            <>
              We have sent an activation link to <strong className="su-email-chip">{email}</strong>. Click the link in that message to activate your account.
            </>
          ) : (
            'We have sent an activation link to your email address. Click the link in that message to activate your account.'
          )}
        </p>
      </div>

      <div className="su-anim-up su-delay-3">
        <a className="su-btn" href={env.chromeStoreUrl} target="_blank" rel="noopener noreferrer">
          <Puzzle size={16} /> Add Chrome extension
        </a>
      </div>
    </div>
  );
}