import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsDown } from 'lucide-react';
import type { SignUpForm } from '../useSignUpForm';
import { TermsText } from './TermsText';

/** Scroll-to-read terms and the single unticked box. The box unlocks once the text has been read to the end. */
export function TermsAcceptance({ form }: { form: SignUpForm }) {
  const { values, errors, setField } = form;
  const boxRef = useRef<HTMLDivElement>(null);
  const [readToEnd, setReadToEnd] = useState(values.agree);

  const checkScroll = useCallback(() => {
    const el = boxRef.current;
    if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 8) setReadToEnd(true);
  }, []);

  // A tall screen may show the whole text without scrolling.
  useEffect(checkScroll, [checkScroll]);

  return (
    <div className="su-terms">
      <div className="su-terms-head">
        <span className="su-label">Terms of acceptance</span>
        {!readToEnd && (
          <span className="su-terms-hint">
            <ChevronsDown size={14} /> Scroll to the end
          </span>
        )}
      </div>
      <div
        ref={boxRef}
        className="su-terms-box"
        tabIndex={0}
        role="region"
        aria-label="Terms of acceptance. Scroll to the end to enable the checkbox."
        onScroll={checkScroll}
      >
        <TermsText />
        <label className={`su-consent su-consent-terms ${readToEnd ? '' : 'su-consent-locked'}`}>
          <input type="checkbox" checked={values.agree} disabled={!readToEnd} onChange={(e) => setField('agree', e.target.checked)} />
          <span>I have read and accept the HealthCo Terms of Service, including Part D (ReferralCo Network Terms) and Schedule E.</span>
        </label>
      </div>

      {errors.agree && (
        <p className="su-error" role="alert">
          {errors.agree}
        </p>
      )}
    </div>
  );
}
