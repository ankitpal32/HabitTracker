import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { FiZap, FiCheckCircle, FiBarChart2, FiActivity } from "react-icons/fi";
import { getHabitIcon } from "../utils/habitIcons";
import { PageHeader, StatCard, EmptyState, LoadingState } from "../components/ui";
import ProgressChart from "../components/ProgressChart";

function Progress() {
  const [habits, setHabits] = useState([]);
  const [range, setRange] = useState(7);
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
        console.error("Error loading progress:", err);
        setError(getErrorMessage(err, "Failed to load progress analytics."));
      } finally {
        setLoading(false);
      }
    };
    getHabits();
  }, []);

  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalHabits = habits.length;
  const todayProgress = totalHabits === 0 ? 0 : Math.round((completedToday / totalHabits) * 100);
  const bestStreak = totalHabits === 0 ? 0 : Math.max(...habits.map((h) => Number(h.streak) || 0));
  const totalCompletions = habits.reduce((acc, h) => acc + (h.completedDates?.length || 0), 0);

  const getDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split("T")[0];
  };

  const activityData = [];
  for (let i = range - 1; i >= 0; i--) {
    const dateStr = getDate(i);
    const dateObj = new Date(`${dateStr}T00:00:00Z`);
    const completedCount = habits.filter((h) => h.completedDates?.includes(dateStr)).length;
    const label =
      range === 7
        ? dateObj.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })
        : dateObj.toLocaleDateString("en-US", { day: "numeric", timeZone: "UTC" });

    activityData.push({
      date: dateStr,
      completed: completedCount,
      label,
      isToday: i === 0
    });
  }

  // Day-of-week performance across all recorded completion dates
  const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
  habits.forEach((h) => {
    (h.completedDates || []).forEach((dateStr) => {
      const dow = new Date(`${dateStr}T00:00:00Z`).getUTCDay();
      if (!Number.isNaN(dow)) weekdayCounts[dow] += 1;
    });
  });
  const weekdayData = weekdayNames.map((name, idx) => ({
    date: name,
    label: name,
    completed: weekdayCounts[idx],
    isToday: new Date().getUTCDay() === idx
  }));
  const maxWeekday = Math.max(1, ...weekdayCounts);

  const getHabitRate = (habit) => {
    const completedDates = habit.completedDates || [];
    if (completedDates.length === 0) return 0;

    let inRangeCount = 0;
    for (let i = 0; i < range; i++) {
      if (completedDates.includes(getDate(i))) inRangeCount++;
    }

    const isWeekly = habit.frequency && habit.frequency.toLowerCase() === "weekly";
    const expected = isWeekly ? Math.max(1, Math.round(range / 7)) : range;
    return Math.min(100, Math.round((inRangeCount / expected) * 100));
  };

  if (loading) {
    return (
      <div className="progress-view">
        <PageHeader
          pretitle="ANALYTICS"
          title="Habit Progress & Insights"
          subtitle="Loading your habit analytics..."
        />
        <LoadingState
          title="Loading progress..."
          description="Analyzing your habit performance and activity history."
        />
      </div>
    );
  }

  return (
    <div className="progress-view">
      <PageHeader
        pretitle="ANALYTICS"
        title="Habit Progress & Insights"
        subtitle="Understand your daily momentum and habit consistency."
      />

      {error && (
        <div className="form-error-msg" role="alert">
          {error}
        </div>
      )}

      <section className="stats-grid three-col">
        <StatCard
          title="Today's Progress"
          value={`${todayProgress}%`}
          description={`${completedToday} of ${totalHabits} completed`}
          ringProgress={todayProgress}
        />
        <StatCard
          title="Best Streak"
          value={`${bestStreak}d`}
          description="Continuous active days"
          icon={<FiZap />}
          tone="orange"
        />
        <StatCard
          title="Total Completions"
          value={totalCompletions}
          description="All-time check-ins"
          icon={<FiCheckCircle />}
          tone="green"
        />
      </section>

      <div className="dashboard-split-grid">
        {/* Completion Trend Chart */}
        <section className="dashboard-section">
          <div className="section-header-compact">
            <div>
              <span className="section-pretitle">TIMELINE</span>
              <h3 className="section-title">Habit Activity</h3>
            </div>

            <div className="range-toggle-group" role="group" aria-label="Time range">
              <button
                type="button"
                className={`range-tab-btn ${range === 7 ? "active" : ""}`}
                onClick={() => setRange(7)}
              >
                7 Days
              </button>
              <button
                type="button"
                className={`range-tab-btn ${range === 30 ? "active" : ""}`}
                onClick={() => setRange(30)}
              >
                30 Days
              </button>
            </div>
          </div>

          {totalHabits === 0 ? (
            <EmptyState
              icon={<FiBarChart2 />}
              title="No activity recorded"
              description="Create and complete habits to see your activity timeline here."
            />
          ) : (
            <ProgressChart data={activityData} maxValue={totalHabits} height={220} />
          )}
        </section>

        {/* Day-of-week breakdown */}
        <section className="dashboard-section">
          <div className="section-header-compact">
            <div>
              <span className="section-pretitle">PATTERNS</span>
              <h3 className="section-title">Day-of-Week Performance</h3>
            </div>
            <span className="section-badge">All-time</span>
          </div>

          {totalCompletions === 0 ? (
            <EmptyState
              icon={<FiActivity />}
              title="No check-ins yet"
              description="Complete habits to discover your strongest days of the week."
            />
          ) : (
            <ProgressChart data={weekdayData} maxValue={maxWeekday} height={220} />
          )}
        </section>
      </div>

      {/* Habit Consistency Breakdown */}
      <section className="dashboard-section">
        <div className="section-header-compact">
          <div>
            <span className="section-pretitle">PERFORMANCE</span>
            <h3 className="section-title">Habit Consistency Breakdown</h3>
          </div>
          <span className="section-badge">{range}-Day Window</span>
        </div>

        {habits.length === 0 ? (
          <EmptyState
            icon={<FiActivity />}
            title="No habits to measure"
            description="Your habit breakdown will appear here once you create habits."
          />
        ) : (
          <div className="performance-cards-list">
            {habits.map((habit) => {
              const rate = getHabitRate(habit);
              const totalDone = habit.completedDates?.length || 0;

              return (
                <div key={habit._id} className="performance-row-card">
                  <div className="perf-left">
                    <div className="perf-icon-wrap">{getHabitIcon(habit.name)}</div>
                    <div style={{ minWidth: 0 }}>
                      <h4 className="perf-name">{habit.name}</h4>
                      <span className="perf-freq">{habit.frequency}</span>
                    </div>
                  </div>

                  <div className="perf-bar-track" aria-hidden="true">
                    <div className="perf-bar-fill" style={{ width: `${rate}%` }} />
                  </div>

                  <div className="perf-right">
                    <div className="perf-stat">
                      <strong>{rate}%</strong>
                      <span>Consistency</span>
                    </div>
                    <div className="perf-stat">
                      <strong>{habit.streak || 0}d</strong>
                      <span>Streak</span>
                    </div>
                    <div className="perf-stat">
                      <strong>{totalDone}</strong>
                      <span>Total Done</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Progress;
