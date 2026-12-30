'use strict';
// Offline use, the service worker and installing.
const fs = require('node:fs'), { test, expect, FOLDER, saved, sheet, resume, more, game } = require('./site.js'), { data } = require('../samples.js'), { offlineFiles } = require('../../scripts/project.js');

test('every file is kept on the device, in this app’s own folder', async ({ page, site }) => {
  await site.open(page); await site.ready(page); const state = await page.evaluate(async () => { const r = await navigator.serviceWorker.ready, names = await caches.keys(), kept = []; for (const n of names) for (const q of await (await caches.open(n)).keys()) kept.push(new URL(q.url).pathname); return { scope: new URL(r.scope).pathname, names, kept: kept.sort() }; });
  expect(state.scope).toBe(`/${FOLDER}/`); expect(state.names).toEqual([`stardust-2048-${site.app.version}`]); expect(state.kept).toEqual(offlineFiles(fs.readFileSync(`${site.root}/sw.js`, 'utf8')).map(f => `/${FOLDER}/${f === './' ? '' : f}`).sort());
});

test('without a signal it opens, saves, and shows every screen', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); await context.setOffline(true); await page.reload(); await resume(page); await page.keyboard.press('ArrowLeft'); await page.reload(); expect((await game(page)).moves).toBe(6);
  for (const name of ['Help', 'Play with friends', 'Feedback', 'Share', 'Backup', 'About']) { await more(page, name); await expect(page.locator('dialog[open] h2').first()).toBeVisible(); await page.keyboard.press('Escape'); }
  const second = await context.newPage(); await second.goto(`${site.url}?from=home`); await expect(second.locator('header h1')).toBeVisible(); expect(await page.evaluate(async () => { await document.fonts.load('16px Lexend'); return (await Promise.all(['qr.svg', 'icon-512.png', 'fredoka.woff2'].map(f => fetch(f)))).every(r => r.ok); })).toBe(true);
});

test('a backup can be saved and brought back without a signal', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); await context.setOffline(true); await page.reload(); await more(page, 'Backup'); const [file] = await Promise.all([page.waitForEvent('download'), sheet(page).getByRole('button', { name: 'Save a backup' }).click()]), text = fs.readFileSync(await file.path());
  await resume(page); await page.keyboard.press('ArrowLeft'); expect((await game(page)).moves).toBe(6); await more(page, 'Backup'); await page.locator('#bkload').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: text }); await expect.poll(async () => (await game(page)).moves).toBe(5); expect((await saved(page)).best).toEqual(data().best);
});

test('Chromium says the app can be installed', async ({ page, context, site }) => {
  await site.open(page); await site.ready(page); const tools = await context.newCDPSession(page), { errors, data: text } = await tools.send('Page.getAppManifest'); expect(errors).toEqual([]); expect(JSON.parse(text).name).toBe('Stardust 2048');
  const { installabilityErrors } = await tools.send('Page.getInstallabilityErrors'); expect(installabilityErrors.map(e => e.errorId).filter(id => id !== 'in-incognito')).toEqual([]); // tests always run in a private window
});

test('nothing is loaded from outside the app’s folder', async ({ page, site }) => { const asked = []; page.on('request', r => { if (r.url().startsWith('http')) asked.push(new URL(r.url()).pathname); }); await site.open(page); await site.ready(page); expect(asked.length).toBeGreaterThan(5); expect(asked.filter(p => !p.startsWith(`/${FOLDER}/`))).toEqual([]); });
