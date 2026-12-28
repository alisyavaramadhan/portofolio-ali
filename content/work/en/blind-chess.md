---
title: Blind Chess
summary: A console chess game entered in algebraic notation, with the board hidden until the end.
cover: /uploads/work/blind-chess.svg
frame:
  kicker: PROJECT 05 / 08
  meta: C++ / CONSOLE APP
  title: Blind Chess
  label: TERMINAL SESSION
sample: false
flagship: false
year: "2025"
projectType: course
role: Individual project, C++
timeline: Data Structures final project
stack:
  - C++
  - CLI
result: Full legal move rules in C++, from castling to checkmate.
facts:
  - label: Lines of C++
    value: "2,324"
    visible: false
  - label: Piece types
    value: "6"
    visible: false
  - label: Source files
    value: "1"
    visible: false
  - label: Board
    value: 8 x 8
    visible: false
repo: https://github.com/alisyavaramadhan/Blind-Chess
scene: grid
sceneCaption: Abstract grid of rows, drawn live in the browser.
order: 4
---

## Chess without the board

Blind Chess is a console game for practising chess notation. Players type moves in algebraic notation, such as e4 or Nf3, and the program replies with the next turn. The board stays hidden during play and is printed once the game ends.

## Rules, not just moves

The program generates legal moves for all six piece types and checks whether a move leaves the king in check. It handles castling, en passant, and promotion such as e8=Q, and resolves ambiguous notation by looking at the current board. Check and checkmate are detected, and the score is recorded as 1-0, 0-1, or 1/2-1/2.

## Data structures in one file

The whole project sits in one C++ source file of 2,324 lines. It uses a queue for turn order, a stack for undo, a hash table keyed by board position, and a neighbour graph for the eight squares around each square. Typing undo steps back one move, and the history menu sorts finished games before displaying them.

## What I would change next

The game compiles as a single translation unit with g++ and reads from standard input. Next I would split it into modules, add a table of notation test cases around castling, en passant, and promotion, and add a build file so the project is easier to run on another machine.
