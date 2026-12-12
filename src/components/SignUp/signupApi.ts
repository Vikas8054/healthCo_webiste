import { env } from '../../config/env';
import type { AccountPayload, ConfirmResult } from './types';

const PATH = '/api/public/signup';

interface Envelope<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export class SignUpApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'SignUpApiError';
    this.status = status;
  }
}

async function post<T>(body: unknown): Promise<T | undefined> {
  const response = await fetch(`${env.apiBaseUrl}${PATH}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (response.status === 429) {
    throw new SignUpApiError('Too many attempts. Please wait a few minutes and try again.', 429);
  }
  const json = (await response.json().catch(() => null)) as Envelope<T> | null;
  if (!response.ok || !json?.success) {
    throw new SignUpApiError(json?.message || `Something went wrong (error ${response.status}). Please try again.`, response.status);
  }
  return json.data;
}

export const signupApi = {
  /** Creates the sign-up. The API answers 202 and emails a confirmation link. */
  async submit(payload: AccountPayload): Promise<void> {
    await post<{ status: string }>(payload);
  },

  /** Confirms the email from the link in the message. The token goes in a POST so mail scanners that open links cannot use it up. */
  async confirm(token: string): Promise<ConfirmResult> {
    const data = await post<ConfirmResult>({ token });
    return { ...data, message: data?.message || 'Your email address has been confirmed.' };
  },
};
