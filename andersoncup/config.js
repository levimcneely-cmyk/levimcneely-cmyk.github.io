// Anderson Cup settings. The Google Sheet's Settings tab overrides lockAt, regions, points, and bonus once the backend is connected.
window.AC_CONFIG = {
  // Paste the Apps Script web app URL here (ends in /exec).
  // Left blank, the page runs in test mode: a demo field, and picks save on this device only.
  apiUrl: "https://script.google.com/macros/s/AKfycbyOtCSr5OHbRqSraGzua0JYmuhnnyEhiYvLiSQ0Je3Ky6FKr3CLU_B8G5h2G8vJu-Oy8A/exec",

  // Picks lock at the first Round of 64 tip-off: Thu Mar 18, 2027 (Eastern time; DST starts Mar 14).
  lockAt: "2027-03-18T12:00:00-04:00",

  // Keep in step with PLAYERS in backend/Code.gs.
  players: ["Levi", "Ali", "Theres", "JC", "DJ", "Hillary", "Adrie", "Nate"],

  // Cup History, from the trophy: [year, winner, national champion, note].
  history: [
    [2013, "DJ", "Louisville"],
    [2014, "Nate", "UConn"],
    [2015, "Levi", "Duke"],
    [2016, "DJ", "Villanova"],
    [2017, "Ali", "North Carolina"],
    [2018, "Hillary", "Villanova"],
    [2019, "Levi", "Virginia"],
    [2020, "", "", "No tournament (COVID)"],
    [2021, "JC", "Baylor"],
    [2022, "Levi", "Kansas"],
    [2023, "DJ", "UConn"],
    [2024, "DJ", "UConn"],
    [2025, "DJ", "Florida"],
    [2026, "Theres", "Michigan"]
  ],

  // Final Four pairing order: 1st plays 2nd, 3rd plays 4th. Confirm on Selection Sunday.
  regions: ["East", "South", "West", "Midwest"],

  // Points per correct pick: Round of 64, Round of 32, Sweet 16, Elite Eight, Final Four, Championship.
  points: [1, 2, 4, 8, 16, 32],

  // Seed bonus: "none", "add" (round points + winner's seed), or "multiply" (round points x winner's seed).
  bonus: "none"
};
