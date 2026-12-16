import { FiActivity } from "react-icons/fi";

function LoadingState({ title = "Loading...", description = "Fetching your latest data." }) {
  return (
    <div className="empty-state-card" role="status" aria-live="polite">
      <div className="empty-icon">
        <FiActivity />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

export default LoadingState;
