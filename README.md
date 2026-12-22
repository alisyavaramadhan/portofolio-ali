# Portofolio Ali Syava Ramadhan

Situs portofolio dua bahasa untuk Ali Syava Ramadhan, mahasiswa Informatika UNESA yang mencari magang di bidang computer vision, audio, dan full-stack ML.

Dibangun dengan Next.js 16 (App Router, TypeScript), Three.js lewat React Three Fiber, dan CSS tokens bertema Midnight. Konten dikelola lewat Sveltia CMS di `/admin`.

- **Situs live:** https://portofolio-ali-jet.vercel.app
- **Repo GitHub:** https://github.com/alisyavaramadhan/portofolio-ali

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Alamat lain:

| Alamat | Isi |
| --- | --- |
| `/` | dialihkan ke `/en` |
| `/en`, `/id` | beranda English dan Indonesia |
| `/en/work/<slug>`, `/id/work/<slug>` | studi kasus (`crackscan`, `siren`, `lablog` saat ini contoh) |
| `/admin` | Sveltia CMS |
| `/sitemap.xml`, `/robots.txt` | SEO |

Perintah lain:

```bash
npm run typecheck   # cek TypeScript
npm run build       # build produksi
npm run start       # jalankan hasil build
```

## Konten

Semua teks dan data ada di folder `content/` dalam format Markdown + frontmatter, divalidasi dengan Zod (`lib/schema.ts`).

| Koleksi CMS | Lokasi file |
| --- | --- |
| Proyek | `content/work/{en,id}/<slug>.md` |
| Pengalaman | `content/experience/{en,id}/<slug>.md` |
| Kursus dan penghargaan | `content/credentials/{en,id}/<slug>.md` |
| Halaman dan beranda | `content/pages/{en,id}/site.md` |

Panduan lengkap mengisi konten lewat CMS ada di [CARA-INPUT.md](CARA-INPUT.md).

## CMS

Konfigurasi ada di `public/admin/config.yml` dan memakai backend GitHub dengan mode lokal (File System Access API) untuk development. Untuk mengedit di komputer:

1. Jalankan `npm run dev`.
2. Buka `http://localhost:3000/admin` di Chrome atau Edge.
3. Klik **Work with Local Repository**, lalu pilih folder proyek ini.

Untuk CMS online, `repo` di `public/admin/config.yml` sudah mengarah ke `alisyavaramadhan/portofolio-ali`. Di produksi, buka `/admin` lalu pilih **Sign In Using Access Token** dengan GitHub Personal Access Token yang punya izin tulis ke repo (atau pasang OAuth GitHub App seperti dijelaskan di `CARA-INPUT.md`).

## Visual 3D

- Beranda memakai satu canvas WebGL fixed di belakang konten. Polanya berganti tiap chapter saat scroll: wave, drift, lattice, orbit, helix, bloom.
- Halaman studi kasus memakai canvas WebGL sendiri dengan pola `heatmap`, `waveform`, atau `grid` sesuai field **Visual 3D** di CMS.
- `prefers-reduced-motion`, `navigator.connection.saveData`, dan perangkat tanpa WebGL mendapat bidikan statis.

## Sebelum menerbitkan

- Ganti tiga studi kasus contoh (CrackScan, Siren, LabLog) dengan proyek nyata, lalu matikan sakelar **Proyek contoh** di CMS. Saat ini ketiganya bertanda `sample: true`, berlabel Sample/Contoh, dan tautan `repo`/`demo` mengarah ke `example.com`.
- `NEXT_PUBLIC_SITE_URL` di Vercel sudah diset ke `https://portofolio-ali-jet.vercel.app`; perbarui bila memakai domain kustom, lalu deploy ulang.
- Ganti CV di `public/cv/Ali-Syava-Ramadhan-CV.pdf` bila sudah ada versi baru.
- Periksa kembali email, GitHub, dan LinkedIn di `content/pages/{en,id}/site.md`.
