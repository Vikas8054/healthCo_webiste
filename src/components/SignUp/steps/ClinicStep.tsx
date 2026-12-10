import { Info } from 'lucide-react';
import { LICENCE_BODIES } from '../constants';
import { SelectField, Segmented, TextField, type Option } from '../fields';
import { needsLicence } from '../validation';
import { useClients, useClinics, type LookupStatus } from '../useSignUpLookups';
import type { SignUpForm } from '../useSignUpForm';
import type { ClinicMode, OrgMode } from '../types';

const CLINIC_MODES: { value: ClinicMode; label: string }[] = [
  { value: 'existing', label: 'Join an existing organisation' },
  { value: 'new', label: 'Register as a new organisation' },
];

const ORG_MODES: { value: OrgMode; label: string }[] = [
  { value: 'existing', label: 'Existing organisation' },
  { value: 'new', label: 'New organisation' },
];

/** The text of an empty dropdown tells the user why it is empty. */
function placeholderFor(status: LookupStatus, count: number, ready: string, empty: string): string {
  if (status === 'loading') return 'Loading…';
  if (status === 'error') return 'Could not load the list. Close and try again.';
  return count ? ready : empty;
}

export function ClinicStep({ form }: { form: SignUpForm }) {
  const { values, errors, setField, blurField } = form;
  const clients = useClients();
  const clinics = useClinics(values.clientId);

  const clientOptions: Option[] = clients.items.map((client) => ({ value: String(client.id), label: client.name }));
  const orgOptions: Option[] = clients.items.map((client) => ({ value: client.name, label: client.name }));
  const clinicOptions: Option[] = clinics.items.map((clinic) => ({
    value: String(clinic.id),
    label: clinic.city ? `${clinic.name} · ${clinic.city}` : clinic.name,
  }));

  const pickClient = (id: string) => {
    setField('clientId', id);
    setField('clientName', clients.items.find((client) => String(client.id) === id)?.name ?? '');
  };
  const pickClinic = (id: string) => {
    setField('clinicId', id);
    setField('clinicLabel', clinicOptions.find((option) => option.value === id)?.label ?? '');
  };

  return (
    <>
      <h2 className="su-title">Your clinic</h2>
      <p className="su-lead">{needsLicence(values.role) ? 'Add your licence, then join your organisation or register a new one.' : 'Join your organisation or register a new one.'}</p>

      {needsLicence(values.role) && (
        <section aria-label="Licence">
          <h3 className="su-section">Licence</h3>
          <div className="su-grid">
            <SelectField label="Licence body" value={values.licenceBody} options={LICENCE_BODIES.map((body) => ({ value: body, label: body }))} placeholder="Select" error={errors.licenceBody} onChange={(v) => setField('licenceBody', v)} onBlur={() => blurField('licenceBody')} />
            <TextField label="Licence number" value={values.licenceNumber} error={errors.licenceNumber} autoComplete="off" onChange={(e) => setField('licenceNumber', e.target.value)} onBlur={() => blurField('licenceNumber')} />
          </div>
        </section>
      )}

      <h3 className="su-section">Clinic</h3>
      <Segmented label="Clinic option" value={values.clinicMode} options={CLINIC_MODES} onChange={(mode) => setField('clinicMode', mode)} />

      {values.clinicMode === 'existing' && (
        <div className="su-block">
          <div className="su-grid">
            <SelectField
              className="su-span"
              label="Organisation"
              value={values.clientId}
              options={clientOptions}
              placeholder={placeholderFor(clients.status, clientOptions.length, 'Select your organisation', 'No organisations available yet')}
              disabled={!clientOptions.length}
              error={errors.clientId}
              onChange={pickClient}
              onBlur={() => blurField('clientId')}
            />
            <SelectField
              className="su-span"
              label="Clinic"
              value={values.clinicId}
              options={clinicOptions}
              placeholder={values.clientId ? placeholderFor(clinics.status, clinicOptions.length, 'Select your clinic', 'No clinics found') : 'Select an organisation first'}
              disabled={!values.clientId || !clinicOptions.length}
              error={errors.clinicId}
              onChange={pickClinic}
              onBlur={() => blurField('clinicId')}
            />
          </div>
          <p className="su-note">
            <Info size={16} aria-hidden="true" />
            <span>After you confirm your email, you join if your email is on the clinic's own domain. Otherwise the clinic approves you. You only see that clinic's data.</span>
          </p>
        </div>
      )}

      {values.clinicMode === 'new' && (
        <div className="su-block">
          <Segmented label="Organisation option" value={values.orgMode} options={ORG_MODES} onChange={(mode) => setField('orgMode', mode)} />
          <div className="su-grid su-gap-top">
            {values.orgMode === 'existing' ? (
              <SelectField
                className="su-span"
                label="Organisation"
                value={values.orgExisting}
                options={orgOptions}
                placeholder={placeholderFor(clients.status, orgOptions.length, 'Select your organisation', 'No organisations yet')}
                disabled={!orgOptions.length}
                error={errors.orgExisting}
                onChange={(v) => setField('orgExisting', v)}
                onBlur={() => blurField('orgExisting')}
              />
            ) : (
              <TextField className="su-span" label="New organisation name" maxLength={120} placeholder="Your organisation's name" value={values.orgNew} error={errors.orgNew} onChange={(e) => setField('orgNew', e.target.value)} onBlur={() => blurField('orgNew')} />
            )}
          </div>
          <p className="su-note">
            <Info size={16} aria-hidden="true" />
            <span>Our team sets up your organisation and confirms by email.</span>
          </p>
        </div>
      )}
    </>
  );
}
