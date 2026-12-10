export type Role = 'gp' | 'sp' | 'st';
export type StepId = 'account' | 'clinic' | 'specialisation' | 'review';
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

/** Body of POST /api/public/signup. */
export interface SignUpPayload {
  website: string;
  captcha: string;
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  licenceBody: string | null;
  licenceNumber: string | null;
  clinic: ClinicPayload;
  specialisation: string | null;
}

/** What the form shows on the review step and keeps in the form state. */
export type SubmitStatus = 'idle' | 'submitting' | 'done';
