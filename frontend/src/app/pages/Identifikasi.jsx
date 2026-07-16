import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "./Identifikasi.css";

const CF_LABELS = {
  "-1": "Sangat Tidak Yakin",
  "-0.75": "Tidak Yakin",
  "-0.5": "Cukup Tidak Yakin",
  "-0.25": "Sedikit Tidak Yakin",
  "0": "Tidak Tahu",
  "0.25": "Sedikit Yakin",
  "0.5": "Cukup Yakin",
  "0.75": "Yakin",
  "1": "Sangat Yakin"
};

export default function Identifikasi() {
  const [ciriList, setCiriList] = useState([]);
  const [kategoriList, setKategoriList] = useState([]);
  const [selectedGejala, setSelectedGejala] = useState({}); // { ciri_kode: cf_value }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    api.getCiri()
      .then(data => {
        setCiriList(data);
        setCiriList(data);
        setLoading(false);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSelectChange = (ciriKode, value) => {
    const floatValue = parseFloat(value);
    setSelectedGejala(prev => {
      const updated = { ...prev };
      if (floatValue === 0) {
        delete updated[ciriKode]; // Remove if "Pilih Keyakinan..." or 0
      } else {
        updated[ciriKode] = floatValue;
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.keys(selectedGejala).length === 0) {
      alert("Silakan pilih minimal 1 ciri fisik beserta tingkat keyakinannya.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        gejala: Object.entries(selectedGejala).map(([kode, cf]) => ({
          ciri_kode: kode,
          cf_user: cf
        }))
      };
      
      const response = await api.identifikasi(payload);
      // Arahkan ke halaman hasil
      navigate("/hasil", { state: { hasil: response.hasil, gejalaTerpilih: payload.gejala } });
    } catch (err) {
      alert("Terjadi kesalahan: " + err.message);
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="container center-msg"><div className="spinner"></div><p>Memuat data ciri fisik...</p></div>;
  if (error) return <div className="container center-msg error"><p>Error: {error}</p><button onClick={() => window.location.reload()} className="btn-secondary">Coba Lagi</button></div>;

  return (
    <div className="identifikasi-page container">
      <header className="identifikasi-header">
        <h1>Identifikasi Jenis Ular</h1>
        <p>Silakan pilih ciri fisik ular yang Anda amati beserta tingkat keyakinan penglihatan Anda.</p>
      </header>

      <form onSubmit={handleSubmit} className="identifikasi-form">
        <div className="ciri-list">
          {ciriList.map(ciri => (
            <div key={ciri.kode} className="ciri-card-flat">
              <div className="ciri-info-flat">
                <span className="ciri-kode">{ciri.kode}</span>
                <div className="ciri-text">
                  <p className="ciri-nama">{ciri.nama}</p>
                  <p className="ciri-kategori">{ciri.kategori}</p>
                </div>
              </div>
              <div className="ciri-action-slider">
                <div className="cf-btn-group" style={{marginTop: '10px'}}>
                  {Object.keys(CF_LABELS).sort((a, b) => parseFloat(a) - parseFloat(b)).map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`cf-btn val-${val.toString().replace('.', '_').replace('-', 'm')} ${(selectedGejala[ciri.kode] || 0) == val ? 'active' : ''}`}
                      onClick={() => handleSelectChange(ciri.kode, val)}
                    >
                      {CF_LABELS[val]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn-primary btn-large" 
            disabled={isSubmitting || Object.keys(selectedGejala).length === 0}
          >
            {isSubmitting ? "Memproses..." : "Proses Identifikasi Sekarang"}
          </button>
        </div>
      </form>
    </div>
  );
}
