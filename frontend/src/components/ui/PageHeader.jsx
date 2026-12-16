function PageHeader({ pretitle, title, subtitle, action }) {
  return (
    <section className="ui-page-header">
      <div className="header-meta">
        {pretitle && <span className="page-pretitle">{pretitle}</span>}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="header-actions">{action}</div>}
    </section>
  );
}

export default PageHeader;
