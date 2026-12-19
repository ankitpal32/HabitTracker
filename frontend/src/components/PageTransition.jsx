function PageTransition({ children, className = "" }) {
  return (
    <div className={`page-enter ${className}`.trim()}>
      {children}
    </div>
  );
}

export default PageTransition;
