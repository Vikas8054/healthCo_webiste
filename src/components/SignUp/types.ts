export type Role = 'gp' | 'sp' | 'st';
export type StepId = 'account' | 'role' | 'clinic' | 'specialisation';
/** account: name, email, phone, password. details: role, licence, organisation and clinic, asked after the email is confirmed. */
export type FormMode = 'account' | 'details';
/** Join a clinic that already exists, or register a new one. */
export type ClinicMode = 'existing' | 'new';
/** When registering a new clinic: pick the organisation from the list, or type a new one. */
export type OrgMode = 'existing' | 'new';

export interface FormValues {
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  licenceBody: string;
  licenceNumber: string;
  clinicMode: ClinicMode;
  /** Join flow: the client (organisation) dropdown, then its clinic. Both are ids as strings. */
  clientId: string;
  clinicId: string;
  /** Display names of the two choices above, kept for the review step. */
  clientName: string;
  clinicLabel: string;
  /** Register flow. */
  orgMode: OrgMode;
  orgExisting: string;
  orgNew: string;
  specialisation: string;
  agree: boolean;
  /** Honeypot: stays empty for people. */
  website: string;
}

export type FieldName = keyof FormValues;
export type FieldErrors = Partial<Record<FieldName, string>>;

export interface ClientOption {
  id: number;
  name: string;
}

export interface ClinicOption {
  id: number;
  name: string;
  city?: string;
}

export type ClinicPayload =
  | { mode: 'existing'; clinicId: number }
  | { mode: 'new'; client: string; name: string; type: string; city: string };

/** Stage one of POST /api/public/signup: the account only. */
export interface AccountPayload {
  website: string;
  captcha: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

/** Stage two: sent with the request token the API returns when the email is confirmed. */
export interface DetailsPayload {
  requestToken: string;
  role: Role;
  licenceBody: string | null;
  licenceNumber: string | null;
  clinic: ClinicPayload;
  specialisation: string | null;
}

/** Answer to the email-confirmation call. resendToken is present when the request now waits for a reviewer. */
export interface ConfirmResult {
  message?: string;
  resendToken?: string;
  resendAvailableAt?: string;
  /** True when the email is confirmed but role, licence and clinic are still to be given. */
  needsDetails?: boolean;
  requestToken?: string;
  firstName?: string;
}

/** What the form shows on the review step and keeps in the form state. */
export type SubmitStatus = 'idle' | 'submitting' | 'done';
