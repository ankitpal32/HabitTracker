import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import { FiCalendar, FiCheckCircle, FiZap } from "react-icons/fi";
import { getHabitIcon } from "../utils/habitIcons";
import { PageHeader, StatCard, EmptyState, LoadingState } from "../components/ui";
import CalendarHeatmap from "../components/CalendarHeatmap";

function Calendar() {
  const now = new Date();
  const [habits, setHabits] = useState([]);
  const [year, setYear] = useState(now.getUTCFullYear());
  const [month, setMonth] = useState(now.getUTCMonth());
  const [selectedDate, setSelectedDate] = useState(now.toISOString().split("T")[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/habits");
        setHabits(res.data);
      } catch (err) {
        console.error("Error loading calendar:", err);
        setError(getErrorMessage(err, "Failed to load calendar data."));
      } finally {
        setLoading(false);
      }
    };
    fetchHabits();
  }, []);

  const handlePrevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const handleToday = () => {
    const today = new Date();
    setYear(today.getUTCFullYear());
    setMonth(today.getUTCMonth());
    setSelectedDate(today.toISOString().split("T")[0]);
  };

  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;
  let monthlyCompletions = 0;
  const activeMonthDates = new Set();

  habits.forEach((h) => {
    (h.completedDates || []).forEach((d) => {
      if (d.startsWith(monthPrefix)) {
        monthlyCompletions += 1;
        activeMonthDates.add(d);
      }
    });
  });

  const bestStreak =
    habits.length === 0 ? 0 : Math.max(...habits.map((h) => Number(h.streak) || 0));

  const selectedDayHabits = habits.filter((h) =>
    h.completedDates?.includes(selectedDate)
  );

  const formattedSelected = new Date(`${selectedDate}T00:00:00Z`).toLocaleDateString(
    "en-US",
    { weekday: "long", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }
  );

  if (loading) {
    return (
      <div className="calendar-view">
        <PageHeader
          pretitle="CALENDAR"
          title="Activity Calendar"
          subtitle="Loading your monthly completion history..."
        />
        <LoadingState title="Loading calendar..." description="Fetching your habit completion dates." />
      </div>
    );
  }

  return (
    <div className="calendar-view">
      <PageHeader
        pretitle="CALENDAR"
        title="Activity Calendar"
        subtitle="Inspect your monthly consistency heatmap and daily check-in details."
      />

      {error && (
        <div className="form-error-msg" role="alert">
          {error}
        </div>
      )}

      <section className="stats-grid three-col">
        <StatCard
          title="Month Check-ins"
          value={monthlyCompletions}
          description="Completions in selected month"
          icon={<FiCheckCircle />}
          tone="green"
        />
        <StatCard
          title="Active Days"
          value={activeMonthDates.size}
          description="Days with at least 1 check-in"
          icon={<FiCalendar />}
          tone="violet"
        />
        <StatCard
          title="Best Streak"
          value={`${bestStreak}d`}
          description="Longest active streak"
          icon={<FiZap />}
          tone="orange"
        />
      </section>

      <div className="calendar-layout-grid">
        <section className="dashboard-section">
          <CalendarHeatmap
            year={year}
            month={month}
            habits={habits}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onToday={handleToday}
          />
        </section>

        <section className="dashboard-section">
          <div className="section-header-compact">
            <div>
              <span className="section-pretitle">DAY DETAILS</span>
              <h3 className="section-title">{formattedSelected}</h3>
            </div>
            <span className="section-badge">{selectedDayHabits.length} done</span>
          </div>

          {selectedDayHabits.length === 0 ? (
            <EmptyState
              icon={<FiCalendar />}
              title="No completions on this date"
              description="Select another highlighted day on the calendar to view completed habits."
            />
          ) : (
            <div className="timeline-items-list" style={{ paddingLeft: 0 }}>
              {selectedDayHabits.map((h) => (
                <div className="timeline-item-card" key={h._id}>
                  <div className="timeline-item-left">
                    <div className="timeline-icon-wrap">{getHabitIcon(h.name)}</div>
                    <div className="timeline-meta">
                      <strong className="timeline-habit-name">{h.name}</strong>
                      <span className="timeline-freq">{h.frequency}</span>
                    </div>
                  </div>
                  <span className="timeline-status-badge">
                    <FiCheckCircle /> Completed
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Calendar;
