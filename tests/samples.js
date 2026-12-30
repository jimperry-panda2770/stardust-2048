'use strict';
// Made-up games for the tests. Never use a real person's. The day is Wednesday, January 6, 2027.
const DAY = 20270106, NOON = '2027-01-06T08:00:00', { version } = require('../scripts/project.js').readApp(require('node:path').join(__dirname, '..'));
// A board from rows of numbers. 0 is empty, R is a rock, W is a wild star.
const tiles = rows => rows.flatMap((row, r) => row.map((v, c) => ({ v, r, c }))).filter(t => t.v).map((t, i) => (t.v === 'R' ? { id: i + 1, v: 0, hp: 2, r: t.r, c: t.c } : t.v === 'W' ? { id: i + 1, v: 1, w: 1, r: t.r, c: t.c } : { id: i + 1, ...t }));
const board = (rows, more = {}) => ({ n: rows.length, tiles: tiles(rows), id: 100, score: 100, moves: 5, streak: 0, ups: 0, used: 0, cracked: 0, got: 64, won: false, over: false, boss: null, round: 0, next: 0, time: 60, played: 0, hist: [], day: DAY, rng: 7, pow: { undo: 3, zap: 1, swap: 1 }, counted: 1, ...more });
const ROWS = [[2, 2, 4, 0], [0, 8, 0, 0], [0, 0, 16, 0], [0, 0, 0, 32]];
// Always a separate copy, so that a test that changes its own can't change the next one's.
const data = (over = {}) => structuredClone({ mode: 'classic', best: { classic: 1200, big: 300 }, saves: { classic: board(ROWS), big: board([[4, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 8, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 2]]) }, goals: { triple: 1 }, seen: 6, sound: false, quick: true, toured: true, ver: version, stats: { classic: { games: 3, big: 128 }, big: { games: 1, big: 8 } }, look: { color: 'space', mode: 'auto', size: 1, font: 'play', hc: false }, ...over });
// The game opened on one board, in one mode.
const play = (rows, more = {}, mode = 'classic') => data({ mode, saves: { [mode]: board(rows, more) } });
const looks = change => data({ look: { ...data().look, ...change } });

// A pretend answer to "which ideas can I vote on?"
const ideas = () => ({ ok: true, ideas: { limit: 2, now: [{ id: 'a', idea: 'A louder chime', group: 'Sounds' }, { id: 'b', idea: 'A bigger clock', group: 'Today', more: 'Shown at the top.' }, { id: 'c', idea: 'More pictures', group: 'Today' }], planned: [{ id: 'd', idea: 'A weekly look back', version: '9.0.0' }], live: [{ id: 'e', idea: 'A plain comment choice', version: '1.2.0' }] } });

module.exports = { DAY, NOON, version, board, data, play, looks, ideas };
