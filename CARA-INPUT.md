# Cara Mengisi Konten Lewat CMS

Panduan singkat untuk mengubah teks, proyek, dan pengalaman di situs ini tanpa menyentuh kode. CMS yang dipakai adalah **Sveltia CMS** (gratis, open source) dan sudah terpasang di `/admin`.

> Situs ini dua bahasa: **English** di `/en` dan **Indonesia** di `/id`. Hampir semua teks punya dua versi. Di CMS, kamu bisa berpindah bahasa lewat menu bahasa di bagian atas editor.

---

## 1. Jalankan situs di komputer

Butuh Node.js 20 atau lebih baru dan browser Chrome atau Edge.

```bash
npm install
npm run dev
```

Lalu buka:

- Situs English: http://localhost:3000/en
- Situs Indonesia: http://localhost:3000/id
- CMS: http://localhost:3000/admin

Hentikan server dengan `Ctrl + C`.

---

## 2. Pertama kali membuka CMS (mode lokal)

1. Buka `http://localhost:3000/admin` di **Chrome atau Edge**. Firefox dan Safari belum mendukung mode edit lokal. Jangan buka lewat `file:///...` atau IP jaringan (`http://172.x.x.x:3000`); harus lewat `localhost`. Kalau port 3000 terpakai aplikasi lain, lihat baris `Local:` di terminal `npm run dev` dan pakai port itu (misalnya `http://localhost:3001/admin`).
2. Kamu akan melihat layar **Sveltia CMS** dengan tiga tombol. Klik tombol biru **Work with Local Repository**. Jangan klik **Sign In with GitHub** atau **Sign In Using Access Token** dulu: dua tombol itu untuk CMS online dan baru bisa dipakai setelah repo GitHub serta autentikasi diatur (lihat bagian 7).
3. Browser akan meminta izin dan membuka pemilih folder. Pilih folder root proyek ini, yaitu folder `7. Web Porto` yang berisi `package.json`, `content`, `public`, dan `.git` (bukan subfoldernya).
4. Jika muncul permintaan izin baca/tulis, klik **Allow** / **Izinkan**. Bisa juga klik ikon gembok di kiri address bar → izin File editing → Allow.

Setelah itu CMS langsung terbuka dan setiap perubahan disimpan ke file di folder `content/`. Halaman di `localhost:3000` akan otomatis memuat ulang.

> CMS hanya menulis file. Ia tidak melakukan `git commit` kecuali kamu menyalakannya di **Settings → Developer → Commit Changes to Git**. Biasanya lebih aman commit sendiri lewat Git setelah mengecek perubahan.

---

## 3. Apa yang bisa diubah

Di sidebar CMS ada empat koleksi:

| Koleksi | Isi | File di proyek |
| --- | --- | --- |
| **Proyek** | Studi kasus: Excellent Quantum, Rubi, EQ+, Amanah Law, Blind Chess, City Management Simulator, Recipe App, Sigma | `content/work/<bahasa>/<slug>.md` |
| **Pengalaman** | Pekerjaan, riset, magang | `content/experience/<bahasa>/<slug>.md` |
| **Kursus dan penghargaan** | Kursus dan lomba | `content/credentials/<bahasa>/<slug>.md` |
| **Halaman → Situs dan beranda** | Judul hero, fakta singkat, bagian-bagian beranda, kontak, footer | `content/pages/<bahasa>/site.md` |

### Proyek

Setiap proyek punya:

- **Judul, ringkasan satu kalimat, tahun, peran, durasi, tech stack, hasil utama.** Tampil di kartu beranda, halaman `/work`, dan di kepala halaman studi kasus.
- **Gambar screenshot**: gambar landscape untuk kartu beranda, halaman `/work`, dan hero halaman studi kasus. Unggah screenshot bersih tanpa bingkai, rasio 3:2, lebar minimal 1200 px. Bingkai proyek dibuat otomatis oleh situs. Proyek unggulan tampil lebar penuh, proyek lain tampil sebagai thumbnail. Kalau dikosongkan, kartu tampil tanpa gambar dan hero studi kasus memakai visual 3D abstrak.
- **Bingkai screenshot**: teks yang tampil di bingkai screenshot: kanan atas (teknologi), kiri bawah (judul), dan kanan bawah (label jenis screenshot). Ketiganya opsional; kosongkan untuk memakai nilai otomatis dari data proyek atau menyembunyikan label. Nomor proyek di kiri atas (misalnya `PROJECT 01 / 08`) dibuat otomatis dari urutan kronologis dan jumlah proyek, jadi tidak perlu diisi manual.
- **Fakta singkat**: daftar fakta (nama dan isi) yang tampil di bagian Sekilas pada halaman studi kasus. Fakta pertama dan kedua juga tampil di kartu proyek unggulan. Isi dengan fakta yang bisa diverifikasi, misalnya jumlah model, migrasi, atau baris kode. Jangan mengarang metrik atau persentase.
- **URL repository dan URL demo**: opsional, boleh dikosongkan. Tombol hanya muncul bila field-nya terisi.
- **Visual 3D**: pilih pola abstrak heatmap, waveform, atau grid sebagai visual cadangan di hero studi kasus saat gambar kartu kosong. Polanya bukan data proyek.
- **Caption visual**: satu kalimat di bawah visual 3D cadangan. Sebut polanya abstrak.
- **Urutan dalam tahun yang sama**: nomor proyek mengikuti urutan kronologis dari tahun terlama ke terbaru. Untuk proyek dengan tahun yang sama, angka **Urutan** kecil menandai proyek yang lebih awal. Di halaman `/work`, proyek selain unggulan ditampilkan dari yang terbaru ke terlama.
- **Isi studi kasus**: paragraf lengkap dengan heading, daftar, dan penekanan. Format Markdown.

### Pengalaman

Setiap pengalaman punya:

- **Organisasi, peran, periode, lokasi.** Tampil di daftar pengalaman pada beranda.
- **Logo organisasi**: opsional. Unggah PNG transparan persegi; logo tampil di pelat terang di samping nama organisasi. Kosongkan bila tidak ada.
- **Poin pekerjaan**: opsional, daftar singkat pencapaian atau tanggung jawab.
- **Urutan**: angka kecil tampil lebih dulu.

### Halaman

Semua teks beranda ada di satu file, dibagi per bagian: Hero, Karya, Kemampuan, Tentang, Pengalaman, Pendidikan, Kontak, Footer. Perhatikan *hint* di tiap field. Beberapa aturan supaya desain tetap rapi:

- **Judul hero**: maksimal 7 kata.
- **Kalimat di bawah judul hero**: maksimal 12 kata.
- **Fakta singkat**: harus pas 3 baris.
- **Kemampuan**: harus pas 4 area.
- **Tentang**: tulis 3 sampai 4 prinsip kerja; satu paragraf pendukung tampil di bawahnya. Jangan ulangi kalimat hero atau fakta singkat di sini.
- **Tautan tombol hero**: gunakan `/en/...` untuk versi English dan `/id/...` untuk versi Indonesia. Jangan tukar. Tombol di hero hanya satu, yaitu unduhan CV.

---

## 4. Mengelola proyek nyata

Delapan proyek di situs adalah proyek nyata dan sakelar **Proyek contoh** semuanya mati. Excellent Quantum adalah satu-satunya proyek unggulan dan tampil paling besar di beranda; beranda hanya menampilkan tiga proyek, sedangkan semua proyek ada di halaman `/en/work` dan `/id/work`. Fakta singkat diisi dari repo atau artefak yang bisa dicek, jadi tidak ada metrik karangan.

Untuk mengubah proyek:

1. Buka **Proyek**, lalu pilih proyeknya (misalnya **Rubi**).
2. Perbarui judul, ringkasan, peran, durasi, stack, hasil utama, dan isi studi kasus di bahasa English dan Indonesia.
3. Perbarui **Fakta singkat** dengan angka atau keterangan yang bisa diverifikasi. Minimal satu baris. Fakta pertama dan kedua tampil di kartu proyek unggulan.
4. Isi **URL repository** dan **URL demo** bila ada. Kosongkan bila belum ada.
5. Biarkan **Proyek unggulan** menyala di satu proyek saja. Kalau tidak ada yang menyala, proyek pertama menurut urutan kronologis yang tampil besar. Beranda menampilkan proyek unggulan di kartu besar dan dua proyek pertama menurut urutan kronologis di luar proyek unggulan (tahun terlama lebih dulu, lalu **Urutan dalam tahun yang sama**). Halaman `/work` menampilkan proyek unggulan lebih dulu, lalu proyek lain dari yang terbaru ke terlama.
6. Ganti **Gambar screenshot** dengan tangkapan layar bersih proyek (tanpa bingkai, rasio 3:2, lebar minimal 1200 px), lalu sesuaikan teks **Bingkai screenshot** bila perlu. Nomor proyek di bingkai dihitung otomatis.
7. Sesuaikan **Caption visual** dengan pola 3D cadangan yang dipilih.

Untuk menambah proyek baru, klik **New Proyek**. Untuk menghapus, buka menu titik tiga di editor. Untuk proyek sementara, nyalakan **Proyek contoh** agar label Contoh muncul.

> **Penting:** nama file adalah slug di URL. Mengubah judul tidak mengubah nama file yang sudah ada. Kalau membuat proyek baru, gunakan nama file huruf kecil tanpa spasi, misalnya `inventory-app`.

---

## 5. Gambar dan file

Gambar screenshot proyek diisi lewat field **Gambar screenshot** di koleksi Proyek. Saat mengunggah dari CMS, file masuk ke `public/uploads/` dan rujukannya ditulis otomatis sebagai `/uploads/nama-file`. Pakai screenshot bersih tanpa bingkai dengan lebar minimal 1200 px. Bingkai di sekeliling screenshot dirender otomatis oleh situs dari data proyek dan field **Bingkai screenshot**, jadi tidak perlu lagi menempelkan border atau teks proyek ke file gambar. Nomor proyek di bingkai mengikuti jumlah proyek dan urutan kronologis secara otomatis. Proyek unggulan dan proyek lain sama-sama tampil utuh 3:2, hanya berbeda ukuran.

Gambar screenshot yang sama tampil di kartu beranda, halaman `/work`, dan hero halaman studi kasus. Bila gambar screenshot kosong, hero studi kasus memakai visual 3D abstrak yang digambar browser (field **Visual 3D**). Delapan screenshot bersih saat ini ada di `public/uploads/work/`: Excellent Quantum, Rubi, Amanah Law, dan Recipe App memakai PNG; EQ+, Blind Chess, City Management Simulator, dan Sigma memakai SVG. Semua sudah tanpa bingkai. Ganti dengan tangkapan layar proyek asli terbaru saat sudah siap.

CV ada di `public/cv/Ali-Syava-Ramadhan-CV.pdf`. Untuk menggantinya, timpa file itu dengan nama yang sama. Jika nama file berubah, ubah field **Path CV** di Halaman.

---

## 6. Cek hasil sebelum lanjut

1. Simpan perubahan di CMS.
2. Buka `http://localhost:3000/en` dan `http://localhost:3000/id`, cek juga halaman studi kasus.
3. Pastikan tidak ada error saat build:

   ```bash
   npm run typecheck
   npm run build
   ```

Build akan gagal jika ada field wajib yang kosong atau formatnya salah, dan pesan errornya menyebut nama field.

---

## 7. Menerbitkan ke internet (nanti)

Situs ini dirancang untuk di-hosting di Vercel.

### a. Taruh kode di GitHub

```bash
git add .
git commit -m "Perbarui konten proyek"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

### b. Hubungkan sistem ke GitHub

1. Buka `public/admin/config.yml`.
2. Ganti baris berikut sesuai repo kamu:

   ```yaml
   backend:
     name: github
     repo: USERNAME/NAMA-REPO
     branch: main
   ```

3. Commit dan push lagi.

### c. Deploy ke Vercel

1. Buat akun di [vercel.com](https://vercel.com), klik **Add New → Project**, lalu pilih repo tadi.
2. Tambahkan environment variable `NEXT_PUBLIC_SITE_URL` berisi alamat produksi, misalnya `https://nama-domain-kamu.vercel.app`. Ini dipakai untuk sitemap, canonical, dan metadata.
3. Klik **Deploy**.

### d. Masuk ke CMS online

Buka `https://domain-kamu/admin`. Kamu bisa masuk dengan dua cara:

- **Sign In with GitHub:** situs ini sudah punya relay OAuth sendiri di `/api/oauth/auth` dan `/api/oauth/callback`. Supaya tombolnya bekerja, buat satu GitHub OAuth App sekali saja:
  1. Buka https://github.com/settings/applications/new.
  2. Isi **Application name** bebas, **Homepage URL** dengan `https://www.alisyavaramadhan.my.id`, dan **Authorization callback URL** dengan `https://www.alisyavaramadhan.my.id/api/oauth/callback`. Jika memakai domain lain, ganti keduanya sesuai domain aktif.
  3. Klik **Register application**, salin **Client ID**, lalu klik **Generate a new client secret** dan salin secret-nya.
  4. Di Vercel (Project → Settings → Environment Variables), tambahkan `GITHUB_CLIENT_ID` dan `GITHUB_CLIENT_SECRET` untuk Production, lalu redeploy.
  5. Buka `/admin` dan klik **Sign In with GitHub**. Popup akan membuka halaman izin GitHub lalu kembali dan otomatis masuk.
  Kalau nama domain berubah, perbarui callback URL di GitHub dan `base_url` di `public/admin/config.yml`.
- **Sign In Using Access Token:** buat GitHub Personal Access Token dengan izin tulis ke repo (classic: scope `repo`; fine-grained: Contents dan Pull requests Read and write), lalu tempel di kotak yang muncul. Cocok kalau hanya kamu yang mengedit dan belum ingin membuat OAuth App.

Setelah masuk, setiap perubahan di CMS akan di-commit ke GitHub dan Vercel otomatis menerbitkan ulang situs.

---

## 8. Masalah yang sering muncul

- **Halaman `localhost:3000/admin` tidak bisa dibuka / "This site can't be reached"** — server dev belum berjalan. Jalankan `npm run dev` di folder proyek, tunggu sampai muncul `Ready`, biarkan terminal itu terbuka, lalu buka `http://localhost:3000/admin` di Chrome/Edge.
- **Klik "Sign In with GitHub" lalu muncul pesan "Not Found" atau gagal** — pastikan `GITHUB_CLIENT_ID` dan `GITHUB_CLIENT_SECRET` sudah diisi di Vercel dan callback URL GitHub OAuth App adalah `https://www.alisyavaramadhan.my.id/api/oauth/callback` (sesuaikan dengan domain aktif). Jika belum diatur, pakai **Sign In Using Access Token**. Di komputer lokal, selalu pakai **Work with Local Repository**.
- **Tombol "Work with Local Repository" tidak ada atau tidak bisa memilih folder** — pastikan memakai Chrome/Edge terbaru, bukan mode incognito, buka lewat `localhost` (bukan IP), dan folder proyek sudah punya `.git` (sudah disiapkan; kalau terhapus, jalankan `git init` di folder proyek). Jika folder sudah dipilih tetapi CMS tidak muncul, refresh lalu pilih folder sekali lagi dan berikan izin edit.
- **Perubahan tidak muncul di situs** — pastikan `npm run dev` masih berjalan, lalu refresh keras dengan `Ctrl + Shift + R`.
- **Build gagal setelah edit** — baca pesan error; biasanya ada field wajib yang kosong atau daftar yang jumlahnya kurang. Kembalikan nilai di CMS lalu simpan ulang.
- **Ingin membatalkan perubahan terakhir** — lihat `git diff`, lalu `git checkout -- content/` untuk mengembalikan file konten.
- **Mengubah struktur field** — jangan hapus atau ganti nama field di CMS tanpa menyesuaikan `lib/schema.ts` dan komponen terkait, karena build memvalidasi isi konten.
