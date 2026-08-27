# Advent of Code Challenges - Angular Project

This repository contains an Angular project where I solve the [Advent of Code](https://adventofcode.com/) challenges. The project is structured to solve each day's challenge from various years using Angular, providing a clean and organized solution for each puzzle.

## Overview

Advent of Code is an annual event where a programming puzzle is released every day in December. This repository contains Angular code to solve these puzzles, with each year and day organized in separate modules.

The goal of this project is to demonstrate my problem-solving skills and proficiency in Angular development, while also making use of TypeScript and other modern web technologies.

I have also made use of the Karma Jasmine testing framework to unit test as i go.

## Original repo

I started doing Advent of Code during lockdown, with my [original solutions](https://github.com/jamesshaw99/Advent-of-Code) completed in Java. As my day job is developing web apps, i decided that I would make use of my knowledge of angular for future advent of code events, with the plan to port my old java solutions into typescript

## Automation compliance

A small [backend](backend/) automates fetching puzzle inputs and puzzle descriptions from adventofcode.com so the app can run and display each day's challenge. I hadn't actually read the [r/adventofcode community automation guidelines](https://www.reddit.com/r/adventofcode/wiki/faqs/automation) until recently — sorry, Eric! Now that I have, here's how this repo complies:

- **Caching**: every puzzle input and description is cached to disk on first download (`backend/cache.js`) and never re-requested after that. This cache directory is gitignored and isn't part of the repo, so don't go looking for it in the source.
- **Throttled requests**: a day that isn't already cached is fetched one at a time, with a short pause between real requests, rather than all at once — see `getOrFetchInput` and the `/challenge/:year/batch` route in `backend/server.js`.
- **User-Agent**: every request to adventofcode.com identifies this repo and its maintainer via a custom `User-Agent` header (`AOC_USER_AGENT` in `backend/aoc-client.js`), so it's easy to tell what's making the request and who to contact about it.
- **No bulk scraping**: a day's full puzzle description is only fetched when that specific day's page is actually opened (`day.component.ts`), never for every day at once.