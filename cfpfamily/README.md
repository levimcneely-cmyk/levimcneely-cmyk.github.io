# CFP Family Bracket (levimcneely.com/cfpfamily)

A 2026–27 College Football Playoff bracket challenge for 16 of us (names live in config.js and backend/Code.gs).

- `index.html`: the whole page, with no build step. Results and live scores come from ESPN's public scoreboard.
- `config.js`: the Apps Script URL, the lock time, and the player names.
- `backend/Code.gs`: the Apps Script for the Google Sheet "CFP Family Bracket 2026-27" (levi@herdcoindy.com Drive).

## Hook up the backend (about 5 min)
1. Open the Sheet, then go to Extensions → Apps Script. Paste in `backend/Code.gs` and save.
2. Run `setup()` once and approve the prompt.
3. Optional: add PINs on the Players tab. If a PIN is blank, no PIN is needed.
4. Go to Deploy → New deployment → Web app. Set Execute as: Me and Who has access: Anyone.
5. Paste the `/exec` URL into `config.js` as `apiUrl`, then commit.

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
