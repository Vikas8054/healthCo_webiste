import { Check, Mail, MailOpen, Puzzle, Sparkles } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';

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
    <MotionConfig reducedMotion="user">
      <div className="su-success">
        <div className="su-success-visual" aria-hidden="true">
          <motion.span
            className="su-success-ring su-success-ring-outer"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.95, 1.18, 0.95], opacity: [0.45, 0.12, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="su-success-ring su-success-ring-inner"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.65, 0.25, 0.65] }}
            transition={{ duration: 2.8, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="su-success-orb"
            initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          >
            <Mail size={26} />
          </motion.div>
          <motion.span
            className="su-success-badge"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.22 }}
          >
            <Check size={13} strokeWidth={3} />
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <span className="su-pill su-pill-animated">
            <span className="su-pill-dot" /> Account created
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.16 }}
        >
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
        </motion.div>

        <div className="su-next-list" aria-label="Next steps">
          {NEXT_STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              className={`su-next-item ${index === 0 ? 'su-next-active' : ''}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.24 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="su-next-icon">
                <step.icon size={15} />
              </span>
              <div className="su-next-copy">
                <p className="su-next-title">{step.title}</p>
                <p className="su-next-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="su-success-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          Didn&apos;t receive it? Check your spam or promotions folder.
        </motion.p>
      </div>
    </MotionConfig>
  );
}
