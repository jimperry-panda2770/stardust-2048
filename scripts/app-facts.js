'use strict';
/* What is different about Stardust 2048, so the shared checks fit it. Each line is a decision, with its reason.
   Changing one changes what the checks allow, so say why in the pull request. */
module.exports = {
  // Every outside address the game may contact. It must match the policy in index.html exactly.
  // Feedback, voting and the optional rooms all use Apps Script, which answers from a second address.
  hosts: ['https://script.google.com', 'https://script.googleusercontent.com'],
  // Where code may come from. Only the game itself.
  scripts: ["'self'"],
  // The game sets colors with style="…", such as each theme's sample. Scripts are still never allowed inline.
  inlineStyles: true,
  // Most of the game's looks are written inside index.html. Moving them to a file would send everyone an update for nothing.
  pageStyles: true,
  // Used by the phone only while installing, when there is a signal.
  notOffline: ['icon-maskable-512.png', 'icon-180.png'],
  // Code from other people, kept exactly as it came.
  others: ['qrcode.js'],
  // Notes this old were written before each version had a main line.
  noMainUpTo: '1.1.0'
};
