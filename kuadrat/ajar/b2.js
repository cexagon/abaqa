/* Bab 2: kuadrat 6–10. Nampan besar dibagi: kotak 5 × 5 (25 kue, dari bab 1) + pita kanan + pita bawah + pojok.
   Tiap bagian punya warna dan angka sendiri; jumlah berjalan ditulis di bawah nampan. */
(function () {
  'use strict';
  var KUNING = '#F6C453', PINK = '#F59BB4', HIJAU = '#9FD36B', MERAH = '#E8742A', INK = '#3B2614';
  function pilih(a, langkah, putar) {
    var o = [a, a + langkah, a - langkah > 0 ? a - langkah : a + 2 * langkah];
    if (o[2] === o[0] || o[2] === o[1]) o[2] = a + 3 * langkah;
    var k = ((putar % 3) + 3) % 3;
    return o.slice(k).concat(o.slice(0, k));
  }
  function teks(x, y, s, size, fill, anchor, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="800" fill="' + fill +
      '" text-anchor="' + (anchor || 'middle') + '" font-family="Baloo 2, Nunito, system-ui, sans-serif">' + s + '</text>';
  }
  function badge(G, cx, cy, s, warna, cls) {
    var w = 22 + String(s).length * 20;
    return '<g' + (cls ? ' class="' + cls + '"' : '') + '><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="42" rx="12" fill="#fff" stroke="' + warna + '" stroke-width="4"/>' +
      teks(cx, cy + 11, s, 30, INK) + '</g>';
  }
  /* bagian: 0 = kotak 5×5, 1 = + pita kanan, 2 = + pita bawah, 3 = + pojok. -1 = kosong. */
  function nampanBagi(G, n, bagian, label, hasil) {
    var cell = 40, gap = 14, pad = 12, k = n - 5;
    var L = 70, T = 52, tw = n * cell + gap + pad * 2, th = tw;
    var W = L + tw + 76, H = T + th + (label ? 62 : 16);
    function X(j) { return L + pad + j * cell + (j >= 5 ? gap : 0); }
    function Y(i) { return T + pad + i * cell + (i >= 5 ? gap : 0); }
    function reg(i, j) { return i < 5 ? (j < 5 ? 0 : 1) : (j < 5 ? 2 : 3); }
    var warna = [KUNING, PINK, PINK, HIJAU];
    var o = '<rect x="' + L + '" y="' + (T + 5) + '" width="' + tw + '" height="' + th + '" rx="14" fill="#8E5A2B"/>' +
      '<rect x="' + L + '" y="' + T + '" width="' + tw + '" height="' + th + '" rx="14" fill="#C98B4E" stroke="#8E5A2B" stroke-width="4"/>';
    /* bingkai tiap bagian yang terisi */
    var box = [[0, 0, 5, 5], [0, 5, 5, n], [5, 0, n, 5], [5, 5, n, n]];
    for (var r = 0; r <= bagian; r++) {
      var b = box[r];
      o += '<rect x="' + (X(b[1]) - 4) + '" y="' + (Y(b[0]) - 4) + '" width="' + (X(b[3] - 1) + cell - X(b[1]) + 8) + '" height="' + (Y(b[2] - 1) + cell - Y(b[0]) + 8) +
        '" rx="10" fill="#E9B97F" stroke="' + (r === 0 ? '#B8860B' : r === 3 ? '#5E9E2E' : '#D2557A') + '" stroke-width="3"/>';
    }
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var g = reg(i, j), cx = X(j) + cell / 2, cy = Y(i) + cell / 2;
      o += g <= bagian ? G.kue(cx, cy, cell * .4, warna[g]) : '<circle cx="' + cx + '" cy="' + cy + '" r="' + cell * .36 + '" fill="#B47A40"/>';
    }
    /* angka tiap bagian, di luar nampan supaya kue tetap bisa dihitung */
    if (bagian >= 0) o += badge(G, (X(0) + X(4) + cell) / 2, T - 22, 25, '#B8860B', bagian === 0 && hasil ? 'jwb' : '');
    if (bagian >= 1) o += badge(G, (X(5) + X(n - 1) + cell) / 2, T - 22, 5 * k, '#D2557A');
    if (bagian >= 2) o += badge(G, L - 36, (Y(5) + Y(n - 1) + cell) / 2, 5 * k, '#D2557A');
    if (bagian >= 3) o += badge(G, L + tw + 38, (Y(5) + Y(n - 1) + cell) / 2, k * k, '#5E9E2E');
    /* label: teks jumlah; hasil: angka jawaban di kanan '=' (class jwb, disembunyikan game) */
    if (label && hasil != null && bagian > 0) o += teks(L + tw / 2 + 30, T + th + 50, label + ' = ', 34, MERAH, 'end') + teks(L + tw / 2 + 34, T + th + 50, hasil, 34, MERAH, 'start', 'jwb');
    else if (label) o += teks(L + tw / 2, T + th + 50, label, 34, MERAH);
    return G.svg(W, H, o, n + ' baris, ' + n + ' kue tiap baris');
  }
  window.AJAR = window.AJAR || {};
  AJAR[2] = {
    contoh: 7,
    cerita: function (n) {
      var G = window.GB, k = n - 5, s = 5 * k, c = k * k, nn = n * n;
      return [
        { say: 'Satu baris ada berapa kue?', sub: 'Hitung kue di baris atas.',
          pic: G.nampan(n, n),
          ask: { a: n, opts: pilih(n, 1, n) } },
        { say: 'Kue kuning ada berapa?', sub: '5 baris, tiap baris 5 kue.',
          pic: nampanBagi(G, n, 0, null, 25),
          ask: { a: 25, opts: pilih(25, 5, n + 1) } },
        { say: 'Tambah kue pink. Sekarang berapa kue?', sub: '25 tambah ' + s + ' kue pink.',
          pic: nampanBagi(G, n, 1, '25 + ' + s, 25 + s),
          ask: { a: 25 + s, opts: pilih(25 + s, 5, n + 2) } },
        { say: 'Tambah kue pink lagi. Sekarang berapa?', sub: (25 + s) + ' tambah ' + s + ' kue pink.',
          pic: nampanBagi(G, n, 2, (25 + s) + ' + ' + s, 25 + 2 * s),
          ask: { a: 25 + 2 * s, opts: pilih(25 + 2 * s, 5, n) } },
        { say: 'Isi pojok hijau. Semua ada berapa?', sub: (25 + 2 * s) + ' tambah ' + c + ' kue hijau.',
          pic: nampanBagi(G, n, 3, (25 + 2 * s) + ' + ' + c, nn),
          ask: { a: nn, opts: pilih(nn, n, n + 1) } },
        { say: 'Jadi ' + n + '² = ' + nn + '! Berapa ' + n + '²?', sub: n + ' baris, tiap baris ' + n + ' kue.',
          pic: nampanBagi(G, n, 3, n + '² = ' + nn),
          ask: { a: nn, opts: pilih(nn, n, n + 2) } }
      ];
    }
  };
})();
