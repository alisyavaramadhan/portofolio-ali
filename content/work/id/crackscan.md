---
title: CrackScan
summary: Deteksi retak beton dari foto ponsel.
cover: /uploads/work/crackscan.svg
sample: true
flagship: true
year: "2026"
role: Solo, dari awal sampai akhir
timeline: 6 minggu
stack:
  - PyTorch
  - YOLOv8n
  - FastAPI
  - Tailwind
result: mAP@0.5 0,74, baseline 0,51
metrics:
  - label: mAP@0.5
    baseline: "0,51"
    mine: "0,74"
    delta: "+0,23"
  - label: False positive per gambar
    baseline: "2,4"
    mine: "1,1"
    delta: "-1,3"
  - label: Latensi, CPU, 1080p
    baseline: 210 ms
    mine: 42 ms
    delta: "-168 ms"
repo: https://example.com/crackscan
demo: https://example.com/crackscan-demo
scene: heatmap
sceneCaption: Kepadatan prediksi pada frame 1080p. Data contoh.
order: 1
---

## Tumpukan foto inspeksi

Inspeksi jembatan dan gedung di Surabaya masih mengandalkan foto yang dicek belakangan. Pada 200 foto, inspektur berbeda pendapat soal satu dari lima retak.

## Komputasi murah, label berisik

- Tanpa GPU. Colab gratis.
- 4.180 foto ponsel, tiga kamera, cahaya tidak rata.
- 2.280 negatif memuat sambungan dan noda.
- Satu rekan dan saya melabeli semuanya.

## Tile sebelum parameter

**YOLOv8n, bukan YOLOv8m.** Tiga kali lebih cepat di CPU.

**Tile 640 piksel, overlap 20%.** Mengecilkan 4K penuh menghapus retak rambut.

**Hard negative.** Menurunkan false positive 38%.

## Yang disembunyikan data uji

Skor test terlalu bagus karena ponselnya sama dengan training.

**Berikutnya.** Dua anotator independen dan satu penengah; uji foto basah dan malam.
