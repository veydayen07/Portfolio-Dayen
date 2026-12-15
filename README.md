# Portfolio-Dayen

Website portfolio pribadi **Veydayen Fatzla Al Fiansyach** — IT Support, Control Room Engineer, Network & Infrastructure Specialist, serta Full-Stack Software Engineer.

Project ini dibangun sebagai landing page interaktif untuk menampilkan profil profesional, layanan, tech stack, studi kasus proyek (Software Engineering & IT Infrastructure), riwayat pengalaman kerja, sertifikasi, dan informasi kontak.

## Tech Stack

- **HTML5** — Struktur halaman semantik (`index.html`)
- **Tailwind CSS v4** (`@tailwindcss/cli`, `tailwindcss`) — Styling responsif dengan custom theme & utility classes
- **Vanilla JavaScript** (`src/main.js`) — Interaktivitas tanpa framework tambahan
- **Local Assets** — Ikon SVG logo tech stack (`assets/logos/`) dan gambar proyek (`assets/images/`)

## Fitur Utama

- **Navbar & Scrollspy:** Navigasi responsif (desktop & mobile) dengan indikator border aktif otomatis mengikuti section yang sedang dilihat.
- **Filterable Portfolio:** Kategori proyek dapat difilter (*All Projects*, *Software Engineering*, *IT Support & Infrastructure*).
- **Project Detail Modal:** Menampilkan ringkasan proyek, highlight teknis, serta link Live Demo / GitHub Repo.
- **Scroll Reveal & Quick Contact:** Animasi kemunculan section saat scroll dan tombol salin email sekali klik.

## Struktur Folder

```text
Portfolio-Dayen/
├── assets/
│   ├── images/        # Foto profil & screenshot/dokumentasi proyek
│   └── logos/         # Logo SVG resmi untuk bagian Tech Stack
├── dist/
│   └── output.css     # Hasil build Tailwind CSS (minified)
├── src/
│   ├── input.css      # Konfigurasi Tailwind v4 & custom CSS
│   └── main.js        # Logika modal, filter portfolio, scrollspy & navbar
├── index.html         # Halaman utama portfolio
└── package.json       # Konfigurasi dependencies & script build
```

## Cara Install & Menjalankan Secara Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) (disarankan versi LTS) & npm
- [Git](https://git-scm.com/)

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/veydayen07/Portfolio-Dayen.git
   cd Portfolio-Dayen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan Tailwind CSS dalam mode development (watch)**
   ```bash
   npm run dev
   ```
   *(Jika menggunakan Windows PowerShell dan eksekusi script `.ps1` dibatasi, gunakan `npm.cmd run dev`.)*

4. **Build CSS untuk production (minified)**
   ```bash
   npm run build
   ```
   *(Atau `npm.cmd run build` di Windows PowerShell.)*

5. **Buka di browser**
   Buka file `index.html` langsung di browser, gunakan ekstensi **Live Server** di VS Code, atau jalankan server lokal sederhana:
   ```bash
   npx serve .
   ```
