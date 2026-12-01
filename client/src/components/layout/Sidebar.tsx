import { useState } from "react";
import {
  House,
  BookOpen,
  Library,
  ChartNoAxesColumnIncreasing,
  Settings,
  Menu,
  X,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navigationItems = [
  { label: "Dashboard", icon: House, path: "/" },
  { label: "My Journal", icon: BookOpen, path: "/journal" },
  { label: "Collections", icon: Library, path: "/collections" },
  { label: "My Insights", icon: ChartNoAxesColumnIncreasing, path: "/insights" },
];

function Sidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <aside className={`sidebar ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="mobile-sidebar-header">
        <div className="sidebar-brand">
          <h1>PLAYBACK PAGES</h1>
          <p>Your soundtrack, one page at a time.</p>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="sidebar-brand desktop-sidebar-brand">
        <h1>PLAYBACK PAGES</h1>
        <p>Your soundtrack, one page at a time.</p>
      </div>

      <div className="sidebar-menu">
        <nav className="sidebar-nav">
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
                onClick={closeMenu}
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
            onClick={closeMenu}
          >
            <Settings size={19} strokeWidth={1.8} />
            <span>Settings</span>
          </NavLink>

          <button
            type="button"
            className="nav-link logout-link"
            onClick={handleLogout}
          >
            <LogOut size={19} strokeWidth={1.8} />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
