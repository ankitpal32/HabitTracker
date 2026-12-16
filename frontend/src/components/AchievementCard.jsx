import { FiLock, FiUnlock } from "react-icons/fi";

function AchievementCard({ item }) {
  const unlocked = item.value >= item.target;
  const progressPct =
    item.target === 0 ? 0 : Math.min(100, Math.round((item.value / item.target) * 100));

  return (
    <article className={`achievement-card ${unlocked ? "unlocked" : "locked"}`}>
      <div className="achievement-top">
        <div className="achievement-icon-box" aria-hidden="true">
          {item.icon}
        </div>
        <span className={`achievement-badge ${unlocked ? "badge-unlocked" : "badge-locked"}`}>
          {unlocked ? (
            <>
              <FiUnlock aria-hidden="true" /> Unlocked
            </>
          ) : (
            <>
              <FiLock aria-hidden="true" /> Locked
            </>
          )}
        </span>
      </div>

      <div className="achievement-body">
        <h4 className="achievement-title">{item.title}</h4>
        <p className="achievement-desc">{item.description}</p>
      </div>

      <div className="achievement-footer">
        <div className="achievement-progress-label">
          <span>Progress</span>
          <strong>
            {Math.min(item.value, item.target)} / {item.target}
          </strong>
        </div>
        <div className="achievement-progress-track" aria-hidden="true">
          <div
            className="achievement-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </article>
  );
}

export default AchievementCard;
