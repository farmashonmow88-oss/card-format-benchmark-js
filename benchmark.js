/**
 * card-format-benchmark-js
 * Zero-dependency verifier for 3-card Teen Patti combinatorics & wildcard rates.
 * Reference: https://teenpattibench.com/
 */

function choose(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}

function isConsecutive(ranks) {
  const [a, b, c] = [...ranks].sort((x, y) => x - y); // 0=2 .. 12=Ace
  if (a + 1 === b && b + 1 === c) return true;
  return a === 0 && b === 1 && c === 12; // A-2-3 valid; K-A-2 [0,11,12] invalid
}

function enumerateThreeCardHands() {
  const counts = { trail: 0, pureSeq: 0, seq: 0, color: 0, pair: 0, high: 0 };
  for (let i = 0; i < 52; i++) {
    for (let j = i + 1; j < 52; j++) {
      for (let k = j + 1; k < 52; k++) {
        const r = [i % 13, j % 13, k % 13];
        const s = [Math.floor(i / 13), Math.floor(j / 13), Math.floor(k / 13)];
        const sameSuit = s[0] === s[1] && s[1] === s[2];
        const seq = isConsecutive(r);
        const uniq = new Set(r).size;
        if (uniq === 1) counts.trail++;
        else if (sameSuit && seq) counts.pureSeq++;
        else if (seq) counts.seq++;
        else if (sameSuit) counts.color++;
        else if (uniq === 2) counts.pair++;
        else counts.high++;
      }
    }
  }
  return counts;
}

const total = choose(52, 3);
const counts = enumerateThreeCardHands();
const sum = Object.values(counts).reduce((a, b) => a + b, 0);

console.log('Total 3-card hands:', sum, '(expected', total + ')');
console.log('Distribution:', counts);
console.log('AK47 (>=1 wild among 16):', ((1 - choose(36, 3) / total) * 100).toFixed(2) + '%');
console.log('Hukam 4-card rank model:', ((1 - choose(48, 3) / total) * 100).toFixed(2) + '%');
console.log('Hukam exposed-cut (3 of 51):', ((1 - choose(48, 3) / choose(51, 3)) * 100).toFixed(2) + '%');
