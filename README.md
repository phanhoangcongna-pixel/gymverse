# GYMVERSE

A bilingual Vietnamese–English gym exercise library.

## Features
- Search exercises by English/Vietnamese name, muscle group, equipment, or description.
- Filter by muscle group, equipment, and experience level.
- Weekly workout schedule: build your own, or start from a 3, 4 or 6 day suggestion.
- A fixed 6-day program (`program.js`) with warm-ups, rest times, cardio and the original sheets.
- Exercise detail cards with step-by-step instructions and safety notes.
- Save favorites and workout history locally in the current browser using `localStorage`.
- No login, account, backend, or cloud profile is required.

## Run locally
Open `index.html` in a modern browser. The app is a static website and requires no build step.

## Privacy
Favorites and workout logs are stored only in the browser on the device being used. Clearing browser site data removes them. No analytics or user account is included.

## Images
Exercise images are stored in `assets/`. Pictures in `assets/exercises/` ending in `-sheet.webp` are crops from the schedule sheets; several warm-up ones are low resolution. Leg Swings still uses the built-in drawing.

## Publishing
`.github/workflows/pages.yml` deploys the site to GitHub Pages on every push to `main`.
