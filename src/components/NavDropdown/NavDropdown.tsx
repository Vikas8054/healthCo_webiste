import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
  return (
    <div className="nav-dropdown">
      <div className="nav-dropdown-inner">
        <div className="nav-dropdown-columns">
          {columns.map((col) => (
            <div className="nav-dropdown-col" key={col.label}>
              <span className="nav-dropdown-label">{col.label}</span>
              {col.items.map((item) =>
                item.href ? (
                  <Link to={item.href} className="nav-dropdown-item" key={item.title}>
                    <div className="nav-dropdown-icon">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="nav-dropdown-item-title">{item.title}</p>
                      <p className="nav-dropdown-item-desc">{item.desc}</p>
                    </div>
                  </Link>
                ) : (
                  <a href="#" className="nav-dropdown-item" key={item.title}>
                    <div className="nav-dropdown-icon">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="nav-dropdown-item-title">{item.title}</p>
                      <p className="nav-dropdown-item-desc">{item.desc}</p>
                    </div>
                  </a>
                )
              )}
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
