import { useState, type FormEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft, LoaderCircle, Puzzle } from 'lucide-react';
import { env } from '../../config/env';
import { TurnstileWidget } from './TurnstileWidget';
import { useSignUpForm } from './useSignUpForm';
import { AccountStep } from './steps/AccountStep';
import { SuccessStep } from './steps/SuccessStep';
import './SignUp.css';

interface SignUpWizardProps {
  /** When provided, renders a Back button in the header to collapse/slide back inline. */
  onBack?: () => void;
}

/** The sign-up form: name, email, phone, password and the agreement. Everything after the email is confirmed happens in the portal. */
export function SignUpWizard({ onBack }: SignUpWizardProps = {}) {
  const form = useSignUpForm();
  const [captcha, setCaptcha] = useState('');
  const { status, values, setField } = form;
  const submitting = status === 'submitting';

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!submitting) void form.submit(captcha);
  };

  const header = (
    <header className="su-head">
      <span className="su-badge">
        <Puzzle size={14} /> ReferralCo
      </span>
      {onBack && (
        <button type="button" className="su-back" onClick={onBack}>
          <ArrowLeft size={14} /> Back
        </button>
      )}
    </header>
  );

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="popLayout" initial={false}>
        {status === 'done' ? (
          <motion.div
            key="done"
            className="su-form"
            initial={{ x: '24%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-24%', opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {header}
            <div className="su-body">
              <SuccessStep email={values.email} firstName={values.firstName.trim()} />
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="account"
            className="su-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ x: '-24%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-24%', opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {header}
            <div className="su-body">
              <AccountStep form={form} />

              {/* Honeypot: people never see or fill this; bots do. */}
              <input className="su-honeypot" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => setField('website', e.target.value)} />
              {env.turnstileSiteKey && <TurnstileWidget siteKey={env.turnstileSiteKey} onToken={setCaptcha} />}
            </div>

            <footer className="su-foot">
              <button type="submit" className="su-btn" disabled={submitting}>
                {submitting ? (
                  <>
                    <LoaderCircle size={16} className="su-spin" /> Creating your account…
                  </>
                ) : (
                  'Sign up'
                )}
              </button>
            </footer>
          </motion.form>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
