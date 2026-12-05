import { useCompany } from '../../../context/CompanyContext';
import Showcase from './Showcase';

export default function Work() {
  const { base, projects, loading } = useCompany();
  const visible = projects.filter((p) => !p.is_hidden);

  return (
    <section className="vt-section vt-section--page">
      <header className="vt-pagehead">
        <h1 className="vt-pagehead__title">All websites</h1>
        <p className="vt-pagehead__lede">
          Every website and web application in this collection, with its year, what it is about, and a direct link to the live site.
        </p>
      </header>

      <Showcase projects={visible} base={base} loading={loading} />
    </section>
  );
}
