# 75AttendanceCalc

A private, responsive attendance planner with a Liquid Glass-inspired interface. Quick calculator and subject tracking are separate modes; overall subject attendance is weighted by class count. Includes a future-class simulator, custom target, light/dark/system appearance, and local storage.

## Development

Requires Node.js 22 or newer.

    npm install
    npm run dev
    npm test
    npm run lint
    npm run build
    npm run preview

## Architecture

- src/math.ts: exact integer threshold arithmetic, validation, aggregation and simulation.
- src/math.test.ts: automated calculation tests.
- src/main.tsx: React components and local persistence.
- src/style.css: responsive glass styling and accessibility preferences.

Targets support two decimal places. Zero classes display no percentage. A 100% target cannot be recovered after an absence. Safe misses assume no additional attended classes. Data stays in the browser and is not synchronized across devices.

## Deployment

In repository Settings > Pages, select GitHub Actions as the source. The workflow tests and builds on pushes and pull requests, and deploys main to Pages. Expected URL: https://karthikbingi9.github.io/75attendancecalc/ .

See LICENSE for licensing.
