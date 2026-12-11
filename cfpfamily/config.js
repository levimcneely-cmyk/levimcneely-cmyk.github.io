// CFP Family Bracket settings. This is the only file to edit.
window.CFP_CONFIG = {
  // Paste the Apps Script web app URL here (ends in /exec).
  // Left blank, the page runs in test mode and saves picks on this device only.
  apiUrl: "https://script.google.com/macros/s/AKfycbzHwerdl7uDif4hsZojEXnlR8X-7-KpQUh9KzI0DOOUOEHVzhlUxAOU6FMi3xeW3Vln/exec",

  // Picks lock at the end of Thursday, Dec 17 (11:59 PM ET), the night before the first kickoff.
  // Keep in step with LOCK_AT in backend/Code.gs (the Sheet's Settings tab can override both).
  lockAt: "2026-12-17T23:59:00-05:00",

  players: ["Ali", "Levi", "Deacon", "Brady", "Hillary", "DJ", "Beck", "Griff", "Ivy", "JC", "Theres", "Nate", "Adrie", "Christopher", "Tony", "Mattie"],

  // Family standings use each family's average score.
  families: {
    "McNeely": ["Ali", "Levi", "Deacon", "Brady"],
    "Blatherwick": ["DJ", "Hillary", "Beck", "Griff", "Ivy"],
    "Anderson": ["Theres", "JC"],
    "Olson": ["Nate", "Adrie", "Christopher", "Mattie", "Tony"]
  }
};
