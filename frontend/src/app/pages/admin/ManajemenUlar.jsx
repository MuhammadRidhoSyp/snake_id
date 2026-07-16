import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import "./Manajemen.css";

export default function ManajemenUlar() {
  const [ularList, setUlarList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    kode: "", nama_latin: "", nama_lokal: "", suku: "", habitat: "", berbisa: false
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchUlar = async () => {
    try {
      const data = await api.adminGetUlar(token);
      setUlarList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUlar();
  }, [token]);

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleOpenModal = (ular = null) => {
    setErrorMsg("");
    if (ular) {
      setIsEdit(true);
      setFormData(ular);
    } else {
      setIsEdit(false);
      setFormData({ kode: "", nama_latin: "", nama_lokal: "", suku: "", habitat: "", berbisa: false });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      if (isEdit) {
        await api.adminUpdateUlar(token, formData.kode, formData);
        showSuccess("Data ular berhasil diperbarui!");
      } else {
        await api.adminCreateUlar(token, formData);
        showSuccess("Ular baru berhasil ditambahkan!");
      }
      setShowModal(false);
      fetchUlar();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (kode, nama) => {
    if (window.confirm(`Yakin ingin menghapus ular ${nama}?`)) {
      try {
        await api.adminDeleteUlar(token, kode);
        showSuccess("Data ular berhasil dihapus!");
        fetchUlar();
      } catch (err) {
        alert(err.message); // Show error if still used in rule
      }
    }
  };

  const handleToggleStatus = async (ular) => {
    try {
      await api.adminUpdateUlar(token, ular.kode, { ...ular, is_active: !ular.is_active });
      showSuccess(`Ular ${ular.nama_latin} berhasil di${!ular.is_active ? 'aktifkan' : 'nonaktifkan'}`);
      fetchUlar();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="container center-msg"><div className="spinner"></div></div>;

  return (
    <div className="admin-page container">
      {successMsg && <div className="success-banner">{successMsg}</div>}
      
      <div className="admin-page-header">
        <div>
          <h1>Manajemen Data Ular</h1>
          <div className="breadcrumb">Dashboard &gt; Manajemen Ular</div>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()}>+ Tambah Ular</button>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Latin</th>
              <th>Nama Lokal</th>
              <th>Suku</th>
              <th>Berbisa?</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {ularList.map(ular => (
              <tr key={ular.kode}>
                <td><span className="badge">{ular.kode}</span></td>
                <td style={{fontStyle: 'italic'}}>{ular.nama_latin}</td>
                <td>{ular.nama_lokal}</td>
                <td>{ular.suku}</td>
                <td>
                  <span className={`badge ${ular.berbisa ? 'badge-danger' : 'badge-success'}`}>
                    {ular.berbisa ? 'Ya' : 'Tidak'}
                  </span>
                </td>
                <td>
                  <span className={`badge ${ular.is_active ? 'badge-success' : 'badge-danger'}`}>
                    {ular.is_active ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="action-cell">
                  <button className="btn-sm btn-secondary" onClick={() => handleOpenModal(ular)}>Edit</button>
                  <button 
                    className={`btn-sm ${ular.is_active ? 'btn-warning' : 'btn-success-outline'}`}
                    onClick={() => handleToggleStatus(ular)}
                  >
                    {ular.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button className="btn-sm btn-danger" onClick={() => handleDelete(ular.kode, ular.nama_latin)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content admin-modal">
            <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            <h2>{isEdit ? "Edit Data Ular" : "Tambah Ular Baru"}</h2>
            
            {errorMsg && <div className="error-msg">{errorMsg}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Kode Ular</label>
                <input type="text" required readOnly={isEdit} 
                  value={formData.kode} onChange={e => setFormData({...formData, kode: e.target.value})} 
                  placeholder="Misal: U12" />
              </div>
              <div className="form-group">
                <label>Nama Latin</label>
                <input type="text" required 
                  value={formData.nama_latin} onChange={e => setFormData({...formData, nama_latin: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Nama Lokal</label>
                <input type="text" required 
                  value={formData.nama_lokal} onChange={e => setFormData({...formData, nama_lokal: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Suku</label>
                <input type="text" 
                  value={formData.suku} onChange={e => setFormData({...formData, suku: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Habitat</label>
                <textarea rows="3" 
                  value={formData.habitat} onChange={e => setFormData({...formData, habitat: e.target.value})}></textarea>
              </div>
              <div className="form-group">
                <label>Berbisa</label>
                <select 
                  value={formData.berbisa ? "true" : "false"} 
                  onChange={e => setFormData({...formData, berbisa: e.target.value === "true"})}
                >
                  <option value="false">Tidak Berbisa</option>
                  <option value="true">Ya, Berbisa</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
