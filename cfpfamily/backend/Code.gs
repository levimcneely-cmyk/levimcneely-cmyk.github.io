/**
 * CFP Family Bracket — backend for levimcneely.com/cfpfamily
 *
 * Setup (about 5 minutes):
 *  1. In the "CFP Family Bracket 2026-27" Google Sheet: Extensions → Apps Script.
 *  2. Replace everything in Code.gs with this file and save.
 *  3. Run setup() once (approve the permissions prompt). It creates the tabs.
 *  4. Optional: put a 4-digit PIN next to each name on the Players tab.
 *     Blank PIN = anyone can save that person's picks.
 *  5. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  6. Copy the /exec URL into cfpfamily/config.js (apiUrl).
 *  After editing this code later: Deploy → Manage deployments → edit → New version (keeps the URL).
 *
 * Tabs
 *  Picks    — one row per player, written by the site. Don't edit by hand unless fixing something.
 *  Players  — Player | PIN
 *  Results  — Game | Winner  (manual override; ESPN fills results automatically on the site)
 *             Game ids: r1a r1b r1c r1d qfa qfb qfc qfd sfa sfb fin
 *             Winner codes: UGA UTAH ND WAKE TEX TENN MIA BYU IU TTU IOWA BSU
 *  Settings — Key | Value. LockAt (ISO time) overrides the lock; TitleTotal overrides the
 *             title-game total points used for the tiebreaker.
 */

const LOCK_AT = '2026-12-17T23:59:00-05:00';
const PLAYERS = ['Ali', 'Levi', 'Deacon', 'Brady', 'Hillary', 'DJ', 'Beck', 'Griff', 'Ivy', 'JC', 'Theres', 'Nate', 'Adrie', 'Christopher', 'Tony', 'Mattie'];
const GAME_IDS = ['r1a','r1b','r1c','r1d','qfa','qfb','qfc','qfd','sfa','sfb','fin'];
const TEAM_CODES = ['UGA','UTAH','ND','WAKE','TEX','TENN','MIA','BYU','IU','TTU','IOWA','BSU'];

function setup() {
  const ss = SpreadsheetApp.getActive();
  const tab = (name, header) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(header);
    sh.setFrozenRows(1);
    return sh;
  };
  tab('Picks', ['Player', 'Picks', 'Champion', 'Tiebreak', 'Updated']);
  const players = tab('Players', ['Player', 'PIN']);
  if (players.getLastRow() === 1) PLAYERS.forEach(p => players.appendRow([p, '']));
  players.getRange('B:B').setNumberFormat('@');
  tab('Results', ['Game', 'Winner', 'Note']);
  const settings = tab('Settings', ['Key', 'Value']);
  if (settings.getLastRow() === 1) {
    settings.appendRow(['LockAt', LOCK_AT]);
    settings.appendRow(['TitleTotal', '']);
  }
  const blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function doGet() {
  return out_(state_());
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  const player = String(body.player || '');
  if (PLAYERS.indexOf(player) < 0) return out_({ ok: false, error: 'Unknown player' });
  if (!pinOk_(player, body.pin)) return out_({ ok: false, error: 'pin', message: 'That PIN doesn’t match.' });

  if (body.action === 'load') {
    const row = findRow_(player);
    if (!row) return out_({ ok: true, picks: null });
    return out_({ ok: true, picks: safeParse_(row.values[1]), tiebreak: row.values[3], updated: row.values[4] });
  }

  if (body.action === 'save') {
    if (new Date() >= lockAt_()) return out_({ ok: false, error: 'locked', message: 'Picks are locked.' });
    const picks = {};
    const src = body.picks || {};
    GAME_IDS.forEach(g => { if (TEAM_CODES.indexOf(src[g]) >= 0) picks[g] = src[g]; });
    const tb = parseInt(body.tiebreak, 10);
    const tiebreak = isNaN(tb) ? '' : Math.max(0, Math.min(200, tb));
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = SpreadsheetApp.getActive().getSheetByName('Picks');
      const rowVals = [player, JSON.stringify(picks), picks.fin || '', tiebreak, new Date()];
      const row = findRow_(player);
      if (row) sh.getRange(row.index, 1, 1, 5).setValues([rowVals]);
      else sh.appendRow(rowVals);
    } finally { lock.releaseLock(); }
    return out_({ ok: true, saved: Object.keys(picks).length });
  }

  return out_({ ok: false, error: 'Unknown action' });
}

function state_() {
  const ss = SpreadsheetApp.getActive();
  const locked = new Date() >= lockAt_();
  const picks = ss.getSheetByName('Picks').getDataRange().getValues().slice(1)
    .filter(r => PLAYERS.indexOf(r[0]) >= 0)
    .map(r => {
      const p = safeParse_(r[1]) || {};
      const base = { player: r[0], count: Object.keys(p).length, updated: r[4] };
      if (locked) { base.picks = p; base.tiebreak = r[3]; }
      return base;
    });
  const results = {};
  ss.getSheetByName('Results').getDataRange().getValues().slice(1).forEach(r => {
    const g = String(r[0]).trim(), w = String(r[1]).trim().toUpperCase();
    if (GAME_IDS.indexOf(g) >= 0 && TEAM_CODES.indexOf(w) >= 0) results[g] = w;
  });
  const pinPlayers = ss.getSheetByName('Players').getDataRange().getValues().slice(1)
    .filter(r => String(r[1]).trim() !== '').map(r => r[0]);
  const tt = setting_('TitleTotal');
  return {
    ok: true,
    locked,
    lockAt: lockAt_().toISOString(),
    picks,
    results,
    titleTotal: tt === '' ? null : Number(tt),
    pinPlayers
  };
}

function lockAt_() {
  const v = setting_('LockAt');
  const d = v instanceof Date ? v : new Date(v || LOCK_AT);
  return isNaN(d) ? new Date(LOCK_AT) : d;
}

function setting_(key) {
  const sh = SpreadsheetApp.getActive().getSheetByName('Settings');
  if (!sh) return '';
  const row = sh.getDataRange().getValues().find(r => r[0] === key);
  return row ? row[1] : '';
}

function pinOk_(player, pin) {
  const row = SpreadsheetApp.getActive().getSheetByName('Players').getDataRange().getValues()
    .find(r => r[0] === player);
  const want = row ? String(row[1]).trim() : '';
  return want === '' || String(pin || '').trim() === want;
}

function findRow_(player) {
  const vals = SpreadsheetApp.getActive().getSheetByName('Picks').getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) if (vals[i][0] === player) return { index: i + 1, values: vals[i] };
  return null;
}

function safeParse_(s) { try { return JSON.parse(s); } catch (e) { return null; } }

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
