/** Typed access to the Vite environment. Every value has a safe default so a missing .env never crashes the site. */

const raw = import.meta.env as Record<string, string | undefined>;

/** The API origin. A trailing slash or "/api" is tolerated so either form of the dev URL works. */
function apiOrigin(value: string | undefined): string {
  return (value ?? '').trim().replace(/\/+$/, '').replace(/\/api$/i, '');
}

export const env = {
  /** HealthCo API origin, e.g. https://dev.healthco.work. Empty hides the sign-up button. */
  apiBaseUrl: apiOrigin(raw.VITE_API_BASE_URL),
  /** Cloudflare Turnstile site key (bot check). Empty skips the check. */
  turnstileSiteKey: (raw.VITE_TURNSTILE_SITE_KEY ?? '').trim(),
  /** Chrome Web Store page of the ReferralCo extension. */
  chromeStoreUrl:
    (raw.VITE_CHROME_STORE_URL ?? '').trim() ||
    'https://chromewebstore.google.com/detail/eapjlohmjfmniddibmfcmophnlfdkhck',
  /** HealthCo sign-in page, where "Continue to the HealthCo website" leads. */
  healthcoLoginUrl: 'https://healthco.clinic/login',
} as const;

/** True when the sign-up API is configured. Without it the site shows the waitlist card instead. */
export const isSignUpEnabled = env.apiBaseUrl !== '';
