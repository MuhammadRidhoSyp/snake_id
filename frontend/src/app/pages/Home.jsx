import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-content">
          <h1>Sistem Pakar Identifikasi Ular</h1>
          <p>Identifikasi jenis ular berdasarkan ciri morfologi menggunakan metode Forward Chaining dan Certainty Factor</p>
          <Link to="/identifikasi" className="btn-primary btn-lg pulse-glow">Mulai Identifikasi</Link>
        </div>
      </section>

      <section className="info container">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">🔍</div>
            <h3>Forward Chaining</h3>
            <p>Metode penelusuran maju yang mencocokkan ciri morfologi yang diamati dengan basis pengetahuan untuk menghasilkan kesimpulan.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">📊</div>
            <h3>Certainty Factor</h3>
            <p>Perhitungan tingkat kepastian berdasarkan kombinasi keyakinan pengguna dan bobot aturan pakar.</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🐍</div>
            <h3>11 Jenis Ular</h3>
            <p>Database berisi 11 jenis ular dari penelitian di Desa Muktijaya, Kabupaten Banyuasin, Sumatera Selatan.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works container">
        <h2>Cara Kerja Sistem</h2>
        <div className="stepper">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Amati Ular</h4>
              <p>Amati ciri morfologi ular yang Anda temukan (bentuk tubuh, sisik, ekor, dll).</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Pilih Ciri & Keyakinan</h4>
              <p>Pilih ciri yang sesuai pada halaman identifikasi dan tentukan tingkat keyakinan Anda.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Dapatkan Hasil</h4>
              <p>Sistem akan menganalisis dan menampilkan hasil identifikasi beserta nilai kepastian.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
