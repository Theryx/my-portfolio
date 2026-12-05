import { useCompany } from '../../../context/CompanyContext';
import { ArrowUpRight } from 'lucide-react';
import Loader from './Loader';

export default function About() {
  const { company, loading } = useCompany();

  if (loading && !company) {
    return <Loader />;
  }

  const about = company?.about_content || {};
  const email = company?.social_links?.email || 'ndouken@gmail.com';
  const linkedin = company?.social_links?.linkedin || 'https://www.linkedin.com/in/ndoukentheryx';

  return (
    <section className="vt-section vt-section--page vt-about">
      <header className="vt-pagehead">
        <h1 className="vt-pagehead__title">About</h1>
        <p className="vt-pagehead__lede">
          {company?.bio ||
            'I design websites and digital products that read clearly, load reliably on real networks, and turn visitors into customers.'}
        </p>
      </header>

      <div className="vt-about__grid">
        <div className="vt-about__main">
          {company?.philosophy_title && (
            <section className="vt-about__block">
              <h2>{company.philosophy_title}</h2>
              {company.philosophy_text && <p>{company.philosophy_text}</p>}
            </section>
          )}

          {company?.intro_expanded_text && (
            <section className="vt-about__block">
              <h2>Background</h2>
              <p>{company.intro_expanded_text}</p>
            </section>
          )}

          {about.skills && about.skills.length > 0 && (
            <section className="vt-about__block">
              <h2>Capabilities</h2>
              <ul className="vt-skill-list">
                {about.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </section>
          )}

          {about.education && about.education.length > 0 && (
            <section className="vt-about__block">
              <h2>Education</h2>
              <ul className="vt-records">
                {about.education.map((edu, i) => (
                  <li key={i} className="vt-records__item">
                    <strong>{edu.degree}</strong>
                    <span>{edu.school}</span>
                    {edu.period && <time>{edu.period}</time>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {about.certifications && about.certifications.length > 0 && (
            <section className="vt-about__block">
              <h2>Certifications</h2>
              <ul className="vt-records">
                {about.certifications.map((cert, i) => (
                  <li key={i} className="vt-records__item">
                    <strong>{cert.name}</strong>
                    {cert.meta && <span>{cert.meta}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {about.faqs && about.faqs.length > 0 && (
            <section className="vt-about__block">
              <h2>Common questions</h2>
              <dl className="vt-faq">
                {about.faqs.map((faq, i) => (
                  <div key={i} className="vt-faq__item">
                    <dt>{faq.question}</dt>
                    <dd>{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        <aside className="vt-about__side">
          <dl className="vt-meta">
            <div className="vt-meta__row">
              <dt>Location</dt>
              <dd>{about.location_label || about.location || 'Douala, Cameroon'}</dd>
            </div>
            <div className="vt-meta__row">
              <dt>Languages</dt>
              <dd>{about.languages || 'English and French'}</dd>
            </div>
            <div className="vt-meta__row">
              <dt>Contact</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
            <div className="vt-meta__row">
              <dt>LinkedIn</dt>
              <dd>
                <a href={linkedin} target="_blank" rel="noopener noreferrer">
                  Profile <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
