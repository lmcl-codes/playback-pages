
import StatsCards from "../components/layout/StatsCards";
import RecentEntries from "../components/layout/RecentEntries";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  return (
    <main className="dashboard">
      <header className="page-header">
        <div>
          <h2>Good evening!</h2>
          <p>Every song has a story. Let's keep yours.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/journal/new")}
        >
          + Write a new entry
        </button>
      </header>

      <section className="welcome-section">
        <h3>Your life, in songs.</h3>
        <p>
          Keep track of the music that reminds you of people,
          places, feelings, and everything in between.
        </p>
      </section>

      <StatsCards />

      <RecentEntries />
    </main>
  );
}

export default Dashboard;
