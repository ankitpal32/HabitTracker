function BrandMark({ size = 30 }) {
  const iconSize = Math.round(size * 0.6);
  return (
    <span
      className="brand-mark-badge"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      <svg width={iconSize} height={iconSize} viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="4" height="4" rx="1" fill="currentColor" opacity="0.45" />
        <rect x="7" y="2" width="4" height="4" rx="1" fill="currentColor" opacity="0.7" />
        <rect x="12" y="2" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="2" y="7" width="4" height="4" rx="1" fill="currentColor" opacity="0.7" />
        <rect x="7" y="7" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="12" y="7" width="4" height="4" rx="1" fill="currentColor" opacity="0.45" />
        <rect x="2" y="12" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="7" y="12" width="4" height="4" rx="1" fill="currentColor" opacity="0.45" />
        <rect x="12" y="12" width="4" height="4" rx="1" fill="currentColor" opacity="0.85" />
      </svg>
    </span>
  );
}

export default BrandMark;

