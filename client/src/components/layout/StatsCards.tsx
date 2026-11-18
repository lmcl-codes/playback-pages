
import {
  BookOpen,
  Library,
  Heart,
} from "lucide-react";

const stats = [
  {
    label: "Songs Journaled",
    value: "24",
    description: "Little moments captured",
    icon: BookOpen,
    color: "orient",
  },
  {
    label: "Collections",
    value: "06",
    description: "Your personal playlists",
    icon: Library,
    color: "trinidad",
  },
  {
    label: "Favorite Mood",
    value: "Nostalgic",
    description: "Your most common feeling",
    icon: Heart,
    color: "tabasco",
  },
];

function StatsCards() {
  return (
    <section className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              <Icon size={20} strokeWidth={1.8} />
            </div>

            <div className="stat-info">
              <span>{stat.label}</span>
              <h3>{stat.value}</h3>
              <p>{stat.description}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatsCards;
