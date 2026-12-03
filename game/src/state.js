// state.js — Wordwell game state and rules.
// A word game with a shovel: dig soil tiles to reveal letters, spell words to earn
// picks back, and dig deeper layers for rarer, higher-value letters.

import { DEPTHS, drawLetter, mulberry32 } from './bag.js';
import { isWord, scoreWord, WORDS } from './words.js';

export const COLS = 7;
export const ROWS = 6;
export const START_PICKS = 12;
export const MAX_PICKS = 25;
export const TIME_LIMIT = 150; // seconds for the whole run
export const PICK_REGEN_SECONDS = 6;
export const TARGETS = [120, 300, 550]; // score needed to clear each level

export function makeTile(rng, row) {
  return { letter: drawLetter(rng, row), depth: row, revealed: false, inTray: false };
}

export function newGrid(rng) {
  const grid = [];
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) row.push(makeTile(rng, r));
    grid.push(row);
  }
  return grid;
}

export function createGame(seed = 7) {
  const rng = mulberry32(seed);
  return {
    seed,
    rng,
    grid: newGrid(rng),
    tray: [], // [{row, col}] in the order picked
    picks: START_PICKS,
    score: 0,
    level: 0, // 0..2
    timeLeft: TIME_LIMIT,
    regenAcc: 0,
    wordsFound: [], // [{word, points}]
    bestWord: null, // {word, points}
    message: '',
    messageKind: '',
    phase: 'start', // start | playing | levelclear | over | win
    digs: 0,
    wordsSpelled: 0,
  };
}

export function targetFor(game) {
  return TARGETS[Math.min(game.level, TARGETS.length - 1)];
}

export function trayWord(game) {
  return game.tray.map(({ row, col }) => game.grid[row][col].letter).join('');
}

export function digTile(game, row, col) {
  if (game.phase !== 'playing') return false;
  const tile = game.grid[row][col];
  if (tile.revealed) return false;
  if (game.picks <= 0) {
    setMessage(game, 'Out of picks — spell a word to earn more!', 'error');
    return false;
  }
  tile.revealed = true;
  game.picks -= 1;
  game.digs += 1;
  setMessage(game, '', '');
  return true;
}

export function selectTile(game, row, col) {
  if (game.phase !== 'playing') return false;
  const tile = game.grid[row][col];
  if (!tile.revealed || tile.inTray) return false;
  tile.inTray = true;
  game.tray.push({ row, col });
  return true;
}

export function unselectLast(game) {
  const last = game.tray.pop();
  if (last) game.grid[last.row][last.col].inTray = false;
  return !!last;
}

export function clearTray(game) {
  for (const { row, col } of game.tray) game.grid[row][col].inTray = false;
  game.tray = [];
}

export function typeLetter(game, ch) {
  const letter = String(ch).toUpperCase();
  if (!/^[A-Z]$/.test(letter)) return false;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tile = game.grid[r][c];
      if (tile.revealed && !tile.inTray && tile.letter === letter) {
        return selectTile(game, r, c);
      }
    }
  }
  return false;
}

// Refill a consumed tile with a fresh covered tile at the same depth.
function refillTile(game, row, col) {
  game.grid[row][col] = makeTile(game.rng, row);
}

export function submitWord(game) {
  if (game.phase !== 'playing') return null;
  const word = trayWord(game);
  if (word.length < 3) {
    setMessage(game, 'Words need at least 3 letters.', 'error');
    return { ok: false, reason: 'short' };
  }
  if (!isWord(word)) {
    setMessage(game, `"${word}" is not in the wordbook.`, 'error');
    return { ok: false, reason: 'invalid' };
  }
  let depthBonus = 0;
  for (const { row } of game.tray) if (row >= 4) depthBonus += 3;
  const points = scoreWord(word, depthBonus);
  game.score += points;
  game.picks = Math.min(MAX_PICKS, game.picks + word.length + 2);
  game.wordsSpelled += 1;
  game.wordsFound.push({ word, points });
  if (game.wordsFound.length > 8) game.wordsFound.shift();
  if (!game.bestWord || points > game.bestWord.points) game.bestWord = { word, points };
  const used = game.tray.slice();
  clearTray(game);
  for (const { row, col } of used) refillTile(game, row, col);
  setMessage(game, `+${points} — ${word}!`, 'good');
  if (game.score >= targetFor(game)) {
    if (game.level >= TARGETS.length - 1) {
      game.phase = 'win';
    } else {
      game.phase = 'levelclear';
    }
  }
  return { ok: true, word, points };
}

export function nextLevel(game) {
  if (game.phase !== 'levelclear') return false;
  game.level += 1;
  game.grid = newGrid(game.rng);
  game.tray = [];
  game.picks = START_PICKS;
  game.phase = 'playing';
  setMessage(game, `Level ${game.level + 1} — dig deeper, the letters are rarer!`, 'good');
  return true;
}

export function reshuffle(game) {
  if (game.phase !== 'playing') return false;
  if (game.picks < 2) {
    setMessage(game, 'Reshuffle costs 2 picks.', 'error');
    return false;
  }
  game.picks -= 2;
  clearTray(game);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tile = game.grid[r][c];
      if (tile.revealed) game.grid[r][c] = makeTile(game.rng, r);
    }
  }
  setMessage(game, 'Fresh soil turned over.', '');
  return true;
}

// Advance the clock by dt seconds; returns true when time runs out.
export function tick(game, dt) {
  if (game.phase !== 'playing') return false;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  game.regenAcc += dt;
  while (game.regenAcc >= PICK_REGEN_SECONDS) {
    game.regenAcc -= PICK_REGEN_SECONDS;
    if (game.picks < MAX_PICKS) game.picks += 1;
  }
  if (game.timeLeft <= 0) {
    game.phase = 'over';
    return true;
  }
  return false;
}

export function setMessage(game, text, kind) {
  game.message = text;
  game.messageKind = kind;
}

export function depthName(row) {
  return DEPTHS[row].name;
}

// Find any spellable word among the currently revealed tiles (used by demo play).
export function findWord(game) {
  const revealed = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tile = game.grid[r][c];
      if (tile.revealed && !tile.inTray) revealed.push({ row: r, col: c, letter: tile.letter });
    }
  }
  // Try every subset in tray order is too big; try greedy: build words from the
  // dictionary by checking which words can be formed from revealed letters.
  const counts = {};
  for (const t of revealed) {
    const ch = t.letter.toLowerCase();
    counts[ch] = (counts[ch] ?? 0) + 1;
  }
  const canForm = (word) => {
    const need = {};
    for (const ch of word) {
      need[ch] = (need[ch] ?? 0) + 1;
      if (need[ch] > (counts[ch] ?? 0)) return false;
    }
    return true;
  };
  // Prefer longer words: scan the wordbook for the longest formable word.
  let best = null;
  for (const word of WORDS) {
    if (word.length >= 3 && canForm(word) && (!best || word.length > best.length)) best = word;
  }
  if (!best) return null;
  // Map the word back to tiles in order.
  const used = new Set();
  const path = [];
  for (const ch of best) {
    const tile = revealed.find((t) => t.letter.toLowerCase() === ch && !used.has(`${t.row},${t.col}`));
    if (!tile) return null;
    used.add(`${tile.row},${tile.col}`);
    path.push({ row: tile.row, col: tile.col });
  }
  return { word: best, path };
}
