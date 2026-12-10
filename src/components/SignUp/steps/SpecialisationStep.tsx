import { Info } from 'lucide-react';
import { SPECIALISATIONS } from '../constants';
import type { SignUpForm } from '../useSignUpForm';

export function SpecialisationStep({ form }: { form: SignUpForm }) {
  const { values, errors, setField } = form;

  return (
    <>
      <h2 className="su-title">Your specialisation</h2>
      <p className="su-lead">Patients and referring doctors find you by this. Pick one.</p>

      <div className="su-tiles" role="group" aria-label="Specialisation">
        {SPECIALISATIONS.map((name) => (
          <button key={name} type="button" className="su-tile" aria-pressed={values.specialisation === name} onClick={() => setField('specialisation', name)}>
            {name}
          </button>
        ))}
      </div>
      {errors.specialisation && (
        <p className="su-error" role="alert">
          {errors.specialisation}
        </p>
      )}

      <p className="su-note">
        <Info size={16} aria-hidden="true" />
        <span>Specialisations come from a fixed list managed by admins. Missing yours? Ask your clinic admin.</span>
      </p>
    </>
  );
}
