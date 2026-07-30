import './SecureByDesignSection.css';

export function SecureByDesignSection() {
  return (
    <section className="secure-section">
      <div className="container-sm">
        <span className="secure-tag">SECURE BY DESIGN</span>
        <h2>HIPAA Compliant | PIPEDA Compliance | PHIPA Compliance</h2>
        <p>
          Protected health information is completely segmented and encrypted at rest with AES-256 and in transit
          via TLS 1.3.
        </p>
      </div>
    </section>
  );
}
