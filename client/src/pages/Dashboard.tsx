import StatsCards from "../components/layout/StatsCards";
import RecentEntries from "../components/layout/RecentEntries";
import { useNavigate } from "react-router-dom";
import type { JournalEntry } from "../types/JournalEntry";
import type { Collection } from "../types/Collection";

type UserProfile = {
  displayName: string;
  bio: string;
};

type DashboardProps = {
  entries: JournalEntry[];
  collections: Collection[];
  isDataLoading: boolean;
  profile: UserProfile;
};

function Dashboard({ entries, collections, isDataLoading, profile }: DashboardProps) {
  const navigate = useNavigate();
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? "Good morning!"
      : currentHour < 18
        ? "Good afternoon!"
        : "Good evening!";

  return (
    <main className="dashboard">
      <header className="page-header">
        <div>
          <h2>
            {greeting.replace("!", `, ${profile.displayName || "Music Lover"}!`)}
          </h2>
          <p className="dashboard-bio">{profile.bio}</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/journal/new")}
        >
          + Write a new entry
        </button>
      </header>

      <section className="welcome-section">
        {isDataLoading ? (
          <p>Loading your journal...</p>
        ) : entries.length === 0 ? (
          <>
            <h3>Your story starts here</h3>
            <p>
              Every meaningful song deserves a page.<br></br>
              Start documenting the music behind your memories.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("/journal/new")}
            >
              Write your first entry
            </button>
          </>
        ) : (
          <>
            <h3>Your life, in songs.</h3>
            <p>
              Keep track of the music that reminds you of people,
              places, feelings, and everything in between.
            </p>
          </>
        )}
      </section>

      <StatsCards entries={entries} collections={collections}/>

      <RecentEntries entries={entries} />
    </main>
  );
}

export default Dashboard;