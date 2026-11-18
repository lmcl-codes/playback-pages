
import {
  House,
  BookOpen,
  Library,
  ChartNoAxesColumnIncreasing,
  Settings,
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", icon: House },
  { label: "My Journal", icon: BookOpen },
  { label: "Collections", icon: Library },
  { label: "My Insights", icon: ChartNoAxesColumnIncreasing },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>PLAYBACK PAGES</h1>
        <p>Your soundtrack, one page at a time.</p>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-heading">MENU</span>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              className={`nav-link ${
                item.label === "Dashboard" ? "active" : ""
              }`}
              key={item.label}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <a href="#" className="nav-link">
          <Settings size={19} strokeWidth={1.8} />
          <span>Settings</span>
        </a>

        <div className="sidebar-note">
          <span>♪</span>
          <p>A little space for the songs and moments worth keeping.</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
