---
title: LabLog
summary: Inventory tracking for the lab.
cover: /uploads/work/lablog.svg
sample: true
flagship: false
year: "2026"
role: Solo, schema, UI, and deployment
timeline: 5 weeks
stack:
  - Laravel
  - Tailwind
  - MySQL
result: 40 weekly users; check-out 4 min to 1 min
metrics:
  - label: Weekly users
    baseline: "0"
    mine: "40"
    delta: "+40"
  - label: Check-out time
    baseline: 4 min
    mine: 1 min
    delta: "-3 min"
  - label: Items lost per semester
    baseline: "6"
    mine: "1"
    delta: "-5"
repo: https://example.com/lablog
scene: grid
sceneCaption: Inventory rows and check-out states. Sample data.
order: 3
---

## Lab inventory on paper

The lab lent cameras and boards in a paper notebook only one person could read; items went missing.

## What the lab had

- No hosted budget; it ran on shared hosting.
- Students use phones; campus Wi-Fi drops.
- No item codes; entries were names and photos.

## Check-out counter

**Laravel on lab hosting.** Check-out needed accounts.

**One screen for check-out.** Item, name, due date.

**Server-rendered pages.** Survives a Wi-Fi drop.

## Where it falls short

After five weeks, 40 students checked out gear in a minute. Guests still sign the notebook.

**Next time.** QR labels on day one; typing names is slow.
