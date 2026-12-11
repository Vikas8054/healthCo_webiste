import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, LoaderCircle, Puzzle } from 'lucide-react';
import { env } from '../../config/env';
import { STEP_LABEL } from './constants';
import { TurnstileWidget } from './TurnstileWidget';
import { useSignUpForm } from './useSignUpForm';
import type { ConfirmResult, FormMode } from './types';
import { AccountStep } from './steps/AccountStep';
import { ClinicStep } from './steps/ClinicStep';
import { RoleStep } from './steps/RoleStep';
import { SpecialisationStep } from './steps/SpecialisationStep';
import { SuccessStep } from './steps/SuccessStep';

interface SignUpWizardProps {
  /** account (default): the sign-up. details: role and clinic, after the email is confirmed. */
  mode?: FormMode;
  requestToken?: string;
  /** Details mode: called with the API answer once the details are sent. */
  onDetailsDone?: (result: ConfirmResult) => void;
}

/** The sign-up form. All state lives in `useSignUpForm`; each step is its own component. */
export function SignUpWizard({ mode = 'account', requestToken = '', onDetailsDone }: SignUpWizardProps) {
  const form = useSignUpForm(mode, requestToken);
  const [captcha, setCaptcha] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const { step, steps, stepIndex, status, values, setField, result } = form;

  const isLast = stepIndex === steps.length - 1;
  const submitting = status === 'submitting';

  // Each new step starts at the top of the scrolling area.
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [step]);

  useEffect(() => {
    if (status === 'done' && mode === 'details' && result) onDetailsDone?.(result);
  }, [status, mode, result, onDetailsDone]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (isLast) void form.submit(captcha);
    else form.next();
  };

  const header = (
    <header className="su-head">
      <span className="su-badge">
        <Puzzle size={14} /> ReferralCo · Chrome extension
      </span>
      {status !== 'done' && steps.length > 1 && (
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

  if (status === 'done' && mode === 'account') {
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
        {step === 'role' && <RoleStep form={form} />}
        {step === 'clinic' && <ClinicStep form={form} />}
        {step === 'specialisation' && <SpecialisationStep form={form} />}
        {isLast && mode === 'details' && form.submitError && (
          <p className="su-submit-error" role="alert">
            {form.submitError}
          </p>
        )}

        {/* Honeypot: people never see or fill this; bots do. */}
        <input className="su-honeypot" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={(e) => setField('website', e.target.value)} />
        {isLast && mode === 'account' && env.turnstileSiteKey && <TurnstileWidget siteKey={env.turnstileSiteKey} onToken={setCaptcha} />}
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
              <LoaderCircle size={16} className="su-spin" /> {mode === 'account' ? 'Creating your account…' : 'Submitting…'}
            </>
          ) : isLast ? (
            mode === 'account' ? 'Sign up' : 'Submit for verification'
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
