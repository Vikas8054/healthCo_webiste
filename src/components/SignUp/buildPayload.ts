import { clinicTypeFor } from './constants';
import { needsLicence } from './validation';
import type { AccountPayload, ClinicPayload, DetailsPayload, FormValues } from './types';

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

/** Stage one: the account. Role and clinic come later, after the email is confirmed. */
export function buildAccountPayload(v: FormValues, captcha: string): AccountPayload {
  return {
    website: v.website,
    captcha,
    firstName: v.firstName.trim(),
    lastName: v.lastName.trim(),
    email: v.email.trim(),
    phone: v.phone.trim(),
    password: v.password,
  };
}

/** Stage two: who they are and where they work. */
export function buildDetailsPayload(v: FormValues, requestToken: string): DetailsPayload {
  const licence = needsLicence(v.role);
  return {
    requestToken,
    role: v.role,
    licenceBody: licence ? v.licenceBody : null,
    licenceNumber: licence ? v.licenceNumber.trim() : null,
    clinic: buildClinic(v),
    specialisation: v.role === 'sp' ? v.specialisation : null,
  };
}
