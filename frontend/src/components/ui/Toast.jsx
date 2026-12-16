import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";

function Toast({ toast }) {
  if (!toast || !toast.message) return null;

  const type = toast.type === "error" ? "error" : "success";

  return (
    <div className={`ui-toast ${type}`} role="status" aria-live="polite">
      {type === "error" ? (
        <FiAlertCircle style={{ color: "var(--danger)", fontSize: "16px" }} />
      ) : (
        <FiCheckCircle style={{ color: "var(--success)", fontSize: "16px" }} />
      )}
      <span>{toast.message}</span>
    </div>
  );
}

export default Toast;
