---
name: ideacorner-web-builder
description: Skill panduan kerja untuk OpenCode saat merancang, menulis, memodifikasi, dan meninjau kode website profil serta portofolio IdeaCorner (@ideacorner_management), usaha rintisan jasa dan Event Organizer (EO) di Kota Padang, di dalam VS Code.
---

# Skill: IdeaCorner Web Builder

Gunakan panduan ini setiap kali mengerjakan tugas terkait website profil dan portofolio **IdeaCorner** menggunakan **OpenCode** di **VS Code**.

## 1. Sumber Rujukan Wajib

- Selalu rujuk `docs/PRD.md` dan `docs/MVP.md` sebagai acuan ruang lingkup dan prioritas fitur.
- Jangan menambahkan fitur di luar MVP (seperti _backend_, _login_, atau kalkulator harga kompleks) kecuali diminta secara eksplisit.

## 2. Identitas & Karakter Konten IdeaCorner

- **Nama Usaha:** IdeaCorner (`@ideacorner_management`)
- **Bidang:** Jasa & _Event Organizer_ (EO) / pengelolaan kegiatan.
- **Lokasi:** Kota Padang, Sumatera Barat (dan area sekitar sesuai kesepakatan).
- **Gaya Komunikasi:** Gunakan Bahasa Indonesia yang jelas, profesional, hangat, dan lugas.
- **Kejujuran Konteks Rintisan:** Posiskan IdeaCorner sebagai usaha rintisan kecil yang bertumbuh dan terstruktur—hindari klaim palsu seolah perusahaan multinasional atau memiliki ratusan klien besar.
- **Label Portofolio:** Jika proyek atau studi kasus merupakan skenario rencana/simulasi tahap awal, beri label yang jelas (misalnya `Konsep / Skenario`) agar tidak menyesatkan pengunjung.

## 3. Aturan Data & Penulisan Kode

- **Pisahkan Data dari Komponen:** Simpan seluruh daftar layanan, jenis acara, alur kerja, studi kasus, testimoni, FAQ, dan informasi kontak pada modul data terpisah (misalnya `src/data/ideacorner.ts`) alih-alih menuliskannya berulang di dalam _JSX/HTML_.
- **Dilarang Mengarang Data Kontak / Identitas:** Jangan mengarang nomor HP/WhatsApp, alamat jalan spesifik, nama orang/klien palsu seolah nyata, atau email resmi. Gunakan _placeholder_ yang jelas (misalnya `[Nomor WhatsApp IdeaCorner]`, `[Email Resmi IdeaCorner]`) dan gunakan tautan Instagram resmi `https://www.instagram.com/ideacorner_management/`.
- **Struktur Komponen Modular:** Pecah bagian halaman menjadi komponen terpisah yang mudah dibaca dan diedit di VS Code.

## 4. Aturan UI, Responsivitas, & Aksesibilitas

- **Mobile-First:** Rancang tata letak mulai dari layar kecil (`375px`) hingga _desktop_ (`1280px+`) dan cegah _horizontal overflow_.
- **Hierarki & Kontras:** Gunakan `H1` hanya untuk judul utama di Hero, lalu `H2` dan `H3` secara berurutan. Pastikan kontras warna teks dan tombol mudah dibaca.
- **Interaksi Ringan & Aksesibel:** Pastikan tombol menu _mobile_ dan _accordion_ FAQ menggunakan elemen semantik dan atribut aksesibilitas (`aria-expanded`, `aria-controls`) yang tepat.

## 5. Protokol Iterasi di VS Code + OpenCode

- Kerjakan perubahan secara bertahap dan terfokus per file/komponen agar _diff_ di VS Code mudah diperiksa.
- Setelah menulis atau mengubah kode, periksa kembali kesesuaian dengan `docs/MVP.md`, status tautan, dan hasil _type-check_ / _build_.
