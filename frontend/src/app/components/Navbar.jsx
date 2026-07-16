import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { isLoggedIn, admin, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          🐍 Snake<span>ID</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Beranda</NavLink>
          <NavLink to="/identifikasi" className={({ isActive }) => (isActive ? "active" : "")}>Identifikasi</NavLink>
          <NavLink to="/daftar-ular" className={({ isActive }) => (isActive ? "active" : "")}>Ensiklopedia</NavLink>
          
          {isLoggedIn ? (
            <div className="admin-menu">
              <Link to="/admin" className="nav-dashboard-link">Dashboard</Link>
              <span className="admin-name">👤 {admin?.nama_lengkap}</span>
              <button onClick={logout} className="btn-logout">Logout</button>
            </div>
          ) : (
            <Link to="/admin/login" className="admin-link">🔐 Admin</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
