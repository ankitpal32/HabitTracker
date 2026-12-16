function Tooltip({ label, children }) {
  return (
    <span className="ui-tooltip-wrap">
      {children}
      {label && (
        <span className="ui-tooltip-bubble" role="tooltip">
          {label}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
