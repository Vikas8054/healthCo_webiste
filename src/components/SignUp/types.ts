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

/**
 * Body of POST /api/public/signup. Role, organisation, clinic and registration number are asked later, inside the portal, after the Guest signs in.
 * The server adds the IP address and the time of acceptance.
 */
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
  /** Version of the terms text the person accepted. */
  termsVersion: string;
  termsAccepted: true;
}

/** Answer to the email-confirmation call. */
export interface ConfirmResult {
  message?: string;
  loginUrl?: string | null;
}

export type SubmitStatus = 'idle' | 'submitting' | 'done';
