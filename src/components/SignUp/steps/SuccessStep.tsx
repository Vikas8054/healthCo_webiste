import { useEffect, useState } from 'react';
import { Check, Puzzle } from 'lucide-react';
import { env } from '../../../config/env';

type NavigatorWithBrands = Navigator & { userAgentData?: { brands: { brand: string }[] } };

/** The extension installs from the Chrome Web Store, so it only works in Chromium browsers. */
function isChromium(): boolean {
  const nav = navigator as NavigatorWithBrands;
  if (nav.userAgentData) return nav.userAgentData.brands.some(({ brand }) => /Chrom|Edge/.test(brand));
  return /Chrome\/|Edg\//.test(navigator.userAgent) && !/OPR\/|Firefox\//.test(navigator.userAgent);
}

/**
 * After sign-up: open the Chrome Web Store (a browser rule: a site cannot install an extension by itself),
 * then take the user to the portal. The store opens from the click so popup blockers allow it.
 */
export function SuccessStep() {
  const [chromium] = useState(isChromium);
  const [storeOpened, setStoreOpened] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  useEffect(() => {
    if (secondsLeft === null) return;
    if (secondsLeft <= 0) {
      window.location.assign(env.signUpRedirectUrl);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const openStore = () => {
    window.open(env.chromeStoreUrl, '_blank', 'noopener');
    setStoreOpened(true);
    setSecondsLeft(env.signUpRedirectDelay);
  };
  const goToPortal = () => window.location.assign(env.signUpRedirectUrl);

  return (
    <div className="su-success">
      <div className="su-tick">
        <Check size={30} />
      </div>
      <h2 className="su-title">You're all set</h2>
      <p className="su-lead">
        Your request is <span className="su-pill">Received</span>. We review it and email you a link to set your password. Meanwhile, add the extension to Chrome.
      </p>

      <div className={`su-task ${storeOpened ? 'su-task-done' : 'su-task-current'}`}>
        <span className="su-task-num">{storeOpened ? <Check size={14} /> : 1}</span>
        <div>
          <h3>Add ReferralCo to Chrome</h3>
          {chromium ? (
            <>
              <p>{storeOpened ? 'The Chrome Web Store opened in a new tab. Click Add to Chrome there.' : 'Opens the Chrome Web Store. Click Add to Chrome there to finish.'}</p>
              <button type="button" className={storeOpened ? 'su-btn su-btn-outline' : 'su-btn'} onClick={openStore}>
                <Puzzle size={16} /> {storeOpened ? 'Open the store again' : 'Add to Chrome'}
              </button>
              {secondsLeft !== null && (
                <p className="su-countdown">
                  Taking you to HealthCo in {secondsLeft}s.{' '}
                  <button type="button" onClick={() => setSecondsLeft(null)}>
                    Stay here
                  </button>
                </p>
              )}
            </>
          ) : (
            <p>The extension works in Google Chrome and Microsoft Edge. Open this page in one of them to install it.</p>
          )}
        </div>
      </div>

      <div className={`su-task ${storeOpened ? 'su-task-current' : ''}`}>
        <span className="su-task-num">2</span>
        <div>
          <h3>Sign in to HealthCo</h3>
          <p>Sign in with your email once we approve your request.</p>
          <button type="button" className="su-btn su-btn-outline" onClick={goToPortal}>
            Go to healthco.clinic
          </button>
        </div>
      </div>
    </div>
  );
}
