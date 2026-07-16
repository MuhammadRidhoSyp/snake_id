# Kelompok 5 - TRPL 2D
Nama Anggota:
1. Muhammad Ridho Syaputra (2411081041)
2. Patra (2411083022)
3. Rafif Dirangga Martin (2411082040)

Judul Aplikasi: *SnakeID - Sistem pakar identifikasi jenis ular berdasarkan morfologi menggunakan forward chaining.*

SnakeID merupakan sistem pakar berbasis web yang dirancang untuk membantu pengguna mengidentifikasi jenis ular berdasarkan ciri-ciri fisik atau morfologi yang diamati. Sistem ini menggunakan metode Forward Chaining untuk menelusuri dan mencocokkan secara bertahap ciri-ciri yang dipilih pengguna dengan aturan identifikasi di dalam basis pengetahuan pakar. Hasil konsultasi akan menampilkan kesimpulan spesies ular yang paling sesuai beserta informasi detail terkait habitat dan karakteristik khasnya, sehingga dapat mengedukasi sekaligus membantu pengguna mengambil langkah yang tepat saat menghadapi ular tersebut.

Sistem ini menggunakan metode pelacakan **Forward Chaining** berbasis Data-Driven dan algoritma penanganan ketidakpastian **Certainty Factor**.

## ✨ Fitur Utama

- **Identifikasi Dinamis:** Pengguna memilih seberapa yakin mereka melihat ciri-ciri fisik tertentu dengan rentang -1.0 (Sangat Tidak Yakin) hingga 1.0 (Sangat Yakin).
- **Kalkulasi Certainty Factor:** Menggunakan algoritma kombinasi CF (Net Certainty Factor) lengkap yang mampu menangani rentang kepastian paralel positif maupun negatif.
- **Fail-Safe Image Rendering:** Menampilkan foto ular secara responsif (mendukung `.png`, `.jpg`, `.jpeg`). Jika gambar belum tersedia, UI akan beradaptasi dengan mulus tanpa memunculkan ikon error.
- **Panel Admin Terpadu:** Sistem autentikasi mandiri berbasis JWT untuk Admin mengelola (Create, Read, Update, Delete) entitas Ciri, Ular, dan Aturan.
- **Soft Delete (Nonaktif):** Logika *toggling* status data. Ular atau ciri yang dimatikan tidak dihapus secara permanen dari *database*, namun sepenuhnya diabaikan oleh Mesin Inferensi untuk menjaga integritas historis data.

## 🛠️ Teknologi yang Digunakan

Aplikasi ini mengusung arsitektur Client-Server yang terpisah:

**Frontend (Client)**
- [React.js](https://reactjs.org/) & [Vite](https://vitejs.dev/)
- Vanilla CSS (Desain modern, Dark Mode-ready)
- React Router DOM (Navigasi SPA)

**Backend (Server)**
- [Python 3.10+](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/) (Web Framework berkinerja tinggi)
- [SQLAlchemy](https://www.sqlalchemy.org/) (ORM)
- PyJWT (Sistem Autentikasi Admin)
- SQLite (Basis data ringan dan portabel)

## 📁 Struktur Direktori
```text
fuzzy-laptop/
├── backend/                  # Server FastAPI & Mesin Inferensi
│   ├── app/
│   │   ├── models/           # Definisi Skema Tabel Database
│   │   ├── routers/          # Endpoint API (Ular, Ciri, Rules, Auth)
│   │   ├── schemas/          # Model Validasi Pydantic
│   │   └── services/         # Logika Bisnis & Mesin Inferensi (inference.py)
│   ├── snake_expert.db       # File Database SQLite
│   └── requirements.txt      # Dependensi Python
├── frontend/                 # Klien Antarmuka React
│   ├── public/
│   │   └── images/ular/      # Direktori Foto Ular (U01.png, U02.jpg)
│   └── src/
│       ├── app/
│       │   ├── components/   # Komponen UI (Header, dll)
│       │   ├── context/      # Konteks Autentikasi (JWT)
│       │   ├── pages/        # Halaman (Beranda, Identifikasi, Hasil, Admin)
│       │   └── services/     # Pemanggilan API (axios/fetch)
│       └── main.jsx          # Entry Point React
└── docs/                     # Dokumentasi
```

## 🚀 Panduan Instalasi & Menjalankan Aplikasi

Anda harus menjalankan Backend dan Frontend secara bersamaan (pada dua terminal yang berbeda).

### 1. Menjalankan Backend (FastAPI)
1. Buka terminal/command prompt.
2. Masuk ke direktori `backend`:
   ```bash
   cd backend
   ```
3. (Opsional namun disarankan) Buat dan aktifkan *Virtual Environment*:
   ```bash
   python -m venv venv
   # Di Windows:
   venv\Scripts\activate
   # Di Mac/Linux:
   source venv/bin/activate
   ```
4. Instal semua dependensi:
   ```bash
   pip install -r requirements.txt
   ```
5. Jalankan server menggunakan uvicorn:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   *Backend kini berjalan di http://localhost:8000*

### 2. Menjalankan Frontend (React + Vite)
1. Buka terminal baru (biarkan terminal backend tetap berjalan).
2. Masuk ke direktori `frontend`:
   ```bash
   cd frontend
   ```
3. Instal semua paket Node.js:
   ```bash
   npm install
   ```
4. Jalankan server pengembangan Vite:
   ```bash
   npm run dev
   ```
   *Frontend kini berjalan di http://localhost:5173* (Buka URL ini di browser Anda).

## 🔐 Akses Akun Admin Default
Saat database pertama kali diinisialisasi (seeded), sistem otomatis membuat satu akun administrator bawaan untuk keperluan demonstrasi dan manajemen.
- **URL Admin:** `http://localhost:5173/admin/login`
- **Username:** `admin`
- **Password:** `admin123`

## 🧑‍🎓 Tentang Proyek
Proyek ini dikembangkan oleh **Muhammad Ridho Syaputra** sebagai implementasi praktis mata kuliah / tugas terkait Kecerdasan Buatan (Sistem Pakar).
