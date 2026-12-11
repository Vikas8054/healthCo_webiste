import { Check, Mail, MailOpen, Puzzle, Sparkles } from 'lucide-react';

interface SuccessStepProps {
  email?: string;
  firstName?: string;
}

const NEXT_STEPS = [
  {
    icon: MailOpen,
    title: 'Open your confirmation email',
    desc: 'Click the verification link we just sent you.',
  },
  {
    icon: Sparkles,
    title: 'Complete your clinic profile',
    desc: 'Sign in to the ReferralCo portal with your password.',
  },
  {
    icon: Puzzle,
    title: 'Add the Chrome extension',
    desc: 'Auto-fill referrals directly from the patient chart.',
  },
];

/** After the account is created: animated confirmation state with next steps. */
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
        <h2 className="su-title">{firstName ? `Check your email, ${firstName}` : 'Check your email'}</h2>
        <p className="su-lead su-success-lead">
          {email ? (
            <>
              We sent a confirmation link to <strong className="su-email-chip">{email}</strong>.
            </>
          ) : (
            'We sent you a link to confirm your address.'
          )}
        </p>
      </div>

      <div className="su-next-list" aria-label="Next steps">
        {NEXT_STEPS.map((step, index) => (
          <div
            key={step.title}
            className={`su-next-item su-anim-up ${index === 0 ? 'su-next-active' : ''}`}
            style={{ animationDelay: `${0.22 + index * 0.08}s` }}
          >
            <span className="su-next-icon">
              <step.icon size={15} />
            </span>
            <div className="su-next-copy">
              <p className="su-next-title">{step.title}</p>
              <p className="su-next-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="su-success-hint su-anim-fade">
        Didn&apos;t receive it? Check your spam or promotions folder.
      </p>
    </div>
  );
}
