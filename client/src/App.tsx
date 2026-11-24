
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Journal from "./pages/Journal";
import Dashboard from "./pages/Dashboard";
import NewEntry from "./pages/NewEntry";
import PlaceholderPage from "./pages/PlaceholderPage";
import { useEffect, useState } from "react";
import type { JournalEntry } from "./types/JournalEntry";
import "./styles/layout.css";
import "./styles/entry.css";
import "./styles/journal.css";
import type { Collection } from "./types/Collection";
import Collections from "./pages/Collections";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";


function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("playback-pages-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const savedEntries = localStorage.getItem("playback-pages-entries");

      return savedEntries ? JSON.parse(savedEntries) : [];
    } catch (error) {
      console.error("Failed to load journal entries:", error);
      return [];
    }
  });

  const [collections, setCollections] = useState<Collection[]>(() => {
    try {
      const savedCollections = localStorage.getItem("playback-pages-collections");
      return savedCollections ? JSON.parse(savedCollections) : [];
    } catch (error) {
      console.error("Failed to load collections:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "playback-pages-collections",
      JSON.stringify(collections)
    );
  }, [collections]);

  useEffect(() => {
    localStorage.setItem(
      "playback-pages-entries",
      JSON.stringify(entries)
    );
  }, [entries]);

  const handleDeleteEntry = (id: number) => {
    setEntries((prevEntries) =>
      prevEntries.filter((entry) => entry.id !== id)
    );
  };

  const handleUpdateEntry = (updatedEntry: JournalEntry) => {
    setEntries((prevEntries) =>
      prevEntries.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry
      )
    );
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Dashboard entries={entries} collections={collections} />}
            />

            <Route
              path="/journal"
              element={
                <Journal
                  entries={entries}
                  onDeleteEntry={handleDeleteEntry}
                  onUpdateEntry={handleUpdateEntry}
                />
              }
            />

            <Route
              path="/journal/new"
              element={
                <NewEntry
                  setEntries={setEntries}
                  collections={collections}
                />
              }
            />

            <Route
              path="/collections"
              element={
                <Collections
                  collections={collections}
                  setCollections={setCollections}
                  entries={entries}
                  setEntries={setEntries}
                />
              }
            />

            <Route
              path="/insights"
              element={
                <Insights
                  entries={entries}
                  collections={collections}
                />
              }
            />

            <Route
            path="/settings"
            element={
              <Settings
                entries={entries}
                collections={collections}
                theme={theme}
                setTheme={setTheme}
              />
            }
          />

            <Route
              path="*"
              element={
                <PlaceholderPage
                  title="Page not found"
                  description="Looks like this page hasn't been written yet."
                />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
