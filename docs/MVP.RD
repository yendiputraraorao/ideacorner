# Minimum Viable Product (MVP): IdeaCorner Website

## 1. Tujuan MVP
Menghasilkan versi pertama website profil & portofolio **IdeaCorner** (`@ideacorner_management`) yang utuh, responsif, berbahasa Indonesia, dan siap ditinjau sebagai portofolio web modern sekaligus titik awal kehadiran web bagi usaha jasa & EO rintisan di **Kota Padang**.

---

## 2. Cakupan Fitur MVP (In-Scope)

| ID | Fitur / Komponen | Detail Kelengkapan MVP |
| :--- | :--- | :--- |
| **MVP-01** | **Modul Data Terpusat** | File data tunggal berisi profil usaha (Padang, `@ideacorner_management`), 3 layanan utama, kategori jenis acara, alur kerja 4 langkah, 2–3 studi kasus/proyek awal, testimoni awal, FAQ inti, dan info kontak. |
| **MVP-02** | **Navbar & Hero** | Navigasi responsif + *mobile menu*, *badge* lokasi Padang, `H1` utama, *sub-headline*, dan CTA WhatsApp + CTA lihat layanan/portofolio. |
| **MVP-03** | **Tentang Kami** | Narasi awal merintis di Padang, komitmen kerja, dan 3 nilai utama (*Terarah Sejak Awal*, *Komunikasi Terbuka*, *Adaptif & Sigap*). |
| **MVP-04** | **Layanan & Jenis Acara** | 3 kartu layanan inti (EO & pengelolaan acara, perencanaan konsep & koordinasi teknis, jasa pendukung & operasional kegiatan) serta daftar jenis acara dan cakupan fleksibel. |
| **MVP-05** | **Alur Kerja 4 Langkah** | Tampilan berurutan `01. Diskusi & Pemetaan Ide` → `02. Rencana Konsep & Penawaran` → `03. Persiapan & Koordinasi` → `04. Eksekusi & Evaluasi Singkat`. |
| **MVP-06** | **Portofolio / Studi Kasus & Testimoni** | Minimal 2–3 kartu studi kasus/proyek (dengan label transparan `Konsep / Skenario` atau `Proyek Awal`) dan bagian testimoni singkat. |
| **MVP-07** | **FAQ Interaktif** | Komponen *accordion* buka-tutup untuk pertanyaan dasar (waktu *booking*, penyesuaian anggaran, DP/pembayaran, area Padang & sekitar). |
| **MVP-08** | **Kontak & Footer** | Bagian kontak dengan tautan WhatsApp dan Instagram `https://www.instagram.com/ideacorner_management/`, serta *footer* navigasi dan catatan transparansi. |

---

## 3. Di Luar Cakupan MVP (Out-of-Scope)
* Backend server, database, CMS dinamis, atau panel admin.
* Sistem *booking* otomatis, kalkulator harga instan, atau integrasi *payment gateway*.
* *Filter* multi-kategori kompleks, *light-box/modal* galeri besar, atau dukungan multi-bahasa.
* Animasi berat berbasis *library* besar yang berpotensi memperlambat *first load*.

---

## 4. Rencana Eksekusi Bertahap (VS Code + OpenCode)

### Langkah 1 — Persiapan Repositori & Dokumen
* Pastikan `docs/PRD.md`, `docs/MVP.md`, dan `skills/ideacorner-web-builder/SKILL.md` tersedia di proyek.
* Inisialisasi proyek frontend modern (Vite + React + TypeScript + Tailwind CSS) jika belum ada.

### Langkah 2 — Data & Kerangka Komponen
* Buat file data terpusat terlebih dahulu dengan *placeholder* yang jelas untuk data kontak sensitif/belum final (nomor WhatsApp, email, foto/dokumentasi).
* Bangun komponen *section* secara modular dan hubungkan ke data terpusat.

### Langkah 3 — Desain Visual & Responsivitas
* Terapkan palet warna, tipografi, *spacing*, dan tata letak *grid* responsif.
* Uji tampilan di lebar layar *mobile* (`375px`) dan *desktop* (`1280px+`).

### Langkah 4 — Integrasi Tautan & Verifikasi Akhir
* Periksa tautan WhatsApp, tautan Instagram `https://www.instagram.com/ideacorner_management/`, serta perilaku *accordion* FAQ dan *mobile menu*.
* Jalankan *type-check* dan *build* produksi untuk memastikan tidak ada *error*.

---

## 5. Checklist Verifikasi Rilis MVP
- [ ] Seluruh 8 item fitur (`MVP-01` s.d. `MVP-08`) tersedia dan berfungsi di halaman.
- [ ] Seluruh teks antarmuka dan konten menggunakan Bahasa Indonesia yang konsisten.
- [ ] Tautan `https://www.instagram.com/ideacorner_management/` dan tautan WhatsApp terpasang dengan benar.
- [ ] Tidak ada *horizontal overflow* di ukuran layar *mobile* maupun *desktop*.
- [ ] Perintah *build* proyek berhasil tanpa *error*.