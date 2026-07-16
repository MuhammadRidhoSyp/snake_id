import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import "./Manajemen.css";

export default function ManajemenRule() {
  const [rules, setRules] = useState([]);
  const [ularList, setUlarList] = useState([]);
  const [ciriList, setCiriList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ular_kode: "", ciri_kode: "", cf_pakar: 0.8 });
  const [editId, setEditId] = useState(null);
  
  const { token } = useAuth();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [r, u, c] = await Promise.all([
        api.adminGetRules(token),
        api.adminGetUlar(token),
        api.adminGetCiri(token)
      ]);
      setRules(r);
      setUlarList(u);
      setCiriList(c);
      if (u.length > 0 && c.length > 0 && !isEditing) {
        setFormData(prev => ({ ...prev, ular_kode: u[0].kode, ciri_kode: c[0].kode }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === "cf_pakar" ? parseFloat(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.adminUpdateRule(token, editId, formData);
        alert("Basis pengetahuan berhasil diperbarui!");
      } else {
        await api.adminCreateRule(token, formData);
        alert("Basis pengetahuan berhasil ditambahkan!");
      }
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (rule) => {
    setFormData({ ular_kode: rule.ular_kode, ciri_kode: rule.ciri_kode, cf_pakar: rule.cf_pakar });
    setEditId(rule.id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Yakin ingin menghapus aturan ID ${id}?`)) return;
    try {
      await api.adminDeleteRule(token, id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleStatus = async (rule) => {
    try {
      await api.adminUpdateRule(token, rule.id, { ...rule, is_active: !rule.is_active });
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const resetForm = () => {
    setFormData({ ular_kode: ularList[0]?.kode || "", ciri_kode: ciriList[0]?.kode || "", cf_pakar: 0.8 });
    setIsEditing(false);
    setEditId(null);
    setIsModalOpen(false);
  };

  if (loading && rules.length === 0) return <div className="container center-msg">Memuat data...</div>;

  return (
    <div className="admin-page container">
      <div className="admin-page-header">
        <div>
          <h2>Basis Pengetahuan (Rules)</h2>
          <p className="breadcrumb">Admin / Basis Pengetahuan</p>
        </div>
        <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="btn-primary">
          + Tambah Aturan
        </button>
      </div>
      
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content admin-modal">
            <button className="close-btn" onClick={resetForm}>×</button>
            <h2>{isEditing ? "Edit Aturan" : "Tambah Aturan Baru"}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Pilih Ular (Konklusi)</label>
                <select name="ular_kode" value={formData.ular_kode} onChange={handleChange} required disabled={isEditing}>
                  {ularList.map(u => (
                    <option key={u.kode} value={u.kode}>{u.kode} - {u.nama_latin} ({u.nama_lokal})</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Pilih Ciri Fisik (Fakta/Premis)</label>
                <select name="ciri_kode" value={formData.ciri_kode} onChange={handleChange} required disabled={isEditing}>
                  {ciriList.map(c => (
                    <option key={c.kode} value={c.kode}>{c.kode} - {c.nama}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Bobot CF Pakar (-1.0 hingga 1.0)</label>
                <input type="number" step="0.01" min="-1" max="1" name="cf_pakar" value={formData.cf_pakar} onChange={handleChange} required />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={resetForm} className="btn-secondary">Batal</button>
                <button type="submit" className="btn-primary">{isEditing ? "Simpan Perubahan" : "Simpan Data"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        {error && <p className="error">{error}</p>}
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Ular (Target)</th>
              <th>Ciri (Premis)</th>
              <th>CF Pakar</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {rules.map(rule => {
              const u = ularList.find(x => x.kode === rule.ular_kode);
              const c = ciriList.find(x => x.kode === rule.ciri_kode);
              return (
                <tr key={rule.id}>
                  <td>{rule.id}</td>
                  <td>{u ? `${u.kode} - ${u.nama_lokal}` : rule.ular_kode}</td>
                  <td>{c ? `${c.kode} - ${c.nama}` : rule.ciri_kode}</td>
                  <td><strong>{rule.cf_pakar.toFixed(2)}</strong></td>
                  <td>
                    <span className={`badge ${rule.is_active ? 'badge-success' : 'badge-danger'}`}>
                      {rule.is_active ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="action-cell">
                    <button onClick={() => handleEdit(rule)} className="btn-sm btn-secondary">Edit</button>
                    <button 
                      className={`btn-sm ${rule.is_active ? 'btn-warning' : 'btn-success-outline'}`}
                      onClick={() => handleToggleStatus(rule)}
                    >
                      {rule.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                    <button onClick={() => handleDelete(rule.id)} className="btn-sm btn-danger">Hapus</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
