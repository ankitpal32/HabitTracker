import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  FiPlusCircle,
  FiCheckSquare,
  FiZap,
  FiTrendingUp,
  FiAward,
  FiTarget
} from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import { PageHeader, LoadingState } from "../components/ui";
import AchievementCard from "../components/AchievementCard";

function Achievements() {
  const [habits, setHabits] = useState([]);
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
        console.error("Error loading achievements:", err);
        setError(getErrorMessage(err, "Failed to load achievements."));
      } finally {
        setLoading(false);
      }
    };
    getHabits();
  }, []);

  const totalCompletions = habits.reduce(
    (acc, habit) => acc + (habit.completedDates?.length || 0),
    0
  );

  const bestStreak =
    habits.length === 0
      ? 0
      : Math.max(...habits.map((habit) => Number(habit.streak) || 0));

  const achievements = [
    {
      icon: <FiPlusCircle />,
      title: "First Habit",
      description: "Create your first habit.",
      target: 1,
      value: habits.length
    },
    {
      icon: <FiCheckSquare />,
      title: "Getting Started",
      description: "Complete 3 habits.",
      target: 3,
      value: totalCompletions
    },
    {
      icon: <FiZap />,
      title: "On Fire",
      description: "Reach a 3 day streak.",
      target: 3,
      value: bestStreak
    },
    {
      icon: <FiTrendingUp />,
      title: "Momentum",
      description: "Reach a 7 day streak.",
      target: 7,
      value: bestStreak
    },
    {
      icon: <FiAward />,
      title: "Locked In",
      description: "Complete 10 habits.",
      target: 10,
      value: totalCompletions
    },
    {
      icon: <FiTarget />,
      title: "Consistency",
      description: "Reach a 14 day streak.",
      target: 14,
      value: bestStreak
    }
  ];

  const unlockedCount = achievements.filter((a) => a.value >= a.target).length;
  const pct = Math.round((unlockedCount / achievements.length) * 100);

  if (loading) {
    return (
      <div className="achievements-view">
        <PageHeader
          pretitle="MILESTONES"
          title="Achievements & Badges"
          subtitle="Loading your milestones..."
        />
        <LoadingState
          title="Loading achievements..."
          description="Fetching your latest unlocked badges and milestone stats."
        />
      </div>
    );
  }

  return (
    <div className="achievements-view">
      <PageHeader
        pretitle="MILESTONES"
        title="Achievements & Badges"
        subtitle="Celebrate your habit milestones as your consistency compounds."
      />

      {error && (
        <div className="form-error-msg" role="alert">
          {error}
        </div>
      )}

      <div className="achievements-banner-card">
        <div className="banner-icon-wrap" aria-hidden="true">
          <FaTrophy />
        </div>
        <div className="banner-text-wrap">
          <h3>
            {unlockedCount} of {achievements.length} Unlocked
          </h3>
          <p>Keep building streaks and checking in daily to unlock remaining badges.</p>
        </div>
        <div className="banner-progress-wrap">
          <div className="banner-track" aria-hidden="true">
            <div className="banner-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="banner-pct">{pct}%</span>
        </div>
      </div>

      <div className="achievements-grid">
        {achievements.map((item) => (
          <AchievementCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Achievements;
