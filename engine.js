// Luật chơi thuần, không dính giao diện: dùng lại được cho bản online và app điện thoại.
// Lá bài là số 0..51 = (quân-2)*4 + chất. Quân 2..14 (14 = A). Chất 0 bích, 1 chuồn, 2 rô, 3 cơ.
const Engine = (() => {
  const rank = c => (c >> 2) + 2, suit = c => c & 3;
  const pip = r => r === 14 ? 1 : Math.min(r, 10);
  const RN = r => ({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }[r] || String(r));

  // Phân tích một chi 3 lá. So điểm trước; bằng điểm thì có cặp lớn hơn không cặp.
  function read(cards) {
    const rs = cards.map(rank).sort((a, b) => b - a);
    const triple = rs[0] === rs[2];
    const pair = !triple && (rs[0] === rs[1] || rs[1] === rs[2]);
    const face = !triple && rs.every(r => r >= 11 && r <= 13);
    const pts = triple || face ? 0 : rs.reduce((t, r) => t + pip(r), 0) % 10;
    const key = pair ? rs[1] : rs[0]; // quân chủ: quân đôi nếu có cặp, không thì quân lớn nhất
    const ks = Math.max(...cards.filter(c => rank(c) === key).map(suit));
    const cat = triple ? 3 : face ? 2 : 0;
    const value = (((cat * 10 + pts) * 2 + (pair ? 1 : 0)) * 15 + key) * 4 + ks;
    const name = triple ? 'Sám ' + RN(key) : face ? (pair ? '3 tiên cặp ' + RN(key) : '3 tiên')
      : pts + ' điểm' + (pair ? ' cặp ' + RN(key) : '');
    return { value, name };
  }
  const chis = h => [h.slice(0, 3), h.slice(3, 6), h.slice(6, 9)];
  function isFoul(h) {
    const v = chis(h).map(c => read(c).value);
    return v[0] > v[1] || v[1] > v[2];
  }
  // So người a với b: kết quả từng chi và tổng, nhìn từ phía a.
  function duel(a, b, opts) {
    const fa = isFoul(a), fb = isFoul(b);
    let r;
    if (fa && fb) r = [0, 0, 0];
    else if (fa || fb) r = Array(3).fill(fa ? -1 : 1);
    else { const A = chis(a), B = chis(b); r = A.map((c, i) => Math.sign(read(c).value - read(B[i]).value)); }
    const sum = r[0] + r[1] + r[2];
    return { chi: r, total: opts.sweep && Math.abs(sum) === 3 ? sum * 2 : sum };
  }
  function settle(hands, opts) {
    return hands.map((h, i) => hands.reduce((t, g, j) => i === j ? t : t + duel(h, g, opts).total, 0));
  }
  function deal(n, rnd = Math.random) {
    if (n < 2 || n > 5) throw new Error('2 đến 5 người');
    const d = [...Array(52).keys()];
    for (let i = 51; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
    return Array.from({ length: n }, (_, i) => d.slice(i * 9, i * 9 + 9));
  }

  // ---- Bot: chọn cách xếp có tổng xác suất thắng 3 chi cao nhất ----
  const TRI = [], SPLIT = [];
  for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) for (let c = b + 1; c < 9; c++) TRI.push([a, b, c]);
  const mask = TRI.map(t => t.reduce((m, i) => m | 1 << i, 0));
  TRI.forEach((_, i) => TRI.forEach((_, j) => { if (!(mask[i] & mask[j])) SPLIT.push([i, j, mask.indexOf(511 ^ mask[i] ^ mask[j])]); }));
  const pctOf = (arr, v) => { let l = 0, h = arr.length; while (l < h) { const m = l + h >> 1; arr[m] < v ? l = m + 1 : h = m; } return l / arr.length; };
  let refs;
  function pick(h, ref) {
    const v = TRI.map(t => read(t.map(i => h[i])).value);
    const p = ref.map(a => v.map(x => pctOf(a, x)));
    let best = -1, out;
    for (const [i, j, k] of SPLIT) if (v[i] < v[j] && v[j] < v[k]) {
      const s = p[0][i] + p[1][j] + p[2][k];
      if (s > best) { best = s; out = [i, j, k]; }
    }
    return out.flatMap(t => TRI[t].map(i => h[i]));
  }
  function reference() {
    if (refs) return refs;
    const asc = (a, b) => a - b, hands = Array.from({ length: 80 }, () => deal(5)).flat();
    const all = hands.map(h => read(h.slice(0, 3)).value).sort(asc);
    let ref = [all, all, all];
    for (let n = 0; n < 3; n++) {
      const got = hands.map(h => chis(pick(h, ref)));
      ref = [0, 1, 2].map(i => got.map(g => read(g[i]).value).sort(asc));
    }
    return refs = ref;
  }
  const arrange = h => pick(h, reference());
  return { rank, suit, RN, read, chis, isFoul, duel, settle, deal, arrange };
})();
if (typeof module !== 'undefined') module.exports = Engine;
