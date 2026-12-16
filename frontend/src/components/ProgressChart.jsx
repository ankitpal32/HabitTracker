import { useState } from "react";

function ProgressChart({ data = [], maxValue = 1, height = 210 }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data.length) return null;

  const safeMax = Math.max(1, maxValue);
  const padLeft = 28;
  const padRight = 10;
  const padTop = 16;
  const padBottom = 28;
  const chartWidth = Math.max(320, data.length * 24 + padLeft + padRight);
  const plotHeight = height - padTop - padBottom;
  const slotWidth = (chartWidth - padLeft - padRight) / data.length;
  const barWidth = Math.max(6, Math.min(28, slotWidth * 0.62));

  const activeItem =
    hoveredIdx !== null && data[hoveredIdx]
      ? data[hoveredIdx]
      : data[data.length - 1];

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${chartWidth} ${height}`}
        className="svg-chart-container"
        role="img"
        aria-label="Habit completion bar chart"
      >
        {/* Horizontal Grid Lines */}
        {[0, 0.5, 1].map((tick) => {
          const y = padTop + plotHeight * (1 - tick);
          const val = Math.round(safeMax * tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={chartWidth - padRight}
                y2={y}
                stroke="var(--border)"
                strokeDasharray={tick === 0 ? undefined : "3 3"}
              />
              <text
                x={padLeft - 6}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="var(--text-muted)"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((item, idx) => {
          const ratio = Math.min(1, item.completed / safeMax);
          const barH = item.completed > 0 ? Math.max(6, ratio * plotHeight) : 3;
          const x = padLeft + idx * slotWidth + (slotWidth - barWidth) / 2;
          const y = padTop + plotHeight - barH;
          const isActive = hoveredIdx === idx || item.isToday;
          const showLabel =
            data.length <= 10 || idx % 5 === 0 || idx === data.length - 1;

          return (
            <g
              key={item.date}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              tabIndex={0}
              role="listitem"
              aria-label={`${item.date}: ${item.completed} completed`}
              style={{ cursor: "pointer", outline: "none" }}
            >
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={Math.min(6, barWidth / 2)}
                fill={
                  item.completed > 0
                    ? isActive
                      ? "var(--primary-hover)"
                      : "var(--primary)"
                    : "var(--border)"
                }
                style={{ transition: "height 0.25s ease, fill 0.15s ease" }}
              />
              {showLabel && (
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={item.isToday ? "700" : "500"}
                  fill={item.isToday ? "var(--primary)" : "var(--text-secondary)"}
                >
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {activeItem && (
        <div className="chart-tooltip">
          <span>
            <strong>{activeItem.date}</strong>
            {activeItem.isToday ? " (Today)" : ""}
          </span>
          <span>
            <strong>{activeItem.completed}</strong>{" "}
            {activeItem.completed === 1 ? "completion" : "completions"}
          </span>
        </div>
      )}
    </div>
  );
}

export default ProgressChart;
