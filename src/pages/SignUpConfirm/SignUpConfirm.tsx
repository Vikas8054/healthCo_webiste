import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { Check, LoaderCircle, TriangleAlert } from 'lucide-react';
import { signupApi } from '../../components/SignUp/signupApi';
import '../../components/SignUp/SignUp.css';

type Result = { status: 'loading' } | { status: 'ok' | 'error'; message: string };

/**
 * The page the confirmation email links to: /signup?token=...
 * The token is sent with POST (never a GET), so mail scanners that open links cannot use it up.
 */
export function SignUpConfirm() {
  const [params] = useSearchParams();
  const token = params.get('token')?.slice(0, 100) ?? '';
  const [result, setResult] = useState<Result>({ status: 'loading' });
  // React StrictMode runs effects twice in development; the link works only once, so keep one request.
  const request = useRef<Promise<string> | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    request.current ??= signupApi.confirm(token);
    request.current
      .then((message) => active && setResult({ status: 'ok', message }))
      .catch((error: unknown) =>
        active && setResult({ status: 'error', message: error instanceof Error ? error.message : 'This link could not be used. Please sign up again.' }),
      );
    return () => {
      active = false;
    };
  }, [token]);

  if (!token) return <Navigate to="/roadmap/referralco" replace />;

  return (
    <section className="su-confirm">
      <div className="su-confirm-card" aria-live="polite">
        {result.status === 'loading' && (
          <>
            <h1 className="su-title">Confirming your email</h1>
            <p className="su-lead">
              <LoaderCircle size={16} className="su-spin" /> One moment…
            </p>
          </>
        )}
        {result.status === 'ok' && (
          <>
            <div className="su-tick">
              <Check size={30} />
            </div>
            <h1 className="su-title">Email confirmed</h1>
            <p className="su-lead">{result.message}</p>
          </>
        )}
        {result.status === 'error' && (
          <>
            <h1 className="su-title">
              <TriangleAlert size={22} /> Link not valid
            </h1>
            <p className="su-lead">{result.message}</p>
          </>
        )}
        {result.status !== 'loading' && (
          <Link to="/roadmap/referralco" className="su-btn">
            Back to ReferralCo
          </Link>
        )}
      </div>
    </section>
  );
}
