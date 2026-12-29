---
title: Rubi
summary: Forum komunitas dengan thread, vote, moderasi, polling, dan acara.
cover: /uploads/work/rubi.png
frame:
  kicker: PROJECT 02 / 08
  meta: LARAVEL 12 / BLADE / TAILWIND CSS
  title: Rubi
  label: APP SCREENSHOT
sample: false
flagship: false
year: '2025'
projectType: course
role: Proyek kelompok, full-stack
teamSize: ''
timeline: Semester 3
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Alpine.js
result: Platform forum dengan moderasi berbasis peran, polling, dan acara.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Model domain
    value: '18'
    visible: false
    order: null
  - label: Migrasi
    value: '29'
    visible: false
    order: null
  - label: Tampilan Blade
    value: '58'
    visible: false
    order: null
  - label: Peran
    value: '3'
    visible: true
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/rubi
demo: ''
scene: grid
sceneCaption: Grid baris abstrak, digambar langsung di browser.
order: 1
---

## Forum untuk komunitas kampus

Rubi adalah forum komunitas berbasis Laravel yang saya bangun dalam proyek kelompok semester 3. Thread, balasan bertingkat, kategori, dan tag memberi tempat untuk berdiskusi, sementara vote naik dan turun membantu postingan berguna lebih mudah ditemukan.

## Tiga peran dan antrean moderasi

Platform memisahkan pengguna, moderator, dan admin. Moderator bekerja dari antrean laporan, menandai pin atau mengunci thread, dan memberi ban dengan tanggal berakhir. Admin mengelola tag, pengguna, peran, dan permintaan kategori. Notifikasi mencakup balasan, mention, pesan, dan pemberian badge.

## Polling, acara, dan profil

Thread dapat membawa polling dengan beberapa pilihan dan tanggal berakhir opsional. Acara mendukung status RSVP (hadir, mungkin, tidak hadir) dan batas jumlah peserta. Profil memuat bio, avatar, reputasi, badge, follow, dan pesan pribadi dengan status baca.

## Arsitektur dan apa yang ingin saya uji berikutnya

Kode memuat 18 model, 29 migrasi, dan 58 tampilan Blade, terbagi antara rute publik, aksi terautentikasi, dan area admin. Feature test mencakup alur autentikasi dan profil. Berikutnya saya ingin menambah tes untuk moderasi, vote, dan transisi RSVP agar jalur itu sama amannya saat diubah.
