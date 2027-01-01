# Changelog

What changed in each version, for developers. People playing the game see the notes in `version.js` instead.
The newest version is first, and must match `version` in `version.js`. The checks fail if it doesn't.

Use these headings when they apply: Added, Changed, Fixed, Removed, Security, **Saved data** (any change to what is stored, and how it is upgraded).

Versions up to 1.9.0 were copied from `version.js` when this file was started.

## [1.9.3] - 2027-01-01

### Added
- `npm run check:standards`, with this game's answers in `scripts/standards-here.json`. It only warns. The workflow and skills use it.

### Changed
- Shared kit **2.3.1**, from 2.2.0. `APP.above` names the game's buttons at the bottom, so short messages stay above them.
- In How to play, read aloud is the letter A with sound waves. The walkthrough itself stays as it is, because people learn by swiping.

### Fixed
- The test "from Pause, the picture shows the game behind it" sometimes failed on GitHub. A new tile is see-through for about a fifth of a second, and the test could take its first picture then. It now waits until the tiles have appeared, and also checks that their numbers are in the picture. The game itself was right.

### Saved data
- No change.

## [1.9.2] - 2026-12-31

### Changed
- A picture for feedback that is taken from Pause leaves the Pause screen out, and shows the game behind it. Names and room codes stay covered. The details still say that the person was on Pause.

### Saved data
- No change.

## [1.9.1] - 2026-12-30

### Fixed
- After opening a room's link, going back could open the link again. `back.js` copied the address, with the room's code still in it, before `rooms.js` took it out. Back now starts after `rooms.js`, as in Huzzah Sudoku.

### Saved data
- No change.

## [1.9.0] - 2026-12-30

### Changed
- Feedback can include a picture of the screen you were on. It goes only if you tick its box, and tapping it shows all of it first.
- Names and room codes are covered in the picture.
- For developers: rules, automatic checks and tests. No file that people download changed for this.

## [1.8.0] - 2026-12-30

### Changed
- Your phone’s Back button pauses the game, or closes what’s open. From the pause screen, press it twice to leave.
- Menus and messages can be System, Light or Dark, under Colors and text. System matches your phone, so menus may look lighter or darker than before. The board keeps its own colors.
- Feedback is on every screen, even the walkthrough and Colors and text. You can send another without starting over.
- Feedback can say which screen, mode and settings you were using. You see it first, and can untick it.
- Reading aloud uses only voices stored on your phone. If it has none, the button is hidden.

## [1.7.0] - 2026-12-30

### Changed
- Vote on ideas, on the pause screen: give a thumbs up or a thumbs down to ideas for the game. You have only a few thumbs up, so pick the ones you want most.
- The same screen shows what’s planned and what’s already here. The list can change every Sunday.
- Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.

## [1.6.0] - 2026-12-29

### Changed
- Under Feedback, choose Comment when it isn’t an idea, a problem or a question.

## [1.5.1] - 2026-12-29

### Changed
- A warning shows if your phone can’t save. Before, you weren’t told.
- If a save is ever damaged, a copy is put aside and a message tells you.
- The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.

## [1.5.0] - 2026-12-26

### Changed
- Starting or joining a room, sending feedback and checking for updates show a message until they’re finished.
- A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.

## [1.4.0] - 2026-12-26

### Changed
- The Red world (64) and Ocean world (128) now have black numbers on brighter colors.
- The Asteroid (16) is a little darker, so its light number stands out.
- The dark stripes on the Red world and Gas giant (1024) are lighter, so they don’t hide the numbers.
- More of our apps is now its own choice in the menu. It opens the list of all our apps.
- Credits is now called About this app. It still shows who made it.

## [1.3.1] - 2026-12-26

### Changed
- The read aloud button is now a letter A with sound waves, so it doesn’t look like a volume switch.

## [1.3.0] - 2026-12-26

### Changed
- Play with friends: share a short code and everyone gets the same tiles on their own device. It’s optional, and it’s on the pause screen.
- Everyone picks their own goal, from a Moon at 32 to a Sun at 2048.
- Together shows only who has reached their goal. Friendly race also shows how far along everyone is, and anyone can keep theirs private.
- Start over as often as you like. Your other games and scores stay just as you left them.

## [1.2.0] - 2026-12-26

### Changed
- Fantastic, a new color theme with a rainbow stripe.
- Send feedback or a star rating from the speech bubble at the top. No name or email needed.
- Share the game with a link or a code to scan, and share your score when a game ends.
- Save a backup of your games, scores and settings, and bring it back on any phone. Backup is on the pause screen.
- Help has a search box and fits on one screen.
- Any screen can read itself aloud.
- Credits, with a link to all of our apps.
- The update message now shows which version you have and which one is ready.

## [1.1.0] - 2026-12-25

### Changed
- Colors and text: six color themes, four number sizes, four fonts and high contrast. Find it on the pause screen.
- The walkthrough can read itself aloud.
- Choose sound or quiet at the end of the walkthrough. The game now remembers your choice.
- A Welcome back screen when you return to a game.
- Stats for every mode: games, best score and top world.
- Games and scores from the old Claude version can come along through its We’ve moved page.

## [1.0.0] - 2026-12-25

### Changed
- Stardust 2048 has its own home on the web. Install it on your phone and play without a signal.
- Seven ways to play, from a gentle Learn mode to Boss rounds.
- A Help menu behind the question mark, with a hands-on walkthrough.
- When there is an update, a message tells you what is new before you install it.
