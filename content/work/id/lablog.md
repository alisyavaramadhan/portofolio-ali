---
title: LabLog
summary: Pencatatan inventaris lab.
cover: /uploads/work/lablog.svg
sample: true
flagship: false
year: "2026"
role: Solo, skema, UI, dan deployment
timeline: 5 minggu
stack:
  - Laravel
  - Tailwind
  - MySQL
result: 40 pengguna per minggu; check-out 4 menit ke 1 menit
metrics:
  - label: Pengguna per minggu
    baseline: "0"
    mine: "40"
    delta: "+40"
  - label: Waktu check-out
    baseline: 4 menit
    mine: 1 menit
    delta: "-3 menit"
  - label: Barang hilang per semester
    baseline: "6"
    mine: "1"
    delta: "-5"
repo: https://example.com/lablog
scene: grid
sceneCaption: Baris inventaris dan status check-out. Data contoh.
order: 3
---

## Inventaris lab di kertas

Lab meminjamkan kamera dan board lewat buku kertas yang hanya bisa dibaca satu orang; barang hilang di antara semester.

## Yang sudah ada di lab

- Tanpa anggaran layanan berbayar; jalan di shared hosting.
- Mahasiswa memakai ponsel; Wi-Fi kampus putus.
- Tanpa kode barang; entri berupa nama dan foto.

## Meja check-out

**Laravel di hosting PHP lab.** Check-out butuh akun.

**Satu layar check-out.** Barang, nama, tanggal kembali.

**Halaman server-rendered.** Jalan saat Wi-Fi putus.

## Yang masih kurang

Setelah lima minggu, 40 mahasiswa memakainya; check-out sekitar satu menit. Tamu tetap memakai buku kertas.

**Berikutnya.** Label QR sejak hari pertama; mengetik nama barang paling lambat.
