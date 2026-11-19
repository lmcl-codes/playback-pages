
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Journal from "./pages/Journal";
import Dashboard from "./pages/Dashboard";
import NewEntry from "./pages/NewEntry";
import PlaceholderPage from "./pages/PlaceholderPage";
import { useState } from "react";
import type { JournalEntry } from "./types/JournalEntry";
import "./styles/layout.css";
import "./styles/entry.css";
import "./styles/journal.css";

function App() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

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
            <Route path="/" element={<Dashboard />} />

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
              element={<NewEntry setEntries={setEntries} />}
            />

            <Route
              path="/collections"
              element={
                <PlaceholderPage
                  title="My Collections"
                  description="Organize your memories into collections that mean something to you."
                />
              }
            />

            <Route
              path="/insights"
              element={
                <PlaceholderPage
                  title="My Insights"
                  description="Discover the moods, artists, and memories that make up your musical story."
                />
              }
            />

            <Route
              path="/settings"
              element={
                <PlaceholderPage
                  title="Settings"
                  description="Manage your account and personalize your music journal."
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
