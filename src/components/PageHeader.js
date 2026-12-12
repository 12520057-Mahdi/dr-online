// =====================================================================
// PageHeader.js  —  Colored banner at the top of inner pages
// ---------------------------------------------------------------------
// Props: title, subtitle, and optional children (e.g. a button)
// Usage: <PageHeader title="Studies" subtitle="..." />
// =====================================================================

const PageHeader = ({ title, subtitle, children }) => {
  return (
    <section className="pageHeader">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </section>
  );
};

export default PageHeader;
