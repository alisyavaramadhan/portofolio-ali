# Portofolio Ali Syava Ramadhan

Situs portofolio dua bahasa untuk Ali Syava Ramadhan, mahasiswa Informatika UNESA yang mencari magang di bidang pengembangan web full-stack dan rekayasa perangkat lunak.

Dibangun dengan Next.js 16 (App Router, TypeScript), Three.js lewat React Three Fiber, dan CSS tokens bertema Midnight. Konten dikelola lewat Sveltia CMS di `/admin`.

- **Situs live:** https://www.alisyavaramadhan.my.id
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
| `/en/work`, `/id/work` | daftar lengkap semua proyek |
| `/en/work/<slug>`, `/id/work/<slug>` | studi kasus: `excellent-quantum`, `rubi`, `eq-plus`, `amanah-law`, `blind-chess`, `city-management-simulator`, `recipe-app`, `sigma` |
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

Untuk CMS online, `repo` di `public/admin/config.yml` sudah mengarah ke `alisyavaramadhan/portofolio-ali` dan `base_url` mengarah ke relay OAuth bawaan situs (`/api/oauth`). Di produksi, buka `/admin` lalu pilih **Sign In with GitHub**. Tombol ini butuh GitHub OAuth App yang sudah dihubungkan lewat environment variable `GITHUB_CLIENT_ID` dan `GITHUB_CLIENT_SECRET` di Vercel; langkah pendaftarannya ada di `CARA-INPUT.md` bagian 7d. Alternatif tanpa OAuth App: **Sign In Using Access Token** dengan GitHub Personal Access Token yang punya izin tulis ke repo.

## Visual 3D

- Beranda dan halaman `/en/work` serta `/id/work` memakai satu canvas WebGL fixed di belakang konten. Di beranda polanya berganti tiap chapter saat scroll: wave, drift, lattice, orbit, helix, bloom; di halaman `/work` partikel logo tetap tampil di belakang daftar proyek.
- Halaman studi kasus memakai gambar sampul (field **Gambar screenshot**) yang sama dengan kartu beranda sebagai hero. Bila gambar kartu kosong, hero memakai canvas WebGL dengan pola `heatmap`, `waveform`, atau `grid` sesuai field **Visual 3D** di CMS. Pola ini abstrak dan bukan visualisasi data proyek.
- `prefers-reduced-motion`, `navigator.connection.saveData`, dan perangkat tanpa WebGL mendapat bidikan statis.

## Proyek dan sampul

Delapan proyek di situs adalah proyek nyata: Excellent Quantum, Rubi, EQ+, Amanah Law, Blind Chess, City Management Simulator, Recipe App, dan Sigma. Semua bertanda `sample: false`, jadi label Sample/Contoh tidak muncul. Fakta singkat di setiap proyek diambil dari repo atau artefak yang bisa dicek, tanpa metrik karangan.

Nomor proyek dihitung kronologis dari tahun terlama ke terbaru; untuk tahun yang sama, **Urutan** kecil tampil lebih dulu. Beranda menampilkan proyek unggulan di kartu besar dan dua proyek pertama menurut urutan kronologis di luar proyek unggulan. Halaman `/en/work` dan `/id/work` menampilkan proyek unggulan lebih dulu, lalu proyek lain dari yang terbaru ke terlama, sementara nomor di bingkai tetap mengikuti urutan kronologis.

Sampul kartu beranda, halaman `/work`, dan hero halaman studi kasus memakai screenshot bersih yang sama di `public/uploads/work/` dengan rasio 3:2. Bingkai screenshot (nomor proyek, teknologi, judul, dan label jenis screenshot) dirender oleh komponen `ProjectFrame` dari data proyek, bukan menempel di file gambar. Nomor di kiri atas (misalnya `PROJECT 01 / 08`) dihitung otomatis dari urutan kronologis dan jumlah proyek; teknologi, judul, dan label jenis screenshot diatur lewat field **Bingkai screenshot** di CMS. Screenshot bersihnya:

- `excellent-quantum.png`, `rubi.png`, `amanah-law.png`, `recipe-app.png`: tangkapan layar asli situs Excellent Quantum, Rubi, halaman publik Amanah Law, dan empat layar desain Recipe App.
- `eq-plus.svg`, `blind-chess.svg`, `city-management-simulator.svg`, `sigma.svg`: tangkapan layar asli EQ+, Blind Chess, City Management Simulator, dan Sigma tanpa bingkai.

Ganti screenshot bersih dengan tangkapan layar asli terbaru saat tersedia. Foto lain atau demo yang belum ditautkan bisa ditambahkan lewat field **URL repository** dan **URL demo** di CMS.

3D field di latar beranda dan halaman `/work` menampilkan awan partikel berbentuk logo institusi pendidikan dan tempat kerja dari konten (`/uploads/logos/`). Logo berganti tiap 10 detik dan saat berpindah section. Transisi 1 detik membentuk pusaran bola partikel 3D yang berputar ke segala arah, melambat di tengah, lalu menyusun logo berikutnya; saat tampil, logo tidak diam dan bergerak halus di tempat. Warna partikel tetap memakai palet Midnight.

Logo perusahaan untuk bagian pengalaman ada di `public/uploads/logos/` (`camel-lab.png` dan `mcflyon.png`), masing-masing kanvas persegi 512 px dengan latar transparan. Logo institusi pendidikan (`unesa.png` dan `smkn-2-surabaya.png`) memakai format yang sama. Semua logo tampil di atas pelat terang agar warna aslinya tetap terbaca di tema Midnight.

## Sebelum menerbitkan

- Periksa kembali tahun, peran, dan durasi tiap proyek. Beberapa diisi dari bukti repo, jadi koreksi bila ada yang lebih tepat.
- Recipe App berisi empat layar konsep UI/UX di sampul, tanpa repo atau build; tahun dan detail prosesnya masih perlu dikonfirmasi.
- Repo Amanah Law hanya berisi panel admin; halaman publik di sampul belum ada di repo tersebut dan belum ada demo yang dihosting.
- `NEXT_PUBLIC_SITE_URL` di Vercel diset ke `https://www.alisyavaramadhan.my.id`; perbarui bila domain berubah, lalu deploy ulang.
- Ganti CV di `public/cv/Ali-Syava-Ramadhan-CV.pdf` bila sudah ada versi baru.
- Periksa kembali email, GitHub, dan LinkedIn di `content/pages/{en,id}/site.md`.
