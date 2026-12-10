import { env } from '../../config/env';
import type { ClientOption, ClinicOption, SignUpPayload } from './types';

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

async function request<T>(query: string, init?: RequestInit): Promise<T | undefined> {
  const response = await fetch(`${env.apiBaseUrl}${PATH}${query}`, init);
  if (response.status === 429) {
    throw new SignUpApiError('Too many attempts. Please wait a few minutes and try again.', 429);
  }
  const body = (await response.json().catch(() => null)) as Envelope<T> | null;
  if (!response.ok || !body?.success) {
    throw new SignUpApiError(body?.message || `Something went wrong (error ${response.status}). Please try again.`, response.status);
  }
  return body.data;
}

const post = (body: unknown) =>
  ({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) satisfies RequestInit;

export const signupApi = {
  /** Organisations that have an active clinic. */
  async listClients(signal?: AbortSignal): Promise<ClientOption[]> {
    return (await request<ClientOption[]>('?clients=1', { signal })) ?? [];
  },

  /** Active clinics of one organisation. */
  async listClinics(clientId: string, signal?: AbortSignal): Promise<ClinicOption[]> {
    return (await request<ClinicOption[]>(`?clientId=${encodeURIComponent(clientId)}`, { signal })) ?? [];
  },

  /** Sends the sign-up request. The API answers 202 and emails a confirmation link. */
  async submit(payload: SignUpPayload): Promise<void> {
    await request<{ status: string }>('', post(payload));
  },

  /** Confirms the email from the link in the message. Returns the text to show the user. */
  async confirm(token: string): Promise<string> {
    const data = await request<{ message?: string }>('', post({ token }));
    return data?.message || 'Your email is confirmed.';
  },
};
