import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Hasil.css";
import "./Hasil.css";

function SnakeImage({ ularKode, className }) {
  const [ext, setExt] = useState('png');
  const [error, setError] = useState(false);
  
  if (error) return null;
  
  const handleError = () => {
    if (ext === 'png') setExt('jpg');
    else if (ext === 'jpg') setExt('jpeg');
    else setError(true);
  };

  return (
    <div className={className}>
      <img 
        src={`/images/ular/${ularKode}.${ext}`} 
        alt={`Foto ${ularKode}`} 
        onError={handleError}
      />
    </div>
  );
}

export default function Hasil() {
  const location = useLocation();
  const navigate = useNavigate();

  const hasilList = location.state?.hasil || [];
  const gejalaTerpilih = location.state?.gejalaTerpilih || [];

  if (hasilList.length === 0) {
    return (
      <div className="container no-data center-msg">
        <h2>⚠️ Tidak ada data hasil</h2>
        <p>Silakan lakukan identifikasi terlebih dahulu atau pilih minimal satu gejala yang valid.</p>
        <button className="btn-primary" onClick={() => navigate("/identifikasi")}>
          Mulai Identifikasi
        </button>
      </div>
    );
  }

  // Ular dengan persentase tertinggi
  const topResult = hasilList[0];

  return (
    <div className="hasil-page container">
      <div className="hero-card success">
        <div className="hero-icon">🐍</div>
        <h2>Hasil Identifikasi</h2>
        <p className="kesimpulan-text">
          Berdasarkan perhitungan metode <strong>Certainty Factor</strong> dari ciri fisik yang Anda pilih, 
          berikut adalah probabilitas jenis ular yang paling sesuai.
        </p>
      </div>

      <div className="top-result-card">
        <div className="top-result-header">
          <h3>Kemungkinan Terbesar</h3>
          <span className="top-percentage">{topResult.persentase}%</span>
        </div>
        <div className="top-result-content">
          <div className="top-result-text">
            <h2 className="top-name">{topResult.ular_nama_latin}</h2>
            <p className="top-local-name">{topResult.ular_nama_lokal} ({topResult.ular_kategori})</p>
          </div>
          <SnakeImage ularKode={topResult.ular_kode} className="top-result-image" />
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${topResult.persentase}%` }}></div>
        </div>
      </div>

      <div className="hasil-list-section">
        <h3 className="section-title">Semua Kemungkinan Spesies Ular</h3>
        <div className="hasil-list">
          {hasilList.map((hasil, index) => (
            <div key={hasil.ular_kode} className={`hasil-card ${index === 0 ? 'highlight-card' : ''}`}>
              <div className="hasil-header">
                <div className="hasil-header-left">
                  <SnakeImage ularKode={hasil.ular_kode} className="hasil-list-image" />
                  <div>
                    <h4>{hasil.ular_nama_latin} <span className="lokal-name">({hasil.ular_nama_lokal})</span></h4>
                    <p className="suku-name">Famili: {hasil.ular_kategori}</p>
                  </div>
                </div>
                <div className="percentage-badge">{hasil.persentase}%</div>
              </div>

              <div className="progress-bar-container mini">
                <div className="progress-bar-fill" style={{ width: `${hasil.persentase}%` }}></div>
              </div>
              
              <details className="calculation-details">
                <summary>Lihat Detail Perhitungan CF</summary>
                <div className="calc-body">
                  <table className="calc-table">
                    <thead>
                      <tr>
                        <th>Kode Ciri</th>
                        <th>CF Pakar</th>
                        <th>CF User</th>
                        <th>CF Gejala (Pakar × User)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hasil.detail_perhitungan.map((det, idx) => (
                        <tr key={idx}>
                          <td>{det.ciri_kode}</td>
                          <td>{det.cf_pakar.toFixed(2)}</td>
                          <td>{det.cf_user.toFixed(2)}</td>
                          <td>{det.cf_gejala.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="calc-summary">
                    <p><strong>Kombinasi Paralel Akhir:</strong> {(hasil.persentase / 100).toFixed(4)}</p>
                    <p><strong>Persentase Kecocokan:</strong> {hasil.persentase}%</p>
                  </div>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>

      <div className="action-buttons-hasil">
        <button className="btn-secondary" onClick={() => navigate("/identifikasi")}>🔄 Identifikasi Ulang</button>
        <button className="btn-primary" onClick={() => navigate("/")}>🏠 Beranda</button>
      </div>
    </div>
  );
}
