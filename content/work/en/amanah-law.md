---
title: Amanah Law
summary: An admin panel for a law firm's team profiles, education history, and services.
cover: /uploads/work/amanah-law.svg
sample: false
flagship: false
year: "2026"
role: Full-stack developer
timeline: April 2026
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Vite
result: Authenticated CRUD for users, team members, and services, with image uploads.
facts:
  - label: Domain models
    value: "4"
  - label: Migrations
    value: "6"
  - label: CRUD resources
    value: "3"
  - label: Image limit
    value: 2 MB
repo: https://github.com/alisyavaramadhan/amanahlaw
scene: heatmap
sceneCaption: Abstract dot lattice, drawn live in the browser.
order: 3
---

## The admin side of a law firm site

Amanah Law is a Laravel 12 admin panel for managing the content a law firm site needs: team members, their education history, services, and user accounts. It is built on the Laravel Breeze authentication scaffold with Blade, Tailwind CSS, and Vite.

## Four models, six migrations

The schema is small and direct. User carries a level field. Team stores a name, slogan, and image path. Education belongs to a team and records institution, degree, and major. Service stores a name and description.

## CRUD with image uploads

Users, teams, and services each have an authenticated CRUD resource. The team form validates the name, slogan, an image up to 2 MB, and a list of education entries in one request. Uploaded images are stored on the public disk. Editing a team replaces its education rows, and a new image deletes the old file.

## What the repository does not include

The public root route is still the default Laravel welcome page. The repository holds the admin side only: there are no public-facing law firm pages, no seeded public content, and no hosted demo linked here. Next I would add the public pages, authorization policies beyond simple authentication, and feature tests for the team upload flow.
