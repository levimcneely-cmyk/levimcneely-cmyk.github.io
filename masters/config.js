// Masters Picks settings. The Google Sheet's Settings tab overrides the dates, players, and order.
window.MP_CONFIG = {
  // Paste the Apps Script web app URL here (ends in /exec).
  // Left blank, the page runs in test mode: a demo field, and picks save on this device only.
  apiUrl: "https://script.google.com/macros/s/AKfycbzEAcmApaW19fA3AZKCX0p75rtirFRN56YDot6tU87SajQ2W1N9PlGWlhNLGuL-nxpWJQ/exec",

  year: 2027,

  // Picking opens after Thursday's round and closes at Friday's first tee time (ET is -04:00 in April).
  openAt: "2027-04-08T20:00:00-04:00",
  lockAt: "2027-04-09T07:30:00-04:00",

  // Thursday of Masters week, for finding the event on ESPN's live leaderboard.
  espnDate: "20270408",

  // Who's in. Left out, it's the Anderson Cup players (andersoncup/config.js). Keep in step with PLAYERS in backend/Code.gs.
  // players: ["Levi", "Ali", "Theres", "JC", "DJ", "Hillary", "Adrie", "Nate"],

  // Other names someone might go by in the Anderson Cup, if different from here.
  andersonCupNames: {}
};
