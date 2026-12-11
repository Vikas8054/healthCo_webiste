import { Mail } from 'lucide-react';

/** After the account is created: the next move is in the mailbox. */
export function SuccessStep() {
  return (
    <div className="su-success">
      <div className="su-tick">
        <Mail size={28} />
      </div>
      <h2 className="su-title">Check your email</h2>
      <p className="su-lead">
        We sent you a link to confirm your address. Open it to continue: you will tell us your role and clinic, and then the clinic team verifies you.
      </p>
      <p className="su-hint">The link works once and expires in 24 hours. Check your spam folder if you do not see it.</p>
    </div>
  );
}
