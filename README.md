# Stardust 2048

A free space puzzle for phones, tablets and computers. Swipe to merge matching worlds, from dust to a sun. Seven modes, challenges, stats, color themes, large numbers, wild stars, boss rounds and a hands-on walkthrough.

It installs to the home screen and works offline. There are no accounts, no ads and no tracking. Games, scores and settings are saved only on the player's own device.

## Publishing an update

1. Open `version.js`. Raise the version number (for example `1.0.0` to `1.1.0`) and add a note at the top of the list saying what changed.
2. Choose **Add file > Upload files**, add every changed file **together with `version.js`**, and commit once.
3. Players see "An update is ready" with your notes the next time they open the game online. It installs when they tap **Update now**.

If `version.js` is not changed, players keep the old copy.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The game |
| `version.js` | Version number and what's-new notes |
| `sw.js` | Offline play and updates |
| `manifest.webmanifest`, `icon-*.png` | Home screen name and icon |
| `fredoka.woff2`, `font-*.woff2` | Fonts |

Fonts: Fredoka, Figtree, Lexend and Atkinson Hyperlegible, used under the SIL Open Font License.
