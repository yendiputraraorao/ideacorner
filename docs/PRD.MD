# Product Requirements Document (PRD): Website Profil & Portofolio IdeaCorner

| Atribut                | Spesifikasi                                                           |
| :--------------------- | :-------------------------------------------------------------------- |
| **Nama Produk**        | Website Profil & Portofolio **IdeaCorner** (`@ideacorner_management`) |
| **Jenis Produk**       | _Company Profile & Portfolio Web App_ (Web Modern)                    |
| **Domain Bisnis**      | Usaha rintisan skala kecil di bidang **Jasa & Event Organizer (EO)**  |
| **Lokasi Operasional** | **Kota Padang, Sumatera Barat** (dan area sekitar sesuai kesepakatan) |
| **Bahasa Konten**      | Bahasa Indonesia                                                      |
| **Alat Pengembangan**  | VS Code + OpenCode (_vibe coding workflow_)                           |
| **Versi Dokumen**      | v1.1 (Siap Eksekusi)                                                  |

---

## 1. Tujuan Produk & Konteks Bisnis

### 1.1 Latar Belakang

**IdeaCorner** adalah usaha rintisan kecil yang bergerak di bidang jasa dan _Event Organizer_ (EO) di Kota Padang, Sumatera Barat, dengan akun Instagram `@ideacorner_management`. Karena masih dalam tahap merintis dan beroperasional skala kecil, kehadiran digital publiknya belum luas. Website ini dirancang untuk menjadi pusat informasi resmi yang jelas, jujur, dan profesional—sekaligus berfungsi sebagai karya portofolio web modern yang terstruktur.

### 1.2 Sasaran Utama

1. **Kejelasan Identitas & Layanan:** Menjelaskan posisi IdeaCorner sebagai mitra jasa dan EO lokal di Padang tanpa melebih-lebihkan skala usaha.
2. **Kemudahan Evaluasi Calon Klien:** Membantu calon klien memahami jenis layanan, kategori acara, alur kerja 4 langkah, contoh proyek/skenario, dan jawaban atas pertanyaan umum (FAQ).
3. **Konversi Kontak Langsung:** Memudahkan pengunjung memulai diskusi via WhatsApp (_click-to-chat_) atau mengunjungi Instagram resmi `https://www.instagram.com/ideacorner_management/`.
4. **Kualitas Portofolio Web:** Menampilkan arsitektur komponen modern, _copywriting_ rapi, responsivitas lintas perangkat, dan pemisahan data yang bersih.

### 1.3 Target Pengguna & Kebutuhan Spesifik

- **Panitia Kampus, Komunitas, & Organisasi di Padang:** Membutuhkan penyusunan konsep, _rundown_, koordinasi teknis, dan pengelolaan hari-H yang teratur dengan anggaran yang realistis.
- **Pelaku UMKM & Brand Lokal Padang:** Membutuhkan dukungan penyelenggaraan bazar, peluncuran produk, aktivasi acara lokal, atau jasa pendukung operasional kegiatan.
- **Klien Perorangan / Acara Khusus:** Membutuhkan pendampingan perencanaan dan koordinasi agar acara berjalan tertib tanpa membebani penyelenggara secara berlebihan.
- **Peninjau Portofolio / Klien Teknis / Rekruter:** Menilai struktur informasi, tata letak responsif, keterbacaan teks, dan kerapian kode frontend.

---

## 2. Arsitektur Teknis & Standar Implementasi

### 2.1 Stack Frontend yang Direkomendasikan

- **Framework / Build Tool:** React + TypeScript + Vite (atau Next.js App Router).
- **Styling:** Tailwind CSS (menggunakan _design tokens_ / utilitas responsif yang konsisten).
- **Ikon & Interaksi:** Ikon SVG ringan/konsisten, _state_ lokal ringan untuk navigasi _mobile_, _accordion_ FAQ, dan _filter_ studi kasus.
- **Struktur Data:** Seluruh data konten dipusatkan pada satu modul data (misalnya `src/data/ideacorner.ts`) agar perubahan teks, layanan, atau kontak tidak menyebar ke banyak file.

### 2.2 Arsitektur Komponen Halaman

1. `Navbar` — Navigasi utama, nama/logo merek, tombol CTA _Konsultasi_, dan menu _drawer_ untuk layar kecil.
2. `HeroSection` — _Badge_ lokasi (`Jasa & Event Organizer • Kota Padang`), _headline_ utama (`H1`), _sub-headline_, tombol CTA utama (WhatsApp) dan sekunder (lihat layanan/portofolio).
3. `AboutSection` — Narasi singkat awal merintis di Padang, komitmen ketelitian dan komunikasi terbuka, serta 3 nilai inti (_Terarah Sejak Awal_, _Komunikasi Terbuka_, _Adaptif & Sigap_).
4. `ServicesSection` — Daftar 3 layanan inti (_Event Organizer (EO) & Pengelolaan Acara_, _Perencanaan Konsep & Koordinasi Teknis_, _Jasa Pendukung & Operasional Kegiatan_) serta kategori jenis acara dan komponen cakupan fleksibel.
5. `WorkflowSection` — Alur kerja 4 langkah berurutan (`01. Diskusi & Pemetaan Ide`, `02. Rencana Konsep & Penawaran`, `03. Persiapan & Koordinasi`, `04. Eksekusi & Evaluasi Singkat`).
6. `PortfolioSection` — Kartu portofolio/studi kasus di Padang (dengan label status transparan bila berupa konsep/skenario tahap rintisan) dan kutipan testimoni/umpan balik awal.
7. `FaqSection` — _Accordion_ pertanyaan umum mengenai waktu pemesanan, penyesuaian anggaran, sistem pembayaran/DP, dan cakupan wilayah di Padang.
8. `ContactSection` & `Footer` — Informasi area layanan Kota Padang, tautan WhatsApp dengan pesan awal terisi otomatis, tautan Instagram `https://www.instagram.com/ideacorner_management/`, tautan navigasi cepat, dan catatan transparansi portofolio.

---

## 3. Spesifikasi Fungsional Detail

### 3.1 Navigasi & Hero

- Tautan navigasi pada _desktop_ mengarah mulus (_smooth scroll_ dengan _offset_ _header_) ke bagian halaman terkait.
- Pada layar sempit (`< 768px`), tombol menu membuka/menutup panel navigasi dan menutup otomatis saat salah satu tautan dipilih.
- Hero memuat satu `H1` yang jelas, dua tombol aksi utama, dan ringkasan posisi usaha di Kota Padang.

### 3.2 Layanan, Jenis Acara, & Alur Kerja

- Setiap kartu layanan menampilkan judul, ringkasan peran, dan target kebutuhan/acara yang sesuai.
- Jenis acara menampilkan kategori umum di Padang (kegiatan kampus/seminar, komunitas/_gathering_, bazar/aktivasi UMKM, acara khusus/perorangan) beserta catatan penyesuaian skala.
- Alur kerja menampilkan urutan langkah `01` sampai `04` secara jelas pada _mobile_ maupun _desktop_.

### 3.3 Portofolio / Studi Kasus & Testimoni

- Setiap item portofolio/studi kasus memuat: judul kegiatan, kategori/jenis acara, label status (misalnya `Studi Kasus Konsep` atau `Proyek Awal`), ringkasan kebutuhan/tantangan, peran IdeaCorner, dan hasil/rencana output.
- Jika dilengkapi _filter_ kategori (seperti `Semua`, `Event Organizer`, `Konsep & Koordinasi`, `Jasa Pendukung`), daftar kartu diperbarui sesuai kategori terpilih dengan status _empty state_ yang rapi bila kosong.
- Testimoni menampilkan kutipan singkat beserta peran/konteks pemberi umpan balik secara jujur dan proporsional untuk tahap rintisan.

### 3.4 FAQ, Kontak, & Integrasi Eksternal

- Setiap item FAQ dapat dibuka/ditutup satu per satu atau mandiri via tombol aksesibel (`aria-expanded`), menampilkan jawaban ringkas dan praktis.
- Tombol WhatsApp membentuk URL `https://wa.me/<nomor>?text=<encoded_text>` yang menyertakan konteks layanan/pertanyaan bila dipilih.
- Tautan Instagram mengarah ke `https://www.instagram.com/ideacorner_management/` dengan atribut `target="_blank"` dan `rel="noopener noreferrer"`.

---

## 4. Kebutuhan Non-Fungsional

- **Responsivitas:** Tanpa _horizontal scroll_ pada lebar layar `375px`, `768px`, `1024px`, dan `1440px`.
- **Performa:** Menggunakan aset ringan/teroptimasi, transisi CSS yang halus, serta menghindari pemblokiran _render_ yang tidak perlu.
- **Aksesibilitas:** Urutan _heading_ (`H1` → `H2` → `H3`) konsisten, rasio kontras teks memenuhi standar keterbacaan, dan _keyboard focus_ terlihat pada tombol, tautan, serta _accordion_ FAQ.
- **SEO & Metadata:** `<title>`, `<meta name="description">`, dan tag _Open Graph_ dasar dalam Bahasa Indonesia yang relevan dengan IdeaCorner di Kota Padang.

---

## 5. Kriteria Penerimaan (_Acceptance Criteria_)

1. Seluruh bagian utama tampil lengkap dalam Bahasa Indonesia tanpa teks _placeholder_ tak berlabel atau _lorem ipsum_.
2. Seluruh tautan internal dan eksternal (WhatsApp & Instagram `@ideacorner_management`) valid dan tidak menghasilkan _broken link_ atau _runtime error_.
3. Data konten terpusat pada modul data sehingga perubahan salinan teks tidak memerlukan bongkar pasang struktur komponen.
4. Proses _type-check_ dan _production build_ selesai tanpa _error_.
