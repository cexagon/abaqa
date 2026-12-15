/* Bab 8 (76-99): potong nampan jadi 4 (peti a × a, pita kanan, pita bawah, pojok b × b), seperti bab 2. */
(function () {
  'use strict';
  /* Alat gambar bab 6-8: "potong nampan jadi 4" (sama seperti bab 2), digambar sesuai ukuran.
     n = 10a + b: kotak peti a × a (tiap peti 100 kue = 10 × 10), pita kanan dan pita bawah (a batang, tiap batang 10 × b kue),
     pojok b × b kue. Label jawaban diberi class "jwb" (disembunyikan game sampai anak menjawab). Sama persis di b6.js, b7.js, b8.js. */
  var D = window.DEKAT3 || (window.DEKAT3 = (function () {
    var G = window.GB, INK = G.INK, SOFT = G.SOFT, MERAH = G.MERAH, fmt = G.fmt;
    var OREN = '#E8A23A', PINK = '#F59BB4', PINK_T = '#D2557A', HIJAU = '#9FD36B', PUCAT = '#EAD9B6', PUCAT_T = '#CDB48A';
    function tx(x, y, s, size, fill, anchor, weight, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (weight || 800) + '" fill="' + (fill || INK) +
        '" text-anchor="' + (anchor || 'middle') + '" font-family="Baloo 2, Nunito, system-ui, sans-serif">' + s + '</text>';
    }
    function badge(cx, cy, s, warna, cls) {
      var w = 24 + String(s).length * 21;
      return '<g' + (cls ? ' class="' + cls + '"' : '') + '><rect x="' + (cx - w / 2) + '" y="' + (cy - 24) + '" width="' + w + '" height="46" rx="12" fill="#fff" stroke="' + warna + '" stroke-width="4"/>' + tx(cx, cy + 12, s, 34, INK) + '</g>';
    }
    /* nampan n × n dipotong 4. step: 0 garis, 1 peti, 2 batang kanan (dihitung), 3 + pita bawah, 4 + pojok.
       jwb: bagian label yang menjadi jawaban frame ini. */
    function potong(n, step, label) {
      var a = Math.floor(n / 10), b = n % 10, P = a <= 4 ? 80 : a <= 6 ? 62 : 50, q = P / 10, pad = 10, gap = 10;
      var L = 70, T = 64, A = a * P, B = b * q, tw = pad * 2 + A + gap + B, th = tw;
      var x0 = L + pad, y0 = T + pad, sx = x0 + A + gap, by = y0 + A + gap, fr = a < 6 ? Math.min(36, P * .62) : 38;
      var W = L + tw + 20 + fr * 2.2, o = '';
      o += '<rect x="' + L + '" y="' + (T + 5) + '" width="' + tw + '" height="' + th + '" rx="14" fill="#8E5A2B"/>' +
        '<rect x="' + L + '" y="' + T + '" width="' + tw + '" height="' + th + '" rx="14" fill="#C98B4E" stroke="#8E5A2B" stroke-width="4"/>';
      o += badge(x0 + A / 2, T - 30, 10 * a, SOFT) + badge(sx + B / 2 + 14, T - 30, b, SOFT);
      o += badge(L - 36, y0 + A / 2, 10 * a, SOFT) + badge(L - 36, by + B / 2 + 10, b, SOFT);
      /* peti polos; angka peti berjalan di peti terakhir tiap baris */
      for (var i = 0; i < a; i++) for (var j = 0; j < a; j++) {
        var x = x0 + j * P + 3, y = y0 + i * P + 3, s = P - 6, on = step >= 1;
        o += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="7" fill="' + (on ? OREN : PUCAT) + '" stroke="' + (on ? '#8E5A2B' : PUCAT_T) + '" stroke-width="3"/>';
        if (on && j === a - 1) o += tx(x + s / 2, y + s / 2 + s * .19, (i + 1) * a, s * .55, '#fff', 'middle', 800, step === 1 && i === a - 1 ? 'jwb' : '');
      }
      function batang(x, y, w, h, on) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(5, w / 3, h / 3) + '" fill="' + (on ? PINK : PUCAT) + '" stroke="' + (on ? PINK_T : PUCAT_T) + '" stroke-width="2.5"/>';
      }
      for (i = 0; i < a; i++) {
        o += batang(sx, y0 + i * P + 3, B, P - 6, step >= 2);
        o += batang(x0 + i * P + 3, by, P - 6, B, step >= 3);
        var ry = y0 + i * P + P / 2 + fr * .35, rx = sx + B + pad + 10, last = i === a - 1;
        /* step 2: nomor batang (anak menghitung batang). step 3+: jumlah kue berjalan. */
        if (step === 2) o += tx(rx, ry, i + 1, fr, last ? MERAH : SOFT, 'start', 800, last ? 'jwb' : '');
        if (step >= 3) o += tx(rx, ry, fmt((i + 1) * 10 * b), fr, last ? MERAH : SOFT, 'start', 800, step === 3 && last ? 'jwb' : '');
      }
      var H = T + th + 14;
      if (step >= 3) { H += fr + 6; o += tx(x0 + A - P / 2, H - 8, fmt(10 * a * b), fr, MERAH, 'middle', 800, step === 3 ? 'jwb' : ''); }
      /* pojok b × b kue kecil */
      for (i = 0; i < b; i++) for (j = 0; j < b; j++) {
        var cx = sx + j * q + q / 2, cy = by + i * q + q / 2;
        o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + q * .42 + '" fill="' + (step >= 4 ? HIJAU : PUCAT) + '"/>';
      }
      if (label) { var fl = Math.round(Math.max(38, W * .075)); H += fl + 14; o += tx(W / 2, H - 14, label.s, fl, MERAH, 'middle', 800, label.jwb ? 'jwb' : ''); }
      return { W: W, H: H, o: o };
    }
    function gambar(n, step, label) { var p = potong(n, step, label); return G.svg(p.W, p.H, p.o, 'nampan ' + n + ' × ' + n + ' dipotong 4'); }
    /* pojok diperbesar di samping nampan besar */
    function gambarPojok(n) {
      var b = n % 10, p = potong(n, 4, null), z = G.nampan(b, b), m = z.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
      var S = p.H - 10, sc = S / Math.max(+m[1], +m[2]), w = m[1] * sc, h = m[2] * sc, X = p.W + 50;
      var o = p.o + tx(p.W + 20, p.H / 2, '→', 50, SOFT) +
        z.replace('<svg class="gb"', '<svg x="' + X + '" y="' + (p.H - h) / 2 + '" width="' + w + '" height="' + h + '"');
      var W = X + w + 10, fl = Math.round(Math.max(50, W * .07)), H = p.H + fl + 22;
      o += tx(W / 2, H - 14, b + ' × ' + b + ' = ' + b * b + ' kue', fl, MERAH, 'middle', 800, 'jwb');
      return G.svg(W, H, o, 'pojok ' + b + ' × ' + b + ' kue');
    }
    /* jumlah berjalan: peti, kanan, bawah, pojok; hasil akhir jwb */
    function jumlah(n) {
      var a = Math.floor(n / 10), b = n % 10, s = 10 * a * b, rows = [
        ['peti', OREN, '', a * a * 100],
        ['kanan', PINK, '+ ' + fmt(s), a * a * 100 + s],
        ['bawah', PINK, '+ ' + fmt(s), a * a * 100 + 2 * s],
        ['pojok', HIJAU, '+ ' + b * b, n * n]], o = '';
      rows.forEach(function (r, i) {
        var y = 20 + i * 66, last = i === 3;
        o += '<rect x="10" y="' + y + '" width="44" height="44" rx="10" fill="' + r[1] + '" stroke="#8E5A2B" stroke-width="3"/>';
        o += tx(66, y + 32, r[0], 28, SOFT, 'start', 700);
        o += tx(300, y + 34, r[2], 36, INK, 'end');
        if (i) o += tx(340, y + 34, '=', 36, SOFT);
        if (last) o += '<rect x="364" y="' + (y - 8) + '" width="160" height="58" rx="14" fill="#FFF3D1" stroke="' + INK + '" stroke-width="4"/>';
        o += tx(510, y + 34, fmt(r[3]), 38, last ? INK : SOFT, 'end', 800, last ? 'jwb' : '');
      });
      return G.svg(536, 20 + 4 * 66, o, 'jumlah semua bagian');
    }
    function opsi(a, calon) {
      var o = [a];
      calon.concat([a + 1, a + 2, a + 10, a + 100]).forEach(function (c) { if (o.length < 3 && c >= 0 && o.indexOf(c) < 0 && Number.isInteger(c)) o.push(c); });
      var k = (a * 7) % 3, t = o[0]; o[0] = o[k]; o[k] = t;
      return o;
    }
    function cerita(n) {
      var a = Math.floor(n / 10), b = n % 10, pp = a * a, s = 10 * a * b, N = n * n, nb = ' ';
      return [
        { say: 'Nampan ' + n + nb + '×' + nb + n + '.', sub: 'Potong jadi 4. Satu baris berapa kue?',
          pic: gambar(n, 0, { s: (10 * a) + ' + ' + b + ' = ' + n, jwb: true }), ask: { a: n, opts: opsi(n, [10 * a, n + 10]) } },
        { say: 'Ada berapa peti?', sub: 'Hitung peti oranye. 1 peti 100 kue.',
          pic: gambar(n, 1, { s: a + ' × ' + a + ' = ' + pp + ' peti', jwb: true }), ask: { a: pp, opts: opsi(pp, [2 * a, pp + a]) } },
        { say: 'Ada berapa batang pink?', sub: 'Tiap batang 10' + nb + '×' + nb + b + ' = ' + 10 * b + ' kue.',
          pic: gambar(n, 2, { s: a + ' batang', jwb: true }), ask: { a: a, opts: opsi(a, [a - 1, a + 1]) } },
        { say: 'Satu pita ada berapa kue?', sub: 'Pita bawah sama dengan pita kanan!',
          pic: gambar(n, 3, { s: (10 * a) + ' × ' + b + ' = ' + fmt(s) + ' kue', jwb: true }), ask: { a: s, opts: opsi(s, [s - 10 * b, s + 10 * b]) } },
        { say: 'Pojok kecil ada berapa kue?', sub: b + ' baris, tiap baris ' + b + ' kue.',
          pic: gambarPojok(n), ask: { a: b * b, opts: opsi(b * b, [2 * b, b * b + b]) } },
        { say: 'Jadi ' + n + '² = ' + fmt(N) + '!', sub: 'Tambah semua: peti, pita, pita, pojok.',
          pic: jumlah(n), ask: { a: N, opts: opsi(N, [N - b * b, N - s]) } }
      ];
    }
    return { cerita: cerita };
  })());
  window.AJAR = window.AJAR || {};
  window.AJAR[8] = { contoh: 96, cerita: function (n) { return D.cerita(n); } };
})();
