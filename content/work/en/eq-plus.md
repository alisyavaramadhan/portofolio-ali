---
title: EQ+
summary: Tutoring management with branch roles, classes, and study materials.
cover: /uploads/work/eq-plus.svg
frame:
  kicker: PROJECT 03 / 08
  meta: LARAVEL / INERTIA REACT / TAILWIND CSS
  title: EQ+
  label: SITE SCREENSHOT
sample: false
flagship: false
year: '2024'
projectType: school
role: Final project, full-stack
teamSize: ''
timeline: SMK final project
stack:
  - Laravel
  - Inertia React
  - Tailwind CSS
  - MySQL
result: Role-based tutoring admin for branches, classes, materials, and prospective members.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Domain models
    value: '12'
    visible: false
    order: null
  - label: Inertia pages
    value: '30'
    visible: false
    order: null
  - label: Controllers
    value: '14'
    visible: false
    order: null
  - label: Access levels
    value: '4'
    visible: true
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/EQplus
demo: ''
scene: waveform
sceneCaption: Abstract waveform in four lanes, one per access level.
order: 2
---

## A tutoring platform for Excellent Quantum

EQ+ is a web-based tutoring management platform for Excellent Quantum, built as my final project at SMK. It holds learning materials from tutoring sessions and supports branch administration.

## Four access levels

The app defines four levels: admin, branch head (kepala cabang), teacher (guru), and student (siswa). A level middleware checks the current route name against the permissions stored for that level and returns a 403 page when access is not allowed. Menus are stored in the database too, so each level sees its own navigation.

## Branches, classes, and materials

The data model covers branches, classes, subjects, student data, prospective members, and learning summaries. Summaries are split into sections, and section images can be uploaded. Each area has CRUD pages built as Inertia React screens, alongside user, menu, and level management.

## Stack and next steps

The back end is Laravel with Inertia and React 18 on the front end, styled with Tailwind CSS and backed by MySQL. The repository contains 12 models, 14 controllers, and 30 Inertia pages. Next I would document the role matrix in the repo and add feature tests for the middleware checks.
