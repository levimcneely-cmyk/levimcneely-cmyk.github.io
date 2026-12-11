// Masters Picks settings. The Google Sheet's Settings tab overrides the dates, players, and order.
window.MP_CONFIG = {
  // Paste the Apps Script web app URL here (ends in /exec).
  // Left blank, the page runs in test mode: a demo field, and picks save on this device only.
  apiUrl: "",

  year: 2027,

  // Picking opens after Thursday's round and closes at Friday's first tee time (ET is -04:00 in April).
  openAt: "2027-04-08T20:00:00-04:00",
  lockAt: "2027-04-09T07:30:00-04:00",

  // Thursday of Masters week, for finding the event on ESPN's live leaderboard.
  espnDate: "20270408",

  players: ["Ali", "Levi", "Deacon", "Brady", "Hillary", "DJ", "Beck", "Griff", "Ivy", "JC", "Theres", "Nate", "Adrie", "Christopher", "Tony", "Mattie"],

  // How each person may appear as a bracket owner in the Anderson Cup, if not just their first name.
  andersonCupNames: {
    "JC": ["John C", "John"],
    "DJ": ["D.J."]
  }
};
