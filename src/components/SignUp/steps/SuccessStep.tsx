import { Mail } from 'lucide-react';

/** After the account is created: the next move is in the mailbox. */
export function SuccessStep() {
  return (
    <div className="su-success">
      <div className="su-tick">
        <Mail size={28} />
      </div>
      <h2 className="su-title">Check your email</h2>
      <p className="su-lead">We sent you a link to confirm your address.</p>
    </div>
  );
}
