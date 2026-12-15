/* Bab 5 "Ekor 5": 35², 45², … 95². 45 → angka depan 4.
   Nampan 45 × 45 dipotong: kotak 40 × 40 = 4 × 4 = 16 peti, jalur kanan 40 × 5, jalur bawah 5 × 40, pojok 5 × 5.
   Dua jalur digabung = 40 × 10 = 4 peti. 16 + 4 = 20 peti = 2.000, pojok 25 → tempel 20|25 = 2.025.
   Label dengan class "jwb" disembunyikan game sampai anak menjawab. */
(function () {
  'use strict';
  var GB = window.GB, PINK = '#F59BB4', PINK_T = '#D2557A', HIJAU = '#9FD36B', MERAH = GB.MERAH;
  var HIJAU5 = { 0: HIJAU, 1: HIJAU, 2: HIJAU, 3: HIJAU, 4: HIJAU };
  var C = 6, P = 10 * C, G = 3; // ukuran 1 kue, 1 peti (10 kue), celah antar peti

  function pola(id, warna) {
    return '<pattern id="' + id + '" width="' + C + '" height="' + C + '" patternUnits="userSpaceOnUse"><circle cx="' + C / 2 + '" cy="' + C / 2 + '" r="' + C * .4 + '" fill="' + warna + '" stroke="#8E5A2B" stroke-width=".6"/></pattern>';
  }
  function defs() { return '<defs>' + pola('k5p', PINK) + pola('k5g', HIJAU) + '</defs>'; }
  function kotak(x, y, w, h, id, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#C98B4E"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + id + ')" stroke="' + (stroke || '#5A3412') + '" stroke-width="2"/>';
  }
  function peti1(x, y, s, warna) {
    return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + s * .1 + '" fill="' + (warna || '#E8A23A') + '" stroke="#8E5A2B" stroke-width="2.5"/>' +
      GB.txt(x + s / 2, y + s / 2 + s * .13, '100', s * .34, '#5A3412');
  }
  /* Nampan n × n dipotong: a × a peti, jalur kanan (hijau), jalur bawah (biru), pojok 5 × 5. Kiri: jumlah peti berjalan. */
  function potong(a) {
    var F = 12 + 3 * a, L = F * 2.4, T = F * 2.2, B = a * P + (a - 1) * G, gap = 10, o = defs();
    for (var i = 0; i < a; i++) {
      for (var j = 0; j < a; j++) o += peti1(L + j * (P + G), T + i * (P + G), P);
      o += GB.txt(L - F * .4, T + i * (P + G) + P / 2 + F * .35, (i + 1) * a, F, MERAH, 'end', null, i === a - 1 ? 'jwb' : '');
    }
    var sx = L + B + gap, sy = T + B + gap;
    o += kotak(sx, T, 5 * C, B, 'k5p') + kotak(L, sy, B, 5 * C, 'k5p') + kotak(sx, sy, 5 * C, 5 * C, 'k5g');
    o += GB.txt(L + B / 2, T - F * .5, a * 10, F, GB.SOFT) + GB.txt(sx + 2.5 * C, T - F * .5, 5, F, GB.SOFT);
    return GB.svg(sx + 5 * C + 10, sy + 5 * C + 10, o, 'nampan dipotong: ' + a * a + ' peti, dua jalur, pojok 25');
  }
  /* Jalur kanan dipindah ke bawah jalur bawah: 2 jalur = 10 kue tinggi = a peti. Kue dibesarkan supaya jelas. */
  function gabung(a) {
    var c = 10, Pp = 10 * c, Gg = 6, L = 10, T = 54, B = a * Pp + (a - 1) * Gg, o = '<defs>' + pola2('k5P', PINK, c) + '</defs>';
    o += GB.txt(L + B / 2, 38, a * 10 + ' kue', 34, GB.SOFT);
    for (var j = 0; j < a; j++) {
      var x = L + j * (Pp + Gg);
      o += '<rect x="' + x + '" y="' + T + '" width="' + Pp + '" height="' + Pp + '" fill="#C98B4E"/><rect x="' + x + '" y="' + T + '" width="' + Pp + '" height="' + Pp + '" fill="url(#k5P)"/>' +
        '<line x1="' + x + '" y1="' + (T + 5 * c) + '" x2="' + (x + Pp) + '" y2="' + (T + 5 * c) + '" stroke="#fff" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<rect x="' + x + '" y="' + T + '" width="' + Pp + '" height="' + Pp + '" fill="none" stroke="' + PINK_T + '" stroke-width="4" rx="4"/>' +
        GB.txt(x + Pp / 2, T + Pp + 36, '100', 30, '#5A3412');
    }
    o += GB.txt(L + B + 14, T + 2.5 * c + 9, 'bawah', 26, PINK_T, 'start') + GB.txt(L + B + 14, T + 7.5 * c + 9, 'kanan', 26, PINK_T, 'start');
    return GB.svg(L + B + 100, T + Pp + 48, o, 'dua jalur jadi ' + a + ' peti');
  }
  function pola2(id, warna, c) {
    return '<pattern id="' + id + '" width="' + c + '" height="' + c + '" patternUnits="userSpaceOnUse"><circle cx="' + c / 2 + '" cy="' + c / 2 + '" r="' + c * .4 + '" fill="' + warna + '" stroke="#8E5A2B" stroke-width=".8"/></pattern>';
  }
  /* a baris peti: a peti dari kotak besar + 1 peti hijau dari jalur. Kanan: jumlah kue berjalan. */
  function petiSemua(a, jwb, label) {
    var s = a > 6 ? 54 : 72, g = 10, b = a + 1, W = b * (s + g) + g + (label ? 140 : 0), H = a * (s + g) + g, o = '';
    for (var i = 0; i < a * b; i++) {
      var x = g + (i % b) * (s + g), y = g + Math.floor(i / b) * (s + g);
      o += peti1(x, y, s, i % b === a ? PINK : null);
    }
    if (label) for (var r = 0; r < a; r++)
      o += GB.txt(b * (s + g) + g + 8, g + r * (s + g) + s / 2 + 10, '→ ' + GB.fmt((r + 1) * b * 100), 30, MERAH, 'start', null, jwb && r === a - 1 ? 'jwb' : '');
    return GB.svg(W, H, o, a * b + ' peti');
  }
  /* Gambar akhir: semua peti (2.000) + pojok 5 × 5 (25), di bawahnya kartu tempel (hasil disembunyikan). */
  function akhir(a, n) {
    var p = a * (a + 1);
    function vb(s) { var m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return [+m[1], +m[2]]; }
    function taruh(s, x, y, w) {
      var d = vb(s), h = w * d[1] / d[0];
      return { s: s.replace('<svg class="gb"', '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"'), h: h };
    }
    var A = petiSemua(a, false, false), B = GB.nampan(5, 5, { warnaBaris: HIJAU5 }), K = GB.tempel([String(p), '25'], n * n, null, true);
    var a1 = taruh(A, 10, 10, 300), b1 = taruh(B, 370, 10, 160), hh = Math.max(a1.h, b1.h);
    var o = a1.s + GB.txt(342, 10 + b1.h / 2 + 16, '+', 52, GB.SOFT) + b1.s +
      GB.txt(160, 10 + a1.h + 38, GB.fmt(p * 100), 36) + GB.txt(450, 10 + b1.h + 38, '25', 36, '#3E8E2F');
    var top = hh + 70, c1 = taruh(K, 60, top, 420);
    o += c1.s;
    return GB.svg(540, top + c1.h + 10, o, p + ' peti dan 25 kue');
  }

  window.AJAR = window.AJAR || {};
  window.AJAR[5] = {
    contoh: 45,
    cerita: function (n) {
      var a = (n - 5) / 10, p = a * (a + 1);
      return [
        { say: n + ' punya ekor 5.', sub: 'Angka depannya ' + a + '.',
          pic: GB.tempel([String(a), '5']), ask: null },
        { say: 'Kotak besar, ada berapa peti?', sub: 'Nampan ' + n + ' × ' + n + ' kita potong.',
          pic: potong(a), ask: { a: a * a } },
        { say: 'Dua jalur jadi berapa peti?', sub: 'Pindahkan jalur kanan ke bawah.',
          pic: gabung(a), ask: { a: a } },
        { say: 'Semua peti, berapa kue?', sub: (a * a) + ' peti + ' + a + ' peti pink.',
          pic: petiSemua(a, true, true), ask: { a: p * 100 } },
        { say: 'Pojok hijau 5 × 5, berapa kue?', sub: 'Hitung kue di pojok hijau.',
          pic: GB.nampan(5, 5, { total: true, jwb: true, warnaBaris: HIJAU5 }), ask: { a: 25, opts: [10, 25, 55] } },
        { say: 'Jadi ' + n + '² = ' + GB.fmt(n * n) + '!', sub: p + ' peti, tempel 25.',
          pic: akhir(a, n), ask: { a: n * n } }
      ];
    }
  };
})();
