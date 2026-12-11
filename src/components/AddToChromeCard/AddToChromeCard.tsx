import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, Puzzle, ShieldCheck } from 'lucide-react';
import { isSignUpEnabled } from '../../config/env';
import { SignUpWizard } from '../SignUp/SignUpWizard';
import '../WaitlistCard/WaitlistCard.css';
import './AddToChromeCard.css';

const SLIDE_TRANSITION = {
  duration: 0.34,
  ease: [0.22, 1, 0.36, 1] as const,
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

/** Inline card on the ReferralCo page: clicking Add to Chrome slides the sign-up form in right inside the card. */
export function AddToChromeCard() {
  const [showForm, setShowForm] = useState(false);
  const [stageHeight, setStageHeight] = useState<number | undefined>(undefined);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slideRef.current;
    if (!el) return;

    const measure = () => setStageHeight(el.offsetHeight);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showForm]);

  const direction = showForm ? 1 : -1;
  const handleBack = useCallback(() => setShowForm(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="waitlist-card atc-card">
        <div
          className="atc-stage"
          style={{ height: stageHeight !== undefined ? `${stageHeight}px` : undefined }}
        >
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            {!showForm ? (
              <motion.div
                key="intro"
                className="atc-slide"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={SLIDE_TRANSITION}
              >
                <div ref={slideRef} className="atc-intro">
                  <span className="waitlist-target"><Puzzle size={13} /> Chrome extension</span>

                  <h3 className="waitlist-heading">Get ReferralCo for Chrome</h3>
                  <p className="waitlist-desc">
                    Create your account, then add the extension to Chrome. It fills the referral form for you, right from the patient chart.
                  </p>

                  {isSignUpEnabled && (
                    <button type="button" className="waitlist-submit" onClick={() => setShowForm(true)}>
                      Add to Chrome <ArrowRight size={16} />
                    </button>
                  )}

                  <p className="atc-note"><ShieldCheck size={14} /> Takes about two minutes. Works in Chrome and Edge.</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                className="atc-slide"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={SLIDE_TRANSITION}
              >
                <div ref={slideRef} className="atc-form-wrap">
                  <SignUpWizard onBack={handleBack} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
