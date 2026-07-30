import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Clock, User, ArrowRight } from 'lucide-react';
import './Blog.css';

const POSTS = [
  {
    tag: 'Patient Communication',
    readTime: '5 min read',
    title: 'How AI Voice Agents Cut Patient No-Show Rates by 74%',
    desc: 'Discover how multi-site diagnostic clinics are using empathetic, ultra-low latency voice agents to follow up on cancellations and recover idle scanner hours.',
    author: 'James Alcott',
    role: 'Head of Clinical AI, HealthCo',
  },
  {
    tag: 'Referral Intake',
    readTime: '7 min read',
    title: 'The Hidden Cost of Fax Queues: Automating Referral Triage',
    desc: 'Manual fax triage is costing clinical practices millions in lost referrals and administrative overhead. Here is how to automate your fax pipeline.',
    author: 'Sarah Mitchell, MHA',
    role: 'Director of Clinical Operations, Huron Gastro',
  },
  {
    tag: 'EHR / EMR Sync',
    readTime: '6 min read',
    title: 'Why EHR Synchronization is the Foundation of Modern Clinic Operations',
    desc: 'Explore why point-solutions that do not sync bi-directionally with your EHR ledger introduce more errors than faxes.',
    author: 'Robert Carter, MD',
    role: 'Founder & Chief Surgeon, Cascade Orthopedics',
  },
];

export function Blog() {
  return (
    <section className="blog-hero">
      <div className="container">
        <Link to="/" className="referral-back">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="blog-header">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Insights &amp; Knowledge</span>
          </div>

          <h1>
            Operational Intelligence<br />
            <span className="text-primary">&amp; Healthcare AI</span>
          </h1>

          <p>Read our latest articles on clinical workflow automation, EHR synchronization patterns, and reducing administrative burnout.</p>
        </div>

        <div className="blog-grid">
          {POSTS.map((post) => (
            <div className="blog-card" key={post.title}>
              <div className="blog-card-meta">
                <span className="blog-card-tag">{post.tag.toUpperCase()}</span>
                <span className="blog-card-time"><Clock size={12} /> {post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <div className="blog-card-footer">
                <div className="blog-card-author">
                  <span className="blog-author-avatar"><User size={14} /></span>
                  <div>
                    <p className="blog-author-name">{post.author}</p>
                    <p className="blog-author-role">{post.role}</p>
                  </div>
                </div>
                <a href="/contact" className="blog-card-arrow" aria-label="Read article">
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
