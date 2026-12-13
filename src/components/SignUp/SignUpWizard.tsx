import { useState, type FormEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import { env } from '../../config/env';
import { TurnstileWidget } from './TurnstileWidget';
import { useSignUpForm } from './useSignUpForm';
import { AccountStep } from './steps/AccountStep';
import { SuccessStep } from './steps/SuccessStep';
import './SignUp.css';

/** The sign-up form: details and the terms, on one page. Everything after the email is confirmed happens in the portal. */
export function SignUpWizard() {
  const form = useSignUpForm();
  const [captcha, setCaptcha] = useState('');
  const { status, values, setField } = form;
  const submitting = status === 'submitting';

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!submitting) void form.submit(captcha);
  };

  if (status === 'done') {
    return (
      <div className="su-form su-slide-in">
        <div className="su-body">
          <SuccessStep email={values.email} firstName={values.firstName.trim()} />
        </div>
      </div>
    );
  }

  return (
    <form className="su-form" onSubmit={handleSubmit} noValidate>
      <div className="su-body">
        <AccountStep form={form} />

        {/* Honeypot: people never see or fill this; bots do. */}
        <input className="su-honeypot" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => setField('website', e.target.value)} />
        {env.turnstileSiteKey && <TurnstileWidget siteKey={env.turnstileSiteKey} onToken={setCaptcha} />}
      </div>

      <footer className="su-foot">
        <button type="submit" className="su-btn" disabled={submitting || !values.agree}>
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
