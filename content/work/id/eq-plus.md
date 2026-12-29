---
title: EQ+
summary: Manajemen bimbingan belajar dengan peran cabang, kelas, dan materi.
cover: /uploads/work/eq-plus.svg
frame:
  kicker: PROJECT 03 / 08
  meta: LARAVEL / INERTIA REACT / TAILWIND CSS
  title: EQ+
  label: APP SCREENSHOT
sample: false
flagship: false
year: '2024'
projectType: school
role: Proyek akhir, full-stack
teamSize: ''
timeline: Proyek akhir SMK
stack:
  - Laravel
  - Inertia React
  - Tailwind CSS
  - MySQL
result: Admin bimbingan belajar berbasis peran untuk cabang, kelas, materi, dan calon anggota.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Model domain
    value: '12'
    visible: false
    order: null
  - label: Halaman Inertia
    value: '30'
    visible: false
    order: null
  - label: Controller
    value: '14'
    visible: false
    order: null
  - label: Tingkat akses
    value: '4'
    visible: true
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/EQplus
demo: ''
scene: waveform
sceneCaption: Waveform abstrak empat lajur, satu untuk tiap tingkat akses.
order: 2
---

## Platform bimbingan belajar untuk Excellent Quantum

EQ+ adalah platform manajemen bimbingan belajar berbasis web untuk Excellent Quantum, dibuat sebagai tugas akhir SMK. Platform ini menyimpan materi pembelajaran dari sesi bimbingan dan mendukung administrasi cabang.

## Empat tingkat akses

Aplikasi mendefinisikan empat level: admin, kepala cabang, guru, dan siswa. Middleware level memeriksa nama rute saat ini terhadap izin yang tersimpan untuk level tersebut dan menampilkan halaman 403 bila akses tidak diizinkan. Menu juga disimpan di database, jadi tiap level melihat navigasinya sendiri.

## Cabang, kelas, dan materi

Model datanya mencakup cabang, kelas, mata pelajaran, data siswa, calon anggota, dan rangkuman materi. Rangkuman dibagi menjadi sub-bagian, dan gambar sub-bagian dapat diunggah. Setiap area punya halaman CRUD berbentuk layar Inertia React, bersama manajemen pengguna, menu, dan level.

## Stack dan langkah berikutnya

Back end memakai Laravel dengan Inertia dan React 18 di front end, styling Tailwind CSS, dan basis data MySQL. Repositori berisi 12 model, 14 controller, dan 30 halaman Inertia. Berikutnya saya ingin mendokumentasikan matriks peran di repo dan menambah feature test untuk pemeriksaan middleware.
