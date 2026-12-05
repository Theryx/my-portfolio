import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useCompany } from '../../../context/CompanyContext';
import { usePageMeta } from '../../../hooks/usePageMeta';
import Blocks, { VtMarkdown } from './Blocks';
import { formatDomain, resolveMedia } from './media';
import Loader from './Loader';

export default function WorkItem() {
  const { id } = useParams<{ id: string }>();
  const { base, projects, loading } = useCompany();
  const project = projects.find((p) => p.id === id) ?? null;

  usePageMeta({
    title: project?.title,
    description: project?.tagline || project?.description,
    image: resolveMedia(project?.image),
    type: 'article',
  });

  if (loading && !project) {
    return <Loader />;
  }

  if (!project) {
    return (
      <section className="vt-section vt-section--page">
        <p className="vt-muted">That website could not be found.</p>
        <Link to={`${base}/work`} className="vt-textlink">
          Back to websites
        </Link>
      </section>
    );
  }

  const hero = resolveMedia(project.image);
  const domain = formatDomain(project.site);
  const hasBlocks = Array.isArray(project.content_blocks) && project.content_blocks.length > 0;

  return (
    <article className="vt-section vt-section--page vt-article">
      <Link to={`${base}/work`} className="vt-back">
        <ArrowLeft size={16} aria-hidden="true" /> All websites
      </Link>

      <header className="vt-article__head">
        <div className="vt-article__top">
          <h1 className="vt-article__title">{project.title}</h1>
          {project.site && (
            <a
              href={project.site}
              target="_blank"
              rel="noopener noreferrer"
              className="vt-btn vt-btn--solid"
            >
              Visit live site <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>

        {project.tagline && <p className="vt-article__lede">{project.tagline}</p>}

        <dl className="vt-facts">
          {project.period && (
            <div className="vt-facts__item">
              <dt>Year</dt>
              <dd>{project.period}</dd>
            </div>
          )}
          {project.tag && (
            <div className="vt-facts__item">
              <dt>Category</dt>
              <dd>{project.tag}</dd>
            </div>
          )}
          {project.location && (
            <div className="vt-facts__item">
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
          )}
          {project.site && (
            <div className="vt-facts__item">
              <dt>Live URL</dt>
              <dd>
                <a href={project.site} target="_blank" rel="noopener noreferrer">
                  {domain || project.site}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {hero && (
        <figure className="vt-article__hero">
          <div className="vt-frame vt-frame--large">
            <div className="vt-frame__bar">
              <span className="vt-frame__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="vt-frame__url">{domain || project.title}</span>
            </div>
            <div className="vt-frame__hero-img">
              <img src={hero} alt={`${project.title} website`} loading="eager" />
            </div>
          </div>
        </figure>
      )}

      {hasBlocks ? (
        <Blocks blocks={project.content_blocks!} resolveImage={resolveMedia} />
      ) : project.description ? (
        <div className="vt-prose">
          <section>
            <h2>About the website</h2>
            <VtMarkdown text={project.description} />
          </section>
        </div>
      ) : null}
    </article>
  );
}
