import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './ScrollReveal.css';

// Fades and lifts each content block into view as the visitor scrolls.
// The first section (the hero) animates on load instead; reduced-motion users see everything immediately.
const BLOCK_SELECTOR = [
  'main > section:not(:first-child) > .container > *',
  'main > section:not(:first-child) > .container-sm > *',
  'main section .modules-grid > *',
  'main section .module-grid > *',
  'main section .integrations-grid > *',
  'main section .roadmap-cards > *',
  'main section .security-cards-grid > *',
  'main section .customers-grid > *',
  'main section .blog-grid > *',
].join(',');

export function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    let observer: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      // Only animate blocks that start below the fold, so nothing visible on load ever blinks.
      const els = Array.from(document.querySelectorAll<HTMLElement>(BLOCK_SELECTOR)).filter(
        (el, _i, all) =>
          el.getBoundingClientRect().top > window.innerHeight * 0.9 &&
          !all.some((other) => other !== el && other.contains(el))
      );
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-in');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach((el) => {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const index = Math.min(Math.max(siblings.indexOf(el), 0), 5);
        el.style.setProperty('--reveal-delay', `${index * 70}ms`);
        el.classList.add('reveal');
        observer?.observe(el);
      });
    }, 60);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      document.querySelectorAll('.reveal').forEach((el) => el.classList.remove('reveal', 'reveal-in'));
    };
  }, [pathname]);

  return null;
}
