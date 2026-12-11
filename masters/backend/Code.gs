/**
 * Masters Picks — backend for levimcneely.com/masters
 *
 * Setup (about 5 minutes):
 *  1. In the "Masters Picks 2027" Google Sheet: Extensions → Apps Script.
 *  2. Replace everything in Code.gs with this file and save.
 *  3. Run setup() once (approve the permissions prompt). It creates the tabs and loads the flag history.
 *  4. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  5. Copy the /exec URL into masters/config.js (apiUrl).
 *  After editing this code later: Deploy → Manage deployments → edit → New version (keeps the URL).
 *
 * Tabs
 *  Picks    — Pick | Player | Golfer | ESPN_ID | Time | How. Written by the site. Delete a row to undo a pick;
 *             type a row to make a pick by hand (Golfer name as ESPN spells it; ESPN_ID is optional but best).
 *  Queues   — Player | Golfers (JSON) | Updated. Each person's auto-pick list. Hidden from the site.
 *  History  — Year | Winner | Golfer | Finish | Note. The flag. Add each year's winner here.
 *  Settings — Key | Value:
 *     Players  comma list of who's in.
 *     Order    comma list, 1st pick first. Leave blank: the site fills it from the final Anderson Cup
 *              standings the first time someone opens the page after the title game. Edit it any time.
 *     OpenAt   when picking opens (after Thursday's round).
 *     LockAt   when picking closes (Friday's first tee time).
 */

// Same eight as the Anderson Cup. The Settings tab's Players row overrides this.
const PLAYERS = ['Levi', 'Ali', 'Theres', 'JC', 'DJ', 'Hillary', 'Adrie', 'Nate'];
const DEFAULTS = {
  Players: PLAYERS.join(', '),
  Order: '',
  OpenAt: '2027-04-08T20:00:00-04:00',
  LockAt: '2027-04-09T07:30:00-04:00'
};
const HISTORY = [
  [2014, 'Adrie', 'Bubba Watson', 'Won', ''],
  [2015, 'Theres', 'Jordan Spieth', 'Won', ''],
  [2016, 'Hillary', 'Jordan Spieth', '2nd', ''],
  [2017, 'Levi', 'Rory McIlroy', '7th', ''],
  [2018, 'Levi', 'Rickie Fowler', '2nd', ''],
  [2019, 'DJ', 'Tiger Woods', 'Won', 'Tiger’s 15th major'],
  [2020, 'Levi', 'Dustin Johnson', 'Won', 'The November Masters'],
  [2021, 'JC', 'Jordan Spieth', '3rd', ''],
  [2022, 'Levi', 'Scottie Scheffler', 'Won', ''],
  [2023, 'DJ', 'Jon Rahm', 'Won', ''],
  [2024, '', 'Scottie Scheffler', 'Won', 'No family winner that year'],
  [2025, 'Ali', 'Rory McIlroy', 'Won', ''],
  [2026, 'Levi', 'Rory McIlroy', 'Won', '']
];
const MAX_QUEUE = 8;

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
  tab('Picks', ['Pick', 'Player', 'Golfer', 'ESPN_ID', 'Time', 'How']);
  tab('Queues', ['Player', 'Golfers', 'Updated']);
  const hist = tab('History', ['Year', 'Winner', 'Golfer', 'Finish', 'Note']);
  if (hist.getLastRow() === 1) hist.getRange(2, 1, HISTORY.length, 5).setValues(HISTORY);
  const settings = tab('Settings', ['Key', 'Value', 'Notes']);
  if (settings.getLastRow() === 1) {
    const notes = {
      Players: 'Who is in, comma separated',
      Order: 'Blank = filled from the final Anderson Cup standings. 1st pick first.',
      OpenAt: 'Picking opens (after Thursday’s round). ET is -04:00 in April.',
      LockAt: 'Picking closes (Friday’s first tee time)'
    };
    Object.keys(DEFAULTS).forEach(k => settings.appendRow([k, DEFAULTS[k], notes[k]]));
    settings.getRange('B2:B').setNumberFormat('@');
  }
  const blank = ss.getSheetByName('Sheet1');
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

/* ---------------- web app ---------------- */
function doGet() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('state');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const json = JSON.stringify(state_());
  cache.put('state', json, 15);
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const S = settings_();
    const now = new Date();

    if (b.action === 'setOrder') {
      if (S.order.length) return out_({ ok: true, already: true });
      if (picks_().length) return out_({ ok: false, error: 'Picks have started.' });
      const order = (b.order || []).map(String);
      const same = order.length === S.players.length && S.players.every(p => order.indexOf(p) >= 0);
      if (!same) return out_({ ok: false, error: 'Order must list every player once.' });
      setSetting_('Order', order.join(', '), 'Set from ' + clean_(b.source || 'the site', 80) + ' on ' + now.toLocaleString('en-US', { timeZone: 'America/New_York' }) + ' ET. Edit any time.');
      bust_();
      return out_({ ok: true });
    }

    const player = S.players.find(p => p.toLowerCase() === String(b.player || '').toLowerCase());
    if (!player) return out_({ ok: false, error: 'Pick your name first.' });
    if (now < S.openAt) return out_({ ok: false, error: 'Picking hasn’t opened yet.' });
    if (now >= S.lockAt) return out_({ ok: false, error: 'Picking is closed. Friday’s round has started.' });
    if (!S.order.length) return out_({ ok: false, error: 'The picking order isn’t set yet.' });

    if (b.action === 'pick') {
      const picks = picks_();
      if (picks.some(p => p.player === player)) return out_({ ok: false, error: player + ' already picked.' });
      const up = onClock_(S.order, picks);
      if (up !== player) return out_({ ok: false, error: 'It’s ' + up + '’s pick right now.' });
      const g = golfer_(b.golfer);
      if (!g) return out_({ ok: false, error: 'Choose a golfer.' });
      if (taken_(picks, g)) return out_({ ok: false, error: g.name + ' was just taken. Choose again.' });
      sheet_('Picks').appendRow([picks.length + 1, player, g.name, g.id, now, 'picked']);
      runQueues_(S);
      bust_();
      return out_({ ok: true });
    }

    if (b.action === 'queue') {
      const list = (b.golfers || []).map(golfer_).filter(Boolean).slice(0, MAX_QUEUE);
      const sh = sheet_('Queues');
      const vals = sh.getDataRange().getValues();
      let row = -1;
      for (let i = 1; i < vals.length; i++) if (String(vals[i][0]).toLowerCase() === player.toLowerCase()) row = i + 1;
      if (row > 0) sh.getRange(row, 2, 1, 2).setValues([[JSON.stringify(list), now]]);
      else sh.appendRow([player, JSON.stringify(list), now]);
      runQueues_(S);
      bust_();
      return out_({ ok: true, saved: list.length });
    }

    return out_({ ok: false, error: 'Unknown action' });
  } finally { lock.releaseLock(); }
}

function state_() {
  const S = settings_();
  const queues = {};
  sheet_('Queues').getDataRange().getValues().slice(1).forEach(r => {
    const l = parse_(r[1]) || [];
    if (r[0] && l.length) queues[String(r[0])] = l.length;   // counts only: lists stay private
  });
  const history = sheet_('History').getDataRange().getValues().slice(1).filter(r => r[0]).map(r => ({
    year: Number(r[0]), winner: String(r[1] || ''), golfer: String(r[2] || ''), finish: String(r[3] || ''), note: String(r[4] || '')
  }));
  return {
    ok: true, now: new Date().toISOString(),
    players: S.players, order: S.order, orderNote: settingNote_('Order'),
    openAt: S.openAt.toISOString(), lockAt: S.lockAt.toISOString(),
    picks: picks_().map(p => ({ n: p.n, player: p.player, golfer: p.golfer, id: p.id, how: p.how })),
    queues, history
  };
}

/* ---------------- draft ---------------- */
function picks_() {
  return sheet_('Picks').getDataRange().getValues().slice(1).filter(r => r[1] && r[2]).map((r, i) => ({
    n: Number(r[0]) || i + 1, player: String(r[1]).trim(), golfer: String(r[2]).trim(), id: String(r[3] || '').trim(), how: String(r[5] || '')
  }));
}
function onClock_(order, picks) {
  const done = picks.map(p => p.player.toLowerCase());
  return order.find(p => done.indexOf(p.toLowerCase()) < 0) || null;
}
function taken_(picks, g) {
  return picks.some(p => (g.id && p.id && p.id === g.id) || p.golfer.toLowerCase() === g.name.toLowerCase());
}
function golfer_(g) {
  if (!g) return null;
  const name = clean_(g.name, 60), id = clean_(g.id, 20);
  return name ? { name, id } : null;
}
/** Whoever is up and has an auto-pick list gets their first available golfer, and so on down the order. */
function runQueues_(S) {
  const qs = {};
  sheet_('Queues').getDataRange().getValues().slice(1).forEach(r => { if (r[0]) qs[String(r[0]).toLowerCase()] = parse_(r[1]) || []; });
  for (let guard = 0; guard < S.order.length; guard++) {
    const picks = picks_();
    const up = onClock_(S.order, picks);
    if (!up) return;
    const g = (qs[up.toLowerCase()] || []).find(x => x && x.name && !taken_(picks, x));
    if (!g) return;
    sheet_('Picks').appendRow([picks.length + 1, up, g.name, g.id || '', new Date(), 'auto-pick list']);
    SpreadsheetApp.flush();
  }
}

/* ---------------- helpers ---------------- */
function settings_() {
  const get = k => { const v = setting_(k); return v === '' || v == null ? DEFAULTS[k] : v; };
  const date = (v, d) => { const x = v instanceof Date ? v : new Date(v); return isNaN(x) ? new Date(d) : x; };
  const list = v => String(v || '').split(',').map(s => s.trim()).filter(Boolean);
  const players = list(get('Players'));
  const order = list(setting_('Order')).map(n => players.find(p => p.toLowerCase() === n.toLowerCase())).filter(Boolean);
  players.forEach(p => { if (order.length && order.indexOf(p) < 0) order.push(p); });   // anyone left off goes last
  return { players, order, openAt: date(get('OpenAt'), DEFAULTS.OpenAt), lockAt: date(get('LockAt'), DEFAULTS.LockAt) };
}
function settingRow_(key) {
  const sh = sheet_('Settings'); if (!sh) return null;
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) if (vals[i][0] === key) return { index: i + 1, values: vals[i] };
  return null;
}
function setting_(key) { const r = settingRow_(key); return r ? r.values[1] : ''; }
function settingNote_(key) { const r = settingRow_(key); return r ? String(r.values[2] || '') : ''; }
function setSetting_(key, value, note) {
  const r = settingRow_(key), sh = sheet_('Settings');
  if (r) sh.getRange(r.index, 2, 1, 2).setValues([[value, note]]);
  else sh.appendRow([key, value, note]);
}
function sheet_(name) { return SpreadsheetApp.getActive().getSheetByName(name); }
function clean_(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, '').trim().slice(0, max); }
function parse_(s) { try { return JSON.parse(s); } catch (e) { return null; } }
function bust_() { CacheService.getScriptCache().remove('state'); }
function out_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
