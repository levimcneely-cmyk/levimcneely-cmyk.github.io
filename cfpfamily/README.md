# CFP Family Bracket (levimcneely.com/cfpfamily)

A 2026–27 College Football Playoff bracket challenge for 16 of us (names live in config.js and backend/Code.gs).

- `index.html`: the whole page, with no build step. It's built iPhone-first: bottom tab bar, one round per page with swipe, autosave. On desktop it shows a two-sided CFP bracket with connector lines. Results, live scores, and box scores come from ESPN's public API.
- `manifest.webmanifest`, `icon.svg`, `apple-touch-icon.png`, `icon-512.png`: home-screen install.
- `social-card.png`: the preview card shown when the link is texted or shared.
- `config.js`: the Apps Script URL, the lock time, and the player names.
- `backend/Code.gs`: the Apps Script for the Google Sheet "CFP Family Bracket 2026-27" (levi@herdcoindy.com Drive).

## Hook up the backend (about 5 min)
1. Open the Sheet, then go to Extensions → Apps Script. Paste in `backend/Code.gs` and save.
2. Run `setup()` once and approve the prompt.
3. Go to Deploy → New deployment → Web app. Set Execute as: Me and Who has access: Anyone.
4. Paste the `/exec` URL into `config.js` as `apiUrl`, then commit.

Until step 5 the page runs in test mode, and picks save only on the device that made them.

## Rules
- Points per correct pick: first round 1, quarterfinals 2, semifinals 4, and title game 8. The maximum is 28.
- Ties are broken by the closest guess at total points in the title game.
- Picks lock at Thu Dec 17 at 11:59 PM ET. Other players' picks stay hidden until then, on the server side too.

## If ESPN gets a game wrong
Put the game id and the winner's code on the Results tab, and that row overrides ESPN.
- Game ids: r1a r1b r1c r1d qfa qfb qfc qfd sfa sfb fin
- Winner codes: UGA UTAH ND WAKE TEX TENN MIA BYU IU TTU IOWA BSU

`TitleTotal` on the Settings tab overrides the title-game total used for the tiebreaker.
