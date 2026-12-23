// BotArena bidding strategy: bid the lowest valid price (3*size+1) when a valid bid exists, else pass.
// Deterministic, no randomness. Lowest valid bid wins the order at minimum cost.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const files = readdirSync('/input').filter(f => f.endsWith('.in'));
const id = files[0].replace(/\.in$/, '');
const text = readFileSync('/input/' + files[0], 'utf8');
const lines = text.split('\n').filter(l => l.trim() !== '');
const n = parseInt(lines[0], 10);
const out = [];
for (let i = 1; i <= n; i++) {
  const parts = lines[i].trim().split(/\s+/).map(Number);
  const order = parts[0], size = parts[1], ceiling = parts[2], capacity = parts[3], seat = parts[4];
  const low = 3 * size + 1;
  if (size > capacity || low > ceiling) out.push('pass');
  else out.push(String(low));
}
writeFileSync('/output/' + id + '.out', out.join('\n') + '\n');
