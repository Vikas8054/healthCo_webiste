import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown, ArrowRight, Menu, X,
  FileText, Calendar, Phone, MessageSquare,
  TrendingUp, Monitor, Layers, Sparkles,
  Heart, Shield, Calculator, User,
} from 'lucide-react';
import { NavDropdown, type NavDropdownColumn } from '../NavDropdown/NavDropdown';
import { SignUpLink } from '../SignUpLink/SignUpLink';
import './Navbar.css';

const PLATFORM_MENU: NavDropdownColumn[] = [
  {
    label: 'PRE-VISIT AUTOMATION',
    items: [
      { icon: FileText, title: 'Referral Intake', desc: 'Automate inbound clinical faxes', href: '/platform/referral-intake' },
      { icon: Calendar, title: 'Intelligent Calendar', desc: 'Fill slot gaps autonomously', href: '/platform/scheduling-ai' },
    ],
  },
  {
    label: 'CLINICAL EXECUTION',
    items: [
      { icon: Phone, title: 'Voice AI Agent', desc: 'Empathetic phone support 24/7', href: '/platform/voice-ai' },
      { icon: MessageSquare, title: 'Patient Comms', desc: 'Contextual preparation texts', href: '/platform/patient-comms' },
    ],
  },
];

const SOLUTIONS_MENU: NavDropdownColumn[] = [
  {
    label: 'DELIVERY MODELS',
    items: [
      { icon: User, title: 'Self-Serve Platform', desc: 'Direct software licensing', href: '/solutions/self-serve-platform' },
    ],
  },
  {
    label: 'FULLY MANAGED INTAKE',
    items: [
      { icon: Shield, title: 'Fully Managed Intake', desc: 'Fully managed triage service', href: '/solutions/managed-intake' },
    ],
  },
];

const ROADMAP_MENU: NavDropdownColumn[] = [
  {
    label: 'IN DEVELOPMENT',
    items: [
      { icon: TrendingUp, title: 'ReferralCo Networks', desc: 'Outbound referral tracking', href: '/roadmap/referralco' },
      { icon: Monitor, title: 'Clinic Kiosks', desc: 'In-clinic check-in tablets', href: '/roadmap/kiosks' },
    ],
  },
  {
    label: 'FUTURE CONCEPTS',
    items: [
      { icon: Layers, title: 'Specialty Workflow Packs', desc: 'Pre-built specialty rulesets', href: '/roadmap/specialties' },
      { icon: Sparkles, title: 'Custom Adapters', desc: 'Request a custom EHR sync bridge', href: '/roadmap/integrations' },
    ],
  },
];

const RESOURCES_MENU: NavDropdownColumn[] = [
  {
    label: 'INSIGHTS & DATA',
    items: [
      { icon: FileText, title: 'Blog & Insights', desc: 'Latest in healthcare automation', href: '/resources/blog' },
      { icon: Heart, title: 'Customer Stories', desc: 'Real ROI case studies', href: '/resources/customers' },
    ],
  },
  {
    label: 'TRUST & VALUE',
    items: [
      { icon: Shield, title: 'Security & Trust', desc: 'Compliance & data protection', href: '/resources/security' },
      { icon: Calculator, title: 'ROI Calculator', desc: 'Calculate your clinic savings', href: '/resources/roi-calculator' },
    ],
  },
];

const MOBILE_DROPDOWN_MENUS = [
  { key: 'platform', label: 'Platform', columns: PLATFORM_MENU, footerCta: 'Explore the Platform', footerHref: '/platform' },
  { key: 'solutions', label: 'Solutions', columns: SOLUTIONS_MENU, footerCta: 'Explore Platform Model', footerHref: '/solutions/self-serve-platform' },
  { key: 'roadmap', label: 'Roadmap', columns: ROADMAP_MENU, footerCta: 'Explore Roadmap Hub', footerHref: '/roadmap' },
  { key: 'resources', label: 'Resources', columns: RESOURCES_MENU, footerCta: 'Calculate Practice ROI', footerHref: '/resources/roi-calculator' },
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
            alt="Health.Co Logo"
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
                footerQuestion="Need a comprehensive clinical overview?"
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
                footerQuestion="Looking for client testimonials?"
                footerCta="Explore Platform Model"
                footerHref="/solutions/self-serve-platform"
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
                footerQuestion="Interested in early beta trials?"
                footerCta="Explore Roadmap Hub"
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
                footerQuestion="Have specific integration questions?"
                footerCta="Calculate Practice ROI"
                footerHref="/resources/roi-calculator"
              />
            )}
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="nav-actions">
          <SignUpLink className="nav-signup" />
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

            <SignUpLink className="nav-signup mobile-nav-signup" onClick={closeMobileMenu} />
            <Link to="/contact" className="btn-glow mobile-btn-glow" onClick={closeMobileMenu}>
              Book a Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
