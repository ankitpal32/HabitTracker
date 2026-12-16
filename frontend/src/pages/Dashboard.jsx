import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  FiPlus,
  FiZap,
  FiCalendar,
  FiLayers,
  FiSearch,
  FiTrendingUp
} from "react-icons/fi";
import {
  Button,
  StatCard,
  PageHeader,
  EmptyState,
  LoadingState,
  ConfirmationDialog,
  Toast
} from "../components/ui";
import HabitCard from "../components/HabitCard";
import HabitFormModal from "../components/HabitFormModal";
import ProgressChart from "../components/ProgressChart";

function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [completingId, setCompletingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [pageError, setPageError] = useState("");
  const [toast, setToast] = useState(null);

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const getFormattedDate = () =>
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });

  const getHabits = async () => {
    try {
      setLoading(true);
      setPageError("");
      const response = await api.get("/habits");
      setHabits(response.data);
    } catch (error) {
      console.error("Error loading habits:", error);
      setPageError(getErrorMessage(error, "Failed to load habits. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getHabits();
  }, []);

  const handleSaveHabit = async ({ name, frequency }) => {
    setFormError("");
    try {
      setSubmitting(true);
      if (editingHabit) {
        const response = await api.put(`/habits/${editingHabit._id}`, { name, frequency });
        setHabits((prev) =>
          prev.map((h) => (h._id === editingHabit._id ? response.data : h))
        );
        showToast("Habit updated");
      } else {
        const response = await api.post("/habits", { name, frequency });
        setHabits((prev) => [response.data, ...prev]);
        showToast("Habit created");
      }
      setEditingHabit(null);
      setShowModal(false);
    } catch (error) {
      console.error("Error saving habit:", error);
      setFormError(getErrorMessage(error, "Failed to save habit"));
    } finally {
      setSubmitting(false);
    }
  };

  const completeHabit = async (id) => {
    try {
      setPageError("");
      setCompletingId(id);
      const response = await api.put(`/habits/${id}/complete`);
      setHabits((prev) => prev.map((h) => (h._id === id ? response.data : h)));
      showToast("Habit marked complete!");
    } catch (error) {
      console.error("Error completing habit:", error);
      setPageError(getErrorMessage(error, "Failed to mark habit complete."));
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
    } catch (error) {
      console.error("Error deleting habit:", error);
      setPageError(getErrorMessage(error, "Failed to delete habit."));
    } finally {
      setDeleting(false);
    }
  };

  const requestDeleteHabit = (habit) => {
    const confirmDelete = localStorage.getItem("confirmDelete") !== "false";
    if (confirmDelete) {
      setDeleteTarget(habit);
    } else {
      performDelete(habit._id);
    }
  };

  const totalHabits = habits.length;
  const completedToday = habits.filter((h) => h.completedToday).length;
  const todayProgress = totalHabits === 0 ? 0 : Math.round((completedToday / totalHabits) * 100);
  const bestStreak = totalHabits === 0 ? 0 : Math.max(...habits.map((h) => Number(h.streak) || 0));

  const weeklyDays = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    const count = habits.filter((h) => h.completedDates?.includes(dateStr)).length;
    weeklyDays.push({
      date: dateStr,
      label,
      isToday: i === 0,
      completed: count,
      count
    });
  }

  const weeklyCompletions = weeklyDays.reduce((acc, d) => acc + d.count, 0);
  const weeklyRate =
    totalHabits === 0
      ? 0
      : Math.min(100, Math.round((weeklyCompletions / (totalHabits * 7)) * 100));

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.name.toLowerCase().includes(search.toLowerCase());
    let matchesFilter = true;
    if (filter === "Completed") matchesFilter = habit.completedToday;
    else if (filter === "Pending") matchesFilter = !habit.completedToday;
    else if (filter === "Daily" || filter === "Weekly") matchesFilter = habit.frequency === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard-view">
      <PageHeader
        pretitle="OVERVIEW"
        title={`${getGreeting()}, ${user?.name?.split(" ")[0] || "User"}`}
        subtitle={`${getFormattedDate()} • Keep your routine moving forward today.`}
        action={
          <Button
            variant="primary"
            onClick={() => {
              setEditingHabit(null);
              setFormError("");
              setShowModal(true);
            }}
          >
            <FiPlus /> Add Habit
          </Button>
        }
      />

      {pageError && (
        <div className="form-error-msg" role="alert">
          {pageError}
        </div>
      )}

      {/* 4 KPI Stat Cards */}
      <section className="stats-grid" aria-label="Dashboard statistics">
        <StatCard
          title="Active Habits"
          value={totalHabits}
          description="Tracked routines"
          icon={<FiLayers />}
          tone="violet"
        />
        <StatCard
          title="Completed Today"
          value={`${completedToday}/${totalHabits}`}
          description={`${todayProgress}% of daily goal`}
          ringProgress={todayProgress}
        />
        <StatCard
          title="Best Streak"
          value={`${bestStreak}d`}
          description="Longest active streak"
          icon={<FiZap />}
          tone="orange"
        />
        <StatCard
          title="Weekly Rate"
          value={`${weeklyRate}%`}
          description={`${weeklyCompletions} check-ins (7d)`}
          icon={<FiTrendingUp />}
          tone="green"
        />
      </section>

      {/* Progress Chart + Weekly Consistency Strip */}
      <div className="dashboard-split-grid">
        <section className="dashboard-section">
          <div className="section-header-compact">
            <div>
              <span className="section-pretitle">PROGRESS</span>
              <h3 className="section-title">7-Day Completion Activity</h3>
            </div>
            <span className="section-badge">{weeklyCompletions} total</span>
          </div>
          {totalHabits === 0 ? (
            <EmptyState
              icon={<FiTrendingUp />}
              title="No activity yet"
              description="Add a habit to start visualizing your 7-day trend."
            />
          ) : (
            <ProgressChart data={weeklyDays} maxValue={totalHabits} height={185} />
          )}
        </section>

        <section className="dashboard-section">
          <div className="section-header-compact">
            <div>
              <span className="section-pretitle">CALENDAR PREVIEW</span>
              <h3 className="section-title">Weekly Consistency</h3>
            </div>
            <span className="section-badge">{completedToday} today</span>
          </div>

          <div className="consistency-grid">
            {weeklyDays.map((day) => (
              <div
                key={day.date}
                className={`consistency-day-card ${day.isToday ? "is-today" : ""} ${
                  day.count > 0 ? "has-activity" : "no-activity"
                }`}
                title={`${day.count} habit${day.count === 1 ? "" : "s"} on ${day.date}`}
              >
                <span className="day-name">{day.label}</span>
                <div className="day-indicator">
                  {day.count > 0 ? day.count : "•"}
                </div>
                <span className="day-date-sub">{day.date.slice(8)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Today's Habits */}
      <section className="dashboard-section">
        <div className="habits-toolbar">
          <div>
            <span className="section-pretitle">YOUR ROUTINE</span>
            <h2 className="section-title">Today&apos;s Habits</h2>
          </div>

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
          <LoadingState title="Loading your habits..." description="Fetching your latest routines." />
        ) : filteredHabits.length === 0 ? (
          <EmptyState
            icon={<FiCalendar />}
            title={habits.length === 0 ? "No habits yet" : "No matching habits"}
            description={
              habits.length === 0
                ? "Start by adding your first daily or weekly habit."
                : "Try clearing your search or changing the filter."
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
                  <FiPlus /> Create First Habit
                </Button>
              )
            }
          />
        ) : (
          <div className="habit-cards-grid">
            {filteredHabits.map((habit) => (
              <HabitCard
                key={habit._id}
                habit={habit}
                completing={completingId === habit._id}
                onComplete={completeHabit}
                onEdit={(h) => {
                  setEditingHabit(h);
                  setFormError("");
                  setShowModal(true);
                }}
                onDelete={requestDeleteHabit}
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
        message={`Are you sure you want to delete "${deleteTarget?.name || ""}"? This cannot be undone.`}
        loading={deleting}
        onConfirm={() => performDelete(deleteTarget._id)}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default Dashboard;
