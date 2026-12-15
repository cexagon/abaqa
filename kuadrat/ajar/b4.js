/* Bab 4 "Tangga": 11² … 25² (tanpa 20). Nampan lama (n−1) × (n−1) sudah penuh;
   tambah 1 baris baru (hijau, n−1 kue) dan 1 lajur baru (biru, n kue). 13² = 144 + 12 + 13 = 169. */
(function () {
  'use strict';
  var GB = window.GB, PINK = '#F59BB4', PINK_T = '#D2557A', HIJAU = PINK, BIRU = PINK, HIJAU_TUA = PINK_T, BIRU_TUA = PINK_T;

  /* Nampan n × n: blok lama m × m diberi label totalnya.
     langkah 0: hanya blok lama; 1: + baris baru; 2: + lajur baru. */
  function tangga(n, langkah) {
    var m = n - 1, cell = 22, pad = 8, tw = n * cell + pad * 2, th = n * cell + pad * 2;
    var F = tw / 7, L = F * 1.6, T = F * 1.3, W = L + tw + F * 1.9, H = T + th + F * 1.5, o = '';
    o += '<rect x="' + L + '" y="' + (T + 5) + '" width="' + tw + '" height="' + th + '" rx="10" fill="#8E5A2B"/>' +
      '<rect x="' + L + '" y="' + T + '" width="' + tw + '" height="' + th + '" rx="10" fill="#C98B4E" stroke="#8E5A2B" stroke-width="4"/>';
    function cx(j) { return L + pad + j * cell + cell / 2; }
    function cy(i) { return T + pad + i * cell + cell / 2; }
    // blok lama: kue kecil pudar + label total
    var bx = L + pad, by = T + pad, bw = m * cell;
    o += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bw + '" rx="6" fill="#F6C453" opacity=".45"/>';
    for (var i = 0; i < m; i++) for (var j = 0; j < m; j++)
      o += '<circle cx="' + cx(j) + '" cy="' + cy(i) + '" r="' + cell * .36 + '" fill="#F6C453" stroke="#C9902A" stroke-width="1.5" opacity=".7"/>';
    var B = F * .8, lw = B * .6 * (String(GB.fmt(m * m)).length + 1);
    o += '<rect x="' + (bx) + '" y="' + (T - B * .7) + '" width="' + lw + '" height="' + B * 1.4 + '" rx="' + B * .3 + '" fill="#fff" stroke="' + GB.INK + '" stroke-width="' + B / 12 + '"/>' +
      GB.txt(bx + lw / 2, T + B * .36, GB.fmt(m * m), B);
    // tempat kosong
    for (var a = 0; a < n; a++) {
      if (langkah < 1 && a < m) o += '<circle cx="' + cx(a) + '" cy="' + cy(m) + '" r="' + cell * .34 + '" fill="#B47A40"/>';
      if (langkah < 2) o += '<circle cx="' + cx(m) + '" cy="' + cy(a) + '" r="' + cell * .34 + '" fill="#B47A40"/>';
    }
    o += GB.txt(bx + bw * .62, T - F * .3, m, F * .8, GB.SOFT);
    if (langkah >= 2) o += GB.txt(L - F * .2, by + bw / 2 + F * .3, m, F * .8, GB.SOFT, 'end') + GB.txt(L - F * .2, cy(m) + F * .3, '+1', F * .8, HIJAU_TUA, 'end');
    if (langkah >= 1) {
      for (var b = 0; b < m; b++) o += GB.kue(cx(b), cy(m), cell * .42, HIJAU);
      o += GB.txt(bx + bw / 2, T + th + F * 1.2, m, F, HIJAU_TUA, null, null, langkah === 1 ? 'jwb' : '');
    }
    if (langkah >= 2) {
      for (var c = 0; c < n; c++) o += GB.kue(cx(m), cy(c), cell * .42, BIRU);
      o += GB.txt(L + tw + F * .25, T + th / 2 + F * .35, n, F, BIRU_TUA, 'start', null, 'jwb');
    }
    return GB.svg(W, H, o, 'nampan ' + n + ' kali ' + n);
  }

  /* Anak tangga: kartu naik 144 → (+12) → 156 → (+13) → 169 */
  function anakTangga(n) {
    var m = n - 1, v = [m * m, m * m + m, n * n], add = [m, n], col = [HIJAU_TUA, BIRU_TUA];
    var cw = 160, ch = 76, gap = 90, step = 70, W = 3 * cw + 2 * gap + 20, H = ch + 2 * step + 20, o = '';
    for (var i = 0; i < 3; i++) {
      var x = 10 + i * (cw + gap), y = 10 + (2 - i) * step, last = i === 2;
      o += '<rect x="' + x + '" y="' + (y + 5) + '" width="' + cw + '" height="' + ch + '" rx="14" fill="#E3C98E"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="14" fill="' + (last ? '#FFF3D1' : '#fff') + '" stroke="' + GB.INK + '" stroke-width="4"/>' +
        GB.txt(x + cw / 2, y + 54, GB.fmt(v[i]), 48, null, null, null, last ? 'jwb' : '');
      if (i < 2) {
        var x1 = x + cw + 10, y1 = y + ch / 2, x2 = x + cw + gap - 12, y2 = y - step + ch / 2;
        o += '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + ' M' + (x2 - 16) + ' ' + (y2 + 2) + ' L' + x2 + ' ' + y2 + ' L' + (x2 - 3) + ' ' + (y2 + 16) + '" stroke="' + col[i] + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
        o += GB.txt((x1 + x2) / 2 + 8, (y1 + y2) / 2 + 42, '+' + add[i], 32, col[i]);
      }
    }
    return GB.svg(W, H, o, GB.fmt(m * m) + ' tambah ' + m + ' tambah ' + n);
  }

  window.AJAR = window.AJAR || {};
  window.AJAR[4] = {
    contoh: 13,
    cerita: function (n) {
      var m = n - 1;
      return [
        { say: 'Nampan ' + m + ' × ' + m + ' sudah penuh.', sub: 'Isinya ' + GB.fmt(m * m) + ' kue.',
          pic: tangga(n, 0), ask: null },
        { say: 'Baris pink isi berapa kue?', sub: 'Baris baru, sepanjang nampan ' + m + '.',
          pic: tangga(n, 1), ask: { a: m } },
        { say: 'Lajur pink isi berapa kue?', sub: 'Lajur baru: ' + m + ' baris, +1 baris pink.',
          pic: tangga(n, 2), ask: { a: n } },
        { say: 'Jadi ' + n + '² = ' + GB.fmt(n * n) + '!', sub: 'Naik tangga: +' + m + ', lalu +' + n + '.',
          pic: anakTangga(n), ask: { a: n * n } }
      ];
    }
  };
})();
