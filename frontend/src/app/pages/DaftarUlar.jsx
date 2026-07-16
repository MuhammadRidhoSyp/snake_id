import { useState, useEffect } from "react";
import { api } from "../services/api";
import "./DaftarUlar.css";

export default function DaftarUlar() {
  const [ularList, setUlarList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUlar, setSelectedUlar] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    api.getUlar()
      .then(data => {
        setUlarList(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleCardClick = async (kode) => {
    setDetailLoading(true);
    try {
      const detail = await api.getUlarDetail(kode);
      setSelectedUlar(detail);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedUlar(null);
  };

  if (loading) return <div className="container center-msg"><div className="spinner"></div><p>Memuat data ular...</p></div>;

  return (
    <div className="daftar-ular-page container">
      <header className="page-header">
        <h1>Ensiklopedia Ular</h1>
        <p>Daftar {ularList.length} jenis ular yang teridentifikasi di Desa Muktijaya, Kabupaten Banyuasin.</p>
      </header>

      <div className="ular-grid">
        {ularList.map(ular => (
          <div key={ular.kode} className="ular-card" onClick={() => handleCardClick(ular.kode)}>
            <div className="card-badge">{ular.kode}</div>
            <h3 className="latin-name">{ular.nama_latin}</h3>
            <p className="local-name">{ular.nama_lokal}</p>
            <span className="suku-badge">{ular.suku}</span>
          </div>
        ))}
      </div>

      {selectedUlar && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>&times;</button>
            <div className="modal-header">
              <span className="modal-badge">{selectedUlar.kode}</span>
              <h2>{selectedUlar.nama_latin}</h2>
              <p className="modal-local">{selectedUlar.nama_lokal}</p>
              <span className="suku-badge">{selectedUlar.suku}</span>
            </div>
            
            <div className="modal-body">
              <div className="detail-section">
                <h4>Habitat & Perilaku</h4>
                <p>{selectedUlar.habitat || "Data habitat belum tersedia."}</p>
              </div>
              <div className="detail-section">
                <h4>Ciri Khas Morfologi</h4>
                <p>{selectedUlar.ciri_khas || "Data ciri khas belum tersedia."}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
