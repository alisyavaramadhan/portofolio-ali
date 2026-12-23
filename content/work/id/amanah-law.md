---
title: Amanah Law
summary: Panel admin untuk profil tim firma hukum, riwayat pendidikan, dan layanan.
cover: /uploads/work/amanah-law.svg
sample: false
flagship: false
year: "2026"
role: Pengembang full-stack
timeline: April 2026
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Vite
result: CRUD terautentikasi untuk pengguna, anggota tim, dan layanan, dengan unggah gambar.
facts:
  - label: Model domain
    value: "4"
  - label: Migrasi
    value: "6"
  - label: Sumber daya CRUD
    value: "3"
  - label: Batas gambar
    value: 2 MB
repo: https://github.com/alisyavaramadhan/amanahlaw
scene: heatmap
sceneCaption: Kisi titik abstrak, digambar langsung di browser.
order: 3
---

## Sisi admin untuk situs firma hukum

Amanah Law adalah panel admin Laravel 12 untuk mengelola konten yang dibutuhkan situs firma hukum: anggota tim, riwayat pendidikan mereka, layanan, dan akun pengguna. Dibangun di atas scaffold autentikasi Laravel Breeze dengan Blade, Tailwind CSS, dan Vite.

## Empat model, enam migrasi

Skemanya kecil dan langsung. User menyimpan field level. Team menyimpan nama, slogan, dan path gambar. Education milik sebuah tim dan mencatat institusi, gelar, dan jurusan. Service menyimpan nama dan deskripsi.

## CRUD dengan unggah gambar

Pengguna, tim, dan layanan masing-masing punya sumber daya CRUD terautentikasi. Form tim memvalidasi nama, slogan, gambar hingga 2 MB, dan daftar entri pendidikan dalam satu permintaan. Gambar yang diunggah disimpan di disk publik. Saat tim diperbarui, baris pendidikannya diganti, dan gambar baru menghapus berkas lama.

## Yang tidak ada di repositori

Rute root publik masih halaman selamat datang bawaan Laravel. Repositori hanya berisi sisi admin: belum ada halaman publik firma hukum, belum ada konten publik dari seeder, dan belum ada demo yang ditautkan di sini. Berikutnya saya ingin menambah halaman publik, policy otorisasi di luar autentikasi sederhana, dan feature test untuk alur unggah tim.
