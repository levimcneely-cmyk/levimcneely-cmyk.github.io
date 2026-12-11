# The Anderson Cup (levimcneely.com/andersoncup)

Players: Levi, Ali, Theres, JC, DJ, Hillary, Adrie, and Nate, in four families (McNeely, Anderson, Blatherwick, Olson). /ncaa redirects here.

Our 2027 NCAA Tournament bracket challenge, built to work like the CBS Sports Bracket Challenge.

- `index.html`: the whole page, with no build step. Live scores and results come from ESPN's public scoreboard.
- `config.js`: the Apps Script URL, players, families, and defaults. The Sheet's Settings tab overrides lock, regions, and scoring.
- `backend/Code.gs`: the Apps Script for the Google Sheet "Anderson Cup 2027" (levi@herdcoindy.com Drive: https://docs.google.com/spreadsheets/d/1A-TcdXJmFKypWa2mxKyjiwrqbG7s9DtWhv9_VOd5Z1Q/edit).

## What it does
- **Brackets:** tap your name. The first time, you set a 4-number passcode (entered twice). Before the lock you need it to see or change your picks, and picks are hidden server-side. After the lock, every bracket is public, so tapping any name shows that person's bracket with no passcode.
- **Picking:** the full bracket shows on wide screens, and phones get one region at a time plus the Final Four. There's Quick Pick (favorites or random), a tiebreaker, and a warning about unsaved changes.
- **Standings:** before the lock, shows who's ready, by family. After it, there's an Individual view (points, max possible, champion, points by round, tiebreaker) and a Family view (average per person).
- **Group Picks:** who picked each team to reach each round.
- **Scores (like the CFP bracket):** live games first, then cards for each round showing halves, records, who picked whom, "busted here," a box score (team stats plus points, rebounds, and assists leaders), and TV and venue. Opening Round games get their own section. Everything refreshes every 30 seconds while games are live.
- **Trash Talk:** a message board.

**Resetting a passcode:** on the Players tab, clear that person's PinHash cell.

## Hook up the backend (about 5 min)
1. Open the Sheet, then go to Extensions → Apps Script. Paste in `backend/Code.gs` and save.
2. Run `setup()` once and approve the prompt.
3. Go to Deploy → New deployment → Web app. Set Execute as: Me and Who has access: Anyone.
4. Paste the `/exec` URL into `config.js` as `apiUrl`, then commit.

Until step 4 the page runs in test mode, with placeholder teams, and brackets save on that device only.
For testing, `?sim=4` fills in all 8 brackets and simulates results through the Elite Eight.

## Selection Sunday (Sun Mar 14, 2027)
1. In Apps Script, run `importFieldFromEspn()`. It fills the Teams tab. Then check the tab: there should be 76 rows, 16 seeds per region, and two rows sharing a region and seed for each Opening Round game.
2. On the Settings tab, set `Regions` in Final Four order: the 1st region plays the 2nd, and the 3rd plays the 4th.
3. Confirm `LockAt` is the first Round of 64 tip-off (default: Thu Mar 18, 12:00 PM ET).

## Scoring (Settings tab)
- `Points`: 1,2,4,8,16,32 (CBS default doubling). A perfect bracket scores 192.
- `Bonus`: `none`, `add` (+ the winner's seed), or `multiply` (× the winner's seed).
- Tiebreaker: the closest guess at the title game's total points, then the higher max possible.

## If ESPN gets a game wrong
On the Results tab, put the game id (from the Game Key tab) and the winner's name exactly as it appears on the Teams tab. That row overrides ESPN. `TitleTotal` on the Settings tab overrides the title-game total.
