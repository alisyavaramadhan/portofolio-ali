---
title: Siren
summary: Engine fault classification from audio.
cover: /uploads/work/siren.svg
sample: true
flagship: false
year: "2026"
role: Solo, dataset, model, and API
timeline: 4 weeks
stack:
  - librosa
  - scikit-learn
  - FastAPI
result: 87% accuracy on 1,200 clips, 64% baseline
metrics:
  - label: Accuracy
    baseline: 64%
    mine: 87%
    delta: "+23 pts"
  - label: False negatives
    baseline: 31%
    mine: 14%
    delta: "-17 pts"
  - label: Macro F1
    baseline: "0.61"
    mine: "0.84"
    delta: "+0.23"
  - label: Latency, CPU
    baseline: 320 ms
    mine: 180 ms
    delta: "-140 ms"
repo: https://example.com/siren
scene: waveform
sceneCaption: Four fault classes across five-second clips. Sample data.
order: 2
---

## Sounds hard to name

A loose tappet and a worn bearing sound different, yet hard to describe. I recorded 1,200 clips across three engines.

## A workshop, not a studio

- One phone microphone, workshop noise, no labels.
- Four classes, 300 clips each.
- Ran on a workshop laptop.

## Mel bands, noise mixes

**Mel bands over MFCCs.** 64 bands kept the knock transient.

**Noise augmentation.** Mixing 40 workshop recordings cut overfitting.

**Small CNN over SVM.** Runs under 200 ms.

## No shared sessions

One engine was held out, so no shared sessions.

**Next time.** Log RPM; the model learns the session, not the fault.
