# 👛 SakuKita — Pencatat Pengeluaran Harian Premium

SakuKita adalah aplikasi web berbasis **Single Page Application (SPA)** yang dirancang untuk membantu pengguna mengelola keuangan dan jatah anggaran harian mereka dengan mudah, aman, dan nyaman di mata. Aplikasi ini berjalan sepenuhnya di sisi klien (*client-side*) menggunakan penyimpanan lokal.

---

## ✨ Fitur Utama

- **Sistem Autentikasi Multi-User:** Pengguna dapat mendaftar dan masuk ke akun masing-masing menggunakan sesi yang tersimpan (`localStorage`).
- **Manajemen Anggaran Bulanan:** Sesuaikan batas anggaran bulanan Anda, lengkap dengan progress bar indikator visual (Hijau/Kuning/Merah) berdasarkan persentase pemakaian jatah.
- **Pencatatan Transaksi Real-time:** Catat pengeluaran berdasarkan jumlah uang, kategori (dengan ikon emoji otomatis), catatan khusus, dan tanggal transaksi.
- **Filter Kategori & Riwayat Pintar:** Urutkan pengeluaran berdasarkan kategori tertentu dengan penataan riwayat otomatis secara urutan waktu terbaru (*descending*).
- **Proteksi XSS Sederhana:** Input catatan dilengkapi utilitas pembersihan HTML (*HTML Escape*) untuk mencegah kerentanan keamanan XSS.
- **Desain Premium & Responsif:** Antarmuka gelap bertema *Soothing Slate-Emerald* yang ramah di mata dan responsif di perangkat mobile maupun desktop.

---

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dibangun tanpa framework berat (*No-Framework/Vanilla Stack*) demi performa yang instan:
- **HTML5** — Struktur semantik untuk form autentikasi, dasbor grid, dan modal pengaturan anggaran.
- **CSS3 (Custom Properties & Grid)** — Sistem desain modern menggunakan CSS Variables, CSS Grid, Flexbox, serta transisi animasi halus.
- **Vanilla JavaScript (ES6+)** — Logika inti SPA, pengelolaan state aplikasi, pemformatan mata uang Rupiah (`Intl.NumberFormat`), dan manajemen data lokal.
- **Phosphor Icons** — Library ikon premium eksternal via CDN.
- **Google Fonts** — Menggunakan font premium *Outfit* dan *JetBrains Mono*.

---

## 🚀 Cara Menjalankan Project Secara Lokal

Karena project ini murni menggunakan teknologi frontend (*Vanilla JS*), Anda tidak memerlukan instalasi backend atau server Node.js.

1. **Clone Repositori ini:**
```bash
   git clone [https://github.com/username-anda/SakuKita.git](https://github.com/Emzyjeppp/SakuKita.git)