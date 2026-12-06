# Product Requirements Document (PRD) — Sate Madura Tegaldlimo

| Metadata | Detail |
| :--- | :--- |
| **Nama Proyek** | Landing Page Sate Madura Tegaldlimo |
| **Versi Dokumen** | 1.1 (Updated Technical Specs & Official WhatsApp) |
| **Status** | Siap Eksekusi (Ready for Implementation) |
| **Target Deployment** | Cloudflare Pages (Static Hosting, Zero Build Step) |
| **Tech Stack** | HTML5, CSS3 (`variables.css` + `style.css`), Vanilla JavaScript, Google Fonts (`Plus Jakarta Sans`), Font Awesome 6 |
| **Referensi Desain** | `DESIGN.md` & `variables.css` (Limón — Moody Brasserie under Candlelight) |

---

## 1. Ringkasan Produk & Tujuan (Overview & Goals)

### 1.1 Latar Belakang
Usaha kuliner **Sate Madura** yang berlokasi di **Tegaldlimo, Banyuwangi** membutuhkan landing page statis yang ringan, cepat diakses melalui perangkat seluler, dan memiliki tampilan visual berkelas. Website ini berfungsi sebagai katalog menu digital sekaligus pintu masuk utama untuk pemesanan harian maupun pesanan partai besar/acara melalui WhatsApp.

### 1.2 Tujuan Utama (Goals)
1. **Konversi Langsung ke WhatsApp:** Mengarahkan pengunjung langsung ke aplikasi WhatsApp nomor tujuan resmi **082232722066** (`https://wa.me/6282232722066`) dengan teks pesan otomatis sesuai tombol yang diklik.
2. **Informasi Menu & Layanan Jelas:** Menampilkan menu utama (Sate Ayam, Sate Kambing, Gulai Kambing, serta beberapa minuman) dan menegaskan layanan *"Menerima Pesanan Apapun"* (harian, katering, hajatan, syukuran).
3. **Kemudahan Akses Lokasi:** Memberikan informasi lokasi di Kecamatan Tegaldlimo, Kabupaten Banyuwangi beserta tautan langsung ke Google Maps.
4. **Performa & Deployment Tanpa Hambatan:** Dibangun dengan HTML, CSS, dan JavaScript murni tanpa *build step* agar dapat langsung di-deploy gratis ke Cloudflare Pages.

### 1.3 Bukan Tujuan (Non-Goals)
* Tidak ada sistem keranjang belanja (*shopping cart*) atau kalkulasi total harga otomatis di website.
* Tidak ada sistem pembayaran *online* (*payment gateway*), database, maupun halaman admin/backend.

---

## 2. Target Pengguna (Target Audience)

1. **Pelanggan Harian Lokal:** Warga sekitar Tegaldlimo dan Banyuwangi yang mencari makan siang/malam praktis dan ingin memesan lewat WhatsApp sebelum mengambil pesanan (*takeaway*) atau diantar.
2. **Penyelenggara Acara / Katering:** Warga, panitia acara, atau instansi di area Banyuwangi yang membutuhkan jasa boga Sate Madura atau Gulai Kambing untuk hajatan, tasyakuran, rapat, atau acara keluarga.

---

## 3. Arsitektur Informasi & Struktur Halaman (Page Structure)

Website terdiri dari satu halaman panjang (*single-page landing page*) dengan aliran kontras gelap-terang-gelap sesuai panduan `DESIGN.md`:

### 3.1 Top Navigation Bar (`#1d0b0d` — Black Olive)
* **Layout:** *Full-bleed* background `#1d0b0d`, tinggi ~`80px`, maksimal lebar konten `1200px` (`--page-max-width`).
* **Grup Navigasi Kiri:** `TENTANG`, `MENU`, `PESANAN`, `LOKASI` (`16px`, uppercase, tracking `0.64px`, warna `#fcf9f0`).
* **Wordmark Tengah:** `SATE MADURA` (`46px` pada desktop, font-weight `500`, uppercase, tracking `1.84px`, warna `#fcf9f0`).
* **Grup Navigasi Kanan:** Tombol isi Lemon Zest `#f7ea48` dengan teks `#1d0b0d` (radius `1px`, uppercase): **`CHAT WA`**. Ini satu-satunya ajakan WhatsApp utama di layar pertama.
* **Navigasi Mobile (≤1000px):** Grup navigasi kiri diganti tombol hamburger 44px (`aria-expanded`, `aria-controls="site-nav"`) yang membuka panel dropdown di bawah header. Panel berisi `TENTANG`, `MENU`, `PESANAN`, `LOKASI` bertumpuk, latar `#1d0b0d`, garis bawah `1px solid #dbe2dc`. Panel tertutup saat link diklik, tombol Esc ditekan, atau viewport melebar ke desktop.
* **Scrollspy:** Item navigasi aktif memakai warna Lemon Zest `#f7ea48` dengan `aria-current="location"`, mengikuti section yang berada di tengah viewport.

### 3.2 Hero Section (`#1d0b0d` — Black Olive)
* **Visual Latar:** Foto editorial sate bakar di atas bara arang dengan *overlay* gelap `#1d0b0d` (opacity 70–75%) tanpa kotak/plate di belakang teks.
* **Display Headline:** `SATE MADURA` (`75px` desktop / responsif mobile dengan `clamp()`, warna `#f7ea48` Lemon Zest, line-height `1.00`, tracking `4.5px`).
* **Sub-Headline:** `Sate asli khas Madura` (`20px`, sentence case, warna `#fcf9f0`, jarak `20px` di bawah headline).
* **Primary CTA Button:** Tautan ghost dengan border `1px solid #ffffff` dan teks `#fcf9f0` (radius `1px`, uppercase): **`LIHAT MENU`**, mengarah ke section menu (`#menu`) dengan *smooth scroll* tanpa menambahkan hash ke URL. Hero tidak lagi memuat tautan WhatsApp; ajakan pesan ada di tombol header.

### 3.2a Section Tentang Warung (`#fcf9f0` — Warm Cream)
* **Posisi:** Setelah hero, sebelum section menu. Anchor `#tentang`.
* **Section Heading:** `TENTANG WARUNG` (`36px`, weight `500`, tracking `1.08px`, warna `#103b15` Forest Ink).
* **Paragraf Pembuka:** `Warung Sate Madura Tegaldlimo buka sejak 2013, lebih dari sepuluh tahun melayani pelanggan di Tegaldlimo dan sekitarnya.`
* **Paragraf Pendukung:** `Sate ayam dan kambing dibakar di atas bara arang dengan bumbu kacang khas Madura. Buka setiap hari pukul 13.00 sampai 21.00.`
* **Gaya:** Tanpa foto, tanpa kartu, teks rata kiri maksimal `680px`, `19px`, warna `#103b15`, dipisahkan dari section menu oleh garis tipis `1px solid #dbe2dc`.

### 3.3 Section Menu Utama (`#fcf9f0` — Warm Cream)
* **Section Heading:** `MENU PILIHAN` (`36px`, weight `500`, tracking `1.08px`, warna `#103b15` Forest Ink) disertai paragraf pengantar singkat (`19px`, warna `#103b15`).
* **Grid Makanan Utama (3 Kolom Desktop, 1 Kolom Mobile, gap `30px`):**
  Setiap kartu berupa foto makanan rasio persegi (`1:1`) *edge-to-edge* tanpa bingkai, tanpa `border-radius` (`0px`), dan tanpa *drop-shadow*. Di bawah foto (`gap 30px`) terdapat judul (`20px`, weight `500`, `#103b15`), deskripsi singkat (`19px`, `#103b15`), dan harga sebagai teks biasa (`20px`, weight `500`, `#103b15`). Harga bukan tombol dan bukan tautan.
  1. **Sate Ayam:** `Rp15.000`. Potongan daging ayam pilihan dibakar di atas bara arang, disajikan dengan bumbu kacang khas Madura yang gurih, kecap manis, dan irisan bawang merah segar.
  2. **Sate Kambing:** `Rp30.000`. Daging kambing muda empuk yang dibakar matang merata dengan aroma bakaran khas, lengkap dengan pilihan bumbu kecap pedas atau bumbu kacang.
  3. **Gulai Kambing:** `Rp20.000`. Olahan daging dan jeroan kambing dalam kuah santan rempah kuning yang kental, hangat, dan kaya cita rasa khas tradisional.
* **Sub-Section Minuman (`#fcf9f0`):** Tanpa harga.
  Dipisahkan garis tipis `1px solid #dbe2dc` (Sage Mist). Menampilkan daftar minuman pendamping dalam tata letak bersih 2 kolom:
  * Es Teh / Teh Hangat
  * Es Jeruk / Jeruk Hangat
  * Air Mineral

### 3.4 Section Layanan Pesanan (`#1d0b0d` — Black Olive)
* **Tujuan:** Menegaskan proposisi nilai *"Menerima Pesanan Apapun"*.
* **Konten:**
  * Heading: `MENERIMA PESANAN APAPUN` (`36px`, `#fcf9f0`).
  * Deskripsi (`19px`, `#fcf9f0`): Melayani pembelian porsi satuan/harian maupun pesanan dalam jumlah besar untuk kebutuhan hajatan, pernikahan, tasyakuran, arisan, rapat kantor, hingga acara komunitas di wilayah Tegaldlimo dan sekitarnya. Porsi dan jenis paket dapat disesuaikan dengan anggaran.
  * Primary CTA Button (ghost outline `1px solid #ffffff`, teks `#fcf9f0`): **`KONSULTASI PESANAN ACARA`**.

### 3.5 Section Lokasi & Footer (`#1d0b0d` — Black Olive)
* **Konten Lokasi:**
  * Heading: `LOKASI KAMI` (`30px`, `#fcf9f0`).
  * Alamat: **Kecamatan Tegaldlimo, Kabupaten Banyuwangi, Jawa Timur** (disertai catatan jam operasional harian dan informasi pemesanan lebih awal untuk partai besar).
  * Tombol Ghost Outlined (`border: 1px solid #ffffff`, radius `1px`, teks `#fcf9f0`): **`BUKA DI GOOGLE MAPS`**.
* **Footer:** Garis pembatas tipis, hak cipta `© 2026 Sate Madura Tegaldlimo, Banyuwangi`.
* **Floating Utility Button:** Tautan bulat `48px × 48px` (`border-radius: 40px`), background `#103b15` (Forest Ink), ikon WhatsApp `#fcf9f0`, posisi tetap di pojok kanan bawah (`bottom: 24px; right: 24px`) tanpa bayangan (*zero shadow*). Muncul setelah pengguna scroll melewati hero (ambang `400px`) dan membuka template `general`. Tidak ada tombol kembali ke atas.

---

## 4. Spesifikasi Fungsional WhatsApp Integration

Seluruh interaksi pemesanan dikelola secara terpusat melalui file `script.js` menggunakan skema URL resmi `https://wa.me/6282232722066?text=<encoded_text>`.

### 4.1 Konfigurasi Terpusat (`CONFIG`)
`script.js` wajib menyediakan objek konfigurasi di bagian paling atas file:
* `whatsappNumber`: `"6282232722066"` (Konversi format internasional dari `082232722066`).
* `googleMapsUrl`: `"https://www.google.com/maps/search/?api=1&query=Tegaldlimo+Banyuwangi"` (Dapat diperbarui dengan tautan titik pin spesifik usaha).

### 4.2 Matriks Pesan Otomatis (`wa.me`)

| Pemicu Tombol (Trigger) | Tujuan URL & Template Teks Otomatis (Sebelum URL Encode) |
| :--- | :--- |
| **Navbar (`CHAT WA`) dan tombol WhatsApp melayang** | `https://wa.me/6282232722066?text=...`<br>`Halo Sate Madura Tegaldlimo, saya ingin memesan menu. Boleh info ketersediaan hari ini?` |
| **Section Pesanan (`KONSULTASI PESANAN ACARA`)** | `https://wa.me/6282232722066?text=...`<br>`Halo Sate Madura Tegaldlimo, saya ingin tanya/konsultasi untuk *pesanan acara/partai besar*.` |

---

## 5. Spesifikasi Desain, Token CSS & Aset Eksternal

### 5.1 Aturan Penggunaan Token (`variables.css`)
Sistem warna, skala tipografi, spasi, dan radius sudut pada `variables.css` sudah mencukupi kebutuhan produksi dengan ketentuan implementasi berikut:
1. **Gunakan `variables.css`, bukan `theme.css`:** File `theme.css` menggunakan direktif `@theme` khusus Tailwind v4 yang tidak berjalan langsung di browser tanpa kompilasi. Proyek ini wajib memuat `variables.css` secara langsung di `index.html` agar 100% statis dan siap di-deploy ke Cloudflare Pages.
2. **Perbaikan Sintaks CSS (`variables.css` baris 56):** Token `--element-gap: 15-20px;` tidak valid secara sintaksis di CSS dan wajib diperbaiki menjadi nilai tunggal `--element-gap: 16px;`.
3. **Substitusi Font `VenusCom`:** Karena font komersial `VenusCom` tidak tersedia di CDN publik, `index.html` wajib memuat Google Fonts **`Plus Jakarta Sans`** (weights: `300, 400, 500, 600, 700`) dan menempatkannya di urutan pertama pada variabel `--font-venuscom` di `variables.css`.

### 5.2 Aset Eksternal di Luar Token
1. **Nomor WhatsApp Tujuan:** Resmi menggunakan `082232722066` (`6282232722066`).
2. **Aset Foto Makanan:** Menggunakan foto placeholder beresolusi tinggi untuk Hero (sate bakar), Sate Ayam (`1:1`), Sate Kambing (`1:1`), dan Gulai Kambing (`1:1`) dengan struktur folder/URL yang mudah diganti foto asli milik penjual.
3. **Tautan Google Maps:** Menggunakan pencarian area `Tegaldlimo, Banyuwangi` sebagai default yang dapat diganti URL Google Maps titik warung spesifik kapan saja di `script.js`.

### 5.3 Aturan Kontras & Bentuk (Strict Rules)
* **Aturan Tombol Kuning:** Tombol berisi warna `#f7ea48` **hanya** ditempatkan di atas permukaan gelap `#1d0b0d`. Di atas permukaan terang `#fcf9f0`, aksi pemesanan wajib menggunakan tautan ghost teks `#103b15`.
* **Sudut Tajam (Unsoftened Edge):** Semua kartu gambar menggunakan `border-radius: 0px`; semua tombol menggunakan `border-radius: 1px`. Satu-satunya elemen bulat (`border-radius: 40px`) adalah tombol WhatsApp melayang.
* **Flat Elevation:** Dilarang menggunakan `box-shadow` atau gradien dekoratif pada tombol maupun kartu menu.

---

## 6. Spesifikasi Teknis & Struktur File

### 6.1 Struktur Direktori
```text
/
├── index.html      # Struktur semantik HTML5, integrasi Google Fonts & Font Awesome 6
├── variables.css   # Token desain dari DESIGN.md (dengan perbaikan --element-gap & Plus Jakarta Sans)
├── style.css       # Tata letak responsif, aturan gaya komponen sesuai DESIGN.md
└── script.js       # Konfigurasi nomor WA (6282232722066), generator link wa.me, dan tombol WhatsApp melayang
```

### 6.2 Kesiapan Cloudflare Pages
* Tidak memerlukan file konfigurasi build (`package.json` tidak diperlukan).
* Dapat langsung di-deploy melalui fitur *Direct Upload* maupun integrasi repositori Git di Cloudflare Pages dengan *Build command* kosong dan *Output directory* `/`.

---

## 7. Kriteria Penerimaan (Acceptance Criteria)

- [ ] File `variables.css` dimuat tanpa error sintaks (`--element-gap: 16px`) dan `Plus Jakarta Sans` terpasang sebagai font utama.
- [ ] Seluruh tautan WhatsApp (`CHAT WA` di header, `KONSULTASI PESANAN ACARA`, tombol melayang) membuka tab baru (`target="_blank" rel="noopener noreferrer"`) ke `https://wa.me/6282232722066` dengan teks pesan otomatis yang ter-encode dengan benar.
- [ ] Harga `Rp15.000`, `Rp30.000`, dan `Rp20.000` tampil sebagai teks di kartu menu, bukan tautan.
- [ ] Seluruh aturan kontras warna (`#1d0b0d`, `#fcf9f0`, `#f7ea48`, `#103b15`) dan sudut (`0px`/`1px`/`40px`) sesuai spesifikasi `DESIGN.md`.
- [ ] Tampilan responsif dan bebas *horizontal scroll* pada layar mobile (`360px`) maupun desktop (`1280px`).
- [ ] Siap di-deploy langsung ke Cloudflare Pages tanpa error di *console* browser.