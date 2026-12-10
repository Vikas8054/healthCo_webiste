import { Check } from 'lucide-react';
import { ROLES } from '../constants';
import { PasswordField, TextField } from '../fields';
import { formatPhone } from '../validation';
import type { SignUpForm } from '../useSignUpForm';

/** Personal details. Shown only after the user has picked a role. */
function AccountFields({ form }: { form: SignUpForm }) {
  const { values, errors, setField, blurField } = form;
  return (
    <div className="su-grid">
      <TextField label="First name" value={values.firstName} error={errors.firstName} autoComplete="given-name" onChange={(e) => setField('firstName', e.target.value)} onBlur={() => blurField('firstName')} />
      <TextField label="Last name" value={values.lastName} error={errors.lastName} autoComplete="family-name" onChange={(e) => setField('lastName', e.target.value)} onBlur={() => blurField('lastName')} />
      <TextField label="Work email" type="email" inputMode="email" placeholder="you@clinic.ca" value={values.email} error={errors.email} autoComplete="email" onChange={(e) => setField('email', e.target.value)} onBlur={() => blurField('email')} />
      <TextField label="Mobile phone" type="tel" inputMode="tel" placeholder="(416) 555-0123" value={values.phone} error={errors.phone} autoComplete="tel" onChange={(e) => setField('phone', formatPhone(e.target.value))} onBlur={() => blurField('phone')} />
      <PasswordField className="su-span" label="Password" placeholder="At least 8 characters" value={values.password} error={errors.password} autoComplete="new-password" onChange={(e) => setField('password', e.target.value)} onBlur={() => blurField('password')} />
    </div>
  );
}

export function AccountStep({ form }: { form: SignUpForm }) {
  const { values, setField } = form;
  const selected = ROLES.find((role) => role.id === values.role);

  return (
    <>
      <h2 className="su-title">Create your account</h2>
      <p className="su-lead">Tell us who you are. This takes about a minute.</p>

      <div className="su-roles" role="radiogroup" aria-label="I am a">
        {ROLES.map(({ id, title, description, icon: Icon }) => (
          <button key={id} type="button" role="radio" aria-checked={values.role === id} className="su-role" onClick={() => setField('role', id)}>
            <span className="su-role-icon">
              <Icon size={18} />
            </span>
            <span className="su-role-title">{title}</span>
            <span className="su-role-desc">{description}</span>
            {values.role === id && <Check size={14} className="su-role-check" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <p className="su-hint su-role-hint">{selected?.hint}</p>

      <AccountFields form={form} />
    </>
  );
}
