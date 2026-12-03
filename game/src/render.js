// render.js — turns game state into DOM.
// The board is a 7x6 grid of soil tiles; the side panel shows the tray, the score
// race, the found words and the how-to-play notes.

import { COLS, ROWS, targetFor, trayWord } from './state.js';
import { DEPTHS } from './bag.js';
import { LETTER_VALUES } from './words.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Build the static board skeleton once; update() refreshes it from state.
export function buildBoard(boardEl, handlers) {
  boardEl.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    const rowEl = el('div', 'soil-row');
    const label = el('div', 'depth-label');
    label.innerHTML = `<span class="depth-name">${DEPTHS[r].name}</span><span class="depth-hint">${DEPTHS[r].hint}</span>`;
    rowEl.appendChild(label);
    for (let c = 0; c < COLS; c++) {
      const tile = el('button', 'tile covered', '');
      tile.type = 'button';
      tile.dataset.row = String(r);
      tile.dataset.col = String(c);
      tile.setAttribute('aria-label', `soil tile row ${r + 1} column ${c + 1}`);
      tile.addEventListener('click', () => handlers.onTile(r, c));
      rowEl.appendChild(tile);
    }
    boardEl.appendChild(rowEl);
  }
}

function tileFace(tile, game) {
  if (!tile.revealed) return { text: '', title: 'Click to dig (1 pick)' };
  return { text: tile.letter, title: `${tile.letter} — worth ${LETTER_VALUES[tile.letter]}` };
}

export function render(game, ui) {
  const { boardEl, scoreEl, targetEl, levelEl, timeEl, picksEl, trayEl, messageEl,
    foundEl, bestEl, progressEl, spellBtn, reshuffleBtn, startOverlay, levelOverlay,
    endOverlay, endTitle, endBody, levelTitle, levelBody } = ui;

  // Tiles.
  const tiles = boardEl.querySelectorAll('.tile');
  tiles.forEach((node) => {
    const r = Number(node.dataset.row);
    const c = Number(node.dataset.col);
    const tile = game.grid[r][c];
    const face = tileFace(tile, game);
    node.textContent = face.text;
    node.title = face.title;
    node.classList.toggle('covered', !tile.revealed);
    node.classList.toggle('revealed', tile.revealed);
    node.classList.toggle('in-tray', tile.inTray);
    node.classList.toggle('deep', tile.depth >= 4);
    node.classList.toggle('deepest', tile.depth >= 5);
  });

  // HUD.
  scoreEl.textContent = String(game.score);
  targetEl.textContent = String(targetFor(game));
  levelEl.textContent = `Level ${game.level + 1} of 3`;
  timeEl.textContent = formatTime(game.timeLeft);
  timeEl.classList.toggle('low', game.timeLeft <= 30 && game.phase === 'playing');
  picksEl.textContent = `${game.picks} ⛏`;
  progressEl.style.width = `${Math.min(100, (game.score / targetFor(game)) * 100)}%`;

  // Tray.
  const word = trayWord(game);
  trayEl.textContent = word || '— pick letters to spell a word —';
  trayEl.classList.toggle('empty', word.length === 0);
  spellBtn.disabled = game.phase !== 'playing' || word.length < 3;
  reshuffleBtn.disabled = game.phase !== 'playing' || game.picks < 2;

  // Message.
  messageEl.textContent = game.message;
  messageEl.className = `message ${game.messageKind}`;

  // Found words + best word.
  foundEl.innerHTML = '';
  if (game.wordsFound.length === 0) {
    foundEl.appendChild(el('li', 'none', 'No words yet — dig and spell!'));
  } else {
    for (const { word: w, points } of [...game.wordsFound].reverse()) {
      const li = el('li', '', '');
      li.appendChild(el('span', 'found-word', w));
      li.appendChild(el('span', 'found-points', `+${points}`));
      foundEl.appendChild(li);
    }
  }
  bestEl.textContent = game.bestWord
    ? `${game.bestWord.word} (+${game.bestWord.points})`
    : '—';

  // Overlays.
  const show = (node, on) => node.classList.toggle('hidden', !on);
  show(startOverlay, game.phase === 'start');
  show(levelOverlay, game.phase === 'levelclear');
  if (game.phase === 'levelclear') {
    levelTitle.textContent = `Level ${game.level + 1} cleared!`;
    levelBody.textContent = `You reached ${game.score} points. The next layer down hides rarer letters — and bigger scores.`;
  }
  show(endOverlay, game.phase === 'over' || game.phase === 'win');
  if (game.phase === 'over' || game.phase === 'win') {
    endTitle.textContent = game.phase === 'win' ? 'You struck the Crystal Deep!' : "Time's up!";
    endBody.innerHTML = '';
    const lines = [
      ['Final score', String(game.score)],
      ['Words spelled', String(game.wordsSpelled)],
      ['Tiles dug', String(game.digs)],
      ['Best word', game.bestWord ? `${game.bestWord.word} (+${game.bestWord.points})` : '—'],
      ['Level reached', `${game.level + 1} of 3`],
    ];
    for (const [k, v] of lines) {
      const row = el('div', 'stat-row', '');
      row.appendChild(el('span', 'stat-key', k));
      row.appendChild(el('span', 'stat-val', v));
      endBody.appendChild(row);
    }
  }
}
