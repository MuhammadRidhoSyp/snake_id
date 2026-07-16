import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({ total_ular: 0, total_ciri: 0, total_rules: 0 });
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    api.getStatistik(token)
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [token]);

  if (loading) return <div className="container center-msg"><div className="spinner"></div><p>Memuat statistik...</p></div>;

  return (
    <div className="dashboard-page container">
      <header className="admin-header">
        <h1>Dashboard Admin</h1>
        <p>Kelola data sistem pakar identifikasi ular</p>
      </header>

      <div className="stats-grid">
        <Link to="/admin/ular" className="stat-card">
          <div className="stat-icon">🐍</div>
          <div className="stat-info">
            <h3>{stats.total_ular}</h3>
            <p>Total Ular</p>
          </div>
        </Link>
        
        <Link to="/admin/ciri" className="stat-card">
          <div className="stat-icon">🧬</div>
          <div className="stat-info">
            <h3>{stats.total_ciri}</h3>
            <p>Total Ciri Fisik</p>
          </div>
        </Link>

        <Link to="/admin/rule" className="stat-card">
          <div className="stat-icon">🧠</div>
          <div className="stat-info">
            <h3>{stats.total_rules}</h3>
            <p>Aturan Pakar (Rule)</p>
          </div>
        </Link>
      </div>

      <div className="admin-menu-grid">
        <Link to="/admin/ular" className="menu-btn">
          <h4>Kelola Data Ular</h4>
          <p>Tambah, ubah, atau hapus data jenis ular beserta habitat dan ciri khasnya.</p>
        </Link>
        <Link to="/admin/ciri" className="menu-btn">
          <h4>Kelola Ciri Fisik</h4>
          <p>Kelola daftar ciri morfologi ular yang akan dipilih oleh pengguna.</p>
        </Link>
        <Link to="/admin/rule" className="menu-btn">
          <h4>Basis Pengetahuan (Rules)</h4>
          <p>Atur nilai bobot CF Pakar yang menghubungkan ciri fisik dengan jenis ular.</p>
        </Link>
      </div>
    </div>
  );
}
