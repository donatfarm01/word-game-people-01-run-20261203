// bag.js — seeded random letters, weighted by depth.
// The deeper the layer, the rarer (and more valuable) the letters hiding in it.

// A tiny deterministic PRNG so screenshot states reproduce from a seed.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Scrabble-style base frequencies.
const BASE = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1,
  L: 4, M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2,
  W: 2, X: 1, Y: 2, Z: 1,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

// Weight of a letter at a given depth (0 = topsoil, 5 = crystal deep).
export function letterWeight(letter, depth) {
  const rare = (letter === 'Q' || letter === 'Z' || letter === 'J' || letter === 'X' || letter === 'K')
    ? 1 + depth * 0.9
    : letter === 'F' || letter === 'H' || letter === 'V' || letter === 'W' || letter === 'Y'
      ? 1 + depth * 0.45
      : 1;
  const vowelTrim = VOWELS.has(letter) ? Math.max(0.65, 1 - depth * 0.07) : 1;
  return BASE[letter] * rare * vowelTrim;
}

// Draw one letter for a tile at `depth` using the supplied rng function.
export function drawLetter(rng, depth) {
  const letters = Object.keys(BASE);
  let total = 0;
  const weights = letters.map((l) => {
    const w = letterWeight(l, depth);
    total += w;
    return w;
  });
  let roll = rng() * total;
  for (let i = 0; i < letters.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return letters[i];
  }
  return 'E';
}

export const DEPTHS = [
  { name: 'Topsoil', hint: 'common letters' },
  { name: 'Clay', hint: 'common letters' },
  { name: 'Sandstone', hint: 'a few rare letters' },
  { name: 'Slate', hint: 'rarer letters' },
  { name: 'Gold Seam', hint: 'rare letters, +3 bonus' },
  { name: 'Crystal Deep', hint: 'rarest letters, +3 bonus' },
];
