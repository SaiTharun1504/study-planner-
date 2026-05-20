import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Sidebar = () => {
  const { auth } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (!auth) return null;

  return (
    <aside className="sidebar animate-slideInLeft">
      <div className="sidebar-section">
        <span className="sidebar-label">Dashboard</span>
        <Link
          to="/dashboard"
          className={`sidebar-link ${isActive('/dashboard') ? 'active' : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z" />
          </svg>
          <span>Dashboard</span>
        </Link>

        <Link
          to="/tasks"
          className={`sidebar-link ${isActive('/tasks') ? 'active' : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 11l3 3L22 4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Tasks</span>
        </Link>

        <Link
          to="/profile"
          className={`sidebar-link ${isActive('/profile') ? 'active' : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          </svg>
          <span>Profile</span>
        </Link>
      </div>

      <div className="sidebar-section sidebar-footer">
        <span className="sidebar-label">Resources</span>
        <Link
          to="/about"
          className={`sidebar-link ${isActive('/about') ? 'active' : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <span>About</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
