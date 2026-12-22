---
title: CrackScan
summary: Concrete crack detection from phone photos.
cover: /uploads/work/crackscan.svg
sample: true
flagship: true
year: "2026"
role: Solo, end to end
timeline: 6 weeks
stack:
  - PyTorch
  - YOLOv8n
  - FastAPI
  - Tailwind
result: mAP@0.5 0.74, baseline 0.51
metrics:
  - label: mAP@0.5
    baseline: "0.51"
    mine: "0.74"
    delta: "+0.23"
  - label: False positives per image
    baseline: "2.4"
    mine: "1.1"
    delta: "-1.3"
  - label: Latency, CPU, 1080p
    baseline: 210 ms
    mine: 42 ms
    delta: "-168 ms"
repo: https://example.com/crackscan
demo: https://example.com/crackscan-demo
scene: heatmap
sceneCaption: Prediction density over a 1080p frame. Sample data.
order: 1
---

## The inspection backlog

Surabaya bridge and building inspections still rely on later photo review. On a 200-photo survey, inspectors disagreed on one crack in five.

## Cheap compute, noisy labels

- No GPU; free Colab tier.
- 4,180 phone photos, three cameras, uneven light.
- 2,280 negatives include joints and stains.
- A lab mate and I labelled them.

## Tiles before parameters

**YOLOv8n over YOLOv8m.** 3.1 times faster on CPU.

**640-pixel tiles, 20% overlap.** Downscaling 4K erased hairline cracks.

**Hard negatives.** Cut false positives by 38%.

## What the test set hides

Test photos share the training phones, flattering the score.

**Next time.** Independent annotators with a third adjudicator; test wet and night photos.
