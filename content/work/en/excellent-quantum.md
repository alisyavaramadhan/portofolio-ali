---
title: Excellent Quantum
summary: A tutoring institution site with five pages, program brochures, gallery and article feeds, and WhatsApp registration.
cover: /uploads/work/excellent-quantum.png
frame:
  kicker: PROJECT 01 / 08
  meta: NEXT.JS 14 / REACT / TAILWIND CSS
  title: Excellent Quantum
  label: SITE SCREENSHOT
sample: false
flagship: true
year: '2026'
projectType: client
role: Full-stack developer
teamSize: ''
timeline: '2026'
stack:
  - Next.js 14
  - React
  - Tailwind CSS
  - Vercel
result: Five-page site with a brochure carousel, API-backed gallery and article views, map, FAQ, and prefilled WhatsApp registration.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Study programs
    value: '5'
    visible: true
    order: null
  - label: Pages
    value: '5'
    visible: true
    order: null
  - label: Brochure slides
    value: '3'
    visible: false
    order: null
  - label: FAQ entries
    value: '4'
    visible: false
    order: null
gallery: []
video: ''
repo: ''
demo: https://excellent-quantum.vercel.app/
scene: heatmap
sceneCaption: Abstract dot lattice, drawn live in the browser.
order: 0
---

## A tutoring site for Excellent Quantum

Excellent Quantum is a tutoring institution in Surabaya for SD, SMP, SMA, and UTBK/SNBT preparation. The site puts its programs, brochures, location, and WhatsApp registration in one place. It runs on Next.js 14 with React and Tailwind CSS, deployed on Vercel.

## Five pages, one path to WhatsApp

The site has five pages: a home page with the learning method and five study programs, an about page with vision, mission, and a timeline, a gallery with a three-slide brochure carousel and category filters, an article page with search and topic filters, and a contact page with office details, a map link, and a FAQ. Every program card carries a prefilled WhatsApp message, so visitors can ask about a specific program without typing the context themselves.

## Content routes and next steps

Brochures, gallery items, and articles load through Next.js API routes (`/api/site-content`, `/api/gallery`, and `/api/articles`). The gallery and article lists currently return empty data, so the next step is filling them with real activity photos and posts from the institution. I would also add a content editor so staff can update the brochure order, gallery, and articles without touching code.
