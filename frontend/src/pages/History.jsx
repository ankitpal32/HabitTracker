import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  FiCheckSquare,
  FiActivity,
  FiCalendar,
  FiCheckCircle,
  FiSearch
} from "react-icons/fi";
import { getHabitIcon } from "../utils/habitIcons";
import { PageHeader, StatCard, EmptyState, LoadingState } from "../components/ui";

function History() {
  const [habits, setHabits] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getHabits = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/habits");
        setHabits(response.data);
      } catch (err) {
        console.error("Error loading history:", err);
        setError(getErrorMessage(err, "Failed to load completion history."));
      } finally {
        setLoading(false);
      }
    };
    getHabits();
  }, []);

  const history = [];
  habits.forEach((habit) => {
    (habit.completedDates || []).forEach((date) => {
      history.push({
        id: `${habit._id}-${date}`,
        habitId: habit._id,
        habitName: habit.name,
        frequency: habit.frequency,
        date
      });
    });
  });

  history.sort((a, b) => (a.date < b.date ? 1 : -1));

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.habitName.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.habitName === filter;
    const matchesDate = !dateFilter || item.date === dateFilter;
    return matchesSearch && matchesFilter && matchesDate;
  });

  const formatDate = (dateStr) =>
    new Date(`${dateStr}T00:00:00Z`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });

  const todayStr = new Date().toISOString().split("T")[0];
  const yesterdayObj = new Date();
  yesterdayObj.setUTCDate(yesterdayObj.getUTCDate() - 1);
  const yesterdayStr = yesterdayObj.toISOString().split("T")[0];

  const getDayLabel = (dateStr) => {
    if (dateStr === todayStr) return "Today";
    if (dateStr === yesterdayStr) return "Yesterday";
    return formatDate(dateStr);
  };

  const groupedHistory = {};
  filteredHistory.forEach((item) => {
    if (!groupedHistory[item.date]) groupedHistory[item.date] = [];
    groupedHistory[item.date].push(item);
  });

  const historyDates = Object.keys(groupedHistory).sort((a, b) => (a < b ? 1 : -1));

  const totalCompletions = history.length;
  const todayCompletions = history.filter((item) => item.date === todayStr).length;
  const activeDays = new Set(history.map((item) => item.date)).size;

  return (
    <div className="history-view">
      <PageHeader
        pretitle="LOGS"
        title="Completion History"
        subtitle="A chronological record of every habit you have checked in."
      />

      {error && (
        <div className="form-error-msg" role="alert">
          {error}
        </div>
      )}

      <section className="stats-grid three-col">
        <StatCard
          title="Total Completions"
          value={totalCompletions}
          description="All check-ins"
          icon={<FiCheckSquare />}
          tone="green"
        />
        <StatCard
          title="Completed Today"
          value={todayCompletions}
          description="Done today"
          icon={<FiActivity />}
          tone="violet"
        />
        <StatCard
          title="Active Days"
          value={activeDays}
          description="Days with activity"
          icon={<FiCalendar />}
          tone="orange"
        />
      </section>

      <section className="dashboard-section">
        <div className="habits-toolbar">
          <div>
            <span className="section-pretitle">TIMELINE</span>
            <h2 className="section-title">Activity Log</h2>
          </div>

          <div className="habits-controls">
            <div className="search-input-wrap">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search history..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-field"
                aria-label="Search history"
              />
            </div>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by date"
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
              aria-label="Filter by habit"
            >
              <option value="All">All Habits</option>
              {habits.map((habit) => (
                <option value={habit.name} key={habit._id}>
                  {habit.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingState
            title="Loading history..."
            description="Fetching your past habit check-ins."
          />
        ) : historyDates.length === 0 ? (
          <EmptyState
            icon={<FiCalendar />}
            title={history.length === 0 ? "No history yet" : "No matching activity"}
            description={
              history.length === 0
                ? "Complete habits to build up your history log."
                : "Try a different search term, date, or habit filter."
            }
          />
        ) : (
          <div className="timeline-container">
            {historyDates.map((date) => (
              <div className="timeline-group" key={date}>
                <div className="timeline-date-header">
                  <span className="timeline-dot">
                    <FiCheckCircle />
                  </span>
                  <div className="timeline-date-text">
                    <strong>{getDayLabel(date)}</strong>
                    {getDayLabel(date) !== "Today" && getDayLabel(date) !== "Yesterday" ? null : (
                      <span className="timeline-date-sub">{formatDate(date)}</span>
                    )}
                  </div>
                </div>

                <div className="timeline-items-list">
                  {groupedHistory[date].map((item) => (
                    <div className="timeline-item-card" key={item.id}>
                      <div className="timeline-item-left">
                        <div className="timeline-icon-wrap">
                          {getHabitIcon(item.habitName)}
                        </div>
                        <div className="timeline-meta">
                          <strong className="timeline-habit-name">{item.habitName}</strong>
                          <span className="timeline-freq">{item.frequency}</span>
                        </div>
                      </div>

                      <span className="timeline-status-badge">
                        <FiCheckCircle /> Completed
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default History;
