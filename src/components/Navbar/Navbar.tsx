import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown, ArrowRight, Menu, X,
  FileText, Calendar, Phone, MessageSquare,
  TrendingUp, Monitor, Layers, Sparkles,
  Heart, Shield, Calculator, User,
} from 'lucide-react';
import { NavDropdown, type NavDropdownColumn } from '../NavDropdown/NavDropdown';
import './Navbar.css';

const PLATFORM_MENU: NavDropdownColumn[] = [
  {
    label: 'BEFORE THE VISIT',
    items: [
      { icon: FileText, title: 'Referral AI', desc: 'Fax to booked in about five minutes', href: '/platform/referral-intake' },
      { icon: Calendar, title: 'Intelligent Calendar', desc: 'Patients book themselves, safely, 24/7', href: '/platform/scheduling-ai' },
    ],
  },
  {
    label: 'EVERY CALL, EVERY PATIENT',
    items: [
      { icon: Phone, title: 'Voice AI Receptionist', desc: 'Every call answered, 24/7, in 14+ languages', href: '/platform/voice-ai' },
      { icon: MessageSquare, title: 'Communication Suite', desc: 'Two-way SMS & email, prep and reminders', href: '/platform/patient-comms' },
    ],
  },
];

const SOLUTIONS_MENU: NavDropdownColumn[] = [
  {
    label: 'SOFTWARE',
    items: [
      { icon: User, title: 'Self-Serve Platform', desc: 'Your team runs it · from C$799/clinic/month', href: '/solutions/self-serve-platform' },
    ],
  },
  {
    label: 'MANAGED SERVICE',
    items: [
      { icon: Shield, title: 'Managed Operations', desc: 'We run your booking and referral load', href: '/solutions/managed-intake' },
    ],
  },
];

const ROADMAP_MENU: NavDropdownColumn[] = [
  {
    label: 'NEWLY LAUNCHED & IN BUILD',
    items: [
      { icon: TrendingUp, title: 'ReferralCo', desc: 'Referring offices book patients directly', href: '/roadmap/referralco' },
      { icon: Monitor, title: 'Self Check-in Kiosk', desc: 'Newly launched · multilingual waiting room', href: '/roadmap/kiosks' },
    ],
  },
  {
    label: 'NEXT ON THE ROADMAP',
    items: [
      { icon: Layers, title: 'Owner Reports', desc: 'Monthly value report & staff work-saved summary', href: '/roadmap/specialties' },
      { icon: Sparkles, title: 'Integrations', desc: 'Velox RIS live · ask about your system', href: '/roadmap/integrations' },
    ],
  },
];

const RESOURCES_MENU: NavDropdownColumn[] = [
  {
    label: 'INSIGHTS & RESULTS',
    items: [
      { icon: FileText, title: 'Insights', desc: 'Patient access in Canadian imaging', href: '/resources/blog' },
      { icon: Heart, title: 'Results', desc: 'Measured on live Ontario clinics', href: '/resources/customers' },
    ],
  },
  {
    label: 'TRUST & VALUE',
    items: [
      { icon: Shield, title: 'Security & Privacy', desc: 'Data in Canada · PHIPA & PIPEDA', href: '/resources/security' },
      { icon: Calculator, title: 'Value Calculator', desc: 'Estimate it with your own numbers', href: '/resources/roi-calculator' },
    ],
  },
];

const MOBILE_DROPDOWN_MENUS = [
  { key: 'platform', label: 'Platform', columns: PLATFORM_MENU, footerCta: 'Explore the Platform', footerHref: '/platform' },
  { key: 'solutions', label: 'Solutions', columns: SOLUTIONS_MENU, footerCta: 'Compare both models', footerHref: '/#commercial' },
  { key: 'roadmap', label: 'Roadmap', columns: ROADMAP_MENU, footerCta: 'Explore the Roadmap', footerHref: '/roadmap' },
  { key: 'resources', label: 'Resources', columns: RESOURCES_MENU, footerCta: 'Open the calculator', footerHref: '/resources/roi-calculator' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openMobileSections, setOpenMobileSections] = useState<string[]>([]);
  const toggleMobileSection = (key: string) =>
    setOpenMobileSections((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileSections([]);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = (menuKey?: string) => ({ isActive }: { isActive: boolean }) =>
    `nav-link ${isActive || (menuKey && openMenu === menuKey) ? 'active' : ''}`;
  const plainNavLinkClass = (menuKey: string) => `nav-link ${openMenu === menuKey ? 'active' : ''}`;
  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) => `mobile-nav-link ${isActive ? 'active' : ''}`;

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-glass"></div>
      <div className="container nav-inner">
        <Link to="/" className="logo-link">
          <img
            src="https://premium-henna.vercel.app/logomain.png"
            alt="HealthCo"
            height="40"
            style={{ height: '40px', width: 'auto' }}
          />
        </Link>

        {/* Desktop Links */}
        <div className="nav-links">
          <NavLink to="/" end className={navLinkClass()}>Home</NavLink>

          <div
            className="nav-item-dropdown"
            onMouseEnter={() => setOpenMenu('platform')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <NavLink to="/platform" className={navLinkClass('platform')}>
              Platform <ChevronDown size={16} className={openMenu === 'platform' ? 'chevron-open' : ''} />
            </NavLink>
            {openMenu === 'platform' && (
              <NavDropdown
                columns={PLATFORM_MENU}
                footerQuestion="See how the modules work together"
                footerCta="Explore the Platform"
                footerHref="/platform"
              />
            )}
          </div>

          <div
            className="nav-item-dropdown"
            onMouseEnter={() => setOpenMenu('solutions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="#" className={plainNavLinkClass('solutions')}>
              Solutions <ChevronDown size={16} className={openMenu === 'solutions' ? 'chevron-open' : ''} />
            </a>
            {openMenu === 'solutions' && (
              <NavDropdown
                columns={SOLUTIONS_MENU}
                footerQuestion="Not sure which fits?"
                footerCta="Compare both models"
                footerHref="/#commercial"
              />
            )}
          </div>

          <div
            className="nav-item-dropdown"
            onMouseEnter={() => setOpenMenu('roadmap')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <NavLink to="/roadmap" className={navLinkClass('roadmap')}>
              Roadmap <ChevronDown size={16} className={openMenu === 'roadmap' ? 'chevron-open' : ''} />
            </NavLink>
            {openMenu === 'roadmap' && (
              <NavDropdown
                columns={ROADMAP_MENU}
                footerQuestion="Want early access?"
                footerCta="Explore the Roadmap"
                footerHref="/roadmap"
              />
            )}
          </div>

          <div
            className="nav-item-dropdown"
            onMouseEnter={() => setOpenMenu('resources')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="#" className={plainNavLinkClass('resources')}>
              Resources <ChevronDown size={16} className={openMenu === 'resources' ? 'chevron-open' : ''} />
            </a>
            {openMenu === 'resources' && (
              <NavDropdown
                columns={RESOURCES_MENU}
                footerQuestion="See it on your own numbers"
                footerCta="Open the calculator"
                footerHref="/resources/roi-calculator"
              />
            )}
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="nav-actions">
          <Link to="/contact" className="btn-glow">
            Book a Demo <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-btn"
          aria-label="Toggle menu"
          onClick={() => (isMobileMenuOpen ? closeMobileMenu() : setIsMobileMenuOpen(true))}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-nav-links">
            <NavLink to="/" end className={mobileNavLinkClass} onClick={closeMobileMenu}>Home</NavLink>

            {MOBILE_DROPDOWN_MENUS.map((menu) => {
              const isOpen = openMobileSections.includes(menu.key);
              return (
                <div className="mobile-nav-section" key={menu.key}>
                  <button
                    type="button"
                    className="mobile-nav-link mobile-nav-toggle"
                    onClick={() => toggleMobileSection(menu.key)}
                    aria-expanded={isOpen}
                  >
                    {menu.label}
                    <ChevronDown size={18} className={isOpen ? 'chevron-open' : ''} />
                  </button>
                  {isOpen && (
                    <div className="mobile-nav-submenu">
                      <div className="mobile-nav-subgrid">
                        {menu.columns.flatMap((col) => col.items).map((item) => (
                          <Link
                            key={item.title}
                            to={item.href ?? '#'}
                            className="mobile-nav-subitem"
                            onClick={closeMobileMenu}
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                      <Link
                        to={menu.footerHref}
                        className="mobile-nav-subitem-footer"
                        onClick={closeMobileMenu}
                      >
                        {menu.footerCta} <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            <Link to="/contact" className="btn-glow mobile-btn-glow" onClick={closeMobileMenu}>
              Book a Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
