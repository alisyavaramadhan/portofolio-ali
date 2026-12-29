---
title: Amanah Law
summary: Halaman publik firma hukum dengan panel admin untuk profil tim, riwayat pendidikan, dan layanan.
cover: /uploads/work/amanah-law.png
frame:
  kicker: PROJECT 04 / 08
  meta: LARAVEL 12 / BLADE / TAILWIND CSS / VITE
  title: Amanah Law
  label: SITE SCREENSHOT
sample: false
flagship: false
year: '2026'
projectType: client
role: Pengembang full-stack
teamSize: ''
timeline: April 2026
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Vite
result: Halaman publik firma hukum dan CRUD terautentikasi untuk pengguna, anggota tim, dan layanan.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Model domain
    value: '4'
    visible: false
    order: null
  - label: Migrasi
    value: '6'
    visible: false
    order: null
  - label: Sumber daya CRUD
    value: '3'
    visible: true
    order: null
  - label: Batas gambar
    value: 2 MB
    visible: false
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/amanahlaw
demo: ''
scene: heatmap
sceneCaption: Kisi titik abstrak, digambar langsung di browser.
order: 3
---

## Situs firma dan panel adminnya

Amanah Law adalah situs firma hukum. Sampul menampilkan halaman publiknya. Repositori yang ditautkan di sini berisi panel admin: pengelolaan konten untuk anggota tim, riwayat pendidikan mereka, layanan, dan akun pengguna. Panel dibangun di atas scaffold autentikasi Laravel Breeze dengan Blade, Tailwind CSS, dan Vite.

## Empat model, enam migrasi

Skemanya kecil dan langsung. User menyimpan field level. Team menyimpan nama, slogan, dan path gambar. Education milik sebuah tim dan mencatat institusi, gelar, dan jurusan. Service menyimpan nama dan deskripsi.

## CRUD dengan unggah gambar

Pengguna, tim, dan layanan masing-masing punya sumber daya CRUD terautentikasi. Form tim memvalidasi nama, slogan, gambar hingga 2 MB, dan daftar entri pendidikan dalam satu permintaan. Gambar yang diunggah disimpan di disk publik. Saat tim diperbarui, baris pendidikannya diganti, dan gambar baru menghapus berkas lama.

## Cakupan di repositori

Repositori yang ditautkan di sini hanya mencakup panel admin. Halaman publik yang tampil di sampul bukan bagian dari repo tersebut, dan belum ada demo yang dihosting yang ditautkan. Berikutnya saya ingin menyatukan halaman publik di repo yang sama, menambah policy otorisasi di luar autentikasi sederhana, dan feature test untuk alur unggah tim.
