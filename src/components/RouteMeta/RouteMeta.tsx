import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO_META } from './seo';

// Sets a unique <title> and meta description per route (from the content handover "SEO Meta" sheet).
export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const meta = SEO_META[key];
    if (!meta) return;
    document.title = meta.title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', meta.description);
  }, [pathname]);

  return null;
}
