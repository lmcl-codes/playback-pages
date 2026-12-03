import type { JournalEntry } from "../types/JournalEntry";
import type { Collection } from "../types/Collection";
import {
  BookOpen,
  Mic2,
  Heart,
  Library,
} from "lucide-react";

type InsightsProps = {
  entries: JournalEntry[];
  collections: Collection[];
  isDataLoading: boolean;
};

function Insights({ entries, collections, isDataLoading }: InsightsProps) {
const moodCounts = entries.reduce<Record<string, number>>(
  (counts, entry) => {
    counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    return counts;
  },
  {}
);
const favoriteMood =
  Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

const uniqueArtists = new Set(
  entries.map((entry) => entry.artist.trim().toLowerCase())
).size;

const stats = [
  {
    label: "Songs journaled",
    value: String(entries.length),
    description: "Little moments captured",
    icon: BookOpen,
    color: "orient",
  },
  {
    label: "Unique artists",
    value: String(uniqueArtists),
    description: "Voices in your soundtrack",
    icon: Mic2,
    color: "trinidad",
  },
  {
    label: "Favorite mood",
    value: favoriteMood,
    description: "Your most common feeling",
    icon: Heart,
    color: "tabasco",
  },
  {
    label: "Collections",
    value: String(collections.length),
    description: "Your personal playlists",
    icon: Library,
    color: "breaker-bay",
  },
];

const moodDistribution = Object.entries(moodCounts)
  .map(([mood, count]) => ({
    mood,
    count,
    percentage: entries.length > 0
      ? (count / entries.length) * 100
      : 0,
  }))
  .sort((a, b) => b.count - a.count);

const artistCounts = entries.reduce<
  Record<string, { name: string; count: number }>
>((counts, entry) => {
  const key = entry.artist.trim().toLowerCase();

  if (!key) return counts;

  if (!counts[key]) {
    counts[key] = {
      name: entry.artist.trim(),
      count: 0,
    };
  }

  counts[key].count++;

  return counts;
}, {});

const topArtists = Object.values(artistCounts)
  .sort((a, b) => b.count - a.count)
  .slice(0, 5);

const albumCounts = entries.reduce<
  Record<string, { name: string; artist: string; count: number }>
>((counts, entry) => {
  const album = entry.album?.trim();

  if (!album) return counts;

  const key = `${entry.artist.trim().toLowerCase()}-${album.toLowerCase()}`;

  if (!counts[key]) {
    counts[key] = {
      name: album,
      artist: entry.artist.trim(),
      count: 0,
    };
  }

  counts[key].count++;

  return counts;
}, {});

const topAlbums = Object.values(albumCounts)
  .sort((a, b) => b.count - a.count)
  .slice(0, 5);

  const firstEntry = [...entries].sort(
  (a, b) =>
    new Date(a.date).getTime() - new Date(b.date).getTime()
)[0];

const milestones = [
  {
    title: "First Pressing",
    description: "You started documenting your musical memories.",
    achieved: entries.length >= 1,
    detail: firstEntry
      ? new Date(firstEntry.date).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : "Not yet unlocked",
      },
  {
    title: "Building My Playlist",
    description: "You've journaled 10 songs.",
    achieved: entries.length >= 10,
    detail: `${Math.min(entries.length, 10)} / 10 entries`,
  },
  {
    title: "Certified Music Lover",
    description: "You've journaled 25 songs.",
    achieved: entries.length >= 25,
    detail: `${Math.min(entries.length, 25)} / 25 entries`,
  },
  {
    title: "Musical Explorer",
    description: "You've discovered 10 different artists.",
    achieved: uniqueArtists >= 10,
    detail: `${Math.min(uniqueArtists, 10)} / 10 artists`,
  },
];

const monthlyActivity = Array.from({ length: 6 }, (_, index) => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() - (5 - index));

  const month = date.getMonth();
  const year = date.getFullYear();

  const count = entries.filter((entry) => {
    const entryDate = new Date(entry.date);

    return (
      entryDate.getUTCMonth() === month &&
      entryDate.getUTCFullYear() === year
    );
  }).length;

  return {
    label: date.toLocaleString("en-US", { month: "short" }),
    count,
  };
});

const maxMonthlyCount = Math.max(
  ...monthlyActivity.map((month) => month.count),
  1
);


  return (
    <main className="insights-page">
      <header className="page-header">
        <div>
          <h2>My Insights</h2>
        </div>
      </header>


      {isDataLoading ? (
      <section className="insights-overview">
        <p>Loading your insights...</p>
      </section>
    ) : (
      <>
        <section className="insights-overview">

        <div className="insights-stats-grid">
            {stats.map((stat) => {
            const Icon = stat.icon;

            return (
                <article className="insight-stat-card" key={stat.label}>
                <div className={`insight-stat-icon ${stat.color}`}>
                    <Icon size={20} strokeWidth={1.8} />
                </div>

                <div className="insight-stat-info">
                    <span>{stat.label}</span>
                    <h3>{stat.value}</h3>
                </div>
                </article>
            );
            })}
        </div>
        </section>

      <section className="insights-charts">
        <div className="insights-section-heading">
            <h3>Your musical timeline</h3>
            <p>See how your journaling activity changes over time.</p>
        </div>

        <div className="timeline-card">
            <div className="timeline-chart">
            {monthlyActivity.map((month) => (
                <div className="timeline-column" key={month.label}>
                <span className="timeline-count">{month.count}</span>

                <div className="timeline-bar-wrapper">
                    <div
                    className="timeline-bar"
                    style={{
                        height: `${(month.count / maxMonthlyCount) * 100}%`,
                    }}
                    />
                </div>

                <span className="timeline-month">{month.label}</span>
                </div>
            ))}
            </div>
        </div>
        </section>

        <section className="mood-distribution">
            <div className="insights-section-heading">
                <h3>Your mood collection</h3>
            </div>

            <div className="mood-card">
                {moodDistribution.length > 0 ? (
                <div className="mood-list">
                    {moodDistribution.map((item) => (
                    <div className="mood-item" key={item.mood}>
                        <div className="mood-item-header">
                        <span>{item.mood}</span>
                        <span>
                            {item.count} {item.count === 1 ? "entry" : "entries"}
                            {" · "}
                            {Math.round(item.percentage)}%
                        </span>
                        </div>

                        <div className="mood-progress-track">
                        <div
                            className="mood-progress-bar"
                            style={{ width: `${item.percentage}%` }}
                        />
                        </div>
                    </div>
                    ))}
                </div>
                ) : (
                <p className="mood-empty">
                    Your moods will appear here as you journal more songs.
                </p>
                )}
            </div>
        </section>

        
<section className="musical-favorites">
  <div className="insights-section-heading">
    <h3>Your musical favorites</h3>
  </div>

  <div className="favorites-grid">
    {/* Top Artists */}
    <div className="favorites-card">
      <h4>Your top artists</h4>

      {topArtists.length > 0 ? (
        <div className="favorites-list">
          {topArtists.map((artist, index) => (
            <div className="favorite-item" key={artist.name}>
              <span className="favorite-rank">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="favorite-info">
                <h5>{artist.name}</h5>
                <p>
                  {artist.count}{" "}
                  {artist.count === 1 ? "entry" : "entries"}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="favorites-empty">
          Your favorite artists will appear here.
        </p>
      )}
    </div>

    {/* Top Albums */}
    <div className="favorites-card">
      <h4>Your top albums</h4>

      {topAlbums.length > 0 ? (
        <div className="favorites-list">
          {topAlbums.map((album, index) => (
            <div className="favorite-item" key={`${album.artist}-${album.name}`}>
              <span className="favorite-rank">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="favorite-info">
                <h5>{album.name}</h5>
                <p>{album.artist} · {album.count} {album.count === 1 ? "entry" : "entries"}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="favorites-empty">
          Your favorite albums will appear here.
        </p>
      )}
    </div>
  </div>
</section>

<section className="music-milestones">
  <div className="insights-section-heading">
    <h3>Your personal milestones</h3>
  </div>

  <div className="milestones-grid">
    {milestones.map((milestone) => (
      <article
        className={`milestone-card ${milestone.achieved ? "achieved" : "locked"}`}
        key={milestone.title}
      >
        <div className="milestone-status">
          {milestone.achieved ? "✓" : "♪"}
        </div>

        <div className="milestone-info">
          <h4>{milestone.title}</h4>
          <p>{milestone.description}</p>
          <span>{milestone.detail}</span>
        </div>
      </article>
    ))}
  </div>
</section>
  </>
)}
    </main>
  );
}

export default Insights;
