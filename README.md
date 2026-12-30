# Stardust 2048

A free space puzzle for phones, tablets and computers. Swipe to merge matching worlds, from dust to a sun. Seven modes, challenges, stats, color themes, large numbers, wild stars, boss rounds and a hands-on walkthrough.

It installs to the home screen and works offline. There are no accounts, no ads and no tracking. Games, scores and settings are saved only on the player's own device. Rooms are optional: they share a name, goal and progress through a private script, and clear after about a day.

## Publishing an update

1. Open `version.js`. Raise the version number (for example `1.0.0` to `1.1.0`) and add a note at the top of the list saying what changed.
2. Choose **Add file > Upload files**, add every changed file **together with `version.js`**, and commit once.
3. Players see "An update is ready" with your notes the next time they open the game online. It installs when they tap **Update now**.

If `version.js` is not changed, players keep the old copy.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The screens and their looks |
| `game.js` | Playing, saving and backups |
| `kit.js`, `kit.css` | The shared kit from PWA-Template: help, feedback, updates, sharing, read aloud. The same in every app. Never change it here |
| `back.js`, `back.css` | The phone's Back button. Part of the shared kit, never changed here |
| `snapshot.js` | The picture of the screen for feedback, with names and room codes covered. Part of the shared kit, never changed here |
| `names.js` | The names from the shared kit that the game and rooms use |
| `menus.css` | The colors of menus and pop-ups, in light and dark |
| `rooms.js`, `rooms.css` | Optional rooms for playing with friends, shared with Huzzah Sudoku |
| `qrcode.js` | QR Code Generator by Kazuhiko Arase, MIT license |
| `version.js` | Version number, what's-new notes and web addresses |
| `saves.js` | Warns when saving fails, and keeps a copy of a damaged save. The same in every app that has it |
| `vote.js`, `vote.css` | Vote on ideas. The list comes from the App Feedback script. The same in every app that has it |
| `sw.js` | Offline play and updates |
| `manifest.webmanifest`, `icon-*.png` | Home screen name and icon |
| `qr.svg` | The code people scan to open the game |
| `fredoka.woff2`, `font-*.woff2`, `fonts-license.txt` | Fonts and their license |

## Credits

Made by Jim Perry and Claude, an AI made by Anthropic. With thanks to Gabriele Cirulli, who made the original 2048, and the makers of the Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts (SIL Open Font License).
