import { useEffect } from 'react';
import './BookingFormEmbed.css';

const FORM_ID = 'nKmikf6oVdGuujND33xc';
const FORM_NAME = 'Book Demo Form(without address field) - Website';
const EMBED_SCRIPT = 'https://app.healthco.co/js/form_embed.js';

// The "Book a demo" form hosted on HealthCo's form builder, embedded as an iframe.
// Used on the homepage and the Contact page so both submit to the same form.
export function BookingFormEmbed({ height = 774 }: { height?: number }) {
  useEffect(() => {
    // The embed script resizes the iframe to fit the form; load it once per page.
    if (document.querySelector(`script[src="${EMBED_SCRIPT}"]`)) return;
    const script = document.createElement('script');
    script.src = EMBED_SCRIPT;
    script.async = true;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <iframe
      className="booking-form-embed"
      src={`https://app.healthco.co/widget/form/${FORM_ID}`}
      style={{ height: `${height}px` }}
      id={`inline-${FORM_ID}`}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-trigger-value=""
      data-activation-type="alwaysActivated"
      data-activation-value=""
      data-deactivation-type="neverDeactivate"
      data-deactivation-value=""
      data-form-name={FORM_NAME}
      data-height={String(height)}
      data-layout-iframe-id={`inline-${FORM_ID}`}
      data-form-id={FORM_ID}
      title={FORM_NAME}
    />
  );
}
