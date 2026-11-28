import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Landmark } from 'lucide-react';

// Curated finance / official-source reference links. Each entry links to the
// official site; `name` is used as the React key so the list stays stable
// even if two entries ever share a domain.
const financeReferences = [
  { name: 'SEC Search Filings', url: 'https://www.sec.gov/search-filings', domain: 'sec.gov', description: 'Free public access to millions of documents filed in the SEC’s EDGAR system: search companies by name or ticker, full-text search more than 20 years of filings, browse the latest filings, or jump to CIK lookup, SIC codes, mutual fund search, and EDGAR APIs.' },
];

export default function FinanceReferencePage() {
  return (
    <main className="route-main project-detail-page category-finance finance-reference-page">
      <div className="page-breadcrumb"><Link to="/">HOME</Link><span>/</span><Link to="/finance">FINANCE</Link><span>/</span><span>FINANCE REFERENCE</span></div>
      <section className="detail-hero">
        <div className="detail-icon lime-icon"><Landmark size={42} strokeWidth={1.4} aria-hidden="true" /></div>
        <div className="detail-copy">
          <p className="section-kicker lime-kicker">FINANCE / OFFICIAL REFERENCES</p>
          <h1>Finance reference</h1>
          <p>A lime-themed reference shelf for the finance category: an official SEC link for researching public companies and filings in EDGAR.</p>
          <div className="tag-row">{['SEC filings', 'EDGAR'].map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
        </div>
      </section>
      <section className="reference-shelf" aria-labelledby="finance-reference-heading">
        <div className="reference-shelf-heading">
          <p className="section-kicker lime-kicker">OFFICIAL SOURCES / EDGAR</p>
          <h2 id="finance-reference-heading">Reference links</h2>
        </div>
        <div className="reference-grid">
          {financeReferences.map((reference) => (
            <article className="reference-item" key={reference.name}>
              <a href={reference.url} target="_blank" rel="noopener noreferrer" aria-label={`${reference.name} (opens in a new tab)`}>
                <h3>{reference.name}<ArrowUpRight size={14} aria-hidden="true" /></h3>
                <span>{reference.domain}</span>
              </a>
              <p>{reference.description}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="route-backlink"><Link className="button-text" to="/finance"><ArrowLeft size={14} /> BACK TO FINANCE</Link></div>
    </main>
  );
}