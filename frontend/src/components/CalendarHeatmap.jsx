import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Button from "./ui/Button";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad2 = (n) => String(n).padStart(2, "0");

function CalendarHeatmap({
  year,
  month,
  habits = [],
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  onToday
}) {
  // Backend stores dates as UTC YYYY-MM-DD (new Date().toISOString().split("T")[0])
  const todayStr = new Date().toISOString().split("T")[0];
  const firstDayOfMonth = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const monthLabel = new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push({ empty: true, key: `empty-${i}` });
  }

  const totalHabits = Math.max(1, habits.length);

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${pad2(month + 1)}-${pad2(day)}`;
    const completedHabits = habits.filter((h) => h.completedDates?.includes(dateStr));
    const count = completedHabits.length;
    const ratio = count / totalHabits;

    let level = "level-0";
    if (count > 0) {
      if (ratio >= 0.75) level = "level-3";
      else if (ratio >= 0.4) level = "level-2";
      else level = "level-1";
    }

    cells.push({
      empty: false,
      key: dateStr,
      day,
      dateStr,
      count,
      level,
      isToday: dateStr === todayStr,
      isFuture: dateStr > todayStr,
      isSelected: dateStr === selectedDate
    });
  }

  return (
    <div>
      <div className="section-header-compact">
        <div className="section-title-wrap">
          <span className="section-pretitle">ACTIVITY HEATMAP</span>
          <h3 className="section-title">{monthLabel}</h3>
        </div>

        <div className="calendar-nav-controls">
          <Button variant="secondary" size="sm" onClick={onToday}>
            Today
          </Button>
          <button
            type="button"
            className="btn-icon-action"
            onClick={onPrevMonth}
            aria-label="Previous month"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            className="btn-icon-action"
            onClick={onNextMonth}
            aria-label="Next month"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="calendar-weekdays-row" aria-hidden="true">
        {WEEKDAYS.map((wd) => (
          <div key={wd} className="calendar-weekday-cell">
            {wd}
          </div>
        ))}
      </div>

      <div className="calendar-days-grid" role="grid" aria-label={monthLabel}>
        {cells.map((cell) =>
          cell.empty ? (
            <div key={cell.key} className="calendar-day-cell empty" aria-hidden="true" />
          ) : (
            <button
              key={cell.key}
              type="button"
              onClick={() => onSelectDate(cell.dateStr)}
              className={`calendar-day-cell ${cell.level} ${
                cell.isToday ? "is-today" : ""
              } ${cell.isSelected ? "is-selected" : ""} ${
                cell.isFuture ? "is-future" : ""
              }`.trim()}
              aria-label={`${cell.dateStr}: ${cell.count} habit${
                cell.count === 1 ? "" : "s"
              } completed`}
              aria-pressed={cell.isSelected}
            >
              <span>{cell.day}</span>
              {cell.count > 0 && <span className="calendar-day-count">{cell.count}</span>}
            </button>
          )
        )}
      </div>

      <div className="calendar-legend" aria-hidden="true">
        <span>Less</span>
        <span className="legend-swatch level-0" />
        <span className="legend-swatch level-1" />
        <span className="legend-swatch level-2" />
        <span className="legend-swatch level-3" />
        <span>More</span>
      </div>
    </div>
  );
}

export default CalendarHeatmap;
