---
title: Amanah Law
summary: A law firm homepage with an admin panel for team profiles, education history, and services.
cover: /uploads/work/amanah-law.png
frame:
  kicker: PROJECT 04 / 08
  meta: LARAVEL 12 / BLADE / TAILWIND CSS / VITE
  title: Amanah Law
  label: SITE SCREENSHOT
sample: false
flagship: false
year: '2026'
projectType: client
role: Full-stack developer
teamSize: ''
timeline: April 2026
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Vite
result: Law firm homepage and authenticated CRUD for users, team members, and services.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Domain models
    value: '4'
    visible: false
    order: null
  - label: Migrations
    value: '6'
    visible: false
    order: null
  - label: CRUD resources
    value: '3'
    visible: true
    order: null
  - label: Image limit
    value: 2 MB
    visible: false
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/amanahlaw
demo: ''
scene: heatmap
sceneCaption: Abstract dot lattice, drawn live in the browser.
order: 3
---

## The firm site and its admin panel

Amanah Law is a law firm website. The cover shows the public homepage. The repository linked here holds the admin panel: content management for team members, their education history, services, and user accounts. It is built on the Laravel Breeze authentication scaffold with Blade, Tailwind CSS, and Vite.

## Four models, six migrations

The schema is small and direct. User carries a level field. Team stores a name, slogan, and image path. Education belongs to a team and records institution, degree, and major. Service stores a name and description.

## CRUD with image uploads

Users, teams, and services each have an authenticated CRUD resource. The team form validates the name, slogan, an image up to 2 MB, and a list of education entries in one request. Uploaded images are stored on the public disk. Editing a team replaces its education rows, and a new image deletes the old file.

## Scope in the repository

The repository linked here covers the admin panel only. The public homepage shown in the cover is not part of that repo, and no hosted demo is linked. Next I would bring the public pages into the same repo, add authorization policies beyond simple authentication, and add feature tests for the team upload flow.
