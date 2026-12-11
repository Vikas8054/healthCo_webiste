import { env } from '../../config/env';
import type { AccountPayload, ClientOption, ClinicOption, ConfirmResult, DetailsPayload } from './types';

const PATH = '/api/public/signup';

interface Envelope<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export class SignUpApiError extends Error {
  status: number;
  resendAvailableAt?: string;

  constructor(message: string, status: number, resendAvailableAt?: string) {
    super(message);
    this.name = 'SignUpApiError';
    this.status = status;
    this.resendAvailableAt = resendAvailableAt;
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

  /** Creates the sign-up. The API answers 202 and emails a confirmation link. */
  async submit(payload: AccountPayload): Promise<void> {
    await request<{ status: string }>('', post(payload));
  },

  /** Sends role, licence and clinic. The request then waits for a reviewer. */
  async complete(payload: DetailsPayload): Promise<ConfirmResult> {
    const data = await request<ConfirmResult>('', post(payload));
    return { ...data, message: data?.message || 'Your details were submitted.' };
  },

  /** Confirms the email from the link in the message. When the request now waits for review, it also returns the resend token. */
  async confirm(token: string): Promise<ConfirmResult> {
    const data = await request<ConfirmResult>('', post({ token }));
    return { ...data, message: data?.message || 'Your email is confirmed.' };
  },

  /** Asks the reviewers again. The API allows this once per 24 hours and answers 429 with resendAvailableAt otherwise. */
  async resend(resendToken: string): Promise<ConfirmResult> {
    const response = await fetch(`${env.apiBaseUrl}${PATH}`, post({ resendToken }));
    const body = (await response.json().catch(() => null)) as (Envelope<ConfirmResult> & { resendAvailableAt?: string }) | null;
    if (!response.ok || !body?.success) {
      throw new SignUpApiError(body?.message || 'Could not resend. Please try again later.', response.status, body?.resendAvailableAt);
    }
    return { ...body.data, message: body.data?.message || 'Your request was sent again.' };
  },
};
