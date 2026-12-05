import { Link, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useCompany } from '../../../context/CompanyContext';
import './site.css';

const NAV = [
  { to: 'work', label: 'Websites' },
  { to: 'about', label: 'About' },
];

function VitrineMark() {
  return (
    <svg className="vt-mark" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="2.5" y="4" width="23" height="20" rx="2.5" />
      <line x1="2.5" y1="9.5" x2="25.5" y2="9.5" />
      <rect x="6.5" y="13" width="6.5" height="7" className="vt-mark__pane" />
      <line x1="16" y1="14.5" x2="21.5" y2="14.5" />
      <line x1="16" y1="18.5" x2="20" y2="18.5" />
    </svg>
  );
}

export default function Site({ children }: { children: ReactNode }) {
  const { base, company } = useCompany();
  const { pathname } = useLocation();

  const email = company?.social_links?.email || 'ndouken@gmail.com';
  const linkedin = company?.social_links?.linkedin || 'https://www.linkedin.com/in/ndoukentheryx';

  const isActive = (to: string) => pathname.startsWith(`${base}/${to}`);

  return (
    <div className="vt">
      <a className="vt-skip" href="#vt-content">
        Skip to content
      </a>

      <header className="vt-nav">
        <div className="vt-nav__inner">
          <Link to={base} className="vt-nav__brand">
            <VitrineMark />
            <span className="vt-nav__brandtext">
              <strong>Ndouken Theryx</strong>
              <span>Web &amp; Product Design</span>
            </span>
          </Link>

          <nav className="vt-nav__links" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={`${base}/${item.to}`}
                className={`vt-nav__link${isActive(item.to) ? ' is-active' : ''}`}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a className="vt-nav__cta" href={`mailto:${email}`}>
            Get in touch
          </a>
        </div>
      </header>

      <main id="vt-content" className="vt-main">
        {children}
      </main>

      <footer className="vt-footer">
        <div className="vt-footer__inner">
          <div className="vt-footer__id">
            <strong>Ndouken Theryx</strong>
            <span>Douala, Cameroon · English &amp; French</span>
          </div>
          <nav className="vt-footer__links" aria-label="Contact">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
