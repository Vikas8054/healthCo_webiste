import { TERMS_BLOCKS } from './termsContent';

/** The full HealthCo Terms of Service (with ReferralCo), shown to everyone at sign-up. Change it only together with TERMS_VERSION in constants.ts. */
export function TermsText() {
  return (
    <>
      <h2 className="su-terms-title">HealthCo Terms of Service</h2>
      {TERMS_BLOCKS.map((block, i) => {
        if (block.type === 'h2') return <h3 key={i} className="su-terms-part">{block.text}</h3>;
        if (block.type === 'h3') return <h4 key={i} className="su-terms-heading">{block.text}</h4>;
        return <p key={i}>{block.text}</p>;
      })}
      <h3 className="su-terms-part">TERMS OF ACCEPTANCE</h3>
      <p>
        I accept the HealthCo Terms of Service, including Part D (ReferralCo Network Terms) and Schedule E, and I have read the ReferralCo Privacy Policy. I confirm that:
      </p>
      <ul>
        <li>if I am a physician or nurse practitioner, I accept for myself as custodian of my patients’ records, or for the custodian I work for;</li>
        <li>if I am a clinic owner or administrator, I am authorized to accept for my clinic, and I do so; and</li>
        <li>if I am a member of clinic staff, I will use ReferralCo only on the instructions of my clinic and its physicians, who have authorized me to use it.</li>
      </ul>
      <p className="su-terms-sub">In plain terms, for my clinic and myself:</p>
      <ul>
        <li>
          HealthCo, acting for the clinic through ReferralCo, may read patient information from our EMR to create and send referrals, as listed in Schedule E. Planned features apply only once launched and, where Schedule E says so, switched on by the clinic.
        </li>
        <li>
          When we send a referral, the patient receives a text and an email with a link to download their referral and change their appointment, and the receiving clinic may contact the patient by phone, text or email to book the scan as the referral directs. We will tell patients this.
        </li>
        <li>We remain responsible for our patients’ records, for reviewing each referral, and for following up results.</li>
        <li>I will keep my login to myself and use ReferralCo only for patients in my clinic’s care.</li>
        <li>ReferralCo is free, and we will not accept any benefit for referrals. We remain free to refer anywhere.</li>
      </ul>
    </>
  );
}
