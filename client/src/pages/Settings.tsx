import { useState, useEffect } from "react";
import { UserRound, Save, Palette, Sun, Moon, Download,Database, Info, CheckCircle } from "lucide-react";
import type { JournalEntry } from "../types/JournalEntry";
import type { Collection } from "../types/Collection";
import { useAuth } from "../context/AuthContext";

type UserProfile = {
  displayName: string;
  bio: string;
};

type SettingsProps = {
  entries: JournalEntry[];
  collections: Collection[];
  theme: string;
  setTheme: (theme: string) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
};

function Settings({ entries, collections, theme, setTheme, profile, setProfile, }: SettingsProps) {
  useEffect(() => {
    localStorage.setItem("playback-pages-theme", theme);
  }, [theme]);

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [bio, setBio] = useState(profile.bio);
  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const { user } = useAuth();

  const handleSaveProfile = () => {
    const updatedProfile = { displayName, bio };

    setProfile(updatedProfile);

    if (user) {
      localStorage.setItem(
        `playback-pages-profile-${user.id}`,
        JSON.stringify(updatedProfile)
      );
    }

    setShowSaveMessage(true);

    setTimeout(() => {
      setShowSaveMessage(false);
    }, 3000);
  };

  const handleExportData = () => {
  const backupData = {
    exportedAt: new Date().toISOString(),
    profile: JSON.parse(
      localStorage.getItem("playback-pages-profile") || "{}"
    ),
    entries,
    collections,
  };

  const jsonString = JSON.stringify(backupData, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "playback-pages-backup.json";

  link.click();

  URL.revokeObjectURL(url);
};

  return (
    <main className="settings-page">
      {showSaveMessage && (
        <div className="settings-save-notification">
          <CheckCircle size={18} />
          <span>Profile updated successfully!</span>
        </div>
      )}
      <header className="page-header">
        <div>
          <h2>Settings</h2>
        </div>
      </header>

      <section className="settings-content">
        <div className="settings-section-heading">
          <div className="settings-card-header">
        <h3>
            <UserRound size={20} />
            Personal Information
        </h3>
        <p>Customize how you appear in your journal.</p>
        </div>
        </div>

        <div className="settings-card">
  

          <div className="settings-form">
            <div className="settings-field">
              <label htmlFor="displayName">Display Name</label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write a little something about yourself"
                rows={3}
              />
            </div>

            <button
              className="settings-save-button"
              onClick={handleSaveProfile}
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>
      </section>

      <div className="settings-section-heading">
        <div className="settings-card-header">
        <h3>
            <Palette size={20} />
            Theme Preferences
        </h3>
        <p>Choose how Playback Pages looks on your screen.</p>
        </div>
</div>

<div className="settings-card">

  <div className="theme-options">
    <button
      className={`theme-option ${theme === "light" ? "active" : ""}`}
      onClick={() => setTheme("light")}
    >
      <Sun size={20} />
      <span>Light Mode</span>
      {theme === "light" && <span className="theme-check">✓</span>}
    </button>

    <button
      className={`theme-option ${theme === "dark" ? "active" : ""}`}
      onClick={() => setTheme("dark")}
    >
      <Moon size={20} />
      <span>Dark Mode</span>
      {theme === "dark" && <span className="theme-check">✓</span>}
    </button>
  </div>
</div>

<div className="settings-section-heading">
  <div className="settings-card-header">
        <h3>
            <Database size={20} />
            Your Journal Data
        </h3>
        <p>Download a backup of your journal entries and collections.</p>
        </div>
</div>

<div className="settings-card">


  <div className="data-management-info">
    <div>
      <span>Journal Entries</span>
      <strong>{entries.length}</strong>
    </div>

    <div>
      <span>Collections</span>
      <strong>{collections.length}</strong>
    </div>
  </div>

  <button
    className="settings-save-button"
    onClick={handleExportData}
  >
    <Download size={16} />
    Export My Data
  </button>
</div>

<div className="settings-section-heading">
  <div className="settings-card-header">
    <h3>
      <Info size={20} />
      About Playback Pages
    </h3>
  </div>
</div>

<div className="settings-card">
  <div className="about-content">
    <h4>PLAYBACK PAGES</h4>
    <p>
      A personal music journaling application where every song
      has a story worth remembering. Document your memories,
      organize your musical discoveries, and explore the
      soundtrack of your life.
    </p>

    <span>Made with love and music. ♪</span>
  </div>
</div>
    </main>
  );
}

export default Settings;