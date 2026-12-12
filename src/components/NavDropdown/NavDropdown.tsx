import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import './NavDropdown.css';

export type NavDropdownItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
  href?: string;
};

export type NavDropdownColumn = {
  label: string;
  items: NavDropdownItem[];
};

// Accent colours cycle across items so each module gets its own icon tint.
const ACCENTS = ['blue', 'violet', 'teal', 'amber'] as const;

export function NavDropdown({
  columns,
  footerQuestion,
  footerCta,
  footerHref,
}: {
  columns: NavDropdownColumn[];
  footerQuestion: string;
  footerCta: string;
  footerHref: string;
}) {
  let index = 0;

  return (
    <div className="nav-dropdown">
      <div className="nav-dropdown-inner">
        <span className="nav-dropdown-caret" aria-hidden="true"></span>
        <div className="nav-dropdown-columns">
          {columns.map((col) => (
            <div className="nav-dropdown-col" key={col.label}>
              <span className="nav-dropdown-label">{col.label}</span>
              {col.items.map((item) => {
                const i = index++;
                const accent = ACCENTS[i % ACCENTS.length];
                const content = (
                  <>
                    <span className={`nav-dropdown-icon nav-dropdown-icon-${accent}`}>
                      <item.icon size={18} />
                    </span>
                    <span className="nav-dropdown-text">
                      <span className="nav-dropdown-item-title">
                        {item.title}
                        <ChevronRight size={14} className="nav-dropdown-item-arrow" />
                      </span>
                      <span className="nav-dropdown-item-desc">{item.desc}</span>
                    </span>
                  </>
                );
                const style = { animationDelay: `${0.03 + i * 0.04}s` };
                return item.href ? (
                  <Link to={item.href} className="nav-dropdown-item" key={item.title} style={style}>
                    {content}
                  </Link>
                ) : (
                  <span className="nav-dropdown-item" key={item.title} style={style}>
                    {content}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="nav-dropdown-footer">
          <span>{footerQuestion}</span>
          <Link to={footerHref} className="nav-dropdown-footer-cta">
            {footerCta} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
