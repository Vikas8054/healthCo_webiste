import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Clock, User, ArrowRight } from 'lucide-react';
import './Blog.css';

const POSTS = [
  {
    tag: 'Access Index',
    readTime: '5 min read',
    title: 'What happens when a patient calls an Ontario imaging clinic at 7:40am',
    desc: "We phone community imaging clinics at five times across the week, as a patient would. Here's what the HealthCo Access Index found — by province, time of day and language.",
    author: 'Anurag Gehlawat',
    role: 'Co-founder & CEO, HealthCo',
  },
  {
    tag: 'Referral AI',
    readTime: '6 min read',
    title: 'From fax to booked in five minutes: inside the referral pathway',
    desc: 'Fax is still how most requisitions reach a Canadian imaging clinic. Why the day-and-a-half wait matters more to referring offices than you think — and how to close it.',
    author: 'Ishaan Suri',
    role: 'Co-founder & COO, HealthCo',
  },
  {
    tag: 'Online Booking',
    readTime: '6 min read',
    title: "Why imaging clinics couldn't offer online booking — until now",
    desc: "Dental and physio clinics put a booking button on their websites years ago. Imaging couldn't, because a wrong slot means a wasted room or an unprepared patient. Here's what changed.",
    author: 'Anurag Gehlawat',
    role: 'Co-founder & CEO, HealthCo',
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
            <span>Insights</span>
          </div>

          <h1>
            Patient access in<br />
            <span className="text-primary">Canadian imaging.</span>
          </h1>

          <p>What we learn calling, measuring and running front desks at community imaging clinics in Ontario, Alberta and BC.</p>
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
