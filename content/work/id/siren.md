---
title: Siren
summary: Klasifikasi kerusakan mesin dari audio.
cover: /uploads/work/siren.svg
sample: true
flagship: false
year: "2026"
role: Solo, dataset, model, dan API
timeline: 4 minggu
stack:
  - librosa
  - scikit-learn
  - FastAPI
result: Akurasi 87% pada 1.200 klip, baseline 64%
metrics:
  - label: Akurasi
    baseline: 64%
    mine: 87%
    delta: "+23 poin"
  - label: False negative
    baseline: 31%
    mine: 14%
    delta: "-17 poin"
  - label: Macro F1
    baseline: "0,61"
    mine: "0,84"
    delta: "+0,23"
  - label: Latensi, CPU
    baseline: 320 ms
    mine: 180 ms
    delta: "-140 ms"
repo: https://example.com/siren
scene: waveform
sceneCaption: Empat kelas kerusakan pada klip lima detik. Data contoh.
order: 2
---

## Bunyi sulit dinamai

Tappet longgar dan bearing aus terdengar berbeda, tetapi sulit dideskripsikan. Saya merekam 1.200 klip dari tiga mesin.

## Bengkel, bukan studio

- Satu mikrofon ponsel, suara bengkel, tanpa label.
- Empat kelas, 300 klip per kelas.
- Jalan di laptop bengkel, bukan server.

## Band mel, campuran noise

**Mel spectrogram, bukan MFCC.** 64 band mempertahankan transient ketukan.

**Augmentasi noise.** Campuran rekaman bengkel menurunkan overfitting.

**CNN kecil setelah SVM.** Berjalan di bawah 200 ms per klip.

## Sesi yang terpisah

Satu mesin dipisahkan sepenuhnya, jadi training dan test tidak berbagi sesi.

**Berikutnya.** Catat RPM mesin; tanpa itu model belajar sesi, bukan hanya kerusakan.
