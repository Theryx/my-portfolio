import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import type { Project } from '../../../lib/api';
import { formatDomain, resolveMedia } from './media';
import Loader from './Loader';

const CATEGORIES = ['All', 'Business & NGO', 'E-commerce', 'Web Apps'] as const;
type Category = (typeof CATEGORIES)[number];
type ViewMode = 'gallery' | 'index';

function normalizeCategory(tag: string | undefined): Category {
  const lower = (tag || '').toLowerCase();
  if (lower.includes('e-commerce') || lower.includes('ecommerce') || lower.includes('shop') || lower.includes('store')) {
    return 'E-commerce';
  }
  if (lower.includes('web app') || lower.includes('app') || lower.includes('open source') || lower.includes('platform')) {
    return 'Web Apps';
  }
  return 'Business & NGO';
}

export default function Showcase({
  projects,
  base,
  loading,
}: {
  projects: Project[];
  base: string;
  loading: boolean;
}) {
  const [category, setCategory] = useState<Category>('All');
  const [view, setView] = useState<ViewMode>('gallery');

  const counts = useMemo(() => {
    const map: Record<Category, number> = {
      All: projects.length,
      'Business & NGO': 0,
      'E-commerce': 0,
      'Web Apps': 0,
    };
    for (const p of projects) {
      map[normalizeCategory(p.tag)] += 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => normalizeCategory(p.tag) === category);
  }, [projects, category]);

  if (loading && projects.length === 0) {
    return <Loader />;
  }

  return (
    <div className="vt-showcase">
      <div className="vt-toolbar">
        <div className="vt-filters" role="tablist" aria-label="Filter websites by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`vt-filter${active ? ' is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                <span>{cat}</span>
                <span className="vt-filter__count">{counts[cat]}</span>
              </button>
            );
          })}
        </div>

        <div className="vt-viewswitch" role="group" aria-label="View layout">
          <button
            type="button"
            className={`vt-viewbtn${view === 'gallery' ? ' is-active' : ''}`}
            aria-pressed={view === 'gallery'}
            onClick={() => setView('gallery')}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            className={`vt-viewbtn${view === 'index' ? ' is-active' : ''}`}
            aria-pressed={view === 'index'}
            onClick={() => setView('index')}
          >
            <List size={15} aria-hidden="true" />
            <span>Index</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="vt-empty">No websites in this category yet.</p>
      ) : view === 'gallery' ? (
        <div className="vt-grid">
          {filtered.map((project) => {
            const img = resolveMedia(project.image);
            const domain = formatDomain(project.site);
            return (
              <article key={project.id} className="vt-card">
                <div className="vt-frame">
                  <div className="vt-frame__bar">
                    <span className="vt-frame__dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="vt-frame__url">{domain || project.title}</span>
                    {project.site && (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vt-frame__ext"
                        aria-label={`Open ${project.title} in a new tab`}
                      >
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <Link to={`${base}/work/${project.id}`} className="vt-frame__media">
                    {img ? (
                      <img src={img} alt={`${project.title} website preview`} loading="lazy" />
                    ) : (
                      <div className="vt-frame__empty">
                        <span>{project.title}</span>
                      </div>
                    )}
                  </Link>
                </div>

                <div className="vt-card__body">
                  <div className="vt-card__head">
                    <h3 className="vt-card__title">
                      <Link to={`${base}/work/${project.id}`}>{project.title}</Link>
                    </h3>
                    {project.period && <span className="vt-card__year">{project.period}</span>}
                  </div>
                  <p className="vt-card__desc">{project.tagline || project.description}</p>
                  <div className="vt-card__actions">
                    <Link to={`${base}/work/${project.id}`} className="vt-link-muted">
                      Case study <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {project.site && (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vt-link-live"
                      >
                        Visit site <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="vt-index" role="list">
          <div className="vt-index__head" aria-hidden="true">
            <span>Website</span>
            <span>Year</span>
            <span>What it is about</span>
            <span>Links</span>
          </div>
          {filtered.map((project) => {
            const img = resolveMedia(project.image);
            const domain = formatDomain(project.site);
            return (
              <article key={project.id} className="vt-index__row" role="listitem">
                <div className="vt-index__site">
                  <Link to={`${base}/work/${project.id}`} className="vt-index__thumb">
                    {img ? (
                      <img src={img} alt="" loading="lazy" />
                    ) : (
                      <span className="vt-index__thumb-empty" aria-hidden="true" />
                    )}
                  </Link>
                  <div className="vt-index__name">
                    <h3>
                      <Link to={`${base}/work/${project.id}`}>{project.title}</Link>
                    </h3>
                    {domain && <span className="vt-index__domain">{domain}</span>}
                  </div>
                </div>

                <div className="vt-index__year">{project.period || '2026'}</div>

                <p className="vt-index__desc">{project.tagline || project.description}</p>

                <div className="vt-index__actions">
                  {project.site && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vt-link-live"
                    >
                      Visit <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  <Link to={`${base}/work/${project.id}`} className="vt-link-muted">
                    Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
