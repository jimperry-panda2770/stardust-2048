# Stardust 2048

A free space puzzle for phones, tablets and computers. Swipe to merge matching worlds, from dust to a sun. Seven modes, challenges, stats, color themes, large numbers, wild stars, boss rounds and a hands-on walkthrough.

It installs to the home screen and works offline. There are no accounts, no ads and no tracking. Games, scores and settings are saved only on the player's own device. Rooms are optional: they share a name, goal and progress through a private script, and clear after about a day.

## Publishing an update

1. Make a branch, and change what you need there.
2. In `version.js`, raise the version number (for example `1.0.0` to `1.1.0`) and add a note at the top of the list. Add the same version to `CHANGELOG.md`.
3. Open a pull request. Merging into `main` publishes the game.
4. Players see "Update ready" with your main line the next time they open the game online. It installs when they tap **Update now**.

If `version.js` is not changed, players keep the old copy.

## Checking it

With [Node.js](https://nodejs.org) 22 or newer: `npm ci`, then `npm run checks` for the quick checks, or `npm test` for everything. `npm start` opens it on your computer. See [Testing](docs/testing.md), [How it works](docs/how-it-works.md) and, for Claude, [CLAUDE.md](CLAUDE.md).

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
| `scripts/`, `tests/`, `docs/`, `.github/`, `.claude/` | Checks and guides for the people working on it. Players never download them |

## Credits

Made by Jim Perry and Claude, an AI made by Anthropic. With thanks to Gabriele Cirulli, who made the original 2048, and the makers of the Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts (SIL Open Font License).
