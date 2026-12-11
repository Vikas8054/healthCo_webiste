import { useCallback, useReducer } from 'react';
import { INITIAL_VALUES } from './constants';
import { buildAccountPayload } from './buildPayload';
import { signupApi } from './signupApi';
import { validateAccount, validateField } from './validation';
import type { FieldErrors, FieldName, FormValues, SubmitStatus } from './types';

interface State {
  values: FormValues;
  errors: FieldErrors;
  status: SubmitStatus;
  submitError: string;
}

type Action =
  | { type: 'set'; field: FieldName; value: string | boolean }
  | { type: 'errors'; errors: FieldErrors }
  | { type: 'fieldError'; field: FieldName; message: string }
  | { type: 'submitting' }
  | { type: 'failed'; message: string }
  | { type: 'done' };

const initialState: State = { values: INITIAL_VALUES, errors: {}, status: 'idle', submitError: '' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set': {
      const { [action.field]: _cleared, ...errors } = state.errors;
      return { ...state, values: { ...state.values, [action.field]: action.value } as FormValues, errors };
    }
    case 'errors':
      return { ...state, errors: action.errors };
    case 'fieldError':
      return { ...state, errors: { ...state.errors, [action.field]: action.message || undefined } };
    case 'submitting':
      return { ...state, status: 'submitting', submitError: '' };
    case 'failed':
      return { ...state, status: 'idle', submitError: action.message };
    case 'done':
      // The password is not kept once the request is sent.
      return { ...state, status: 'done', values: { ...state.values, password: '' } };
  }
}

export function useSignUpForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { values } = state;

  const setField = useCallback(<K extends FieldName>(field: K, value: FormValues[K]) => dispatch({ type: 'set', field, value }), []);

  /** Validates one field when the user leaves it. */
  const blurField = useCallback((field: FieldName) => dispatch({ type: 'fieldError', field, message: validateField(field, values) }), [values]);

  const submit = useCallback(
    async (captcha: string) => {
      const errors = validateAccount(values);
      if (Object.keys(errors).length) return dispatch({ type: 'errors', errors });
      dispatch({ type: 'submitting' });
      try {
        await signupApi.submit(buildAccountPayload(values, captcha));
        dispatch({ type: 'done' });
      } catch (error) {
        dispatch({ type: 'failed', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' });
      }
    },
    [values],
  );

  return { values, errors: state.errors, status: state.status, submitError: state.submitError, setField, blurField, submit };
}

export type SignUpForm = ReturnType<typeof useSignUpForm>;
