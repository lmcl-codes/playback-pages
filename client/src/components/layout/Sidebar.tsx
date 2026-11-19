
import {
  House,
  BookOpen,
  Library,
  ChartNoAxesColumnIncreasing,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigationItems = [
  { label: "Dashboard", icon: House, path: "/" },
  { label: "My Journal", icon: BookOpen, path: "/journal" },
  { label: "Collections", icon: Library, path: "/collections" },
  { label: "My Insights", icon: ChartNoAxesColumnIncreasing, path: "/insights" },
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
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              key={item.label}
              end={item.path === "/"}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
        >
          <Settings size={19} strokeWidth={1.8} />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;