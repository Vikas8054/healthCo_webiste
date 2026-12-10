import type { ReactNode } from 'react';
import { isSignUpEnabled } from '../../config/env';
import { useSignUp } from './SignUpContext';

/** A button that opens the sign-up popup. Renders nothing until the sign-up API is configured. */
export function SignUpButton({ className, children = 'Sign up' }: { className?: string; children?: ReactNode }) {
  const { open } = useSignUp();
  if (!isSignUpEnabled) return null;
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
