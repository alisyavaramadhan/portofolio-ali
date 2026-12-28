---
title: City Management Simulator
summary: Gim strategi konsol tentang menjaga kota tetap berjalan selama sepuluh hari.
cover: /uploads/work/city-management-simulator.svg
frame:
  kicker: PROJECT 06 / 08
  meta: C++ / CONSOLE APP
  title: City Management Simulator
  label: TERMINAL SESSION
sample: false
flagship: false
year: "2024"
projectType: course
role: Proyek kelompok, C++
timeline: Proyek akhir Semester 1
stack:
  - C++
  - CLI
result: Gim strategi kota sepuluh hari dengan uang, energi, populasi, dan kebahagiaan.
facts:
  - label: Hari per permainan
    value: "10"
  - label: Komoditas utama
    value: "4"
  - label: Kelompok populasi
    value: "2"
  - label: Pilihan menu
    value: "4"
    visible: false
scene: waveform
sceneCaption: Waveform abstrak empat lajur, satu untuk tiap komoditas utama.
order: 5
---

## Sepuluh hari sebagai wali kota

City Management Simulator adalah gim strategi konsol yang dibuat sebagai proyek akhir kelompok untuk mata kuliah Dasar Pemrograman. Pemain menjadi wali kota sementara selama sepuluh hari dan harus menjaga empat komoditas utama tetap seimbang: uang, energi, populasi, dan kebahagiaan.

## Kebijakan, fasilitas, dan acara acak

Setiap hari pemain menetapkan kebijakan dan membangun fasilitas yang mengubah keempat komoditas tersebut. Acara acak juga bisa menghampiri kota selama sepuluh hari. Setelah hari kesepuluh, akhir permainan bergantung pada kondisi kota. Jika uang, populasi, atau kebahagiaan mencapai nol, permainan berakhir lebih cepat.

## Pekerjaan bagian dari model

Populasi dibagi menjadi dua kelompok: pekerja dan pengangguran. Pengangguran menekan ekonomi, jadi tujuannya adalah memastikan semua orang mendapat pekerjaan yang layak. Layar bantuan menyatakan aturan itu langsung, sehingga simulasinya mudah dijelaskan ke pemain baru.

## Yang ingin saya tambahkan berikutnya

Gim berjalan dari menu konsol berisi empat pilihan: Start New Game, Load, How to, dan Exit. Berikutnya saya ingin menambah tes otomatis untuk transisi komoditas harian, memperjelas ringkasan akhir permainan, dan mengumpulkan angka keseimbangan di satu tempat agar gim lebih mudah disetel.
