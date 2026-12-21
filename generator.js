"use strict";

// Deterministic template assembly for the one-line snooze excuse.
// The parts are fixed on purpose: generateEntry() always returns the
// exact submission sentence, with no randomness involved.

const OPENING = "Five more minutes, please";
const SETUP = "my dream just got to the part where I'm rich";
const PUNCHLINE = "waking up now would be insider trading against myself";

function generateEntry() {
  return `${OPENING} — ${SETUP}, and ${PUNCHLINE}.`;
}

module.exports = { generateEntry };
