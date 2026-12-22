# Rencana kerja: website portofolio Ali Syava Ramadhan

Stack: Next.js 16 (App Router, TypeScript) + Three.js (React Three Fiber) + CSS tokens (Midnight).
CMS: Sveltia CMS, mode lokal (File System Access API). Deploy: Vercel.
Bahasa: English di `/en`, Indonesia di `/id`. Default English; `/` diarahkan ke `/en`.

## Keputusan desain

- Tema: Midnight (Hallmark), atmospheric, committed, dark, square, satu aksen azure.
- Bentuk halaman: Marquee Hero, body berupa index karya. Job: hire (magang).
- Hero: Poster, kanvas 3D penuh layar, teks di kiri bawah.
- 3D: satu canvas fixed di belakang beranda, enam chapter yang berubah saat scroll (wave di Hero, drift di Karya, lattice di Kemampuan, orbit di Tentang, helix di Pengalaman, bloom di Kontak); halaman studi kasus memakai canvas WebGL kedua (heatmap, waveform, grid).
- Fallback: frame statis untuk reduced motion, `saveData`, dan perangkat tanpa WebGL.
- Tidak ada foto. Tidak ada screenshot palsu. Visual utama adalah field 3D dan tipografi.
- Case study dummy ditandai `sample: true` dan diberi label "Sample" di UI.
- CMS mengontrol semua teks, termasuk hero, about, experience, dan case study.

## Fase

- [x] 1. Baca instruction.txt, CV, dan konteks skill.
- [x] 2. Simpan rencana di tasks.md.
- [x] 3. Scaffold Next.js + TypeScript + CSS tokens + font Mona Sans.
- [x] 4. Skema konten (Zod) + loader Markdown.
- [x] 5. Seed konten EN/ID: site, 3 case study (sample), experience, credentials.
- [x] 6. Halaman home: Nav, Hero, Work, Capabilities, About, Experience, Contact, Footer.
- [x] 7. Scene 3D: SceneRoot, wave, drift, lattice, orbit, helix, bloom, fallback reduced-motion/WebGL off; CaseScene untuk studi kasus.
- [x] 8. Halaman case study: cover, result, narrative, footer + next case.
- [x] 9. Metadata, hreflang, sitemap, robots, favicon, 404 kustom dua bahasa.
- [x] 10. CMS: /admin, config.yml, i18n, upload gambar.
- [x] 11. CARA-INPUT.md (panduan bahasa Indonesia).
- [x] 12. Jalankan build, lint Hallmark, render check 1280x800, perbaiki temuan.
- [x] 13. Log Hallmark + handoff.

## Perintah

- Dev: `npm run dev` lalu buka `http://localhost:3000`
- Build: `npm run build`
- CMS lokal: `http://localhost:3000/admin`
- Deploy: push ke GitHub, import repo di Vercel.

## Catatan

- Ganti ketiga case study dummy sebelum situs dipublikasikan.
- Ganti `repo` dan `site_url` di `public/admin/config.yml` setelah repo GitHub dibuat.
- Untuk edit dari HP nanti: deploy `sveltia-cms-auth` ke Cloudflare Workers, isi `base_url` di config.
