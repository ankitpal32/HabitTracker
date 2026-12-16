function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  loading = false,
  disabled = false,
  className = "",
  ...rest
}) {
  const variantClass = `ui-btn-${variant}`;
  const sizeClass = size === "sm" ? "ui-btn-sm" : size === "lg" ? "ui-btn-lg" : "";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`ui-btn ${variantClass} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
