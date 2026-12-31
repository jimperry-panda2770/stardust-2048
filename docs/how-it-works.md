# How Stardust 2048 works

General guides, such as branches, versions, publishing and recovery, are in [PWA-Template](https://github.com/jimperry-panda2770/PWA-Template/tree/main/docs). This page covers only what is particular to this game.

## What is saved, and where

Everything is on this device. There are no accounts. **Only a backup file survives clearing the browser's data.**

| Name | Holds |
| --- | --- |
| `stardust2048` | Every game in progress, best scores, challenges, stats and settings |
| `stardust2048.damaged` | A copy of a save that couldn't be read, so it isn't lost |
| `stardust-2048.version` | The version last opened, to say "Updated to version X" once |
| `stardust-2048.stars`, `.phone`, `.outbox` | The last rating, a random number for this device, and feedback waiting to be sent |
| `stardust-2048.voter`, `.votes`, `.votes.draft`, `.votes.wait`, `.ideas` | Voting |
| `stardust-2048.room`, `.player`, `.name`, `.level` | The room this device is in, a random number used only for rooms, and the last name and goal typed |

**The first name has no hyphen and the rest do.** It came first. Never "fix" this. A renamed place looks empty to the game.

All our apps share one web address and one storage area, so the beginning of each name keeps them apart.

### The shape

```
{ mode, best: { classic: 1200 }, saves: { classic: game }, goals, seen, sound, quick, toured, stats, look, ver, room }
```

- A game has `n` (board size), `tiles`, `score`, `moves`, `rng` (the next random number), `pow` (Undo, Zap and Swap left) and `hist` (up to 12 moves to undo).
- A tile is `{ id, v, r, c }`. `v: 0` is a rock, with `hp`. `b: 1` is part of a boss. `w: 1` is a wild star.
- `rng` makes Daily and Friends give everyone the same tiles. Changing how it's used changes them for people in the middle of a game.

### Changing it is high risk

There are no upgrade steps. The game reads what is there and fills in what is missing. Files and links are different: `take()` rebuilds them from known parts only. Before any change:

1. Add a test that opens a game saved by the published version, and see it fail.
2. Teach the game the new part. Keep reading the old one.
3. Compare every game, score and challenge afterward.

## What leaves the device

| To | When | What is sent |
| --- | --- | --- |
| The App Feedback script (Google) | When someone presses Send | Stars, kind, comment, the version and random numbers. Also what they were playing, unless they untick it, and a picture of the screen, only if they tick it |
| The App Feedback script (Google) | When someone opens or sends Vote on ideas | To open it, only the game's name. To vote, the thumbs and random numbers |
| The rooms script (Google) | Only after someone starts or joins a room | The name they typed, their goal, progress, and a random number used only for rooms. With progress kept private, no progress |

The tests check each of these. A new address needs Jim's approval, and goes in both `hosts` in `scripts/app-facts.js` and the policy in `index.html`.

The picture leaves the pause screen out, with `leaveOut` in `version.js`, so it shows the game behind it.

## Offline use and updates

`sw.js` keeps a copy of every file under the game's version. A new version downloads in the background and waits for **Update now**. In the middle of a game, a dot on Pause waits instead. A download that fails is dropped, and the old version keeps working.

Any change to a file people download needs a higher version. Otherwise it never reaches their devices.

## How it differs from the template

- Its own saving code, and a main storage name that doesn't match its id.
- Most looks are inside `index.html`, so the security policy allows inline styles. It never allows inline code.
- `icon-180.png` and `icon-maskable-512.png` aren't in the offline list. Only installing uses them, and that needs a signal.
