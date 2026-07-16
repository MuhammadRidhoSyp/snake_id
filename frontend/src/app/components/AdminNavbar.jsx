import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-nav-container">
        <Link to="/admin" className="admin-logo">
          <span className="icon">🛡️</span>
          <span>Snake ID Admin</span>
        </Link>
        <div className="admin-nav-links">
          <Link to="/admin" className={`admin-nav-link ${isActive("/admin")}`}>
            Dashboard
          </Link>
          <Link to="/admin/ular" className={`admin-nav-link ${isActive("/admin/ular")}`}>
            Ular
          </Link>
          <Link to="/admin/ciri" className={`admin-nav-link ${isActive("/admin/ciri")}`}>
            Ciri
          </Link>
          <Link to="/admin/rule" className={`admin-nav-link ${isActive("/admin/rule")}`}>
            Rules
          </Link>
        </div>
        <div className="admin-nav-actions">
          <div className="admin-user-info">
            <span className="admin-badge">Admin</span>
            <span className="admin-name">{user?.admin_nama || "Administrator"}</span>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
