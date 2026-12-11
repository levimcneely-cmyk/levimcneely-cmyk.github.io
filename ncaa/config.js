// Anderson Cup settings. The Google Sheet's Settings tab overrides everything here once the backend is connected.
window.AC_CONFIG = {
  // Paste the Apps Script web app URL here (ends in /exec).
  // Left blank, the page runs in test mode: a demo field, and brackets save on this device only.
  apiUrl: "",

  // Picks lock at the first Round of 64 tip-off: Thu Mar 18, 2027 (Eastern time; DST starts Mar 14).
  lockAt: "2027-03-18T12:00:00-04:00",

  // Final Four pairing order: 1st plays 2nd, 3rd plays 4th. Confirm on Selection Sunday.
  regions: ["East", "South", "West", "Midwest"],

  // Points per correct pick: Round of 64, Round of 32, Sweet 16, Elite Eight, Final Four, Championship.
  points: [1, 2, 4, 8, 16, 32],

  // Seed bonus: "none", "add" (round points + winner's seed), or "multiply" (round points x winner's seed).
  bonus: "none",

  maxBrackets: 3,     // brackets per person
  requirePin: true    // 4-digit PIN to edit a bracket
};
