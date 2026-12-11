import { useState, type FormEvent } from 'react';
import { LoaderCircle, Puzzle } from 'lucide-react';
import { env } from '../../config/env';
import { TurnstileWidget } from './TurnstileWidget';
import { useSignUpForm } from './useSignUpForm';
import { AccountStep } from './steps/AccountStep';
import { SuccessStep } from './steps/SuccessStep';

/** The sign-up form: name, email, phone, password and the agreement. Everything after the email is confirmed happens in the portal. */
export function SignUpWizard() {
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
        <Puzzle size={14} /> ReferralCo · Chrome extension
      </span>
    </header>
  );

  if (status === 'done') {
    return (
      <div className="su-form">
        {header}
        <div className="su-body">
          <SuccessStep />
        </div>
      </div>
    );
  }

  return (
    <form className="su-form" onSubmit={handleSubmit} noValidate>
      {header}
      <div className="su-body">
        <AccountStep form={form} />

        {/* Honeypot: people never see or fill this; bots do. */}
        <input className="su-honeypot" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => setField('website', e.target.value)} />
        {env.turnstileSiteKey && <TurnstileWidget siteKey={env.turnstileSiteKey} onToken={setCaptcha} />}
      </div>

      <footer className="su-foot">
        <span />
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
    </form>
  );
}
