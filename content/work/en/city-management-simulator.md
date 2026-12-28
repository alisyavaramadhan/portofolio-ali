---
title: City Management Simulator
summary: A console strategy game about keeping a city running for ten days.
cover: /uploads/work/city-management-simulator.svg
frame:
  kicker: PROJECT 06 / 08
  meta: C++ / CONSOLE APP
  title: City Management Simulator
  label: TERMINAL SESSION
sample: false
flagship: false
year: "2024"
projectType: course
role: Group project, C++
timeline: Semester 1 final project
stack:
  - C++
  - CLI
result: A ten-day city strategy game built around money, energy, population, and happiness.
facts:
  - label: Days per run
    value: "10"
  - label: Core resources
    value: "4"
  - label: Population groups
    value: "2"
  - label: Menu options
    value: "4"
    visible: false
scene: waveform
sceneCaption: Abstract waveform in four lanes, one per core resource.
order: 5
---

## Ten days as mayor

City Management Simulator is a console strategy game built as a group final project for the Fundamentals of Programming course. The player becomes temporary mayor for ten days and has to keep four core resources in balance: money, energy, population, and happiness.

## Policies, facilities, and random events

Each day the player sets policies and builds facilities that change those four resources. Random events can also hit the city during the ten days. After day ten, the ending depends on the state of the city. If money, population, or happiness reaches zero, the game ends early.

## Work is part of the model

Population is split into two groups: workers and unemployed. Unemployment drags the economy down, so the aim is to make sure everyone has a decent job. The help screen states that rule directly, which makes the simulation easy to explain to a new player.

## What I would add next

The game runs from a four-item console menu: Start New Game, Load, How to, and Exit. Next I would add automated tests around the daily resource transitions, make the end-of-game summary clearer, and move balance numbers into one place so the game is easier to tune.
