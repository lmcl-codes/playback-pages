
import { ArrowUpRight, Music2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { JournalEntry } from "../../types/JournalEntry";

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
                <span className="entry-date">{entry.date}</span>
              </div>

              <div className="entry-mood">
                <Music2 size={13} />
                {entry.mood}
              </div>
            </article>
          ))
        ) : (
          <div className="recent-empty">
            <Music2 size={24} />
            <p>Your recent journal entries will appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentEntries;
