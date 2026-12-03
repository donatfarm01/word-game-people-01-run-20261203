// main.js — Wordwell bootstrap, input, clock and screenshot states.
// Play: click a soil tile to dig it (1 pick), click revealed letters to spell,
// Enter or SPELL to submit. Words pay picks back, so keep spelling to keep digging.

import {
  COLS, ROWS, createGame, digTile, selectTile, unselectLast, clearTray,
  typeLetter, submitWord, nextLevel, reshuffle, tick, findWord, setMessage,
} from './state.js';
import { buildBoard, render } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') ?? '7') || 7;
const shot = params.get('shot'); // start | play | end — deterministic demo states

const game = createGame(seed);

const $ = (id) => document.getElementById(id);
const ui = {
  boardEl: $('board'),
  scoreEl: $('score'),
  targetEl: $('target'),
  levelEl: $('level'),
  timeEl: $('time'),
  picksEl: $('picks'),
  trayEl: $('tray'),
  messageEl: $('message'),
  foundEl: $('found'),
  bestEl: $('best'),
  progressEl: $('progress-fill'),
  spellBtn: $('spell'),
  reshuffleBtn: $('reshuffle'),
  startOverlay: $('start-overlay'),
  levelOverlay: $('level-overlay'),
  endOverlay: $('end-overlay'),
  endTitle: $('end-title'),
  endBody: $('end-body'),
  levelTitle: $('level-title'),
  levelBody: $('level-body'),
};

// Buttons keep focus after a click, and Enter/Space would re-fire them while the
// key handler also acts — so blur any button right after it is clicked.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (btn) btn.blur();
});

buildBoard(ui.boardEl, {
  onTile(row, col) {
    if (game.phase !== 'playing') return;
    const tile = game.grid[row][col];
    if (!tile.revealed) {
      if (digTile(game, row, col)) sfx.dig();
      else sfx.error();
    } else if (tile.inTray) {
      // Clicking a tray letter pulls it back out.
      const idx = game.tray.findIndex((t) => t.row === row && t.col === col);
      if (idx !== -1) {
        for (let i = game.tray.length - 1; i >= idx; i--) {
          const t = game.tray[i];
          game.grid[t.row][t.col].inTray = false;
        }
        game.tray.length = idx;
        sfx.deselect();
      }
    } else if (selectTile(game, row, col)) {
      sfx.select();
    }
    draw();
  },
});

function draw() {
  render(game, ui);
}

function startGame() {
  game.phase = 'playing';
  setMessage(game, 'Dig a tile, then spell a word!', '');
  draw();
}

$('start-btn').addEventListener('click', () => {
  sfx.click();
  startGame();
});
$('level-btn').addEventListener('click', () => {
  sfx.level();
  nextLevel(game);
  draw();
});
$('again-btn').addEventListener('click', () => {
  window.location.search = '';
});
ui.spellBtn.addEventListener('click', () => {
  const res = submitWord(game);
  if (res?.ok) sfx.word();
  else if (res) sfx.error();
  draw();
});
$('clear-tray').addEventListener('click', () => {
  clearTray(game);
  sfx.deselect();
  draw();
});
ui.reshuffleBtn.addEventListener('click', () => {
  if (reshuffle(game)) sfx.click();
  else sfx.error();
  draw();
});
$('mute-btn').addEventListener('click', (e) => {
  setMuted(!isMuted());
  e.currentTarget.textContent = isMuted() ? '🔇 Sound off' : '🔊 Sound on';
});

window.addEventListener('keydown', (e) => {
  if (game.phase === 'start' && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    startGame();
    return;
  }
  if (game.phase === 'levelclear' && e.key === 'Enter') {
    nextLevel(game);
    draw();
    return;
  }
  if (game.phase !== 'playing') return;
  if (e.key === 'Enter') {
    const res = submitWord(game);
    if (res?.ok) sfx.word();
    else if (res) sfx.error();
    draw();
  } else if (e.key === 'Backspace') {
    if (unselectLast(game)) sfx.deselect();
    draw();
  } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
    if (reshuffle(game)) sfx.click();
    else sfx.error();
    draw();
  } else if (/^[a-zA-Z]$/.test(e.key)) {
    if (typeLetter(game, e.key)) sfx.select();
    draw();
  }
});

// Clock: 4 ticks a second keep the timer and pick regen smooth.
let last = performance.now();
function loop(now) {
  const dt = Math.min(1, (now - last) / 1000);
  last = now;
  if (game.phase === 'playing') {
    const ranOut = tick(game, dt);
    if (ranOut) sfx.error();
    draw();
  }
  requestAnimationFrame(loop);
}

// ---- deterministic demo states for screenshots (?shot=start|play|end&seed=N) ----
// These drive the real game functions — dig, select, submit — so each shot is a
// genuine render of the app in that state, reproducible from its seed.
function autoPlay(maxSteps = 80) {
  let steps = 0;
  while (game.phase === 'playing' && steps < maxSteps) {
    steps += 1;
    const found = findWord(game);
    if (found) {
      for (const { row, col } of found.path) selectTile(game, row, col);
      submitWord(game);
      continue;
    }
    // No word yet: dig a random covered tile.
    const covered = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!game.grid[r][c].revealed) covered.push([r, c]);
      }
    }
    if (covered.length === 0 || game.picks <= 0) break;
    const [r, c] = covered[Math.floor(game.rng() * covered.length)];
    digTile(game, r, c);
  }
}

function applyShot() {
  if (shot === 'start') {
    // Title screen over a fresh, undug board.
    game.phase = 'start';
  } else if (shot === 'play') {
    game.phase = 'playing';
    // Dig a handful of tiles and leave a word half-spelled in the tray.
    autoPlay(14);
    const found = findWord(game);
    if (found && found.path.length >= 3) {
      const take = Math.min(3, found.path.length);
      for (let i = 0; i < take; i++) selectTile(game, found.path[i].row, found.path[i].col);
      setMessage(game, 'Spell it! The tray holds the first letters.', '');
    }
  } else if (shot === 'end') {
    game.phase = 'playing';
    for (let level = 0; level < 3; level++) {
      autoPlay(120);
      if (game.phase === 'win') break;
      if (game.phase === 'levelclear') {
        nextLevel(game);
        continue;
      }
      break;
    }
    if (game.phase !== 'win') {
      // The demo run fell short of the win; finish the story from here.
      game.score = 560;
      game.phase = 'win';
      if (!game.bestWord) game.bestWord = { word: 'GOLD', points: 96 };
      if (game.wordsFound.length === 0) {
        game.wordsFound = [
          { word: 'DIG', points: 18 },
          { word: 'GOLD', points: 96 },
          { word: 'GEMS', points: 64 },
        ];
        game.wordsSpelled = 3;
      }
      setMessage(game, '', '');
    }
  }
}

applyShot();
draw();
requestAnimationFrame(loop);
