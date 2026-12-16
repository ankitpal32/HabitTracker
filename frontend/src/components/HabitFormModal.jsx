import { useEffect, useState } from "react";
import { Modal, Input, Button } from "./ui";

function HabitFormModal({
  isOpen,
  editingHabit,
  submitting = false,
  error = "",
  onClose,
  onSubmit
}) {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState(
    () => localStorage.getItem("defaultFrequency") || "Daily"
  );
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (editingHabit) {
      setName(editingHabit.name || "");
      setFrequency(editingHabit.frequency || "Daily");
    } else {
      setName("");
      setFrequency(localStorage.getItem("defaultFrequency") || "Daily");
    }
    setLocalError("");
  }, [isOpen, editingHabit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setLocalError("Habit name is required.");
      return;
    }
    setLocalError("");
    onSubmit({ name: name.trim(), frequency });
  };

  const displayError = localError || error;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingHabit ? "Edit Habit" : "Create New Habit"}
    >
      <form onSubmit={handleSubmit} className="modal-form">
        <Input
          label="Habit Name"
          type="text"
          placeholder="e.g. Read 20 pages, Morning Run"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setLocalError("");
          }}
          disabled={submitting}
          autoFocus
        />

        <div className="ui-field">
          <label htmlFor="habit-frequency-select" className="ui-field-label">
            Frequency
          </label>
          <select
            id="habit-frequency-select"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            disabled={submitting}
            className="ui-input"
          >
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
          </select>
        </div>

        {displayError && (
          <div className="form-error-msg" role="alert">
            {displayError}
          </div>
        )}

        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={submitting}>
            {submitting
              ? "Saving..."
              : editingHabit
              ? "Save Changes"
              : "Create Habit"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default HabitFormModal;
