# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), written in TypeScript.

## What is Advent of Code?

[Advent of Code](https://adventofcode.com/2026/about) is an Advent calendar of small programming puzzles created by [Eric Wastl](https://was.tl/). Starting on December 1st, a new puzzle unlocks each day at midnight EST (UTC-5).

Each puzzle has two parts:

1. **Part one** introduces the problem and asks for an answer computed from your personal puzzle input.
2. **Part two** unlocks after you solve part one. It usually twists the problem in a way that rewards a better approach.

Each part solved earns a star. The puzzles can be solved in any programming language, and every participant gets a different input, so the answers differ too.

People take part for different reasons: interview prep, learning a new language, practicing algorithms, competing on the leaderboard, or just for fun.

## Repository structure

Each day gets its own folder:

```
.
├── day01/
│   ├── solution.ts     # solution code for both parts
│   ├── example.txt     # example input from the puzzle description
│   └── input.txt       # personal puzzle input (not committed)
├── day02/
│   └── ...
└── README.md
```

## How to run

Requires **Node.js 24+**, which runs TypeScript files directly (type stripping), so there is no build step.

```bash
npm install                  # installs TypeScript and Node types (for type-checking only)
node day01/solution.ts       # run a day's solution
npm run typecheck            # type-check the whole repo with tsc
```

Because Node only strips types, stick to erasable TypeScript syntax: no `enum`, `namespace` or constructor parameter properties. `tsconfig.json` enforces this with `erasableSyntaxOnly`.

## Progress

| Day | Puzzle | Part 1 | Part 2 |
| --- | ------ | :----: | :----: |
| 01  |        | ✅      | ✅    |
| 02  |        | ✅      | ✅    |
| 03  |        | ✅      | ✅    |

## A note on puzzle inputs

Advent of Code asks participants not to share their puzzle inputs or the puzzle text. Inputs stay local (`input.txt` files are git-ignored), and only the solution code is committed.
