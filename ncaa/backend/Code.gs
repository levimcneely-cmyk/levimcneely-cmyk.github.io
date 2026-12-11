/**
 * The Anderson Cup — backend for levimcneely.com/ncaa
 *
 * Setup (about 5 minutes):
 *  1. In the "Anderson Cup 2027" Google Sheet: Extensions → Apps Script.
 *  2. Replace everything in Code.gs with this file and save.
 *  3. Run setup() once (approve the permissions prompt). It creates the tabs.
 *  4. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  5. Copy the /exec URL into ncaa/config.js (apiUrl).
 *  After editing this code later: Deploy → Manage deployments → edit → New version (keeps the URL).
 *
 * Selection Sunday (Mar 14, 2027):
 *  - Run importFieldFromEspn() to fill the Teams tab from ESPN, then eyeball it: 76 rows,
 *    16 seeds in each of 4 regions, and two rows sharing a region + seed for each Opening Round game.
 *  - Set Regions on the Settings tab in Final Four order (1st plays 2nd, 3rd plays 4th).
 *  - Or fill the Teams tab by hand: Region | Seed | Team | Short | ESPN_ID (ESPN_ID gives logos and live scores).
 *
 * Tabs
 *  Entries  — one row per bracket, written by the site. Delete a row to remove a bracket.
 *  Teams    — the field (see above).
 *  Results  — Game | Winner. Manual override; the site fills results from ESPN on its own.
 *             Game ids are on the Game Key tab. Winner = the team name exactly as on the Teams tab.
 *  Messages — the Trash Talk board. Delete a row to remove a post.
 *  Settings — Key | Value: LockAt, Regions, Points, Bonus (none/add/multiply), MaxBrackets,
 *             RequirePin (TRUE/FALSE), TitleTotal (overrides the title-game total for the tiebreaker).
 */

const DEFAULTS = {
  LockAt: '2027-03-18T12:00:00-04:00',
  Regions: 'East,South,West,Midwest',
  Points: '1,2,4,8,16,32',
  Bonus: 'none',
  MaxBrackets: 3,
  RequirePin: true,
  TitleTotal: ''
};
const ESPN_URL = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?groups=100&limit=500&dates=';
const GAME_IDS = (function(){ const ids = []; [32,16,8,4,2,1].forEach((c, r) => { for (let n = 0; n < c; n++) ids.push('r'+r+'-'+n); }); return ids; })();
const SLOT_RE = /^[0-3]-(?:[1-9]|1[0-6])$/;

function setup() {
  const ss = SpreadsheetApp.getActive();
  const tab = (name, header) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(header);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    return sh;
  };
  tab('Entries', ['Id', 'Owner', 'Bracket', 'PinHash', 'Picks', 'Champion', 'Tiebreak', 'Created', 'Updated']);
  tab('Teams', ['Region', 'Seed', 'Team', 'Short', 'ESPN_ID']);
  tab('Results', ['Game', 'Winner', 'Note']);
  tab('Messages', ['Time', 'Name', 'Text']);
  const settings = tab('Settings', ['Key', 'Value', 'Notes']);
  if (settings.getLastRow() === 1) {
    const notes = {
      LockAt: 'First Round of 64 tip-off (ET is -04:00 in March)',
      Regions: 'Final Four order: 1st plays 2nd, 3rd plays 4th',
      Points: 'Per correct pick: R64, R32, S16, E8, F4, Title',
      Bonus: 'none, add (+ winner seed), or multiply (x winner seed)',
      MaxBrackets: 'Brackets per person',
      RequirePin: 'TRUE = 4-digit PIN to edit a bracket',
      TitleTotal: 'Leave blank; ESPN fills it. Set to override the tiebreaker total.'
    };
    Object.keys(DEFAULTS).forEach(k => settings.appendRow([k, DEFAULTS[k], notes[k]]));
  }
  const key = tab('Game Key', ['Game', 'Round', 'Region', 'Matchup']);
  if (key.getLastRow() === 1) key.getRange(2, 1, GAME_IDS.length, 4).setValues(gameKeyRows_());
  const blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

function gameKeyRows_() {
  const rounds = ['Round of 64', 'Round of 32', 'Sweet 16', 'Elite Eight', 'Final Four', 'Championship'];
  const pairs = [[1,16],[8,9],[5,12],[4,13],[6,11],[3,14],[7,10],[2,15]];
  const regions = String(setting_('Regions') || DEFAULTS.Regions).split(',').map(s => s.trim());
  return GAME_IDS.map(id => {
    const r = Number(id.slice(1, 2)), n = Number(id.split('-')[1]);
    const reg = r <= 3 ? regions[Math.floor(n / (8 >> r))] || '' : '';
    let m;
    if (r === 0) { const p = pairs[n % 8]; m = reg + ' ' + p[0] + ' vs ' + p[1]; }
    else m = 'Winner of r' + (r - 1) + '-' + (2 * n) + ' vs winner of r' + (r - 1) + '-' + (2 * n + 1);
    return [id, rounds[r], reg, m];
  });
}

/* ---------------- web app ---------------- */
function doGet() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('state');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const json = JSON.stringify(state_());
  if (json.length < 95000) cache.put('state', json, 20);
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  const S = settings_();
  const locked = new Date() >= S.lockAt;

  if (b.action === 'create') {
    const owner = clean_(b.owner, 40), name = clean_(b.name, 40), pin = String(b.pin || '');
    if (!owner || !name) return out_({ ok: false, error: 'Enter your name and a bracket name.' });
    if (locked) return out_({ ok: false, error: 'Brackets are locked for this year.' });
    if (S.requirePin && !/^\d{4}$/.test(pin)) return out_({ ok: false, error: 'PIN must be 4 digits.' });
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      const sh = sheet_('Entries');
      const rows = sh.getDataRange().getValues().slice(1);
      if (rows.some(r => String(r[2]).toLowerCase() === name.toLowerCase())) return out_({ ok: false, error: 'That bracket name is taken. Try another.' });
      if (rows.filter(r => String(r[1]).toLowerCase() === owner.toLowerCase()).length >= S.maxBrackets)
        return out_({ ok: false, error: 'You already have ' + S.maxBrackets + ' brackets, the most allowed.' });
      const id = Utilities.getUuid().replace(/-/g, '').slice(0, 10);
      const now = new Date();
      sh.appendRow([id, owner, name, hash_(id, pin), '{}', '', '', now, now]);
    } finally { lock.releaseLock(); }
    bust_();
    const row = findEntry_(null, name);
    return out_({ ok: true, id: row.values[0] });
  }

  const row = findEntry_(String(b.id || ''));
  if (!row) return out_({ ok: false, error: 'Bracket not found. It may have been removed.' });
  if (S.requirePin && hash_(row.values[0], String(b.pin || '')) !== row.values[3]) return out_({ ok: false, error: 'Wrong PIN.' });

  if (b.action === 'load') {
    return out_({ ok: true, picks: parse_(row.values[4]) || {}, tb: row.values[6], owner: row.values[1], name: row.values[2] });
  }

  if (b.action === 'save') {
    if (locked) return out_({ ok: false, error: 'Picks are locked.' });
    const src = b.picks || {}, picks = {};
    GAME_IDS.forEach(g => { if (SLOT_RE.test(String(src[g] || ''))) picks[g] = String(src[g]); });
    const tb = parseInt(b.tiebreak, 10);
    const tiebreak = isNaN(tb) ? '' : Math.max(0, Math.min(400, tb));
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      const sh = sheet_('Entries');
      const fresh = findEntry_(row.values[0]);
      sh.getRange(fresh.index, 5, 1, 5).setValues([[JSON.stringify(picks), picks['r5-0'] || '', tiebreak, fresh.values[7], new Date()]]);
    } finally { lock.releaseLock(); }
    bust_();
    return out_({ ok: true, saved: Object.keys(picks).length });
  }

  if (b.action === 'chat') {
    const text = clean_(b.text, 500);
    if (!text) return out_({ ok: false, error: 'Say something first.' });
    sheet_('Messages').appendRow([new Date(), row.values[1], text]);
    bust_();
    return out_({ ok: true });
  }

  return out_({ ok: false, error: 'Unknown action' });
}

function state_() {
  const S = settings_();
  const locked = new Date() >= S.lockAt;
  const entries = sheet_('Entries').getDataRange().getValues().slice(1).filter(r => r[0]).map(r => {
    const p = parse_(r[4]) || {};
    const o = { id: String(r[0]), owner: String(r[1]), name: String(r[2]), count: Object.keys(p).length, tbSet: r[6] !== '' };
    if (locked) { o.picks = p; o.tb = r[6]; }
    return o;
  });
  const teams = sheet_('Teams').getDataRange().getValues().slice(1).filter(r => r[0] && r[2]).map(r => ({
    region: String(r[0]).trim(), seed: Number(r[1]), name: String(r[2]).trim(), short: String(r[3] || '').trim(), espn: String(r[4] || '').trim()
  }));
  const results = {};
  sheet_('Results').getDataRange().getValues().slice(1).forEach(r => {
    const g = String(r[0]).trim(), w = String(r[1]).trim();
    if (GAME_IDS.indexOf(g) >= 0 && w) results[g] = w;
  });
  const messages = sheet_('Messages').getDataRange().getValues().slice(1).filter(r => r[2]).slice(-100).map(r => ({
    t: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), name: String(r[1]), text: String(r[2])
  }));
  const tt = setting_('TitleTotal');
  return {
    ok: true, locked, lockAt: S.lockAt.toISOString(),
    settings: { points: S.points, bonus: S.bonus, maxBrackets: S.maxBrackets, requirePin: S.requirePin, regions: S.regions },
    teams, entries, results, messages,
    titleTotal: tt === '' || tt == null ? null : Number(tt)
  };
}

/* ---------------- Selection Sunday helper ---------------- */
/**
 * Fills the Teams tab from ESPN's tournament scoreboard (Opening Round + Round of 64 games).
 * Run it on Selection Sunday night once ESPN has posted the games, then check the tab by eye.
 */
function importFieldFromEspn() {
  const res = UrlFetchApp.fetch(ESPN_URL + '20270316-20270319', { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('ESPN returned ' + res.getResponseCode());
  const evs = JSON.parse(res.getContentText()).events || [];
  const seen = {}, rows = [];
  evs.forEach(ev => {
    const comp = (ev.competitions || [])[0]; if (!comp) return;
    const note = ((comp.notes || [])[0] || {}).headline || '';
    const m = note.match(/(East|West|South|Midwest|[A-Z][a-z]+) Region/);
    const region = m ? m[1] : '';
    (comp.competitors || []).forEach(c => {
      const t = c.team || {};
      if (!t.id || /tbd|winner/i.test(t.displayName || '') || seen[t.id]) return;
      const seed = Number(c.seed || (c.curatedRank || {}).current) || '';
      seen[t.id] = true;
      rows.push([region, seed > 16 ? '' : seed, t.location || t.shortDisplayName || t.displayName, t.abbreviation || '', String(t.id)]);
    });
  });
  if (!rows.length) throw new Error('ESPN has no tournament games posted yet. Try again after the bracket reveal.');
  rows.sort((a, b) => String(a[0]).localeCompare(String(b[0])) || (a[1] - b[1]));
  const sh = sheet_('Teams');
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 5).clearContent();
  sh.getRange(2, 1, rows.length, 5).setValues(rows);
  bust_();
  const blanks = rows.filter(r => !r[0] || !r[1]).length;
  Logger.log('Wrote ' + rows.length + ' teams (expect 76).' + (blanks ? ' ' + blanks + ' rows need a region or seed filled in by hand.' : ''));
}

/* ---------------- helpers ---------------- */
function settings_() {
  const get = k => { const v = setting_(k); return v === '' || v == null ? DEFAULTS[k] : v; };
  const lockRaw = get('LockAt');
  let lockAt = lockRaw instanceof Date ? lockRaw : new Date(lockRaw);
  if (isNaN(lockAt)) lockAt = new Date(DEFAULTS.LockAt);
  const rp = get('RequirePin');
  return {
    lockAt,
    regions: String(get('Regions')).split(',').map(s => s.trim()).filter(Boolean).slice(0, 4),
    points: String(get('Points')).split(',').map(s => Number(s.trim())).filter(n => !isNaN(n)).slice(0, 6),
    bonus: String(get('Bonus')).toLowerCase(),
    maxBrackets: Math.max(1, Number(get('MaxBrackets')) || 3),
    requirePin: !(rp === false || String(rp).toLowerCase() === 'false')
  };
}
function setting_(key) {
  const sh = SpreadsheetApp.getActive().getSheetByName('Settings');
  if (!sh) return '';
  const row = sh.getDataRange().getValues().find(r => r[0] === key);
  return row ? row[1] : '';
}
function sheet_(name) { return SpreadsheetApp.getActive().getSheetByName(name); }
function findEntry_(id, name) {
  const vals = sheet_('Entries').getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (id && String(vals[i][0]) === id) return { index: i + 1, values: vals[i] };
    if (name && String(vals[i][2]).toLowerCase() === name.toLowerCase()) return { index: i + 1, values: vals[i] };
  }
  return null;
}
function hash_(id, pin) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'anderson-cup:' + id + ':' + pin);
  return Utilities.base64Encode(bytes);
}
function clean_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max); }
function parse_(s) { try { return JSON.parse(s); } catch (e) { return null; } }
function bust_() { CacheService.getScriptCache().remove('state'); }
function out_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
