# 🛒 FFJ Mart POS - Frontend (React + Vite)

Selamat datang di repositori frontend **FFJ Mart Point of Sale (POS)**. Aplikasi ini menyediakan antarmuka untuk mengelola transaksi penjualan, inventaris, katalog produk, dan laporan toko FFJ Mart secara langsung.

Proyek ini dibuat menggunakan **React** dan **Vite** agar cepat, responsif, dan terpisah dari infrastruktur backend. Frontend di-host di **Vercel** dan berkomunikasi dengan Laravel REST API yang berjalan di home server FFJ.

---

## 🌟 Fitur Utama

- **Antarmuka kasir:** Proses checkout yang cepat dan mudah digunakan.
- **Pengelolaan produk dan kategori:** Pencarian, penyaringan, dan informasi stok secara langsung.
- **Keranjang dan pemrosesan pesanan:** Pengelolaan keranjang dinamis dengan perhitungan harga dan pajak otomatis.
- **Tampilan responsif:** Dioptimalkan untuk komputer, tablet, dan perangkat seluler.
- **Integrasi API asinkron:** Menggunakan Axios dengan penanganan error dan status terpusat.

---

## 🛠️ Teknologi dan Dependensi

- **Library utama:** [React](https://react.dev/) (v18+)
- **Build tool:** [Vite](https://vitejs.dev/)
- **Klien HTTP:** [Axios](https://axios-http.com/)
- **Styling:** CSS3 / utility styling modern
- **Peringatan dan notifikasi UI:** SweetAlert2 / modal kustom
- **Hosting frontend:** [Vercel](https://ffjpos-frontend.vercel.app/)
- **Hosting backend:** Home server FFJ, tersedia melalui HTTPS di `https://api.ffj-server.my.id`

---

## ⚙️ Konfigurasi Variabel Lingkungan

Frontend menggunakan `VITE_API_URL` untuk terhubung ke backend REST API. URL dasar API saat ini adalah `https://api.ffj-server.my.id/api`.

Untuk pengembangan lokal, buat file `.env` di direktori utama `pos-frontend`:

```env
# Laravel API di home server FFJ
VITE_API_URL=https://api.ffj-server.my.id/api
```

`VITE_API_URL` memiliki prioritas lebih tinggi daripada `VITE_API_BASE_URL`. Jika keduanya tidak diatur, frontend menggunakan URL home server saat ini sebagai nilai bawaan. Gunakan URL HTTPS di lingkungan produksi untuk menghindari error Mixed Content. Jangan gunakan `localhost` sebagai URL API untuk frontend yang sudah di-deploy.

---

## 🚀 Menjalankan Pengembangan Lokal

Ikuti langkah-langkah berikut untuk menjalankan frontend secara lokal:

### 1. Prasyarat
Pastikan perangkat Anda telah memasang:
- [Node.js](https://nodejs.org/) (v18.0.0 atau lebih baru)
- [npm](https://www.npmjs.com/) (v9.0.0 atau lebih baru)

### 2. Instalasi
Clone repositori dan pasang dependensi proyek:

```bash
git clone https://github.com/FirzaFJ/pos-frontend.git
cd pos-frontend
npm install
```

### 3. Menjalankan Server Pengembangan
Jalankan server pengembangan lokal Vite:

```bash
npm run dev
```
Secara default, aplikasi dapat diakses melalui `http://localhost:5173`.

### 4. Memeriksa Build Produksi
Untuk menguji build produksi secara lokal sebelum deployment:

```bash
npm run build
npm run preview
```

---

## 🌐 Panduan Deployment

### Frontend (Vercel)

1. Push repositori ke **GitHub**.
2. Masuk ke [Vercel](https://vercel.com/) dan pilih **Add New Project**.
3. Impor repositori `pos-frontend`.
4. Atur konfigurasi proyek sebagai berikut:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Buka bagian **Environment Variables** dan tambahkan:
   - `VITE_API_URL` = `https://api.ffj-server.my.id/api`
6. Deploy proyek. Jika variabel lingkungan diubah, lakukan deploy ulang agar Vite menyertakan nilai terbaru ke dalam build.

Aturan rewrite di `vercel.json` menyajikan halaman utama SPA untuk rute yang dikelola di sisi klien.

### Backend API (Home Server)

Frontend mengharapkan Laravel API dapat diakses publik melalui `https://api.ffj-server.my.id/api`. Pastikan domain atau konfigurasi reverse proxy home server menyajikan API melalui HTTPS, dan CORS Laravel mengizinkan request dari origin frontend yang sudah di-deploy. Frontend dan backend di-deploy secara terpisah.

---

## 📁 Struktur Proyek

```text
pos-frontend/
├── public/              # Aset statis (favicon, ikon)
├── src/
│   ├── api/             # Instance Axios dan pengelola request API terpusat
│   ├── assets/          # Stylesheet dan aset media
│   ├── components/      # Komponen UI yang dapat digunakan kembali
│   ├── context/         # React Context untuk state global (keranjang, autentikasi)
│   ├── pages/           # Halaman aplikasi (POS, dashboard, inventaris)
│   ├── utils/           # Fungsi bantu (formatter, wrapper SweetAlert)
│   ├── App.jsx          # Komponen utama dan struktur rute aplikasi
│   └── main.jsx         # Titik masuk aplikasi
├── .env                 # Variabel lingkungan lokal
├── package.json         # Metadata proyek dan dependensi
└── vite.config.js       # Konfigurasi Vite
```

---

## 📜 Lisensi

Proyek ini dikelola dan dimiliki oleh **FFJ**.