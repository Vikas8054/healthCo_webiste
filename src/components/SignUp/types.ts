export interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  agree: boolean;
  /** Honeypot: stays empty for people. */
  website: string;
}

export type FieldName = keyof FormValues;
export type FieldErrors = Partial<Record<FieldName, string>>;

/** Body of POST /api/public/signup. Role, organisation and clinic are asked later, inside the portal, after the Guest signs in. */
export interface AccountPayload {
  website: string;
  captcha: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  /** The "I confirm these details are correct and agree to the terms" tick. */
  agree: boolean;
}

/** Answer to the email-confirmation call. */
export interface ConfirmResult {
  message?: string;
  loginUrl?: string | null;
}

export type SubmitStatus = 'idle' | 'submitting' | 'done';
