
import { ArrowUpRight, Music2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { JournalEntry } from "../../types/JournalEntry";

const formatJournalDate = (date: string): string => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
};

type RecentEntriesProps = {
  entries: JournalEntry[];
};

function RecentEntries({ entries }: RecentEntriesProps) {
  const navigate = useNavigate();

  const recentEntries = entries.slice(0, 3);

  return (
    <section className="recent-section">
      <div className="section-heading">
        <div>
          <h3>Recently played pages</h3>
        </div>

        <button
          type="button"
          className="view-all"
          onClick={() => navigate("/journal")}
        >
          View journal <ArrowUpRight size={15} />
        </button>
      </div>

      <div className="recent-list">
        {recentEntries.length > 0 ? (
          recentEntries.map((entry) => (
            <article className="recent-card" key={entry.id}>
              <img
                src={entry.artwork ?? undefined}
                alt={`${entry.album} artwork`}
              />

              <div className="entry-info">
                <h4>{entry.title}</h4>
                <p>{entry.artist} · {entry.album}</p>
                <span className="entry-date">{formatJournalDate(entry.date)}</span>
              </div>

              <div className="entry-mood">
                <Music2 size={13} />
                {entry.mood}
              </div>
            </article>
          ))
        ) : (
          <div className="recent-empty">
            <Music2 size={30} />
            <h4>No recent entries yet</h4>
            <p>Your recent journal entries will appear here.</p>
            <button
              type="button"
              className="view-all"
              onClick={() => navigate("/journal/new")}
            >
              Write your first entry <ArrowUpRight size={15} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentEntries;
