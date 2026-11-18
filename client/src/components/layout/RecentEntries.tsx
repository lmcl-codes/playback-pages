
import { ArrowUpRight, Music2 } from "lucide-react";

const entries = [
  {
    title: "Cardigan",
    artist: "Taylor Swift",
    album: "folklore",
    mood: "Nostalgic",
    date: "November 16, 2026",
    artwork: "https://placehold.co/120x120/026884/FFFFFF?text=01",
  },
  {
    title: "Birds of a Feather",
    artist: "Billie Eilish",
    album: "HIT ME HARD AND SOFT",
    mood: "Happy",
    date: "November 14, 2026",
    artwork: "https://placehold.co/120x120/E1440A/FFFFFF?text=02",
  },
  {
    title: "The Night We Met",
    artist: "Lord Huron",
    album: "Strange Trails",
    mood: "Melancholic",
    date: "November 12, 2026",
    artwork: "https://placehold.co/120x120/5FA0A6/FFFFFF?text=03",
  },
];

function RecentEntries() {
  return (
    <section className="recent-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">FROM YOUR COLLECTION</span>
          <h3>Recently played pages</h3>
        </div>

        <a href="#" className="view-all">
          View journal <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="recent-list">
        {entries.map((entry) => (
          <article className="recent-card" key={entry.title}>
            <img src={entry.artwork} alt={`${entry.album} placeholder artwork`} />

            <div className="entry-info">
              <h4>{entry.title}</h4>
              <p>{entry.artist} · {entry.album}</p>
              <span className="entry-date">{entry.date}</span>
            </div>

            <div className="entry-mood">
              <Music2 size={13} />
              {entry.mood}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecentEntries;
