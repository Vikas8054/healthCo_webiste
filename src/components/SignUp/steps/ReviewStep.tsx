import { ROLE_LABEL } from '../constants';
import { needsLicence } from '../validation';
import type { SignUpForm } from '../useSignUpForm';
import type { FormValues, StepId } from '../types';

type Row = [label: string, value: string];

function clinicText(v: FormValues): string {
  if (v.clinicMode === 'existing') return `${v.clientName} › ${v.clinicLabel}`;
  return v.orgMode === 'existing' ? v.orgExisting : `${v.orgNew.trim()} (new organisation)`;
}

function Group({ title, step, rows, onEdit }: { title: string; step: StepId; rows: Row[]; onEdit: (step: StepId) => void }) {
  return (
    <section className="su-group">
      <header>
        <h3>{title}</h3>
        <button type="button" onClick={() => onEdit(step)}>
          Edit
        </button>
      </header>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ReviewStep({ form }: { form: SignUpForm }) {
  const { values, errors, setField, goTo, submitError } = form;
  const clinicRows: Row[] = [['Clinic', clinicText(values)]];
  if (needsLicence(values.role)) clinicRows.unshift(['Licence', `${values.licenceBody} ${values.licenceNumber.trim()}`]);

  return (
    <>
      <h2 className="su-title">Check and finish</h2>
      <p className="su-lead">Make sure everything looks right.</p>

      <Group title="Account" step="account" onEdit={goTo} rows={[['Name', `${values.firstName.trim()} ${values.lastName.trim()}`], ['Role', ROLE_LABEL[values.role]], ['Email', values.email.trim()], ['Phone', values.phone.trim()]]} />
      <Group title={needsLicence(values.role) ? 'Licence & clinic' : 'Clinic'} step="clinic" onEdit={goTo} rows={clinicRows} />
      {values.role === 'sp' && <Group title="Specialisation" step="specialisation" onEdit={goTo} rows={[['Specialisation', values.specialisation]]} />}

      <label className="su-consent">
        <input type="checkbox" checked={values.agree} onChange={(e) => setField('agree', e.target.checked)} />
        <span>I confirm the details are correct and agree to the terms.</span>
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
