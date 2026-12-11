import { Check } from 'lucide-react';
import { ROLES } from '../constants';
import type { SignUpForm } from '../useSignUpForm';

/** Who they are. Asked after the email is confirmed. */
export function RoleStep({ form }: { form: SignUpForm }) {
  const { values, setField } = form;
  const selected = ROLES.find((role) => role.id === values.role);

  return (
    <>
      <h2 className="su-title">Tell us about your role</h2>
      <p className="su-lead">Your email is confirmed. Next, tell us who you are and where you work so we can verify you.</p>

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
    </>
  );
}
