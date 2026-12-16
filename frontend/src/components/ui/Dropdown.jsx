import { useEffect } from "react";

function Dropdown({ isOpen, onClose, trigger, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <div className="navbar-user-dropdown-wrap">
      {trigger}
      {isOpen && (
        <>
          <div className="dropdown-overlay" onClick={onClose} />
          <div className="navbar-dropdown-panel" role="menu">
            {children}
          </div>
        </>
      )}
    </div>
  );
}

export default Dropdown;
