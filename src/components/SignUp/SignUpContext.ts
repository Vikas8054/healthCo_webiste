import { createContext, useContext } from 'react';

interface SignUpContextValue {
  /** Opens the sign-up popup. */
  open: () => void;
  close: () => void;
}

export const SignUpContext = createContext<SignUpContextValue | null>(null);

/** Opens the sign-up popup from anywhere inside <SignUpProvider>. */
export function useSignUp(): SignUpContextValue {
  const context = useContext(SignUpContext);
  if (!context) throw new Error('useSignUp must be used inside <SignUpProvider>');
  return context;
}
