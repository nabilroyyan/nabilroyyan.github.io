# Web Portofolio (Statis)

Portofolio pribadi berbasis **React + Vite + Tailwind CSS**, sepenuhnya **statis**
(tanpa backend / database). Semua konten tersimpan sebagai data lokal, dan ada
**editor konten di browser** untuk mengubah isi tanpa menyentuh kode.

## Menjalankan di lokal

```bash
npm install
npm run dev        # buka http://localhost:5173
```

- Portofolio: `/`
- Editor konten: `/#/admin`

## Cara mengubah konten

Ada 2 cara:

1. **Editor di browser** — buka `/#/admin`. Ubah profil, proyek, tools, sosial,
   pengalaman. Perubahan langsung terlihat di situs (tersimpan di `localStorage`
   browser kamu).
   - Untuk gambar, isi **path** seperti `/assets/proyek/baru.webp`
     (taruh file di `public/assets/...`), atau klik **Upload** (tersimpan sebagai
     data di browser — cocok untuk uji coba, tapi kurang ideal untuk situs online).
2. **Terapkan ke situs online** — di tab **Data**, klik **Export JSON**. Hasilnya
   `portfolio.json`. Ganti file `src/data/portfolio.json` dengan file itu, lalu:
   ```bash
   git add .
   git commit -m "Update konten"
   git push
   ```
   Situs akan otomatis ter-deploy ulang (lihat bagian GitHub Pages).

Kamu juga bisa mengedit `src/data/portfolio.json` langsung dengan teks editor.

## Struktur Konten (`src/data/portfolio.json`)

- `profile` — nama, headline, bio, teks tentang, foto hero, CV, statistik, kontak
- `tools[]` — daftar tools/keahlian (`name`, `category`, `image`, `sort_order`)
- `projectCategories[]` — kategori untuk filter proyek
- `projects[]` — proyek (`title`, `category`, `description`, `long_description`,
  `image`, `tech[]`, `demo_link`, `github_link`, `year`, `featured`, `sort_order`)
- `socials[]` — media sosial (`platform`, `url`, `icon` = nama Remix Icon)
- `experiences[]` — timeline pengalaman/keahlian

## Scripts

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Jalankan situs (Vite) di lokal |
| `npm run build` | Build ke `dist/` |
| `npm run preview` | Pratinjau hasil build |
| `npm run lint` | ESLint |

## Deploy ke GitHub Pages

Sudah ada workflow di `.github/workflows/deploy.yml`.

1. Push project ini ke GitHub (branch `main`).
2. Di repo, buka **Settings → Pages → Build and deployment → Source**, pilih
   **GitHub Actions**.
3. Setiap `git push` ke `main`, situs otomatis di-build dan dipublikasikan ke
   `https://<username>.github.io/<nama-repo>/`.
   - Workflow otomatis mengatur `base` path ke `/<nama-repo>/`.
   - Editor konten ada di `https://<username>.github.io/<nama-repo>/#/admin`.

> Kalau pakai domain sendiri atau user site (`<username>.github.io`), set `base`
> ke `/` saat build (tanpa env `VITE_BASE`).

## Catatan

- Routing memakai **HashRouter** (`/#/admin`) supaya aman di GitHub Pages tanpa
  konfigurasi tambahan.
- Form kontak memakai `mailto:` — saat dikirim, aplikasi email pengunjung terbuka.
  Kalau mau form yang benar-benar mengirim tanpa membuka email, bisa pakai layanan
  gratis seperti Formspree atau Web3Forms.
- Folder `server/` (Express + MySQL) dari versi sebelumnya masih ada di repo tapi
  **sudah tidak dipakai** untuk situs statis ini; boleh dihapus kapan saja.
