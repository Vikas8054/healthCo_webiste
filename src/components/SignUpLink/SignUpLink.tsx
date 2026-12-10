import { useEffect } from 'react';

// Hosted sign-up form (the SignUpUrl repo), e.g. https://signup.example.com/signup.html. Unset = no button is shown.
const SIGNUP_URL = import.meta.env.VITE_SIGNUP_URL as string | undefined;

/** Loads the sign-up embed script once; the form then opens as a popup over this page. */
function useSignUpEmbed() {
  useEffect(() => {
    if (!SIGNUP_URL || document.querySelector('script[data-healthco-embed]')) return;
    const s = document.createElement('script');
    s.src = SIGNUP_URL.replace(/[^/]*$/, '') + 'embed.js';
    s.defer = true;
    s.setAttribute('data-form-url', SIGNUP_URL);
    s.setAttribute('data-healthco-embed', '');
    document.body.appendChild(s);
  }, []);
}

export function SignUpLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  useSignUpEmbed();
  if (!SIGNUP_URL) return null;
  // Without JavaScript the link still opens the form as a normal page.
  return (
    <a href={SIGNUP_URL} data-healthco-signup className={className} onClick={onClick}>
      Sign up
    </a>
  );
}
