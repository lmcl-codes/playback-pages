import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Journal from "./pages/Journal";
import Dashboard from "./pages/Dashboard";
import NewEntry from "./pages/NewEntry";
import PlaceholderPage from "./pages/PlaceholderPage";
import Collections from "./pages/Collections";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";

import type { JournalEntry } from "./types/JournalEntry";
import type { Collection } from "./types/Collection";

import { getEntries } from "./api/entryApi";
import { getCollections } from "./api/collectionApi";
import { useAuth } from "./context/AuthContext";
import { getProfile } from "./api/profileApi";

import ScrollToTop from "./components/layout/ScrollToTop";

import "./styles/layout.css";
import "./styles/entry.css";
import "./styles/journal.css";

type UserProfile = {
  displayName: string;
  bio: string;
};

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Checking your session...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const { isAuthenticated, isLoading, user } = useAuth();

  const [theme, setTheme] = useState(
    () => localStorage.getItem("playback-pages-theme") || "light"
  );

  const defaultProfile: UserProfile = {
    displayName: "Music Lover",
    bio: "Collecting memories, one song at a time.",
  };

  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setProfile(defaultProfile);
      return;
    }

    let isActive = true;

    const loadProfile = async () => {
      try {
        const profileData = await getProfile();

        if (isActive) {
          setProfile({
            displayName:
              profileData.displayName ?? defaultProfile.displayName,
            bio: profileData.bio ?? defaultProfile.bio,
          });
        }
      } catch (error) {
        console.error("Failed to load profile:", error);

        if (isActive) {
          setProfile(defaultProfile);
        }
      }
    };

    loadProfile();

    return () => {
      isActive = false;
    };
  }, [isAuthenticated, user?.id]);

  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("playback-pages-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!isAuthenticated) {
      setEntries([]);
      setCollections([]);
      setIsDataLoading(false);
      return;
    }

    const loadData = async () => {
      setIsDataLoading(true);

      try {
        const [entriesData, collectionsData] = await Promise.all([
          getEntries(),
          getCollections(),
        ]);

        setEntries(entriesData);
        setCollections(collectionsData);
      } catch (error) {
        console.error("Failed to load application data:", error);
      } finally {
        setIsDataLoading(false);
      }
    };

    loadData();
  }, [isAuthenticated]);

  const handleDeleteEntry = (id: string) => {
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
    <ScrollToTop/>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/"
          element={
            isLoading ? (
              <div>Checking your session...</div>
            ) : isAuthenticated ? (
              <div className="app-layout">
                <Sidebar />

                <div className="main-content">
                  <Dashboard
                    entries={entries}
                    collections={collections}
                    isDataLoading={isDataLoading}
                    profile={profile}
                  />
                </div>
              </div>
            ) : (
              <Login />
            )
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route
            path="*"
            element={
              <div className="app-layout">
                <Sidebar />

                <div className="main-content">
                  <Routes>
                    <Route
                      path="/journal"
                      element={
                        <Journal
                          entries={entries}
                          collections={collections}
                          onDeleteEntry={handleDeleteEntry}
                          onUpdateEntry={handleUpdateEntry}
                          isDataLoading={isDataLoading}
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
                          isDataLoading={isDataLoading}
                        />
                      }
                    />

                    <Route
                      path="/insights"
                      element={
                        <Insights
                          entries={entries}
                          collections={collections}
                          isDataLoading={isDataLoading}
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
                          profile={profile}
                          setProfile={setProfile}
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
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
