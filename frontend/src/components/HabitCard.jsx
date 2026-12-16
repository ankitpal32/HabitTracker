import { FiCheck, FiCheckCircle, FiEdit2, FiTrash2, FiZap } from "react-icons/fi";
import { getHabitIcon } from "../utils/habitIcons";

function HabitCard({ habit, onComplete, onEdit, onDelete, completing = false }) {
  const isCompleted = Boolean(habit.completedToday);
  const streakCount = Number(habit.streak) || 0;

  return (
    <article className={`habit-card ${isCompleted ? "completed" : "pending"}`}>
      <div className="habit-card-top">
        <div className="habit-info-cluster">
          <div className="habit-icon-wrap" aria-hidden="true">
            {getHabitIcon(habit.name)}
          </div>
          <div className="habit-title-wrap">
            <h4 className="habit-name" title={habit.name}>
              {habit.name}
            </h4>
            <span className="habit-freq-badge">{habit.frequency}</span>
          </div>
        </div>

        <div className="habit-streak-badge" title={`${streakCount} day streak`}>
          <FiZap aria-hidden="true" />
          <span>{streakCount}d</span>
        </div>
      </div>

      <div className="habit-progress-row">
        <div className="progress-status-label">
          <span>{isCompleted ? "Completed today" : "Pending completion"}</span>
          <strong>{isCompleted ? "100%" : "0%"}</strong>
        </div>
        <div className="habit-progress-track" aria-hidden="true">
          <div
            className="habit-progress-fill"
            style={{ width: isCompleted ? "100%" : "0%" }}
          />
        </div>
      </div>

      <div className="habit-card-actions">
        <div className="habit-secondary-actions">
          <button
            type="button"
            className="btn-icon-action"
            onClick={() => onEdit(habit)}
            title="Edit habit"
            aria-label={`Edit ${habit.name}`}
          >
            <FiEdit2 />
          </button>
          <button
            type="button"
            className="btn-icon-action danger"
            onClick={() => onDelete(habit)}
            title="Delete habit"
            aria-label={`Delete ${habit.name}`}
          >
            <FiTrash2 />
          </button>
        </div>

        <button
          type="button"
          className={`btn-complete-action ${isCompleted ? "done" : "action"}`}
          onClick={() => onComplete(habit._id)}
          disabled={isCompleted || completing}
        >
          {isCompleted ? (
            <>
              <FiCheck aria-hidden="true" /> Done
            </>
          ) : (
            <>
              <FiCheckCircle aria-hidden="true" /> {completing ? "Saving..." : "Mark Complete"}
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default HabitCard;
