function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state-card">
      {icon && <div className="empty-icon">{icon}</div>}
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

export default EmptyState;
