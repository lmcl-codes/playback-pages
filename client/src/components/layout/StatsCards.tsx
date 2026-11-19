import {
  BookOpen,
  Library,
  Heart,
} from "lucide-react";
import type { JournalEntry } from "../../types/JournalEntry";
import type { Collection } from "../../types/Collection";

type StatsCardsProps = {
  entries: JournalEntry[];
  collections: Collection[];
};

function StatsCards({ entries, collections }: StatsCardsProps) {
  const moodCounts = entries.reduce<Record<string, number>>(
    (counts, entry) => {
      counts[entry.mood] = (counts[entry.mood] || 0) + 1;
      return counts;
    },
    {}
  );

  const favoriteMood = Object.entries(moodCounts).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0] || "—";

  const stats = [
    {
      label: "Songs Journaled",
      value: String(entries.length).padStart(2, "0"),
      description: "Little moments captured",
      icon: BookOpen,
      color: "orient",
    },
    {
      label: "Collections",
      value: String(collections.length).padStart(2, "0"),
      description: "Your personal playlists",
      icon: Library,
      color: "trinidad",
    },
    {
      label: "Favorite Mood",
      value: favoriteMood,
      description: "Your most common feeling",
      icon: Heart,
      color: "tabasco",
    },
  ];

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
