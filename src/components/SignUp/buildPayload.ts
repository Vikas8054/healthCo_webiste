import { TERMS_VERSION } from './constants';
import type { AccountPayload, FormValues } from './types';

/** The account and the accepted terms version. Role, organisation and clinic come later, in the portal, once the person signs in. */
export function buildAccountPayload(v: FormValues, captcha: string): AccountPayload {
  return {
    website: v.website,
    captcha,
    firstName: v.firstName.trim(),
    lastName: v.lastName.trim(),
    email: v.email.trim(),
    phone: v.phone.trim(),
    password: v.password,
    agree: v.agree,
    // validateAccount() has already made sure the terms are ticked.
    termsVersion: TERMS_VERSION,
    termsAccepted: true,
  };
}
