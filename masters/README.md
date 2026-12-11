# Masters Picks (levimcneely.com/masters)

The family Masters pool, in Augusta colors. After Thursday's round, everyone picks one golfer, one at a time, in Anderson Cup order. No two people can have the same golfer. The best finish takes the flag.

- `index.html`: the whole page, with no build step. Live scoring comes from ESPN's public golf scoreboard.
- `config.js`: the Apps Script URL, the pick window, the players, and Anderson Cup name matches.
- `backend/Code.gs`: the Apps Script for the Google Sheet "Masters Picks 2027" (levi@herdcoindy.com Drive: https://docs.google.com/spreadsheets/d/1Skioh6cgcgL93U2LcvQRuIdbcJfTEoPg5PpCrgRiJLU/edit).

## Tabs on the page
- **Leaderboard:** the family standings (who has whom, position, to par, today, thru) and the full Masters leaderboard, with each picked golfer tagged. It refreshes every minute during the tournament.
- **Picks:** the picking order with each person's Anderson Cup finish, who's on the clock, and the field sorted by Thursday's leaderboard. Tap your name, then Take. People who won't be around can save an auto-pick list of up to 8 golfers. When their turn comes, the site takes the first one still available.
- **The Flag:** every winner since 2014, from the physical flag, plus the tally. The current year shows up live once scoring starts.
- **Rules.**

## The picking order (automatic)
The page reads the Anderson Cup (`/ncaa`, through its `config.js` and ESPN) and ranks people by their best bracket. It uses the same scoring and tiebreakers as the Anderson Cup standings. People with no bracket pick last. A bracket owner matches a player by first name, or by the extra names in `andersonCupNames` in `config.js`.

Once all 63 games are final, the first visit to the page writes that order to the `Order` setting on the Sheet, with a note. From then on the Sheet is the source of truth, so you can edit `Order` by hand any time.

## Hook up the backend (about 5 min)
1. Open the Sheet, then go to Extensions → Apps Script. Paste in `backend/Code.gs` and save.
2. Run `setup()` once and approve the prompt. It creates the tabs and loads the flag history.
3. Go to Deploy → New deployment → Web app. Set Execute as: Me and Who has access: Anyone.
4. Paste the `/exec` URL into `config.js` as `apiUrl`, then commit.

Until step 4 the page runs in test mode, with a demo field and order, and picks save only on that device. Use `?open` to try the picking window and `?locked&round=3` to try live scoring.

## Settings tab
- `OpenAt`: Thu Apr 8, 2027 at 8:00 PM ET. Push it later if Thursday's round runs long.
- `LockAt`: Fri Apr 9, 2027 at 7:30 AM ET. Set it to Friday's first tee time once tee times are out (usually Tuesday of Masters week).
- `Players`, `Order`: comma lists.

## Commissioner fixes (Picks tab)
- Undo a pick: delete its row.
- Pick for someone: add a row with Player and Golfer (spelled as ESPN has it). ESPN_ID is optional but makes matching exact.
- Someone holding things up: move them later in `Order`.

## Ties
The better Sunday round wins. If that's tied too, the later pick wins. A playoff loser finishes 2nd. Missed cuts rank below everyone who made it, and WD/DQ rank last.
