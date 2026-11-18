
import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Dashboard from "./pages/Dashboard";
import NewEntry from "./pages/NewEntry";
import "./styles/layout.css";
import "./styles/entry.css";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        {currentPage === "dashboard" ? (
          <div>
            <Dashboard />
            <button
              className="primary-button"
              onClick={() => setCurrentPage("new-entry")}
            >
              + Write a new entry
            </button>
          </div>
        ) : (
          <NewEntry />
        )}
      </div>
    </div>
  );
}

export default App;
