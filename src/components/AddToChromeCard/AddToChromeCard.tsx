import { ArrowRight, Puzzle, ShieldCheck } from 'lucide-react';
import { SignUpButton } from '../SignUp/SignUpButton';
import '../WaitlistCard/WaitlistCard.css';
import './AddToChromeCard.css';

/** Replaces the waitlist card on the ReferralCo page: the button opens the sign-up form as a popup. */
export function AddToChromeCard() {
  return (
    <div className="waitlist-card">
      <span className="waitlist-target"><Puzzle size={13} /> Chrome extension</span>

      <h3 className="waitlist-heading">Get ReferralCo for Chrome</h3>
      <p className="waitlist-desc">
        Create your account, then add the extension to Chrome. It fills the referral form for you, right from the patient chart.
      </p>

      <SignUpButton className="waitlist-submit">
        Add to Chrome <ArrowRight size={16} />
      </SignUpButton>

      <p className="atc-note"><ShieldCheck size={14} /> Takes about two minutes. Works in Chrome and Edge.</p>
    </div>
  );
}
