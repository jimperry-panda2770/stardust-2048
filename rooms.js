// Optional rooms: friends play the same puzzle or tiles on their own devices, each at their own level.
// The same file runs in every game that has it. The game describes itself in RG. Nothing here opens by itself, except from a room link.
{
const STYLES = { together: ['Together', 'No places and no progress. The room only shows who has finished.'], race: ['Friendly race', 'Shows how far along everyone is and who finishes first. Anyone can keep theirs private.'] };
let R = store.get('room'), timer = 0, asking = false, lost = 0, calm = 0, sentAt = 0; // R: the room this device is in
const keep = () => store.set('room', R), PEOPLE = 'M9 11a3.500 3.500 0 1 0 0-7a3.500 3.500 0 0 0 0 7zM2.500 20c.4-3.500 3-5.500 6.500-5.500s6.100 2 6.500 5.500M16 4.500a3.200 3.200 0 0 1 0 6.200M18.500 14.800c1.800.8 2.800 2.600 3 5.200';
ICONS.people = PEOPLE;
const me = () => { let p = store.get('player'); if (!p) store.set('player', p = newId()); return p; }; // a random number, only for rooms
async function send(m) { // null means no answer
  try { const r = await fetch(APP.rooms, { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ game: RG.game, id: me(), code: R?.code, ...m }), signal: AbortSignal.timeout(20000) }); return await r.json(); } catch { return null; }
}
const SORRY = { noroom: 'There’s no room with that code. Check it with your friend.', full: 'That room is full.', toomany: 'Too many rooms were made today. Please try tomorrow.' }, sorry = r => SORRY[r?.error] || 'Couldn’t connect. Check your signal and try again.';
const active = () => !!R && R.playing === R.round && RG.active(); // the room's puzzle is on the screen

/* ---------- Keeping up: one question at a time, slower when nothing happens or there's no signal ---------- */
function soon(ms) { clearTimeout(timer); if (R) timer = setTimeout(tick, ms ?? (lost ? Math.min(30000, 5000 * lost) : $('#who') ? 3000 : calm > 60 ? 20000 : 7000)); }
async function tick() {
  const room = R; if (!room || asking || document.hidden) return; asking = true; let r = null, p = room.playing === room.round ? RG.progress() : null, told = false;
  try {
    const race = room.style === 'race'; // someone who keeps it private sends nothing at all
    if (p && !room.told && !room.hide && (p.done || race && p.pct >= room.sent + 4 && Date.now() - sentAt > 12000)) { r = await send({ act: 'step', round: room.round, pct: race ? p.pct : 0, done: p.done }); told = !!r?.ok; }
    else r = await send({ act: 'get', rev: room.rev });
  } finally { asking = false; }
  if (R !== room) return soon();
  if (told) { sentAt = Date.now(); room.sent = p.pct; room.told = p.done; }
  const was = lost; lost = r ? 0 : lost + 1; calm = r?.same ? calm + 1 : 0; if (!!was !== !!lost) chip();
  if (r?.error === 'noroom' || (r?.ok && r.open === false)) { R = null; keep(); chip(); if ($('#who')) close(); toast('The room has closed. You can still finish here.'); return; }
  if (r?.ok && !r.same) news(r); keep(); soon();
}
function news(r) {
  const before = R.players, fresh = r.round !== R.round; Object.assign(R, { rev: r.rev, players: r.players, seed: r.seed });
  if (fresh) { R.round = r.round; R.told = false; R.sent = 0; toast(`There’s a new ${RG.noun} in the room. Start it whenever you like.`); }
  else if (R.style === 'race' && !sheet.open) { const n = r.players.find(x => x.done && !x.you && !before.some(y => y.name === x.name && y.done)); if (n) toast(`${n.name} finished. Keep going at your own pace.`); }
  if (r.players.length !== before.length || fresh) chip(); const w = $('#who'); if (w) { if (fresh) ACTIONS.room(); else w.innerHTML = who(); }
}
function enter(r, hide) { R = { code: r.code, key: r.key || '', round: r.round, playing: r.round, rev: r.rev, seed: r.seed, style: r.style, players: r.players, hide: !!hide, sent: 0, told: false }; lost = calm = 0; keep(); }

/* ---------- Screens ---------- */
function chip() { // the code takes the place of the game's name while in a room
  const h = $('header h1'); if (!h) return; if (!R) { if (h.dataset.name) h.textContent = h.dataset.name; h.classList.remove('inroom'); return; } h.dataset.name ||= h.textContent; h.classList.add('inroom');
  const t = lost ? 'No signal' : R.playing !== R.round ? `New ${RG.noun}` : `${R.players.length} playing`; h.innerHTML = `<button class="chip" data-private type="button" data-do="room" aria-haspopup="dialog" aria-label="Room ${R.code}, ${t}"><b>${R.code}</b><small>${t}</small></button>`;
}
const PLACE = ['', 'first', 'second', 'third'];
function who() {
  return R.players.map(p => {
    const mine = p.you && R.playing === R.round ? RG.progress() : null, done = p.done || mine?.done, race = R.style === 'race', pct = mine ? mine.pct : p.pct;
    const t = done ? race && p.place ? `Finished ${PLACE[p.place] || p.place + 'th'}` : 'Finished' : race && p.hide && !p.you ? 'Playing privately' : race && pct !== undefined ? `${pct}%` : 'Playing';
    return `<li><span>${esc(p.name)}${p.you ? ' (you)' : ''}<small>${esc(RG.levels[p.level]?.[0] || '')}</small></span><b class="${done ? 'fin' : ''}">${t}</b></li>`;
  }).join('');
}
const link = () => `${APP.url}#room=${R.code}`;
function qr() { const q = qrcode(0, 'M'); q.addData(link()); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`; return `<svg class="qrs" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="QR code to join this room"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; }
const btn = (act, t, main) => `<button data-safe class="btn${main ? ' main' : ''}" type="button" data-do="${act}">${t}</button>`;
const pick = now => `<fieldset class="lvs" data-safe><legend>${RG.ask}</legend>${Object.entries(RG.levels).map(([k, [t, sub]]) => `<label><input type="radio" name="level" value="${k}" ${k === now ? 'checked' : ''}><span>${t}<small>${sub}</small></span></label>`).join('')}</fieldset>`;
const hideBox = (on, show) => `<label class="tick" id="hide" ${show ? '' : 'hidden'}><input type="checkbox" name="hide" ${on ? 'checked' : ''}><span>Keep my progress private</span></label>`;
const nameBox = () => `<label class="field">First name or nickname<input type="text" name="name" maxlength="20" autocomplete="given-name" autocapitalize="words" value="${esc(store.get('name') || '')}"></label>`;
const lastLevel = () => { const l = store.get('level'); return RG.levels[l] ? l : RG.easy; };
function read(f) { const d = new FormData(f), name = String(d.get('name') ?? store.get('name') ?? '').replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, '').replace(/\s+/g, ' ').trim().replace(/^[-'.\s]+/, '').slice(0, 20); return { name, level: d.get('level'), style: d.get('style'), hide: !!d.get('hide') }; }
// Sends a form, and says plainly what went wrong if it doesn't work
async function submit(f, msg, then, said) { const e = $('.err', f); e.textContent = ''; Working.show('Connecting…'); const r = await send(msg); if (!f.isConnected) { Working.off(); return; } if (r?.ok) { then(r); if (said) Working.done(said); else Working.off(); } else { Working.off(); e.textContent = sorry(r); } }

Object.assign(ACTIONS, {
  room: () => {
    if (!R) return open('Play with friends', `<p>This is optional. Everyone gets the same ${RG.noun} on their own device, and plays at their own pace, with their own ${RG.word}.</p><p>${RG.safe}</p>${btn('roomnew', 'Start a room', true)}${btn('roomjoin', 'I have a code')}<p class="soft small">It needs a signal. Rooms clear themselves after about a day, and nothing about who won is kept.</p>`, 'Not now');
    const wait = R.playing !== R.round, st = STYLES[R.style];
    open(R.code, `<p><b>${st[0]}.</b> ${st[1]}</p>${wait ? btn('roomgo', `Start the new ${RG.noun}`, true) : RG.active() ? '' : btn('roomback', `Go to the room’s ${RG.noun}`, true)}<ul id="who">${who()}</ul>${R.key ? qr() : ''}<div class="pair">${btn('roominvite', 'Send the link')}${btn('roomset', R.style === 'race' ? `${RG.word[0].toUpperCase() + RG.word.slice(1)} and privacy` : `Change my ${RG.word}`)}${R.key ? btn('roomnext', `Deal another ${RG.noun}`) : ''}${btn('roomleave', R.key ? 'Close the room' : 'Leave the room')}</div>`, active() ? 'Back to the game' : 'Close'); soon(50);
  },
  roomnew: () => {
    open('Start a room', `<form id="rf">${nameBox()}<fieldset class="seg"><legend>How would you like to play?</legend>${Object.entries(STYLES).map(([k, s], i) => `<label><input type="radio" name="style" value="${k}" ${i ? '' : 'checked'}><span>${s[0]}</span></label>`).join('')}</fieldset><p id="how" class="soft" aria-live="polite">${STYLES.together[1]}</p>${pick(lastLevel())}${hideBox(false, false)}<p class="err" role="alert"></p><button class="btn main" type="submit">Get a room code</button></form>`, 'Cancel');
    const f = $('#rf'); f.onchange = e => { if (e.target.name === 'style') { $('#how').textContent = STYLES[e.target.value][1]; $('#hide').hidden = e.target.value !== 'race'; } };
    f.onsubmit = e => { e.preventDefault(); const v = read(f); if (!v.name) { $('.err', f).textContent = 'Type a name first.'; return; } if (v.style !== 'race') v.hide = false; submit(f, { act: 'start', ...v }, r => { store.set('name', v.name); store.set('level', v.level); enter(r, v.hide); RG.start(r.seed, v.level); chip(); ACTIONS.room(); }, 'Your room is ready.'); };
  },
  roomjoin: b => {
    const c0 = typeof b === 'string' ? b : ''; open('Join a room', `<form id="rf"><label class="field">Room code<input type="text" id="code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Like DUCK42" value="${esc(c0)}"></label><p class="err" role="alert"></p><button class="btn main" type="submit">Next</button><p class="soft small">You’ll see what kind of room it is before you join.</p></form>`, 'Cancel');
    const f = $('#rf'); if (!c0) $('#code').focus(); f.onsubmit = e => { e.preventDefault(); const c = $('#code').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!/^[A-Z]{3,8}\d\d$/.test(c)) { $('.err', f).textContent = 'A code is a word and two numbers, like DUCK42.'; return; } submit(f, { act: 'look', code: c }, joinForm); };
  },
  roomgo: () => { const mine = R.players.find(p => p.you); R.playing = R.round; R.told = false; R.sent = 0; keep(); close(); RG.start(R.seed, mine?.level || lastLevel()); chip(); },
  roomback: () => { close(); RG.back(); },
  roominvite: () => shareText(`Play ${APP.name} with me. Pick any ${RG.word} you like. The room code is ${R.code}.`, link()),
  roomset: () => {
    const mine = R.players.find(p => p.you)?.level || lastLevel(); open(R.style === 'race' ? `${RG.word[0].toUpperCase() + RG.word.slice(1)} and privacy` : `Change my ${RG.word}`, `<form id="rf">${pick(mine)}${hideBox(R.hide, R.style === 'race')}<p class="soft small">A different ${RG.word} starts the ${RG.noun} from the beginning.</p><p class="err" role="alert"></p><button class="btn main" type="submit">Save</button></form>`, 'Cancel');
    const f = $('#rf'); f.onsubmit = e => { e.preventDefault(); const v = read(f), moved = v.level !== mine; submit(f, { act: 'enter', name: store.get('name'), level: v.level, hide: v.hide }, r => { const key = R.key, old = R; enter(r, v.hide); R.key = key; if (!moved) { R.playing = old.playing; } keep(); store.set('level', v.level); if (moved) { close(); RG.start(r.seed, v.level); chip(); } else ACTIONS.room(); }, 'Saved.'); };
  },
  roomnext: async b => { Working.show('Connecting…'); const r = await send({ act: 'next', key: R.key }); if (!r?.ok) { Working.fail(sorry(r)); return; } Object.assign(R, { rev: r.rev, round: r.round, seed: r.seed, players: r.players }); ACTIONS.roomgo(); Working.done(`Everyone in the room gets the new ${RG.noun}.`); },
  roomleave: () => { const mine = !!R.key; open(mine ? 'Close the room?' : 'Leave the room?', `<p>${mine ? 'Everyone keeps what they’re playing, but the code stops working.' : 'You can finish what you’re playing. Nobody gets a message that you left.'}</p>${btn('roomout', mine ? 'Close the room' : 'Leave the room', true)}`, 'Stay'); },
  roomout: () => { send({ act: 'shut', key: R.key || undefined }); R = null; keep(); clearTimeout(timer); close(); chip(); RG.changed?.(); toast('You’re back to playing on your own.'); }
});
function joinForm(look) {
  const n = look.count, race = look.style === 'race'; open(look.code, `<form id="rf"><p><b>${STYLES[look.style][0]}</b>, with ${n} playing. ${STYLES[look.style][1]}</p>${nameBox()}${pick(lastLevel())}${hideBox(false, race)}<p class="err" role="alert"></p><button class="btn main" type="submit">Join</button></form>`, 'No thanks');
  const f = $('#rf'); f.onsubmit = e => { e.preventDefault(); const v = read(f); if (!v.name) { $('.err', f).textContent = 'Type a name first.'; return; } submit(f, { act: 'enter', code: look.code, ...v }, r => { if (R && R.code !== r.code) send({ act: 'shut', key: R.key || undefined }); const key = R?.code === r.code ? R.key : ''; store.set('name', v.name); store.set('level', v.level); enter(r, v.hide); R.key = key; keep(); close(); RG.start(r.seed, v.level); chip(); toast('You’re in. Play at your own pace.'); soon(); }); };
}
function shareText(text, url) { // the shared kit's own version always sends the game's main link
  const done = () => navigator.clipboard.writeText(text + ' ' + url).then(() => toast('Copied. Paste it into a message.'), () => toast(url)); if (navigator.share) navigator.share({ title: APP.name, text, url }).catch(e => { if (e.name !== 'AbortError') done(); }); else done();
}
// A room link waits until the walkthrough and any open screen are finished.
let due = 0; function fromLink() { const m = /^#room=([A-Za-z]{3,8}\d\d)$/.exec(location.hash); if (!m) return; history.replaceState(history.state, '', location.pathname + location.search); const c = m[1].toUpperCase(); clearInterval(due); if (R?.code === c) { ACTIONS.room(); return; } const go = () => { if (RG.free()) { clearInterval(due); ACTIONS.roomjoin(c); } }; due = setInterval(go, 400); go(); }
addEventListener('hashchange', fromLink); addEventListener('online', () => soon(50));
document.addEventListener('visibilitychange', () => { if (!document.hidden) { calm = 0; soon(50); } });
self.ROOM = { get on() { return !!R; }, get style() { return R?.style || ''; }, active, poke: () => soon(50) };
if (R) { chip(); RG.changed?.(); soon(50); } fromLink();
}
