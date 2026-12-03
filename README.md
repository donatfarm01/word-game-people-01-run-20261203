[![Word Game](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/donatfarm01/word-game-people-01-run-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/donatfarm01/word-game-people-01-run-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Wordwell — Dig Deep, Spell Big

A word game with a shovel, built for make.fun's **Build a Word Game People Want to Play** bounty.

Letters are buried in six layers of earth, from plain Topsoil down to the Crystal Deep. Dig soil tiles open with your picks, spell words with the letters you uncover, and every word pays picks back so you can keep digging. Deeper layers hide rarer letters — J, X, Q, Z — and pay a +3 bonus per deep letter. Reach the target score before the 2:30 timer ends, three levels deep.

## How to play

1. **Dig** a soil tile to reveal its letter — each dig costs 1 pick.
2. **Spell** a word of 3+ letters from revealed tiles (click letters, or just type).
3. **Score** = letter values × word length. Words pay picks back: +1 per letter, +2 bonus.
4. **Dig deeper**: Gold Seam and Crystal Deep rows hide rarer letters and pay +3 per letter.
5. **Win** by clearing all three level targets before the clock runs out.

Keys: type letters · Enter to spell · Backspace to undo · R to reshuffle (2 picks).

## Run it

Static files, no build step, no network:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

Deterministic demo states for screenshots: `?shot=start`, `?shot=play&seed=7`, `?shot=end&seed=7`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `vendor/makefun-game.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html`, `game/styles.css` — the page and its look
- `game/src/main.js` — bootstrap, input, clock, demo states
- `game/src/state.js` — game rules (dig, spell, levels, timer)
- `game/src/words.js` — the wordbook (~2,400 words) and letter values
- `game/src/bag.js` — seeded letters, weighted by depth
- `game/src/render.js` — DOM rendering
- `game/src/audio.js` — synthesized sound effects (WebAudio, no files)
