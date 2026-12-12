import type { FormValues } from './types';

/** Bump this whenever the acceptance text changes; it is stored with every acceptance. */
export const TERMS_VERSION = '2026-12-12';

export const INITIAL_VALUES: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  agree: false,
  website: '',
};
