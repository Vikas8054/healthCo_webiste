import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Puzzle, ShieldCheck } from 'lucide-react';
import { isSignUpEnabled } from '../../config/env';
import { SignUpWizard } from '../SignUp/SignUpWizard';
import '../WaitlistCard/WaitlistCard.css';
import './AddToChromeCard.css';

/** Inline card on the ReferralCo page: clicking Sign Up slides the sign-up form in right inside the card. */
export function AddToChromeCard() {
  const [showForm, setShowForm] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [stageHeight, setStageHeight] = useState<number | undefined>(undefined);
  const introRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = showForm ? formRef.current : introRef.current;
    if (!el) return;

    const measure = () => setStageHeight(el.offsetHeight);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showForm]);

  const handleOpen = () => {
    setFormKey((n) => n + 1);
    setShowForm(true);
  };

  const handleBack = () => {
    setShowForm(false);
  };

  return (
    <div className="waitlist-card atc-card">
      <div
        className="atc-stage"
        style={{ height: stageHeight !== undefined ? `${stageHeight}px` : undefined }}
      >
        <div className={`atc-track ${showForm ? 'atc-track-form' : ''}`}>
          <div className="atc-panel" aria-hidden={showForm} inert={showForm || undefined}>
            <div ref={introRef} className="atc-intro">
              <span className="waitlist-target"><Puzzle size={13} /> Chrome extension</span>

              <h3 className="waitlist-heading">Get ReferralCo for Chrome</h3>
              <p className="waitlist-desc">
                Create your account, then add the extension to Chrome. It fills the referral form for you, right from the patient chart.
              </p>

              {isSignUpEnabled && (
                <button type="button" className="waitlist-submit" onClick={handleOpen}>
                  Sign Up <ArrowRight size={16} />
                </button>
              )}

              <p className="atc-note"><ShieldCheck size={14} /> Takes about two minutes. Works in Chrome and Edge.</p>
            </div>
          </div>

          <div className="atc-panel" aria-hidden={!showForm} inert={!showForm || undefined}>
            <div ref={formRef} className="atc-form-wrap">
              {showForm && <SignUpWizard key={formKey} onBack={handleBack} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
