import { useState, useEffect } from "react";
import { ArrowLeft, Search, Music2, CalendarDays } from "lucide-react";
import type { SpotifyTrack } from "../api/spotifyApi";
import { searchSpotify } from "../api/spotifyApi";
import type { Dispatch, SetStateAction } from "react";
import type { JournalEntry } from "../types/JournalEntry";
import { useNavigate } from "react-router-dom";
import type { Collection } from "../types/Collection";
import { createEntry } from "../api/entryApi";
import { Link } from "react-router-dom";

const moods = [
  "Happy",
  "Nostalgic",
  "Melancholic",
  "Calm",
  "Inspired",
  "In love",
  "Motivated",
  "Other",
];

type NewEntryProps = {
  setEntries: Dispatch<SetStateAction<JournalEntry[]>>;
  collections: Collection[];
};

function NewEntry({ setEntries, collections }: NewEntryProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedSong, setSelectedSong] = useState<SpotifyTrack | null>(null);
  const [searchResults, setSearchResults] = useState<SpotifyTrack[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [reflection, setReflection] = useState("");
  const [mood, setMood] = useState("");
  const [memoryDate, setMemoryDate] = useState("");
  const [errors, setErrors] = useState({
    song: "",
    reflection: "",
    mood: "",
    date: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);

  useEffect(() => {
  if (!search.trim()) {
    setSearchResults([]);
    setIsSearching(false);
    setSearchError("");
    return;
  }

  const debounceTimer = setTimeout(async () => {
    setIsSearching(true);
    setSearchError("");

    try {
      const tracks = await searchSpotify(search.trim());
      setSearchResults(tracks);
    } catch (error) {
      console.error("Spotify search failed:", error);

      setSearchError(
        error instanceof Error
          ? error.message
          : "Unable to search Spotify."
      );
    } finally {
      setIsSearching(false);
    }
  }, 500);

  return () => clearTimeout(debounceTimer);
}, [search]);

  const handleSave = async () => {
    if (isSaving) return;
    const newErrors = {
      song: selectedSong ? "" : "Please select a song.",
      reflection: reflection.trim()
        ? ""
        : "Please write your reflection.",
      mood: mood ? "" : "Please select a mood.",
      date: memoryDate ? "" : "Please select a memory date.",
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some((error) => error !== "")) {
      return;
    }

    setIsSaving(true);

    try {
      const newEntry = await createEntry({
        title: selectedSong!.name,
        artist: selectedSong!.artists.map((artist) => artist.name).join(", "),
        album: selectedSong!.album.name,
        artwork: selectedSong!.album.images[0]?.url || null,
        mood,
        date: memoryDate,
        reflection: reflection.trim(),
        collectionIds: selectedCollections,
      });

      setEntries((prevEntries) => [newEntry, ...prevEntries]);

      navigate("/journal", {
        state: { success: true },
      });
    } catch (error) {
      console.error("Failed to save journal entry:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to save your journal entry."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="new-entry-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <header className="new-entry-header">
        <h2>Write a new entry</h2>
        <p>Some songs deserve a place in your memories.</p>
      </header>

      <div className="entry-form">
        <section className="form-section">
          <label className="form-label">01 / FIND YOUR SONG</label>
          <p className="form-description">
            Which song are we remembering today?
          </p>

          {selectedSong ? (
            
          <div className="selected-song">
            <img
              src={
                selectedSong.album.images[0]?.url ||
                "https://placehold.co/120x120/026884/FFFFFF?text=No+Artwork"
              }
              alt={`${selectedSong.name} album artwork`}
            />

            <div>
              <h4>{selectedSong.name}</h4>
              <p>
                {selectedSong.artists.map((artist) => artist.name).join(", ")}
                {" · "}
                {selectedSong.album.name}
              </p>
            </div>

            <button
              type="button"
              className="change-song"
              onClick={() => {
                setSelectedSong(null);
                setSearch("");
                setSearchResults([]);
                setSearchError("");
                setErrors((prev) => ({ ...prev, song: "" }));
              }}
            >
              Change
            </button>
          </div>

          ) : (
            <>
              <div className="song-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search for a song or artist..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {search.trim() && (
                <div className="song-results">
                  {isSearching ? (
                    <p className="no-results">Searching Spotify...</p>
                  ) : searchError ? (
                    <p className="no-results">{searchError}</p>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((song) => (
                      <button
                        type="button"
                        className="song-result"
                        key={song.id}
                        onClick={() => {
                          setSelectedSong(song);
                          setSearch("");
                          setSearchResults([]);
                          setErrors((prev) => ({ ...prev, song: "" }));
                        }}
                      >
                        <img
                          src={
                            song.album.images[0]?.url ||
                            "https://placehold.co/120x120/026884/FFFFFF?text=No+Artwork"
                          }
                          alt={`${song.name} album artwork`}
                        />
                        <span>
                          <strong>{song.name}</strong>
                          <small>
                            {song.artists.map((artist) => artist.name).join(", ")}
                            {" · "}
                            {song.album.name}
                          </small>
                        </span>
                        <Music2 size={17} />
                      </button>
                    ))
                  ) : (
                    <p className="no-results">No matching songs found.</p>
                  )}
                </div>
              )}

            </>
          )}
          {errors.song && <p className="field-error">{errors.song}</p>}
        </section>

        <section className="form-section">
          <label className="form-label" htmlFor="reflection">
            02 / YOUR STORY
          </label>
          <p className="form-description">
            What does this song mean to you?
          </p>

          <textarea
            id="reflection"
            placeholder="Write about the memory, the person, the feeling, or the moment this song brings back..."
            value={reflection}
            onChange={(e) => {
              setReflection(e.target.value);

              if (e.target.value.trim()) {
                setErrors((prev) => ({ ...prev, reflection: "" }));
              }
            }}
            rows={6}
          />
          {errors.reflection && (
            <p className="field-error">{errors.reflection}</p>
          )}

          <span className="character-count">
            {reflection.length} characters
          </span>
        </section>

        <section className="form-section">
          <label className="form-label">03 / THE FEELING</label>
          <p className="form-description">
            What mood does this song remind you of?
          </p>

          <div className="mood-options">
            {moods.map((item) => (
              <button
                type="button"
                key={item}
                className={`mood-option ${mood === item ? "selected" : ""}`}
                onClick={() => {
                  setMood(item);
                  setErrors((prev) => ({ ...prev, mood: "" }));
                }}
              >
                {item}
              </button>
            ))}
          </div>
          {errors.mood && <p className="field-error">{errors.mood}</p>}
        </section>

        <section className="form-section">
          <label className="form-label" htmlFor="memory-date">
            04 / WHEN WAS IT?
          </label>
          <p className="form-description">
            When did this memory happen?
          </p>

          <div className="date-input">
            <CalendarDays size={18} />
            <input
              id="memory-date"
              type="date"
              value={memoryDate}
              onChange={(e) => {
                setMemoryDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: "" }));
              }}
            />
          </div>
          {errors.date && <p className="field-error">{errors.date}</p>}
        </section>

        <section className="form-section">
          <label className="form-label">
            05 / ADD TO COLLECTIONS
          </label>
          <p className="form-description">
            Organize this song into one or more collections.
          </p>

          {collections.length > 0 ? (
            <div className="collection-options">
              {collections.map((collection) => (
                <label key={collection.id} className="collection-option">
                  <input
                    type="checkbox"
                    checked={selectedCollections.includes(collection.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedCollections((prev) => [
                          ...prev,
                          collection.id,
                        ]);
                      } else {
                        setSelectedCollections((prev) =>
                          prev.filter((id) => id !== collection.id)
                        );
                      }
                    }}
                  />

                  <span>{collection.name}</span>
                </label>
              ))}
            </div>
          ) : (
            <p className="collection-hint">
              You haven't created any collections yet.
            </p>
          )}
        </section>

        <div className="form-actions">
          <button
            type="button"
            className="save-entry-button"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save this memory"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default NewEntry;
