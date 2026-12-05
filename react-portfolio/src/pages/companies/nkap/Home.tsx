import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCompany } from '../../../context/CompanyContext';
import Showcase from './Showcase';

const FALLBACK_INTRO =
  'A curated directory of eleven websites and web applications I have designed across energy, construction, fintech, e-commerce, non-profit research, and productivity. Browse every preview below or open any live link directly.';

export default function Home() {
  const { base, company, projects, loading } = useCompany();

  const visible = projects.filter((p) => !p.is_hidden);
  const intro = company?.hero_subtitle || company?.bio || FALLBACK_INTRO;
  const email = company?.social_links?.email || 'ndouken@gmail.com';
  const linkedin = company?.social_links?.linkedin || 'https://www.linkedin.com/in/ndoukentheryx';

  return (
    <>
      <section className="vt-hero">
        <div className="vt-hero__inner">
          <h1 className="vt-hero__title">Websites designed and shipped.</h1>
          <p className="vt-hero__lede">{intro}</p>

          <dl className="vt-summary" aria-label="Exhibition summary">
            <div className="vt-summary__item">
              <dt>Websites</dt>
              <dd>{visible.length || 11} live projects</dd>
            </div>
            <div className="vt-summary__item">
              <dt>Timeline</dt>
              <dd>2021 - 2026</dd>
            </div>
            <div className="vt-summary__item">
              <dt>Categories</dt>
              <dd>Business, E-commerce &amp; Web Apps</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="vt-section" aria-label="Website exhibition">
        <div className="vt-section__head">
          <h2 className="vt-h2">Selected websites</h2>
          <Link to={`${base}/about`} className="vt-textlink">
            About my process
          </Link>
        </div>

        <Showcase projects={visible} base={base} loading={loading} />
      </section>

      <section className="vt-contact">
        <div className="vt-contact__inner">
          <div>
            <h2 className="vt-h2">Need a website built with clarity?</h2>
            <p className="vt-muted">
              Based in Douala, Cameroon. Available for web design and product projects in English and French.
            </p>
          </div>
          <div className="vt-contact__actions">
            <a className="vt-btn vt-btn--solid" href={`mailto:${email}`}>
              {email}
            </a>
            <a
              className="vt-btn vt-btn--ghost"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
