import { PasswordField, TextField } from '../fields';
import { formatPhone } from '../validation';
import type { SignUpForm } from '../useSignUpForm';

/** Personal details. */
function AccountFields({ form }: { form: SignUpForm }) {
  const { values, errors, setField, blurField } = form;
  return (
    <div className="su-grid">
      <TextField label="First name" placeholder="Jane" value={values.firstName} error={errors.firstName} autoComplete="given-name" onChange={(e) => setField('firstName', e.target.value)} onBlur={() => blurField('firstName')} />
      <TextField label="Last name" placeholder="Doe" value={values.lastName} error={errors.lastName} autoComplete="family-name" onChange={(e) => setField('lastName', e.target.value)} onBlur={() => blurField('lastName')} />
      <TextField label="Work email" type="email" inputMode="email" placeholder="you@clinic.ca" value={values.email} error={errors.email} autoComplete="email" onChange={(e) => setField('email', e.target.value)} onBlur={() => blurField('email')} />
      <TextField label="Mobile phone" type="tel" inputMode="tel" placeholder="(416) 555-0123" value={values.phone} error={errors.phone} autoComplete="tel" onChange={(e) => setField('phone', formatPhone(e.target.value))} onBlur={() => blurField('phone')} />
      <PasswordField className="su-span" label="Password" placeholder="At least 8 characters" value={values.password} error={errors.password} autoComplete="new-password" onChange={(e) => setField('password', e.target.value)} onBlur={() => blurField('password')} />
    </div>
  );
}

export function AccountStep({ form }: { form: SignUpForm }) {
  const { values, errors, setField, submitError } = form;

  return (
    <>
      <h2 className="su-title">Create your account</h2>
      <p className="su-lead">Enter your details. We email you a link to confirm your address.</p>

      <AccountFields form={form} />

      <label className="su-consent">
        <input type="checkbox" checked={values.agree} onChange={(e) => setField('agree', e.target.checked)} />
        <span>I confirm these details are correct and agree to the terms and privacy policy.</span>
      </label>
      {errors.agree && (
        <p className="su-error" role="alert">
          {errors.agree}
        </p>
      )}
      {submitError && (
        <p className="su-submit-error" role="alert">
          {submitError}
        </p>
      )}
    </>
  );
}
