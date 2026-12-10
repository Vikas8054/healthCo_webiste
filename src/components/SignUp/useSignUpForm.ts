import { useCallback, useMemo, useReducer } from 'react';
import { INITIAL_VALUES } from './constants';
import { buildPayload } from './buildPayload';
import { signupApi } from './signupApi';
import { validateField, validateStep } from './validation';
import type { FieldErrors, FieldName, FormValues, StepId, SubmitStatus } from './types';

interface State {
  values: FormValues;
  errors: FieldErrors;
  stepIndex: number;
  status: SubmitStatus;
  submitError: string;
}

type Action =
  | { type: 'set'; field: FieldName; value: string | boolean }
  | { type: 'errors'; errors: FieldErrors }
  | { type: 'fieldError'; field: FieldName; message: string }
  | { type: 'goto'; stepIndex: number }
  | { type: 'submitting' }
  | { type: 'failed'; message: string }
  | { type: 'done' };

const initialState: State = { values: INITIAL_VALUES, errors: {}, stepIndex: 0, status: 'idle', submitError: '' };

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
      return { ...state, status: 'done', values: { ...state.values, password: '' } };
  }
}

/** The steps for this role: only specialists pick a specialisation. */
export function stepsFor(role: FormValues['role']): StepId[] {
  return role === 'sp' ? ['account', 'clinic', 'specialisation', 'review'] : ['account', 'clinic', 'review'];
}

export function useSignUpForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { values, stepIndex } = state;

  const steps = useMemo(() => stepsFor(values.role), [values.role]);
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
      const errors = validateStep('review', values);
      if (Object.keys(errors).length) return dispatch({ type: 'errors', errors });
      dispatch({ type: 'submitting' });
      try {
        await signupApi.submit(buildPayload(values, captcha));
        dispatch({ type: 'done' });
      } catch (error) {
        dispatch({ type: 'failed', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' });
      }
    },
    [values],
  );

  return {
    values,
    errors: state.errors,
    status: state.status,
    submitError: state.submitError,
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
