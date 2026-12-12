import './SecureByDesignSection.css';

export function SecureByDesignSection() {
  return (
    <section className="secure-section">
      <div className="container-sm">
        <span className="secure-tag">SECURE BY DESIGN</span>
        <h2>Built to PHIPA &amp; PIPEDA</h2>
        <p>
          All data stays in Canada. AES-256 encryption at rest, TLS 1.2+ in transit, per-clinic data isolation, MFA, and every action — human or AI — logged and attributable.
        </p>
      </div>
    </section>
  );
}
