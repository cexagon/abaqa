/* Bab 3 "Puluhan": 20², 30², … 100². Kue dikumpulkan dalam peti isi 100.
   30 × 30 kue = 3 × 3 peti = 9 peti → 900 kue (tempel 00). */
(function () {
  'use strict';
  var GB = window.GB;
  /* gambar.js memotong label kanan yang panjang (→ 100, → 2.000): lebarkan viewBox */
  function lebar(s, extra) { return s.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/, function (_, w, h) { return 'viewBox="0 0 ' + (+w + extra) + ' ' + h + '"'; }); }
  /* Grid peti k × k; di kanan tiap baris ditulis jumlah peti berjalan (3, 6, 9). */
  function petiHitung(k) {
    var s = k > 6 ? 54 : 72, g = 10, W = k * (s + g) + g + 115, H = k * (s + g) + g, o = '';
    for (var i = 0; i < k * k; i++) {
      var x = g + (i % k) * (s + g), y = g + Math.floor(i / k) * (s + g);
      o += '<rect x="' + x + '" y="' + (y + 4) + '" width="' + s + '" height="' + s + '" rx="8" fill="#8E5A2B"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="8" fill="#E8A23A" stroke="#8E5A2B" stroke-width="3"/>' +
        GB.txt(x + s / 2, y + s / 2 + s * .14, '100', s * .36, '#5A3412');
    }
    for (var b = 0; b < k; b++)
      o += GB.txt(k * (s + g) + g + 8, g + b * (s + g) + s / 2 + 10, '→ ' + (b + 1) * k, 30, GB.MERAH, 'start', null, b === k - 1 ? 'jwb' : '');
    return GB.svg(W, H, o, k * k + ' peti');
  }
  /* Nampan n × n kue kecil, dibagi kotak 10 × 10 (= 1 peti). Di atas: 10 tiap kotak dan jumlah n. */
  function nampanPeti(n) {
    var k = n / 10, c = 8, B = 10 * c, g = 6, F = 14 + 4 * k, T = F * 1.5, L = 8, W = L * 2 + k * B + (k - 1) * g + 12, H = T + k * B + (k - 1) * g + 20;
    var o = '<defs><pattern id="kp" width="' + c + '" height="' + c + '" patternUnits="userSpaceOnUse"><circle cx="' + c / 2 + '" cy="' + c / 2 + '" r="' + c * .38 + '" fill="#F6C453" stroke="#C9902A" stroke-width=".8"/></pattern></defs>';
    o += '<rect x="' + (L - 4) + '" y="' + (T - 4) + '" width="' + (k * B + (k - 1) * g + 8) + '" height="' + (k * B + (k - 1) * g + 8) + '" rx="8" fill="#8E5A2B"/>';
    for (var i = 0; i < k; i++) for (var j = 0; j < k; j++) {
      var x = L + j * (B + g), y = T + i * (B + g), first = i === 0;
      o += '<rect x="' + x + '" y="' + y + '" width="' + B + '" height="' + B + '" fill="#C98B4E"/><rect x="' + x + '" y="' + y + '" width="' + B + '" height="' + B + '" fill="url(#kp)"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + B + '" height="' + B + '" fill="none" stroke="' + (first ? GB.MERAH : '#5A3412') + '" stroke-width="' + (first ? 2 + k * .5 : 2) + '"/>';
    }
    for (var t = 0; t < k; t++) o += GB.txt(L + t * (B + g) + B / 2, T - F * .35, '10', F, GB.SOFT);
    return GB.svg(W, H, o, n + ' kali ' + n + ' kue dalam kotak 10 kali 10');
  }
  /* Kartu: peti → angka peti, tempel 00 → hasil */
  function tempelNol(p, hasil) { return GB.tempel([String(p), '00'], hasil, null, true); }
  /* sembunyikan satu label (teks persis s) */
  function sembunyi(svg, s) { return svg.replace(new RegExp('<text ([^>]*)>' + s + '</text>'), '<text class="jwb" $1>' + s + '</text>'); }

  window.AJAR = window.AJAR || {};
  window.AJAR[3] = {
    contoh: 30,
    cerita: function (n) {
      var k = n / 10, p = k * k;
      return [
        { say: '1 peti isi berapa kue?', sub: 'Peti = nampan 10 × 10.',
          pic: lebar(GB.nampan(10, 10, { total: true, jwb: true, label: '1 peti' }), 30),
          ask: { a: 100, opts: [10, 100, 1000] } },
        { say: 'Baris atas, ada berapa peti?', sub: 'Tiap kotak 10 × 10 = 1 peti.',
          pic: nampanPeti(n),
          ask: { a: k } },
        { say: 'Semuanya ada berapa peti?', sub: k + ' baris, tiap baris ' + k + ' peti.',
          pic: petiHitung(k),
          ask: { a: p } },
        { say: '1 baris peti, berapa kue?', sub: k + ' peti, tiap peti 100 kue.',
          pic: sembunyi(lebar(GB.peti(p, k, { total: true }), 40), '→ ' + GB.fmt(k * 100)),
          ask: { a: k * 100 } },
        { say: 'Jadi ' + n + '² = ' + GB.fmt(n * n) + '!', sub: p + ' peti, tempel 00.',
          pic: tempelNol(p, n * n),
          ask: { a: n * n } }
      ];
    }
  };
})();
