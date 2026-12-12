import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Check } from 'lucide-react';
import './Footer.css';

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.51 10.9 20.4 3h-1.63l-5.98 6.85L8.03 3H3l7.23 10.27L3 21.5h1.63l6.32-7.23 5.05 7.23H21l-7.49-10.6zM11.2 13.36l-.73-1.03L5.13 4.2h2.5l4.68 6.55.73 1.03 6.08 8.5h-2.5l-4.92-6.9z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.14-.02-2.06-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12c0-6.27-5.23-11.5-11.5-11.5z" />
    </svg>
  );
}

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/Healthcologo_2.png" alt="HealthCo" height="40" style={{ height: '40px', width: 'auto' }} />
            </Link>
            <p className="footer-desc">
              The operating partner for Canadian community diagnostic imaging clinics — software your team runs, or work we do on your behalf.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="X (Twitter)"><XIcon /></a>
              <a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a href="#" aria-label="GitHub"><GithubIcon /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/platform/scheduling-ai">Intelligent Calendar</Link></li>
              <li><Link to="/platform/referral-intake">Referral AI</Link></li>
              <li><Link to="/platform/voice-ai">Voice AI</Link></li>
              <li><Link to="/platform/patient-comms">Communication Suite</Link></li>
              <li><Link to="/platform">Today Board &amp; Reporting</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Solutions</h4>
            <ul>
              <li><Link to="/solutions/self-serve-platform">Self-Serve Platform</Link></li>
              <li><Link to="/solutions/managed-intake">Managed Operations</Link></li>
              <li><Link to="/roadmap/integrations">Integrations</Link></li>
              <li><Link to="/roadmap/kiosks">Self Check-in Kiosk</Link></li>
              <li><Link to="/resources/roi-calculator">Value Calculator</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/resources/blog">Insights</Link></li>
              <li><Link to="/resources/customers">Results</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/resources/security">Security &amp; Privacy</Link></li>
              <li><Link to="/resources/security">PHIPA &amp; PIPEDA</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-row">
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="https://help.healthco.ai/tnc" target="_blank" rel="noopener noreferrer">Terms of Service</a>
            <Link to="/resources/security">Security</Link>
          </div>
          {subscribed ? (
            <div className="footer-newsletter-success">
              <Check size={16} /> Thank you! You've subscribed to insights.
            </div>
          ) : (
            <form className="footer-newsletter" onSubmit={handleSubscribe}>
              <input type="email" placeholder="Work email — Access Index &amp; product updates" aria-label="Email address" required />
              <button type="submit">Subscribe</button>
              <small className="footer-consent">By subscribing you agree to receive emails from HealthCo. Unsubscribe anytime.</small>
            </form>
          )}
        </div>

        <div className="footer-bottom">
          <p>© 2026 HealthCo. All rights reserved.</p>
          <div className="footer-compliance">
            <ShieldCheck size={14} />
            <span>Data held in Canada · Built and operated to PHIPA &amp; PIPEDA requirements</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
