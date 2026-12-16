import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { FiPlus, FiSearch, FiCheckSquare } from "react-icons/fi";
import {
  Button,
  PageHeader,
  EmptyState,
  LoadingState,
  ConfirmationDialog,
  Toast
} from "../components/ui";
import HabitCard from "../components/HabitCard";
import HabitFormModal from "../components/HabitFormModal";

function Habits() {
  const [habits, setHabits] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [completingId, setCompletingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formError, setFormError] = useState("");
  const [pageError, setPageError] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  };

  const fetchHabits = async () => {
    try {
      setLoading(true);
      setPageError("");
      const res = await api.get("/habits");
      setHabits(res.data);
    } catch (err) {
      console.error("Error loading habits:", err);
      setPageError(getErrorMessage(err, "Failed to load habits."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleSaveHabit = async ({ name, frequency }) => {
    setFormError("");
    try {
      setSubmitting(true);
      if (editingHabit) {
        const res = await api.put(`/habits/${editingHabit._id}`, { name, frequency });
        setHabits((prev) => prev.map((h) => (h._id === editingHabit._id ? res.data : h)));
        showToast("Habit updated");
      } else {
        const res = await api.post("/habits", { name, frequency });
        setHabits((prev) => [res.data, ...prev]);
        showToast("Habit created");
      }
      setEditingHabit(null);
      setShowModal(false);
    } catch (err) {
      setFormError(getErrorMessage(err, "Failed to save habit."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleComplete = async (id) => {
    try {
      setPageError("");
      setCompletingId(id);
      const res = await api.put(`/habits/${id}/complete`);
      setHabits((prev) => prev.map((h) => (h._id === id ? res.data : h)));
      showToast("Habit marked complete!");
    } catch (err) {
      setPageError(getErrorMessage(err, "Failed to complete habit."));
    } finally {
      setCompletingId(null);
    }
  };

  const performDelete = async (id) => {
    try {
      setDeleting(true);
      setPageError("");
      await api.delete(`/habits/${id}`);
      setHabits((prev) => prev.filter((h) => h._id !== id));
      setDeleteTarget(null);
      showToast("Habit deleted");
    } catch (err) {
      setPageError(getErrorMessage(err, "Failed to delete habit."));
    } finally {
      setDeleting(false);
    }
  };

  const requestDelete = (habit) => {
    const confirmDelete = localStorage.getItem("confirmDelete") !== "false";
    if (confirmDelete) setDeleteTarget(habit);
    else performDelete(habit._id);
  };

  const filtered = habits.filter((h) => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase());
    let matchFilter = true;
    if (filter === "Daily" || filter === "Weekly") matchFilter = h.frequency === filter;
    else if (filter === "Completed") matchFilter = h.completedToday;
    else if (filter === "Pending") matchFilter = !h.completedToday;
    return matchSearch && matchFilter;
  });

  return (
    <div className="habits-view">
      <PageHeader
        pretitle="MANAGEMENT"
        title="All Habits"
        subtitle="Create, organize, edit, and check off your daily and weekly routines."
        action={
          <Button
            variant="primary"
            onClick={() => {
              setEditingHabit(null);
              setFormError("");
              setShowModal(true);
            }}
          >
            <FiPlus /> New Habit
          </Button>
        }
      />

      {pageError && (
        <div className="form-error-msg" role="alert">
          {pageError}
        </div>
      )}

      <section className="dashboard-section">
        <div className="habits-toolbar">
          <div className="section-badge">{filtered.length} shown</div>
          <div className="habits-controls">
            <div className="search-input-wrap">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search habits..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-field"
                aria-label="Search habits"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter habits"
            >
              <option value="All">All Habits</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingState title="Loading habits..." description="Fetching your routines from the database." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<FiCheckSquare />}
            title={habits.length === 0 ? "No habits created yet" : "No matching habits"}
            description={
              habits.length === 0
                ? "Create your first habit to start building consistency."
                : "Try adjusting your search or filter."
            }
            action={
              habits.length === 0 && (
                <Button
                  variant="primary"
                  onClick={() => {
                    setEditingHabit(null);
                    setFormError("");
                    setShowModal(true);
                  }}
                >
                  <FiPlus /> Create Habit
                </Button>
              )
            }
          />
        ) : (
          <div className="habit-cards-grid">
            {filtered.map((habit) => (
              <HabitCard
                key={habit._id}
                habit={habit}
                completing={completingId === habit._id}
                onComplete={handleComplete}
                onEdit={(h) => {
                  setEditingHabit(h);
                  setFormError("");
                  setShowModal(true);
                }}
                onDelete={requestDelete}
              />
            ))}
          </div>
        )}
      </section>

      <HabitFormModal
        isOpen={showModal}
        editingHabit={editingHabit}
        submitting={submitting}
        error={formError}
        onClose={() => setShowModal(false)}
        onSubmit={handleSaveHabit}
      />

      <ConfirmationDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Habit"
        message={`Are you sure you want to delete "${deleteTarget?.name || ""}"?`}
        loading={deleting}
        onConfirm={() => performDelete(deleteTarget._id)}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default Habits;
