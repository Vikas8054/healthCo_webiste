import { useCallback, useMemo, useReducer } from 'react';
import { INITIAL_VALUES } from './constants';
import { buildAccountPayload, buildDetailsPayload } from './buildPayload';
import { signupApi } from './signupApi';
import { validateField, validateStep } from './validation';
import type { ConfirmResult, FieldErrors, FieldName, FormMode, FormValues, StepId, SubmitStatus } from './types';

interface State {
  values: FormValues;
  errors: FieldErrors;
  stepIndex: number;
  status: SubmitStatus;
  submitError: string;
  result: ConfirmResult | null;
}

type Action =
  | { type: 'set'; field: FieldName; value: string | boolean }
  | { type: 'errors'; errors: FieldErrors }
  | { type: 'fieldError'; field: FieldName; message: string }
  | { type: 'goto'; stepIndex: number }
  | { type: 'submitting' }
  | { type: 'failed'; message: string }
  | { type: 'done'; result: ConfirmResult | null };

const initialState: State = { values: INITIAL_VALUES, errors: {}, stepIndex: 0, status: 'idle', submitError: '', result: null };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set': {
      const values = { ...state.values, [action.field]: action.value } as FormValues;
      // A different organisation means the old clinic choice no longer applies.
      if (action.field === 'clientId') {
        values.clinicId = '';
        values.clinicLabel = '';
      }
      const { [action.field]: _cleared, ...errors } = state.errors;
      return { ...state, values, errors };
    }
    case 'errors':
      return { ...state, errors: action.errors };
    case 'fieldError':
      return { ...state, errors: { ...state.errors, [action.field]: action.message || undefined } };
    case 'goto':
      return { ...state, stepIndex: action.stepIndex, errors: {} };
    case 'submitting':
      return { ...state, status: 'submitting', submitError: '' };
    case 'failed':
      return { ...state, status: 'idle', submitError: action.message };
    case 'done':
      // The password is not kept once the request is sent.
      return { ...state, status: 'done', result: action.result, values: { ...state.values, password: '' } };
  }
}

/** Account mode is one step. Details mode picks the role, then the clinic; only specialists pick a specialisation. */
export function stepsFor(mode: FormMode, role: FormValues['role']): StepId[] {
  if (mode === 'account') return ['account'];
  return role === 'sp' ? ['role', 'clinic', 'specialisation'] : ['role', 'clinic'];
}

export function useSignUpForm(mode: FormMode = 'account', requestToken = '') {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { values, stepIndex } = state;

  const steps = useMemo(() => stepsFor(mode, values.role), [mode, values.role]);
  const step = steps[Math.min(stepIndex, steps.length - 1)];

  const setField = useCallback(<K extends FieldName>(field: K, value: FormValues[K]) => {
    dispatch({ type: 'set', field, value });
  }, []);

  /** Validates one field when the user leaves it. */
  const blurField = useCallback(
    (field: FieldName) => dispatch({ type: 'fieldError', field, message: validateField(field, values) }),
    [values],
  );

  const goTo = useCallback((target: StepId) => dispatch({ type: 'goto', stepIndex: steps.indexOf(target) }), [steps]);

  const next = useCallback(() => {
    const errors = validateStep(step, values);
    if (Object.keys(errors).length) return dispatch({ type: 'errors', errors });
    dispatch({ type: 'goto', stepIndex: stepIndex + 1 });
  }, [step, values, stepIndex]);

  const back = useCallback(() => dispatch({ type: 'goto', stepIndex: Math.max(0, stepIndex - 1) }), [stepIndex]);

  const submit = useCallback(
    async (captcha: string) => {
      const errors = validateStep(step, values);
      if (Object.keys(errors).length) return dispatch({ type: 'errors', errors });
      dispatch({ type: 'submitting' });
      try {
        if (mode === 'account') {
          await signupApi.submit(buildAccountPayload(values, captcha));
          dispatch({ type: 'done', result: null });
        } else dispatch({ type: 'done', result: await signupApi.complete(buildDetailsPayload(values, requestToken)) });
      } catch (error) {
        dispatch({ type: 'failed', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' });
      }
    },
    [values, step, mode, requestToken],
  );

  return {
    values,
    errors: state.errors,
    status: state.status,
    submitError: state.submitError,
    result: state.result,
    steps,
    step,
    stepIndex: steps.indexOf(step),
    setField,
    blurField,
    goTo,
    next,
    back,
    submit,
  };
}

export type SignUpForm = ReturnType<typeof useSignUpForm>;
