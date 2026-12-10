import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, LoaderCircle, Puzzle } from 'lucide-react';
import { env } from '../../config/env';
import { STEP_LABEL } from './constants';
import { TurnstileWidget } from './TurnstileWidget';
import { useSignUpForm } from './useSignUpForm';
import { AccountStep } from './steps/AccountStep';
import { ClinicStep } from './steps/ClinicStep';
import { ReviewStep } from './steps/ReviewStep';
import { SpecialisationStep } from './steps/SpecialisationStep';
import { SuccessStep } from './steps/SuccessStep';

/** The multi-step sign-up form. All state lives in `useSignUpForm`; each step is its own component. */
export function SignUpWizard() {
  const form = useSignUpForm();
  const [captcha, setCaptcha] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const { step, steps, stepIndex, status, values, setField } = form;

  const isReview = step === 'review';
  const submitting = status === 'submitting';

  // Each new step starts at the top of the scrolling area.
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [step]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (isReview) void form.submit(captcha);
    else form.next();
  };

  const header = (
    <header className="su-head">
      <span className="su-badge">
        <Puzzle size={14} /> ReferralCo · Chrome extension
      </span>
      {status !== 'done' && (
        <>
          <p className="su-progress-text">
            <span>
              Step {stepIndex + 1} of {steps.length}
            </span>
            <strong>{STEP_LABEL[step]}</strong>
          </p>
          <div className="su-bar" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={stepIndex + 1}>
            <i style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
          </div>
        </>
      )}
    </header>
  );

  if (status === 'done') {
    return (
      <div className="su-form">
        {header}
        <div className="su-body" ref={body}>
          <SuccessStep />
        </div>
      </div>
    );
  }

  return (
    <form className="su-form" onSubmit={handleSubmit} noValidate>
      {header}
      <div className="su-body" ref={body}>
        {step === 'account' && <AccountStep form={form} />}
        {step === 'clinic' && <ClinicStep form={form} />}
        {step === 'specialisation' && <SpecialisationStep form={form} />}
        {step === 'review' && <ReviewStep form={form} />}

        {/* Honeypot: people never see or fill this; bots do. */}
        <input className="su-honeypot" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => setField('website', e.target.value)} />
        {isReview && env.turnstileSiteKey && <TurnstileWidget siteKey={env.turnstileSiteKey} onToken={setCaptcha} />}
      </div>

      <footer className="su-foot">
        {stepIndex > 0 ? (
          <button type="button" className="su-btn su-btn-ghost" onClick={form.back} disabled={submitting}>
            <ArrowLeft size={16} /> Back
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="su-btn" disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircle size={16} className="su-spin" /> Creating your account…
            </>
          ) : isReview ? (
            'Create my account'
          ) : (
            <>
              Continue <ArrowRight size={16} />
            </>
          )}
        </button>
      </footer>
    </form>
  );
}
