# Retro Peloton

Cycling team manager at levimcneely.com/retropelo. Plain HTML, CSS, and JavaScript with no build step.

- `data.js`: teams, riders, ratings, 2026 results, stages, and Monument courses. Edit ratings here (order: climb, hills, sprint, time trial, cobbles, endurance).
- `engine.js`: race simulation, fatigue, transfers, academy, and season logic.
- `ui.js`: screens, pixel art, and sound.
- `sw.js`: offline support. After any change, raise the `?v=` number in `index.html` and the cache name in `sw.js`.

Careers save in the browser (`localStorage`). Settings has a save code for moving a career between devices. Rating changes apply to new careers only.
