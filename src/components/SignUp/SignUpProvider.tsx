import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { SignUpContext } from './SignUpContext';
import { SignUpModal } from './SignUpModal';
import { SignUpWizard } from './SignUpWizard';
import './SignUp.css';

/** Mount once near the root. Any <SignUpButton> below it opens the popup. */
export function SignUpProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <SignUpContext.Provider value={value}>
      {children}
      {/* The wizard is only mounted while open, so closing the popup also resets the form. */}
      <SignUpModal open={isOpen} onClose={close}>
        <SignUpWizard />
      </SignUpModal>
    </SignUpContext.Provider>
  );
}
