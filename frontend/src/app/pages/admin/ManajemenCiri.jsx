import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import "./Manajemen.css";

export default function ManajemenCiri() {
  const [ciris, setCiris] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ kode: "", nama: "", kategori: "" });
  const [editKode, setEditKode] = useState(null);
  
  const { token } = useAuth();

  const fetchCiris = () => {
    setLoading(true);
    api.adminGetCiri(token)
      .then(data => {
        setCiris(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCiris();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.adminUpdateCiri(token, editKode, formData);
        alert("Data ciri berhasil diperbarui!");
      } else {
        await api.adminCreateCiri(token, formData);
        alert("Data ciri berhasil ditambahkan!");
      }
      resetForm();
      fetchCiris();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (ciri) => {
    setFormData({ kode: ciri.kode, nama: ciri.nama, kategori: ciri.kategori });
    setEditKode(ciri.kode);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (kode) => {
    if (!window.confirm(`Yakin ingin menghapus ciri ${kode}?`)) return;
    try {
      await api.adminDeleteCiri(token, kode);
      fetchCiris();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleStatus = async (ciri) => {
    try {
      await api.adminUpdateCiri(token, ciri.kode, { ...ciri, is_active: !ciri.is_active });
      fetchCiris();
    } catch (err) {
      alert(err.message);
    }
  };

  const resetForm = () => {
    setFormData({ kode: "", nama: "", kategori: "" });
    setIsEditing(false);
    setEditKode(null);
    setIsModalOpen(false);
  };

  if (loading && ciris.length === 0) return <div className="container center-msg">Memuat data...</div>;

  return (
    <div className="admin-page container">
      <div className="admin-page-header">
        <div>
          <h2>Manajemen Ciri Fisik</h2>
          <p className="breadcrumb">Admin / Ciri Fisik</p>
        </div>
        <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="btn-primary">
          + Tambah Data
        </button>
      </div>
      
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content admin-modal">
            <button className="close-btn" onClick={resetForm}>×</button>
            <h2>{isEditing ? "Edit Ciri" : "Tambah Ciri Baru"}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Kode Ciri (mis. C01)</label>
                <input type="text" name="kode" value={formData.kode} onChange={handleChange} required disabled={isEditing} />
              </div>
              <div className="form-group">
                <label>Kategori</label>
                <input type="text" name="kategori" value={formData.kategori} onChange={handleChange} required placeholder="Contoh: Bentuk Tubuh & Sisik" />
              </div>
              <div className="form-group">
                <label>Nama Ciri</label>
                <input type="text" name="nama" value={formData.nama} onChange={handleChange} required />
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
              <th>Kode</th>
              <th>Kategori</th>
              <th>Nama Ciri</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {ciris.map(ciri => (
              <tr key={ciri.kode}>
                <td>{ciri.kode}</td>
                <td>{ciri.kategori}</td>
                <td>{ciri.nama}</td>
                <td>
                  <span className={`badge ${ciri.is_active ? 'badge-success' : 'badge-danger'}`}>
                    {ciri.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="action-cell">
                  <button onClick={() => handleEdit(ciri)} className="btn-sm btn-secondary">Edit</button>
                  <button 
                    className={`btn-sm ${ciri.is_active ? 'btn-warning' : 'btn-success-outline'}`}
                    onClick={() => handleToggleStatus(ciri)}
                  >
                    {ciri.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button onClick={() => handleDelete(ciri.kode)} className="btn-sm btn-danger">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
