function Tabs({ items = [], activeKey, onChange, ariaLabel = "Tabs" }) {
  return (
    <div className="showcase-tabs" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const isActive = item.key === activeKey;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`showcase-tab-btn ${isActive ? "active" : ""}`}
            onClick={() => onChange(item.key)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
