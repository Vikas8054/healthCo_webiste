import { useEffect, useState } from 'react';
import { signupApi } from './signupApi';
import type { ClientOption, ClinicOption } from './types';

export type LookupStatus = 'loading' | 'ready' | 'error';

interface Lookup<T> {
  items: T[];
  status: LookupStatus;
}

/** Loads a list once per `key`; a changed key cancels the request that is still running. */
function useLookup<T>(key: string | null, load: (signal: AbortSignal) => Promise<T[]>): Lookup<T> {
  const [state, setState] = useState<Lookup<T> & { key: string | null }>({ key, items: [], status: 'loading' });

  useEffect(() => {
    if (key === null) return;
    const controller = new AbortController();
    load(controller.signal)
      .then((items) => setState({ key, items, status: 'ready' }))
      .catch((error: unknown) => {
        if ((error as Error).name !== 'AbortError') setState({ key, items: [], status: 'error' });
      });
    return () => controller.abort();
    // `load` is a fresh closure on every render; `key` is what identifies the request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Until the request for the current key lands, report "loading" instead of the previous list.
  if (key === null) return { items: [], status: 'ready' };
  return state.key === key ? state : { items: [], status: 'loading' };
}

/** The organisations a user can join. */
export function useClients(): Lookup<ClientOption> {
  return useLookup('clients', (signal) => signupApi.listClients(signal));
}

/** The clinics of the chosen organisation. Empty until one is chosen. */
export function useClinics(clientId: string): Lookup<ClinicOption> {
  return useLookup(clientId || null, (signal) => signupApi.listClinics(clientId, signal));
}
