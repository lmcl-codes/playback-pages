import { useState } from "react";
import { Plus, Library, X, Trash2, Pencil } from "lucide-react";
import type { Dispatch, SetStateAction, FormEvent } from "react";
import type { Collection } from "../types/Collection";
import type { JournalEntry } from "../types/JournalEntry";
import { createCollection, updateCollection, deleteCollection } from "../api/collectionApi";


type CollectionsProps = {
  collections: Collection[];
  setCollections: Dispatch<SetStateAction<Collection[]>>;
  entries: JournalEntry[];
  setEntries: Dispatch<SetStateAction<JournalEntry[]>>;
  isDataLoading: boolean;
};

function Collections({ collections, setCollections, entries, setEntries, isDataLoading }: CollectionsProps) {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingCollection, setEditingCollection] =
  useState<Collection | null>(null);
  
  const handleSaveCollection = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingCollection) {
      try {
        const updatedCollection = await updateCollection(
          editingCollection.id,
          {
            name: name.trim(),
            description: description.trim() || null,
          }
        );

        setCollections((prevCollections) =>
          prevCollections.map((collection) =>
            collection.id === updatedCollection.id
              ? updatedCollection
              : collection
          )
        );
      } catch (error) {
        console.error("Failed to update collection:", error);

        alert(
          error instanceof Error
            ? error.message
            : "Failed to update collection."
        );

        return;
      }
    } else {
      try {
        const newCollection = await createCollection({
          name: name.trim(),
          description: description.trim() || null,
        });

        setCollections((prevCollections) => [
          newCollection,
          ...prevCollections,
        ]);
      } catch (error) {
        console.error("Failed to create collection:", error);

        alert(
          error instanceof Error
            ? error.message
            : "Failed to create collection."
        );

        return;
      }
    }

    setName("");
    setDescription("");
    setEditingCollection(null);
    setShowModal(false);
    };

  return (
    <main className="collections-page">
      <header className="page-header">
        <div>
          <h2>My Collections</h2>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} />
          Create Collection
        </button>
      </header>

      {isDataLoading ? (
        <section className="collections-empty">
          <p>Loading your collections...</p>
        </section>
      ) : collections.length === 0 ? (
        <section className="collections-empty">
          <Library size={36} />
          <h3>Your collections start here.</h3>
          <p>
            Create your first collection to organize songs
            by memories, moods, artists, or moments.
          </p>
        </section>
      ) : (
        <section className="collections-grid">
          {collections.map((collection) => (
            <article className="collection-card" key={collection.id}>
                {(() => {
                    const collectionEntries = entries.filter((entry) =>
                      entry.collections?.some(
                        (entryCollection) => entryCollection.id === collection.id
                      )
                    );

                    return (
                        <div className="collection-cover">
                        {collectionEntries.length > 0 ? (
                            <img
                            src={
                              collectionEntries[0].artwork ||
                              "https://placehold.co/120x120/F8F6F1/026884?text=No+Artwork"
                            }
                            alt={`${collection.name} cover`}
                            />
                        ) : (
                            <Library size={36} />
                        )}
                        </div>
                    );
                    })()}
                <div className="collection-card-header">
                    <h3>{collection.name}</h3>

                    <div className="collection-card-actions">
                        <button
                        type="button"
                        className="edit-collection"
                        title="Edit collection"
                        onClick={() => {
                            setEditingCollection(collection);
                            setName(collection.name);
                            setDescription(collection.description || "");
                            setShowModal(true);
                        }}
                        >
                        <Pencil size={16} />
                        </button>

                        <button
                        type="button"
                        className="delete-collection"
                        title="Delete collection"
                        onClick={ async () => {
                            const confirmed = window.confirm(
                            `Are you sure you want to delete "${collection.name}"?`
                            );

                            if (confirmed) {
                              try {
                                await deleteCollection(collection.id);

                                setCollections((prevCollections) =>
                                  prevCollections.filter((item) => item.id !== collection.id)
                                );

                                setEntries((prevEntries) =>
                                  prevEntries.map((entry) => ({
                                    ...entry,
                                    collections: entry.collections?.filter(
                                      (item) => item.id !== collection.id
                                    ),
                                  }))
                                );
                              } catch (error) {
                                console.error("Failed to delete collection:", error);

                                alert(
                                  error instanceof Error
                                    ? error.message
                                    : "Failed to delete collection."
                                );
                              }
                            }
                        }}
                        >
                        <Trash2 size={16} />
                        </button>
                    </div>
                    </div>

                <p>{collection.description || "No description added."}</p>
                <div className="collection-entries">
                    {(() => {
                        const collectionEntries = entries.filter((entry) =>
                          entry.collections?.some(
                            (entryCollection) => entryCollection.id === collection.id
                          )
                        );

                        return (
                        <>
                            <p className="collection-entry-count">
                            {collectionEntries.length}{" "}
                            {collectionEntries.length === 1 ? "song" : "songs"}
                            </p>

                            {collectionEntries.length > 0 ? (
                            <div className="collection-song-list">
                                {collectionEntries.map((entry) => (
                                <div className="collection-song" key={entry.id}>
                                    <img
                                        src={
                                          entry.artwork ||
                                          "https://placehold.co/120x120/F8F6F1/026884?text=No+Artwork"
                                        }
                                        alt={`${entry.album} artwork`}
                                    />

                                    <div className="collection-song-info">
                                        <h4>{entry.title}</h4>
                                        <p>{entry.artist}</p>
                                    </div>

                                    <button
                                        type="button"
                                        className="remove-collection-song"
                                        title="Remove from collection"
                                        onClick={async () => {
                                          const confirmed = window.confirm(
                                            `Remove "${entry.title}" from "${collection.name}"?`
                                          );

                                          if (confirmed) {
                                            try {
                                              const remainingEntryIds = entries
                                                .filter(
                                                  (item) =>
                                                    item.id !== entry.id &&
                                                    item.collections?.some(
                                                      (itemCollection) => itemCollection.id === collection.id
                                                    )
                                                )
                                                .map((item) => item.id);

                                              const updatedCollection = await updateCollection(
                                                collection.id,
                                                {
                                                  entryIds: remainingEntryIds,
                                                }
                                              );

                                              setCollections((prevCollections) =>
                                                prevCollections.map((item) =>
                                                  item.id === updatedCollection.id
                                                    ? updatedCollection
                                                    : item
                                                )
                                              );

                                              setEntries((prevEntries) =>
                                                prevEntries.map((item) =>
                                                  item.id === entry.id
                                                    ? {
                                                        ...item,
                                                        collections: item.collections?.filter(
                                                          (itemCollection) => itemCollection.id !== collection.id
                                                        ),
                                                        collectionIds: item.collectionIds?.filter(
                                                          (id) => id !== collection.id
                                                        ),
                                                      }
                                                    : item
                                                )
                                              );
                                            } catch (error) {
                                              console.error("Failed to remove song from collection:", error);

                                              alert(
                                                error instanceof Error
                                                  ? error.message
                                                  : "Failed to remove song from collection."
                                              );
                                            }
                                          }
                                        }}
                                    >
                                        <X size={16} />
                                    </button>
                                    </div>
                                ))}
                            </div>
                            ) : (
                            <p className="collection-no-songs">
                                No songs added to this collection yet.
                            </p>
                            )}
                        </>
                        );
                    })()}
                    </div>
                </article>
          ))}
        </section>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="collection-modal">
            <div className="modal-header">
              <div>
                <h3>{editingCollection ? "Edit Collection" : "Create a Collection"}</h3>
                <p>Give your collection a name and a little description.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => {
                setShowModal(false);
                setEditingCollection(null);
                setName("");
                setDescription("");
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveCollection}>
              <label htmlFor="collection-name">Collection Name</label>
              <input
                id="collection-name"
                type="text"
                placeholder="e.g. Songs for the Summer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label htmlFor="collection-description">Description</label>
              <textarea
                id="collection-description"
                placeholder="What's this collection about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingCollection(null);
                    setName("");
                    setDescription("");
                    }}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingCollection ? "Save Changes" : "Create Collection"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Collections;