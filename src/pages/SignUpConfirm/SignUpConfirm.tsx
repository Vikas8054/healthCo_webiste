import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { Check, Clock, LoaderCircle, Puzzle, TriangleAlert } from 'lucide-react';
import { env } from '../../config/env';
import { SignUpWizard } from '../../components/SignUp/SignUpWizard';
import { signupApi, SignUpApiError } from '../../components/SignUp/signupApi';
import type { ConfirmResult } from '../../components/SignUp/types';
import '../../components/SignUp/SignUp.css';

type Result =
  | { status: 'loading' }
  | { status: 'ok' | 'error'; message: string }
  | { status: 'details'; requestToken: string }
  | { status: 'pending'; message: string; resendToken: string };

/** "2h 05m" until the given time, or '' once it has passed. */
function remaining(until: string | null, now: number): string {
  if (!until) return '';
  const ms = new Date(until).getTime() - now;
  if (!(ms > 0)) return '';
  return `${Math.floor(ms / 3600000)}h ${String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0')}m`;
}

/**
 * The page the confirmation email links to: /signup?token=...
 * The token is sent with POST (never a GET), so mail scanners that open links cannot use it up.
 * When the email is confirmed and a reviewer must still approve, it shows "Account Verification Pending"
 * with a resend button. The 24-hour limit is enforced by the API; the countdown here only mirrors it.
 */
export function SignUpConfirm() {
  const [params] = useSearchParams();
  const token = params.get('token')?.slice(0, 100) ?? '';
  const [result, setResult] = useState<Result>({ status: 'loading' });
  const [availableAt, setAvailableAt] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  // React StrictMode runs effects twice in development; the link works only once, so keep one request.
  const request = useRef<Promise<ConfirmResult> | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    request.current ??= signupApi.confirm(token);
    request.current
      .then((data) => {
        if (!active) return;
        if (data.needsDetails && data.requestToken) setResult({ status: 'details', requestToken: data.requestToken });
        else if (data.resendToken) {
          setAvailableAt(data.resendAvailableAt ?? null);
          setResult({ status: 'pending', message: data.message ?? '', resendToken: data.resendToken });
        } else setResult({ status: 'ok', message: data.message ?? '' });
      })
      .catch((error: unknown) =>
        active && setResult({ status: 'error', message: error instanceof Error ? error.message : 'This link could not be used. Please sign up again.' }),
      );
    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const onDetailsDone = useCallback((data: ConfirmResult) => {
    if (!data.resendToken) return;
    setAvailableAt(data.resendAvailableAt ?? null);
    setResult({ status: 'pending', message: data.message ?? '', resendToken: data.resendToken });
  }, []);

  const resend = async () => {
    if (result.status !== 'pending') return;
    setBusy(true);
    setNote('');
    try {
      const data = await signupApi.resend(result.resendToken);
      setAvailableAt(data.resendAvailableAt ?? null);
      setNote(data.message ?? 'Your request was sent again.');
    } catch (error) {
      if (error instanceof SignUpApiError && error.resendAvailableAt) setAvailableAt(error.resendAvailableAt);
      setNote(error instanceof Error ? error.message : 'Could not resend. Please try again later.');
    } finally {
      setNow(Date.now());
      setBusy(false);
    }
  };

  if (!token) return <Navigate to="/roadmap/referralco" replace />;

  const wait = remaining(availableAt, now);

  if (result.status === 'details') {
    return (
      <section className="su-confirm">
        <div className="su-confirm-card su-confirm-wide">
          <SignUpWizard mode="details" requestToken={result.requestToken} onDetailsDone={onDetailsDone} />
        </div>
      </section>
    );
  }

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
        {result.status === 'pending' && (
          <>
            <div className="su-tick">
              <Clock size={30} />
            </div>
            <h1 className="su-title">Account Verification Pending</h1>
            <p className="su-lead">{result.message}</p>
            <p className="su-lead">If you would like your account activated sooner, please contact the HealthCo team.</p>
            <button type="button" className="su-btn" onClick={resend} disabled={busy || wait !== ''}>
              Resend verification request
            </button>
            {wait !== '' && <p className="su-lead">You can resend in {wait}.</p>}
            {note !== '' && <p className="su-lead">{note}</p>}
            <p className="su-lead">While you wait, add the extension to Chrome.</p>
            <a className="su-btn su-btn-outline" href={env.chromeStoreUrl} target="_blank" rel="noopener noreferrer">
              <Puzzle size={16} /> Add to Chrome
            </a>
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
          <Link to="/roadmap/referralco" className="su-btn su-btn-outline">
            Back to ReferralCo
          </Link>
        )}
      </div>
    </section>
  );
}
