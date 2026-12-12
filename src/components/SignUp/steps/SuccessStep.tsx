import { Check, Mail, MailOpen, Puzzle, ShieldCheck } from 'lucide-react';

interface SuccessStepProps {
  email?: string;
  firstName?: string;
}

const NEXT_STEPS = [
  {
    icon: MailOpen,
    title: 'Confirm your email address',
    desc: 'Open our message and select the confirmation link. It can be used once and expires in 24 hours.',
  },
  {
    icon: Puzzle,
    title: 'Add the extension and complete your profile',
    desc: 'Install ReferralCo for Chrome, sign in, and tell us your role and clinic.',
  },
  {
    icon: ShieldCheck,
    title: 'Account verification',
    desc: 'Your clinic administrator or the HealthCo team reviews your request. We will email you once your account is active.',
  },
];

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
        <h2 className="su-title">Verify your email address</h2>
        <p className="su-lead su-success-lead">
          {firstName ? `Thank you, ${firstName}. ` : 'Thank you. '}
          {email ? (
            <>
              We have sent a confirmation link to <strong className="su-email-chip">{email}</strong>. Select the link in that message to continue.
            </>
          ) : (
            'We have sent a confirmation link to your email address. Select the link in that message to continue.'
          )}
        </p>
      </div>

      <div className="su-next-list" aria-label="What happens next">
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
        Cannot find the message? Check your spam or promotions folder.
      </p>
    </div>
  );
}