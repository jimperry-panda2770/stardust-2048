# Testing

## The commands

| Command | What it checks | Time |
| --- | --- | --- |
| `npm run check:syntax` | Every JavaScript and JSON file can be read | Seconds |
| `npm run lint` | Common code mistakes and unsafe habits (ESLint) | Seconds |
| `npm run check:pwa` | Manifest, icons, offline list, links, version, security policy | Seconds |
| `npm run check:kit` | The shared kit wasn't changed inside this game | Seconds |
| `npm run check:standards` | Which of our standards this game doesn't have yet. It only warns. See [Standards](https://github.com/jimperry-panda2770/PWA-Template/blob/main/docs/standards.md) | Seconds |
| `npm run check:production` | Secrets, leftovers and size | Seconds |
| `npm run test:unit` | That the checks themselves work | Seconds |
| `npm run checks` | All of the above | About ten seconds |
| `npm run test:browser` | Browser tests in Chromium, at computer and phone sizes | About 20 minutes |
| `npm test` | Everything | About 20 minutes |

Run one file with `npx playwright test data`. Watch it happen with `npx playwright test data --headed --project=chromium`. After a failure, `npx playwright show-report` shows pictures and steps if you ran it with `--reporter=html`.

There is no build, so "production build" means: serve the real files in a folder the way GitHub Pages does, open the app, then open it again without a signal. Every browser test runs that way, at an address like `/stardust-2048/`. Nothing is served at the top address, so an app that only works there fails.

## What the browser tests cover

| File | Covers |
| --- | --- |
| `game.spec.js` | The rules, every mode, powers, winning and losing, the walkthrough, settings, Help, the Back button |
| `rooms.spec.js` | Rooms with a pretend script, and exactly what is sent |
| `data.spec.js` | Saved games, damage, backups, games brought over by a link, full storage |
| `feedback.spec.js` | Feedback, with a pretend answer, and that nothing about a room goes with it |
| `vote.spec.js` | Voting on ideas, with a pretend list |
| `injection.spec.js` | Harmful code in backups, links, rooms and messages. Also that the security policy blocks code that gets through |
| `offline.spec.js` | Offline files, opening without a signal, whether it can be installed |
| `update.spec.js` | Updates that wait, fail, or meet other apps' files |
| `layout.spec.js` | Five screen sizes, the largest numbers, accessibility in each theme, button size |

The tests never reach the real feedback, voting or rooms scripts. Their names and rooms are made up. The clock is set to Wednesday, January 6, 2027, and games start from saved boards in `tests/samples.js`, so the results don't depend on luck.

`tests/browser/site.js` helps: `site.open()` starts the game with something saved, `site.publish('99.1.0')` releases a pretend update, and `site.broken.add('game.js')` makes a download fail.

A new screen that shows words from people, files or a service belongs in `injection.spec.js`. Nothing adds it by itself.

## Known and not fixed yet

The tests name each of these.

- **A damaged save can leave the game stuck.** If the save on the device can still be read, but its best scores or challenges are empty, its mode is unknown, or a game has no tiles, the game can't open, even after a reload. A save that can't be read at all is handled: it is put aside, and the person is told. Backup files and links are cleaned by `take()`, except that a file with an unknown mode stops without a message. `boot()` in `game.js` needs the same care, and `data.spec.js` has the examples.
- **On the smallest phones, 320 by 568,** the pause screen scrolls 81 pixels, and a few words run past their buttons: Feedback, Challenges, Moonlight, Daybreak, Fantastic and Medium. In most fonts it is 1 or 2 pixels. In the Wide font it is up to 9.
- **The small picture in Feedback** is 32 pixels wide on a phone, and our rule is 44. It belongs to the shared kit, so the fix goes in PWA-Template.

## Which browser

The tests run in **Chromium**, the engine inside Chrome and Edge. It is the only engine our apps support. Each test runs twice: at a computer's size (`chromium`) and at a phone's size with touch (`phone`).

Firefox and Safari aren't tested, so they may break without anyone noticing. That includes every iPhone and iPad. If someone in the family uses an app there, try it by hand before a release.

## What automatic tests can't show

Try these on a real phone after changing `sw.js`, the manifest or icons:

- [ ] Android, Chrome: install it, and open it from its icon in airplane mode
- [ ] Computer, Chrome or Edge: install it, and open it from its icon
- [ ] Optional, if anyone uses an iPhone (not supported): Safari, **Add to Home Screen**, and open it from its icon in airplane mode
- [ ] The icon isn't cut off, and the name fits under it
- [ ] Publish a small update: the message shows, **Later** and **Update now** both work, and saved information is still there
- [ ] Save a backup file, and bring it back on another phone
- [ ] Swiping quickly, and dragging in Learn
- [ ] Two phones in one room
- [ ] The Back button
- [ ] Read aloud, with TalkBack turned on as well
- [ ] The phone's own largest text size

A phone-sized window on a computer isn't a phone. Never write that installing was tested on Android or iPhone unless someone did it.

## Good habits

- Fixing a bug? First write a test that fails because of it.
- After writing a test, break the app on purpose and see it fail.
- Never loosen a test just to make it pass. If it is wrong, say why in the pull request.
- Write down what wasn't tested.
