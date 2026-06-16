# Hang

A simple calisthenics workout generator. Pick how many exercises you want, filter by body
part / difficulty / equipment, and get a random calisthenics workout with sets,
reps and how-to guidance. Refresh individual exercises (or all of them), and
lock the ones you like so they survive a reroll.

Runs on localhost now; built so it can become an installable PWA later.

## Stack

- **Svelte 5** + **Vite** — static frontend, no backend.
- Exercise catalog is plain data in `src/lib/exercises.js`.
- Settings persist in `localStorage`.
- Installable **PWA** (offline-capable) via `vite-plugin-pwa`.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build at http://localhost:4173
npm run icons    # regenerate PNG app icons from public/icon.svg
```

## PWA / installing on a phone

The service worker is **disabled during `npm run dev`** (to avoid stale caching)
and only active in a production build. To test install + offline:

```bash
npm run build && npm run preview   # serves the built PWA on http://localhost:4173
```

- **Desktop (Chrome/Edge):** an install icon appears in the address bar.
- **Phone:** serve the build over your network (`npm run preview -- --host`) or
  deploy it, open the URL on the phone, and use “Add to Home Screen”. iOS uses
  the `apple-touch-icon`; Android/Chrome uses the manifest icons.

App icons are generated from a single source, `public/icon.svg`
(`npm run icons` rebuilds the PNGs in `public/`).

## Structure

```
src/
  App.svelte            ← top-level screen + workout state
  app.css               ← theme variables + base styles
  lib/
    exercises.js        ← the exercise catalog (edit to add exercises)
    settings.js         ← settings store, persisted to localStorage
    generator.js        ← filtering + random selection / reroll logic
    ExerciseCard.svelte ← a single exercise card (expand for guidance)
    SettingsPanel.svelte← filters: count, body parts, difficulty, equipment
```

## Adding an exercise

Append an object to `EXERCISES` in `src/lib/exercises.js`:

```js
{
  id: 'unique-id',
  name: 'Exercise Name',
  bodyParts: ['chest', 'arms'],   // chest|back|shoulders|arms|core|legs
  difficulty: 'beginner',         // beginner|intermediate|advanced
  equipment: ['none'],            // none|bar|rings|parallettes|dip-station
  sets: 3,
  reps: '8–12',
  cues: ['Step 1...', 'Step 2...'],
}
```

## Roadmap

- Workout mode with a rest timer between sets.
- Progression / regression links per exercise.
- Session history.
```
