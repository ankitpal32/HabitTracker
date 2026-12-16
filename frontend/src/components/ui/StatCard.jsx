function StatCard({
  title,
  value,
  description,
  icon,
  tone = "violet",
  ringProgress = null
}) {
  if (ringProgress !== null) {
    const pct = Math.max(0, Math.min(100, Number(ringProgress) || 0));
    const circumference = 2 * Math.PI * 18;

    return (
      <div className="stat-card progress-stat-card">
        <div className="stat-card-content">
          <div className="stat-card-header">
            <span className="stat-card-title">{title}</span>
          </div>
          <strong className="stat-card-value">{value}</strong>
          {description && <span className="stat-card-desc">{description}</span>}
        </div>
        <div className="stat-progress-ring" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="18" className="ring-track" />
            <circle
              cx="24"
              cy="24"
              r="18"
              className="ring-fill"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (pct / 100) * circumference}
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-card-title">{title}</span>
        {icon && <span className={`stat-card-icon ${tone}`}>{icon}</span>}
      </div>
      <strong className="stat-card-value">{value}</strong>
      {description && <span className="stat-card-desc">{description}</span>}
    </div>
  );
}

export default StatCard;
