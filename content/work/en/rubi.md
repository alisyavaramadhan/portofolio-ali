---
title: Rubi
summary: A community forum with threads, voting, moderation, polls, and events.
cover: /uploads/work/rubi.png
frame:
  kicker: PROJECT 02 / 08
  meta: LARAVEL 12 / BLADE / TAILWIND CSS
  title: Rubi
  label: SITE SCREENSHOT
sample: false
flagship: false
year: '2025'
projectType: course
role: Group project, full-stack
teamSize: ''
timeline: Semester 3
stack:
  - Laravel 12
  - Blade
  - Tailwind CSS
  - Alpine.js
result: Forum platform with role-based moderation, polls, and events.
problem: ''
contribution: ''
solution: ''
facts:
  - label: Domain models
    value: '18'
    visible: false
    order: null
  - label: Migrations
    value: '29'
    visible: false
    order: null
  - label: Blade views
    value: '58'
    visible: false
    order: null
  - label: Roles
    value: '3'
    visible: true
    order: null
gallery: []
video: ''
repo: https://github.com/alisyavaramadhan/rubi
demo: ''
scene: grid
sceneCaption: Abstract row grid, drawn live in the browser.
order: 1
---

## A forum for campus communities

Rubi is a community forum built with Laravel as a group project in my third semester. Threads, nested replies, categories, and tags give discussions a place to live, while upvotes and downvotes help useful posts rise.

## Three roles and a moderation queue

The platform separates users, moderators, and admins. Moderators work from a report queue, pin or lock threads, and apply bans with an expiry date. Admins manage tags, users, roles, and category requests. Notifications cover replies, mentions, messages, and badge awards.

## Polls, events, and profiles

Threads can carry polls with multiple options and optional end dates. Events support RSVP states (going, maybe, not going) and a maximum attendee count. Profiles collect a bio, avatar, reputation, badges, follows, and private messages with read status.

## Architecture and what I would test next

The codebase holds 18 models, 29 migrations, and 58 Blade views, split across public routes, authenticated actions, and an admin area. Feature tests cover authentication and profile flows. Next I would add tests around moderation, voting, and RSVP transitions so those paths are as safe to change as the auth screens.
