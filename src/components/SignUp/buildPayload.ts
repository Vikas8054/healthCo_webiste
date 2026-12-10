import { clinicTypeFor } from './constants';
import { needsLicence } from './validation';
import type { ClinicPayload, FormValues, SignUpPayload } from './types';

function buildClinic(v: FormValues): ClinicPayload {
  if (v.clinicMode === 'existing') return { mode: 'existing', clinicId: Number(v.clinicId) };
  const client = (v.orgMode === 'existing' ? v.orgExisting : v.orgNew).trim();
  return {
    mode: 'new',
    client,
    // Only the organisation is asked for; the team fills in the clinic's own details when approving.
    name: client,
    type: clinicTypeFor(v.role),
    city: '',
  };
}

/** Maps the form values to the body the sign-up API expects (see the API contract in the SignUpUrl repo). */
export function buildPayload(v: FormValues, captcha: string): SignUpPayload {
  const licence = needsLicence(v.role);
  return {
    website: v.website,
    captcha,
    role: v.role,
    firstName: v.firstName.trim(),
    lastName: v.lastName.trim(),
    email: v.email.trim(),
    phone: v.phone.trim(),
    password: v.password,
    licenceBody: licence ? v.licenceBody : null,
    licenceNumber: licence ? v.licenceNumber.trim() : null,
    clinic: buildClinic(v),
    specialisation: v.role === 'sp' ? v.specialisation : null,
  };
}
