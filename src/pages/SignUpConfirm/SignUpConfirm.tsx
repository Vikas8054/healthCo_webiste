import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Globe, LoaderCircle, Puzzle, RotateCw, TriangleAlert } from 'lucide-react';
import { env } from '../../config/env';
import { SignUpApiError, signupApi } from '../../components/SignUp/signupApi';
import type { ConfirmResult } from '../../components/SignUp/types';
import '../../components/SignUp/SignUp.css';

/** The ReferralCo page of the site, where the sign-up starts. */
const REFERRALCO_PATH = '/roadmap/referralco';

/** Seconds the confirmation stays on screen before the person is taken onward. */
const REDIRECT_SECONDS = 10;

type Failure = 'link' | 'limit' | 'server';

type Result =
  | { status: 'loading' }
  | { status: 'ok'; data: ConfirmResult }
  | { status: 'error'; kind: Failure; message: string };

const FAILURE_COPY: Record<Failure, { pill: string; title: string; message: string }> = {
  link: {
    pill: 'Link unavailable',
    title: 'This link is no longer valid',
    message: 'This confirmation link has expired or has already been used. You can create your account again from the ReferralCo page.',
  },
  limit: {
    pill: 'Please wait',
    title: 'Too many attempts',
    message: 'Too many attempts were made from your connection. Please wait a few minutes and try again.',
  },
  server: {
    pill: 'Something went wrong',
    title: 'We could not confirm your email',
    message: 'We could not reach the server. Please check your connection and try again.',
  },
};

function failureOf(error: unknown): Failure {
  if (error instanceof SignUpApiError) {
    if (error.status === 429) return 'limit';
    if (error.status < 500) return 'link';
  }
  return 'server';
}

/**
 * The page the confirmation email links to: /signup?token=...
 * It only proves the mailbox. Role, organisation and clinic are asked after the person signs in, so no link or token can submit them.
 * Once the email is confirmed the person can choose where to go. If they do nothing, after REDIRECT_SECONDS they are sent to the
 * sign-in link from the API, or to the Chrome Web Store when the API sends none. "Stay here" cancels the redirect.
 */
export function SignUpConfirm() {
  const [params] = useSearchParams();
  const token = params.get('token')?.slice(0, 100) ?? '';
  const [result, setResult] = useState<Result>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  // React StrictMode runs effects twice in development; the link works only once, so keep one request per attempt.
  const request = useRef<Promise<ConfirmResult> | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);
  const [stayHere, setStayHere] = useState(false);

  const confirmed = result.status === 'ok';
  const redirectUrl = result.status === 'ok' ? result.data.loginUrl || env.chromeStoreUrl : '';
  const redirectsToStore = result.status === 'ok' && !result.data.loginUrl;

  // Count down once the email is confirmed, then move on. Skipped when the person chose to stay.
  useEffect(() => {
    if (!confirmed || stayHere || !redirectUrl) return;
    if (secondsLeft <= 0) {
      window.location.assign(redirectUrl);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((n) => n - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [confirmed, stayHere, redirectUrl, secondsLeft]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    request.current ??= signupApi.confirm(token);
    request.current
      .then((data) => active && setResult({ status: 'ok', data }))
      .catch((error: unknown) => {
        if (!active) return;
        const kind = failureOf(error);
        setResult({ status: 'error', kind, message: kind === 'limit' && error instanceof Error ? error.message : FAILURE_COPY[kind].message });
      });
    return () => {
      active = false;
    };
  }, [token, attempt]);

  if (!token) return <Navigate to={REFERRALCO_PATH} replace />;

  const handleRetry = () => {
    request.current = null;
    setResult({ status: 'loading' });
    setAttempt((n) => n + 1);
  };

  const failure = result.status === 'error' ? FAILURE_COPY[result.kind] : null;
  const canRetry = result.status === 'error' && result.kind !== 'link';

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
              <h1 className="su-title">Verifying your email</h1>
              <p className="su-lead su-confirm-lead">Please wait while we confirm your link.</p>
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
              <h1 className="su-title">Your email is verified</h1>
              <p className="su-lead su-confirm-lead">{result.data.message}</p>

              <p className="su-choice-label">Where would you like to go next?</p>
              <div className="su-choices">
                <a className="su-choice su-choice-primary" href={env.chromeStoreUrl} target="_blank" rel="noopener noreferrer">
                  <span className="su-choice-icon">
                    <Puzzle size={18} />
                  </span>
                  <span className="su-choice-copy">
                    <span className="su-choice-title">Add to Chrome</span>
                    <span className="su-choice-desc">Install the ReferralCo extension from the Chrome Web Store.</span>
                  </span>
                  <ArrowRight size={16} className="su-choice-arrow" aria-hidden="true" />
                </a>
                <Link className="su-choice" to="/">
                  <span className="su-choice-icon">
                    <Globe size={18} />
                  </span>
                  <span className="su-choice-copy">
                    <span className="su-choice-title">Continue to the HealthCo website</span>
                    <span className="su-choice-desc">Explore our products and resources.</span>
                  </span>
                  <ArrowRight size={16} className="su-choice-arrow" aria-hidden="true" />
                </Link>
              </div>

              <p className="su-success-hint">After you install the extension, sign in to complete your profile.</p>
              {!stayHere && redirectUrl && (
                <p className="su-redirect" role="status">
                  {redirectsToStore ? 'Taking you to the Chrome Web Store' : 'Taking you to ReferralCo'} in {Math.max(secondsLeft, 0)}{' '}
                  {secondsLeft === 1 ? 'second' : 'seconds'}.{' '}
                  <button type="button" className="su-redirect-stay" onClick={() => setStayHere(true)}>
                    Stay here
                  </button>
                </p>
              )}
              {result.data.loginUrl && (
                <a className="su-confirm-link" href={result.data.loginUrl}>
                  Sign in to ReferralCo
                </a>
              )}
            </div>
          )}

          {result.status === 'error' && failure && (
            <div key="error" className="su-confirm-state su-anim-up">
              <div className="su-success-visual" aria-hidden="true">
                <span className={`su-success-ring su-success-ring-inner ${result.kind === 'link' ? 'su-ring-error' : 'su-ring-warn'}`} />
                <div className={`su-success-orb ${result.kind === 'link' ? 'su-orb-error' : 'su-orb-warn'}`}>
                  {result.kind === 'link' ? <TriangleAlert size={25} /> : <Clock size={26} />}
                </div>
              </div>

              <span className={`su-pill ${result.kind === 'link' ? 'su-pill-error' : 'su-pill-warn'}`}>{failure.pill}</span>
              <h1 className="su-title">{failure.title}</h1>
              <p className="su-lead su-confirm-lead">{result.message}</p>

              <div className="su-confirm-actions">
                {canRetry && (
                  <button type="button" className="su-btn su-confirm-cta" onClick={handleRetry}>
                    <RotateCw size={15} /> Try again
                  </button>
                )}
                <Link to={REFERRALCO_PATH} className={`su-btn su-confirm-cta ${canRetry ? 'su-btn-outline' : ''}`}>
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