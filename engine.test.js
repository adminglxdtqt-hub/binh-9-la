const test = require('node:test'), assert = require('node:assert'), E = require('./engine.js');
const P = s => s.split(' ').map(x => { const r = x.slice(0, -1); return (({ J: 11, Q: 12, K: 13, A: 14 }[r] || +r) - 2) * 4 + 'btrc'.indexOf(x.at(-1)); });
const o = { sweep: false };
const gt = (a, b, opt = o) => assert.ok(E.read(P(a), opt).value > E.read(P(b), opt).value, `${a} > ${b}`);
test('thứ tự tổ hợp', () => { gt('2b 2t 2r', 'Kc Kr Qc'); gt('Jb Qb Kb', '9b 9t Ab'); gt('Kb Qb 9b', '4b 4t Kr'); gt('Ab At Ar', 'Kb Kt Kr'); });
test('cùng 9 điểm: A-2-6 hơn 4-6-9', () => gt('Ab 2b 6b', '4c 6c 9c'));
test('cùng A-2-6: so chất A', () => { gt('Ac 2b 6b', 'Ar 2c 6c'); gt('Ar 2b 6b', 'At 2c 6c'); gt('At 2b 6b', 'Ab 2c 6c'); });
test('3 tiên cặp hơn 3 tiên thường; KKQ so K lớn nhất', () => { gt('Jb Jt Qb', 'Jc Qc Kc'); gt('Kc Kb Qb', 'Kr Kt Qc'); });
test('so điểm trước, cặp hơn khi bằng điểm', () => { gt('2b 3b 4b', '4c 4r Kc'); gt('2b 3b 4b', '9c 9r Kc'); gt('2b 2t 5b', 'Ac 2c 6c'); });
test('A-Q-K là 1 điểm, không phải 3 tiên', () => assert.equal(E.read(P('Ab Qb Kb'), o).name, '1 điểm'));
test('mọi chi 3 lá không bao giờ hoà khi không chung lá', () => {
  { const m = new Map();
    for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) for (let c = b + 1; c < 52; c++) { const v = E.read([a, b, c]).value; m.has(v) ? m.get(v).push([a, b, c]) : m.set(v, [[a, b, c]]); }
    for (const g of m.values()) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!g[i].some(c => g[j].includes(c))) assert.fail(g[i] + ' = ' + g[j]); } });
test('binh lủng thua cả 3 chi', () => {
  const foul = P('Ab At Ar 2b 3b 5b 4b 6b 7b'), ok = P('2c 3c 6c 4c 5c 9c Jc Qc Kc');
  assert.ok(E.isFoul(foul, o)); assert.ok(!E.isFoul(ok, o));
  assert.equal(E.duel(foul, ok, o).total, -3); assert.equal(E.duel(foul, ok, { ...o, sweep: true }).total, -6); });
test('chia bài, bot không lủng, tổng điểm bằng 0', () => {
  for (let n = 0; n < 200; n++) { const opt = { sweep: n % 3 > 0 }, d = E.deal(2 + n % 4), h = d.map(x => E.arrange(x, opt));
    assert.equal(new Set(h.flat()).size, d.length * 9);
    h.forEach((x, i) => { assert.ok(!E.isFoul(x, opt)); assert.deepEqual([...x].sort(), [...d[i]].sort()); });
    assert.equal(E.settle(h, opt).reduce((a, b) => a + b), 0); } });
