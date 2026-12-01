import { useEffect, useState } from "react";
import { Search, Plus, Music2, CalendarDays, Trash2, Pencil, X, Eye } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import type { JournalEntry } from "../types/JournalEntry";
import { updateEntry, deleteEntry } from "../api/entryApi";

const moodFilters = [
  "All",
  "Happy",
  "Nostalgic",
  "Melancholic",
  "Calm",
  "Inspired",
  "In love",
  "Motivated",
  "Other",
];

type JournalProps = {
  entries: JournalEntry[];
  onDeleteEntry: (id: string) => void;
  onUpdateEntry: (updatedEntry: JournalEntry) => void;
  isDataLoading: boolean;
};

function Journal({ entries, onDeleteEntry, onUpdateEntry, isDataLoading }: JournalProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [selectedMood, setSelectedMood] = useState("All");
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [viewingEntry, setViewingEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    if (location.state?.success) {
      setShowSuccess(true);

      window.history.replaceState({}, document.title);

      const timeout = setTimeout(() => {
        setShowSuccess(false);
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [location.state]);

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch =
      `${entry.title} ${entry.artist} ${entry.reflection}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesMood =
      selectedMood === "All" || entry.mood === selectedMood;

    return matchesSearch && matchesMood;
  });

  return (
    <main className="journal-page">
      {showSuccess && (
        <div className="success-toast">
          <span>✓</span>
          Your memory has been saved successfully!
        </div>
      )}
      <header className="page-header">
        <div>
          <h2>My Journal</h2>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/journal/new")}
        >
          <Plus size={16} />
          Write a new entry
        </button>
      </header>

      <div className="journal-toolbar">
        <div className="journal-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search songs, artists, or memories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="mood-filters">
        {moodFilters.map((mood) => (
          <button
            key={mood}
            className={`mood-filter ${
              selectedMood === mood ? "active" : ""
            }`}
            onClick={() => setSelectedMood(mood)}
          >
            {mood}
          </button>
        ))}
      </div>

      <div className="journal-results-heading">
        <span>
          {filteredEntries.length}{" "}
          {filteredEntries.length === 1 ? "entry" : "entries"}
        </span>
        <span>Newest first</span>
      </div>

      {isDataLoading ? (
        <div className="journal-empty">
          <p>Loading your journal...</p>
        </div>
      ) : filteredEntries.length > 0 ? (
        <div className="journal-grid">
          {filteredEntries.map((entry) => (
            <article className="journal-card" key={entry.id}>

              <div className="journal-artwork">
                <img
                  src={entry.artwork || "https://placehold.co/120x120/F8F6F1/026884?text=No+Artwork"}
                  alt={`${entry.album || "Unknown album"} artwork`}
                />
                <span className="artwork-mood">{entry.mood}</span>
              </div>

              <div className="journal-card-content">
                <span className="journal-date">
                  <CalendarDays size={13} />
                  {entry.date}
                </span>

                <h3>{entry.title}</h3>
                <p className="journal-artist">
                  {entry.artist} · {entry.album}
                </p>

                <p className="journal-reflection">
                  {entry.reflection}
                </p>

                <div className="journal-card-footer">
                  <span className="journal-card-label">
                    <Music2 size={14} />
                    Saved
                  </span>

                  <div className="journal-card-actions">
                    <button
                      className="view-button"
                      onClick={() => setViewingEntry(entry)}
                      aria-label={`View ${entry.title}`}
                    >
                      <Eye size={15} />
                    </button>
                    
                    <button
                      className="delete-button"
                      onClick={async () => {
                        const confirmed = window.confirm(
                          "Are you sure you want to delete this journal entry?"
                        );

                        if (confirmed) {
                          try {
                            await deleteEntry(entry.id);
                            onDeleteEntry(entry.id);
                          } catch (error) {
                            console.error("Failed to delete journal entry:", error);

                            alert(
                              error instanceof Error
                                ? error.message
                                : "Failed to delete journal entry."
                            );
                          }
                        }
                      }}
                      aria-label={`Delete ${entry.title}`}
                    >
                      <Trash2 size={15} />
                    </button>

                    <button
                      className="edit-button"
                      onClick={() => setEditingEntry(entry)}
                      aria-label={`Edit ${entry.title}`}
                    >
                      <Pencil size={15} />
                    </button>
                  </div>
                </div>

                
              </div>
            </article>
          ))}
        </div>
        
      ) : (
        <div className="journal-empty">
          <Music2 size={30} />
          <h3>No memories found</h3>
          <p>Try another search or mood filter.</p>
        </div>
      )}
      {editingEntry && (
        <div className="modal-overlay">
          <div className="edit-modal">
            <div className="edit-modal-header">
              <h2>Edit Journal Entry</h2>

              <button
                className="modal-close-button"
                onClick={() => setEditingEntry(null)}
              >
                <X size={20} />
              </button>
            </div>

            <p className="edit-song-title">
              {editingEntry.title} — {editingEntry.artist}
            </p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();

                try {
                  const updatedEntry = await updateEntry(editingEntry.id, {
                    mood: editingEntry.mood,
                    date: editingEntry.date,
                    reflection: editingEntry.reflection.trim(),
                  });

                  onUpdateEntry(updatedEntry);
                  setEditingEntry(null);
                } catch (error) {
                  console.error("Failed to update journal entry:", error);

                  alert(
                    error instanceof Error
                      ? error.message
                      : "Failed to update journal entry."
                  );
                }
              }}
            >
              <label>Reflection</label>
              <textarea
                value={editingEntry.reflection}
                onChange={(e) =>
                  setEditingEntry({
                    ...editingEntry,
                    reflection: e.target.value,
                  })
                }
                required
              />

              <label>Mood</label>
              <select
                value={editingEntry.mood}
                onChange={(e) =>
                  setEditingEntry({
                    ...editingEntry,
                    mood: e.target.value,
                  })
                }
              >
                {[
                  "Happy",
                  "Nostalgic",
                  "Melancholic",
                  "Calm",
                  "Inspired",
                  "In love",
                  "Motivated",
                  "Other",
                ].map((mood) => (
                  <option key={mood} value={mood}>
                    {mood}
                  </option>
                ))}
              </select>

              <label>Memory Date</label>
              <input
                type="date"
                value={editingEntry.date}
                onChange={(e) =>
                  setEditingEntry({
                    ...editingEntry,
                    date: e.target.value,
                  })
                }
                required
              />

              <div className="edit-modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setEditingEntry(null)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {viewingEntry && (
        <div
          className="modal-overlay"
          onClick={() => setViewingEntry(null)}
        >
          <div
            className="view-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="view-modal-header">
              <h2>Your Memory</h2>

              <button
                className="modal-close-button"
                onClick={() => setViewingEntry(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="view-modal-content">
              <img
                className="view-modal-artwork"
                src={viewingEntry.artwork || "https://placehold.co/120x120/F8F6F1/026884?text=No+Artwork"}
                alt={`${viewingEntry.album} artwork`}
              />

              <div className="view-modal-song">
                <h3>{viewingEntry.title}</h3>
                <p>
                  {viewingEntry.artist} · {viewingEntry.album}
                </p>
              </div>

              <div className="view-modal-meta">
                <span>
                  <CalendarDays size={15} />
                  {viewingEntry.date}
                </span>

                <span className="view-modal-mood">
                  {viewingEntry.mood}
                </span>
              </div>

              <div className="view-modal-reflection">
                <label>YOUR REFLECTION</label>
                <p>{viewingEntry.reflection}</p>
              </div>
            </div>

            <div className="view-modal-actions">
              <button
                className="cancel-button"
                onClick={() => setViewingEntry(null)}
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditingEntry(viewingEntry);
                  setViewingEntry(null);
                }}
              >
                <Pencil size={15} />
                Edit Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );

}

export default Journal;
