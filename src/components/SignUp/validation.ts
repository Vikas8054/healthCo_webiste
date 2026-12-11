import type { FieldErrors, FieldName, FormValues, StepId } from './types';

export const needsLicence = (role: FormValues['role']) => role !== 'st';

/** Fields that belong to each step; the step is valid when none of them has an error. */
export const STEP_FIELDS: Record<StepId, FieldName[]> = {
  account: ['firstName', 'lastName', 'email', 'phone', 'password', 'agree'],
  role: [],
  clinic: [
    'licenceBody',
    'licenceNumber',
    'clientId',
    'clinicId',
    'orgExisting',
    'orgNew',
  ],
  specialisation: ['specialisation'],
};

/** Returns the error message for one field, or '' when it is fine. */
export function validateField(field: FieldName, v: FormValues): string {
  switch (field) {
    case 'firstName':
      return v.firstName.trim() ? '' : 'Enter your first name';
    case 'lastName':
      return v.lastName.trim() ? '' : 'Enter your last name';
    case 'email':
      return /^\S+@\S+\.\S+$/.test(v.email.trim()) ? '' : 'Enter a valid email, like you@clinic.ca';
    case 'phone':
      return v.phone.replace(/\D/g, '').length >= 10 ? '' : 'Enter a 10-digit phone number';
    case 'password':
      if (v.password.length < 8) return 'Use at least 8 characters';
      return v.password.length > 128 ? 'Use 128 characters or fewer' : '';
    case 'licenceBody':
      return !needsLicence(v.role) || v.licenceBody ? '' : 'Choose your licence body';
    case 'licenceNumber':
      if (!needsLicence(v.role)) return '';
      return /^[A-Za-z0-9-]{3,30}$/.test(v.licenceNumber.trim()) ? '' : 'Enter 3 to 30 letters, digits or dashes';
    case 'clientId':
      return v.clinicMode !== 'existing' || v.clientId ? '' : 'Choose your organisation';
    case 'clinicId':
      return v.clinicMode !== 'existing' || v.clinicId ? '' : 'Choose your clinic';
    case 'orgExisting':
      return v.clinicMode !== 'new' || v.orgMode !== 'existing' || v.orgExisting ? '' : 'Choose your organisation';
    case 'orgNew':
      return v.clinicMode !== 'new' || v.orgMode !== 'new' || v.orgNew.trim() ? '' : 'Enter the organisation name';
    case 'specialisation':
      return v.role !== 'sp' || v.specialisation ? '' : 'Choose a specialisation to continue';
    case 'agree':
      return v.agree ? '' : 'Please agree to the terms to sign up';
    default:
      return '';
  }
}

/** Validates every field of a step and returns only the ones that failed. */
export function validateStep(step: StepId, values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of STEP_FIELDS[step]) {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  }
  return errors;
}

/** Formats as the user types: (416) 555-0123. Numbers that start with + are left alone. */
export function formatPhone(input: string): string {
  if (input.trim().startsWith('+')) return input;
  let digits = input.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  if (digits.length > 6) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  if (digits.length > 3) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return digits ? `(${digits}` : '';
}

/** 0 = empty, 1 = weak, 2 = good, 3 = strong. */
export function passwordStrength(password: string): 0 | 1 | 2 | 3 {
  if (!password) return 0;
  if (password.length < 8) return 1;
  let score = 1;
  if (password.length >= 12 || (/[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password))) score++;
  if (/[^A-Za-z0-9]/.test(password) && password.length >= 10) score++;
  return score as 1 | 2 | 3;
}
