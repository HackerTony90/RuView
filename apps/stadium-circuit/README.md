# Stadium Circuit

Interactive planner for visiting every **NFL**, **NBA**, **MLB**, and **NHL** home venue.

## What it does

- Plots all active major-league home venues on a map (real coordinates)
- Clusters teams by metro and optimizes an open route (nearest-neighbor + 2-opt)
- Recommends drive vs fly between metros and shows airport codes
- Estimates rough trip cost (tickets, lodging, food, ground, flights) by spend tier

Ticket figures are rounded published averages for planning — not live marketplace quotes.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
