# The Anderson Cup (levimcneely.com/ncaa)

Our 2027 NCAA Tournament bracket challenge, built to work like the CBS Sports Bracket Challenge.

- `index.html`: the whole page, with no build step. Live scores and results come from ESPN's public scoreboard.
- `config.js`: the Apps Script URL plus defaults. The Sheet's Settings tab overrides the defaults.
- `backend/Code.gs`: the Apps Script for the Google Sheet "Anderson Cup 2027" (levi@herdcoindy.com Drive: https://docs.google.com/spreadsheets/d/1A-TcdXJmFKypWa2mxKyjiwrqbG7s9DtWhv9_VOd5Z1Q/edit).

## What it does
- **My Bracket:** pick all 63 games. The full bracket shows on wide screens, and phones get one region at a time plus the Final Four. Changing an early pick clears the later picks that depended on it. There's Quick pick (favorites or seed-weighted random), a title-game tiebreaker, unsaved-change warnings, and up to 3 brackets per person, each protected by a 4-digit PIN.
- **Standings:** before the lock, shows who's in and how complete each bracket is, with picks hidden server-side. After the lock, shows rank (with ties), points, max possible, champion pick (struck through once that team is out), points by round, and tiebreaker. Tap any bracket to see it marked right or wrong.
- **Group Picks:** the share of brackets picking each team to reach every round, up to champion.
- **Scores:** live and final scores from ESPN, with the share of the group that picked each team.
- **Trash Talk:** a message board. Posting requires a bracket on your device.
- **Rules:** built from the live scoring settings.

## Hook up the backend (about 5 min)
1. Open the Sheet, then go to Extensions → Apps Script. Paste in `backend/Code.gs` and save.
2. Run `setup()` once and approve the prompt.
3. Go to Deploy → New deployment → Web app. Set Execute as: Me and Who has access: Anyone.
4. Paste the `/exec` URL into `config.js` as `apiUrl`, then commit.

Until step 4 the page runs in test mode, with placeholder teams, and brackets save on that device only.
For testing, `?sim=4` adds 11 fake brackets and simulates results through the Elite Eight.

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
