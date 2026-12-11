import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, LoaderCircle, Puzzle, RotateCw, TriangleAlert } from 'lucide-react';
import { env } from '../../config/env';
import { SignUpApiError, signupApi } from '../../components/SignUp/signupApi';
import type { ConfirmResult } from '../../components/SignUp/types';
import '../../components/SignUp/SignUp.css';

/** The ReferralCo marketing page, where the extension can be downloaded. */
const MARKETING_PATH = '/roadmap/referralco';

type Result =
  | { status: 'loading' }
  | { status: 'ok'; data: ConfirmResult }
  | { status: 'error'; message: string; rateLimited: boolean };

/**
 * The page the confirmation email links to: /signup?token=...
 * It only proves the mailbox. Role, organisation and clinic are asked inside the portal after the person signs in, so no link or token can submit them.
 */
export function SignUpConfirm() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get('token')?.slice(0, 100) ?? '';
  const [result, setResult] = useState<Result>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  // React StrictMode runs effects twice in development; the link works only once, so keep one request per attempt.
  const request = useRef<Promise<ConfirmResult> | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    request.current ??= signupApi.confirm(token);
    request.current
      .then((data) => active && setResult({ status: 'ok', data }))
      .catch((error: unknown) => {
        if (!active) return;
        const rateLimited = error instanceof SignUpApiError && error.status === 429;
        const message = error instanceof Error ? error.message : 'This link could not be used. Please sign up again.';
        setResult({ status: 'error', message, rateLimited });
      });
    return () => {
      active = false;
    };
  }, [token, attempt]);

  // Once the email is confirmed, take the person to the marketing page to download the extension.
  useEffect(() => {
    if (result.status !== 'ok') return;
    const timer = window.setTimeout(() => navigate(MARKETING_PATH), 3000);
    return () => window.clearTimeout(timer);
  }, [result.status, navigate]);

  if (!token) return <Navigate to={MARKETING_PATH} replace />;

  const handleRetry = () => {
    request.current = null;
    setResult({ status: 'loading' });
    setAttempt((n) => n + 1);
  };

  return (
    <section className="su-confirm">
      <div className="su-confirm-card" aria-live="polite">
        <header className="su-head">
          <span className="su-badge">
            <Puzzle size={14} /> ReferralCo
          </span>
        </header>

        <div className="su-confirm-body">
          {result.status === 'loading' && (
            <div key="loading" className="su-confirm-state su-anim-up">
              <div className="su-success-visual" aria-hidden="true">
                <span className="su-success-ring su-success-ring-inner" />
                <div className="su-success-orb su-orb-static">
                  <LoaderCircle size={26} className="su-spin" />
                </div>
              </div>
              <span className="su-pill su-pill-info">Verifying</span>
              <h1 className="su-title">Confirming your email</h1>
              <p className="su-lead su-confirm-lead">One moment while we verify your link…</p>
            </div>
          )}

          {result.status === 'ok' && (
            <div key="ok" className="su-confirm-state su-anim-up">
              <div className="su-success-visual" aria-hidden="true">
                <span className="su-success-ring su-success-ring-outer" />
                <span className="su-success-ring su-success-ring-inner" />
                <div className="su-success-orb">
                  <Check size={28} strokeWidth={2.5} />
                </div>
              </div>

              <span className="su-pill su-pill-animated">
                <span className="su-pill-dot" /> Email verified
              </span>
              <h1 className="su-title">Email confirmed</h1>
              <p className="su-lead su-confirm-lead">
                {result.data.message} Taking you to download the extension…
              </p>

              <div className="su-confirm-actions">
                <a className="su-btn su-confirm-cta" href={result.data.loginUrl || env.signUpRedirectUrl}>
                  Sign in to continue <ArrowRight size={16} />
                </a>
              </div>
              <p className="su-success-hint">Finish setting up your clinic inside the ReferralCo portal.</p>
            </div>
          )}

          {result.status === 'error' && (
            <div key="error" className="su-confirm-state su-anim-up">
              <div className="su-success-visual" aria-hidden="true">
                <span className={`su-success-ring su-success-ring-inner ${result.rateLimited ? 'su-ring-warn' : 'su-ring-error'}`} />
                <div className={`su-success-orb ${result.rateLimited ? 'su-orb-warn' : 'su-orb-error'}`}>
                  {result.rateLimited ? <Clock size={26} /> : <TriangleAlert size={25} />}
                </div>
              </div>

              <span className={`su-pill ${result.rateLimited ? 'su-pill-warn' : 'su-pill-error'}`}>
                {result.rateLimited ? 'Slow down' : 'Link unavailable'}
              </span>
              <h1 className="su-title">{result.rateLimited ? 'Too many attempts' : 'Link not valid'}</h1>
              <p className="su-lead su-confirm-lead">{result.message}</p>

              <div className="su-confirm-actions">
                {result.rateLimited && (
                  <button type="button" className="su-btn su-confirm-cta" onClick={handleRetry}>
                    <RotateCw size={15} /> Try again
                  </button>
                )}
                <Link
                  to={MARKETING_PATH}
                  className={`su-btn su-confirm-cta ${result.rateLimited ? 'su-btn-outline' : ''}`}
                >
                  <ArrowLeft size={15} /> Back to ReferralCo
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
