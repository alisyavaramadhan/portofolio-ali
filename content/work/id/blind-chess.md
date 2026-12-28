---
title: Blind Chess
summary: Gim catur konsol yang dimainkan dengan notasi aljabar, papannya tersembunyi sampai akhir.
cover: /uploads/work/blind-chess.svg
frame:
  kicker: PROJECT 05 / 08
  meta: C++ / CONSOLE APP
  title: Blind Chess
  label: TERMINAL SESSION
sample: false
flagship: false
year: "2025"
projectType: course
role: Proyek individu, C++
timeline: Proyek akhir Struktur Data
stack:
  - C++
  - CLI
result: Aturan langkah legal lengkap dalam C++, dari rokade sampai skakmat.
facts:
  - label: Baris C++
    value: "2.324"
    visible: false
  - label: Jenis bidak
    value: "6"
    visible: false
  - label: Berkas sumber
    value: "1"
    visible: false
  - label: Papan
    value: 8 x 8
    visible: false
repo: https://github.com/alisyavaramadhan/Blind-Chess
scene: grid
sceneCaption: Grid baris abstrak, digambar langsung di browser.
order: 4
---

## Catur tanpa papan

Blind Chess adalah gim konsol untuk berlatih notasi catur. Pemain mengetik langkah dalam notasi aljabar, seperti e4 atau Nf3, lalu program membalas dengan giliran berikutnya. Papan tetap tersembunyi selama permainan dan baru dicetak setelah permainan berakhir.

## Aturan, bukan sekadar langkah

Program menghasilkan langkah legal untuk keenam jenis bidak dan memeriksa apakah sebuah langkah membuat raja dalam posisi skak. Program menangani rokade, en passant, dan promosi seperti e8=Q, serta menyelesaikan notasi ambigu dengan melihat papan saat ini. Skak dan skakmat dideteksi, dan skor dicatat sebagai 1-0, 0-1, atau 1/2-1/2.

## Struktur data dalam satu berkas

Seluruh proyek berada dalam satu berkas sumber C++ berisi 2.324 baris. Program memakai queue untuk urutan giliran, stack untuk undo, hash table dengan kunci posisi papan, dan graf tetangga untuk delapan petak di sekitar tiap petak. Mengetik undo mundur satu langkah, dan menu riwayat mengurutkan permainan yang selesai sebelum menampilkannya.

## Yang ingin saya ubah berikutnya

Gim dikompilasi sebagai satu unit translasi dengan g++ dan membaca dari input standar. Berikutnya saya ingin memecahnya menjadi modul, menambah tabel kasus uji notasi untuk rokade, en passant, dan promosi, serta menambah build file agar proyek lebih mudah dijalankan di mesin lain.
