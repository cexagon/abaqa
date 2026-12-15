/* Kotak Kuadrat: alat gambar bersama untuk cerita tiap bab (ajar/b*.js).
   Semua fungsi mengembalikan string <svg> yang berdiri sendiri (viewBox, tanpa ukuran tetap). */
(function () {
  'use strict';
  var INK = '#3B2614', SOFT = '#7a5a3c', KUE = '#F6C453', KUE_TEPI = '#C9902A', MERAH = '#E8742A';
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function svg(w, h, body, label) {
    return '<svg class="gb" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (label || '') + '">' + body + '</svg>';
  }
  function txt(x, y, s, size, fill, anchor, weight, cls) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + (weight || 800) + '" fill="' + (fill || INK) +
      '" text-anchor="' + (anchor || 'middle') + '" font-family="Baloo 2, Nunito, system-ui, sans-serif">' + s + '</text>';
  }
  /* satu kue bulat dengan tiga butir coklat */
  function kue(cx, cy, r, warna) {
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (warna || KUE) + '" stroke="' + KUE_TEPI + '" stroke-width="' + Math.max(1, r * 0.14) + '"/>';
    if (r >= 7) o += '<circle cx="' + (cx - r * .3) + '" cy="' + (cy - r * .25) + '" r="' + r * .14 + '" fill="#7A3E12"/><circle cx="' + (cx + r * .3) + '" cy="' + (cy + .05 * r) + '" r="' + r * .14 + '" fill="#7A3E12"/><circle cx="' + (cx - r * .05) + '" cy="' + (cy + r * .38) + '" r="' + r * .11 + '" fill="#7A3E12"/>';
    return o;
  }
  /* Nampan kue: r baris × c lajur.
     opt.isi: berapa kue terisi (urut per baris, kiri ke kanan). Default penuh.
     opt.total: tulis jumlah berjalan di kanan tiap baris yang sudah penuh (3, 6, 9 …).
     opt.warnaBaris: {indeksBaris: warna} kue berwarna lain (mis. baris tambahan).
     opt.warnaLajur: {indeksLajur: warna}.
     opt.label: teks di bawah nampan. opt.sisi: tulis jumlah lajur di atas dan jumlah baris di kiri. */
  function nampan(r, c, opt) {
    opt = opt || {};
    var isi = opt.isi == null ? r * c : opt.isi, max = Math.max(r, c);
    var cell = max <= 5 ? 64 : max <= 10 ? 40 : max <= 16 ? 26 : 18, pad = cell * .3;
    var left = opt.sisi ? 44 : 0, top = opt.sisi ? 40 : 0, tw = c * cell + pad * 2, th = r * cell + pad * 2;
    var right = opt.total ? 24 + (fmt(r * c).length + 2) * Math.min(cell, 34) * .62 : 0, bottom = opt.label ? 52 : 0;
    var W = left + tw + right + 8, H = top + th + bottom + 10;
    var o = '<rect x="' + (left + 2) + '" y="' + (top + 6) + '" width="' + tw + '" height="' + th + '" rx="' + cell * .3 + '" fill="#8E5A2B"/>' +
      '<rect x="' + (left + 2) + '" y="' + (top + 2) + '" width="' + tw + '" height="' + th + '" rx="' + cell * .3 + '" fill="#C98B4E" stroke="#8E5A2B" stroke-width="4"/>';
    for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) {
      var cx = left + 2 + pad + j * cell + cell / 2, cy = top + 2 + pad + i * cell + cell / 2, k = i * c + j;
      if (k < isi) {
        var w = (opt.warnaBaris && opt.warnaBaris[i]) || (opt.warnaLajur && opt.warnaLajur[j]) || null;
        o += kue(cx, cy, cell * .4, w);
      } else o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + cell * .38 + '" fill="#B47A40"/>';
    }
    /* opt.jwb: label jumlah terakhir diberi class jwb (disembunyikan game sampai anak menjawab) */
    var lastB = Math.min(r, Math.floor(isi / c)) - 1;
    if (opt.total) for (var b = 0; b < r; b++) if (isi >= (b + 1) * c && (r <= 12 || b === r - 1))
      o += txt(left + tw + 14, top + 2 + pad + b * cell + cell / 2 + Math.min(cell, 34) * .35, '→ ' + fmt((b + 1) * c), Math.min(cell, 34), MERAH, 'start', null, opt.jwb && b === lastB ? 'jwb' : '');
    if (opt.sisi) { o += txt(left + 2 + tw / 2, 28, c, 26, SOFT); o += txt(22, top + 2 + th / 2 + 9, r, 26, SOFT); }
    if (opt.label) o += txt(left + 2 + tw / 2, top + th + 42, opt.label, 28);
    return svg(W, H, o, r + ' baris, ' + c + ' kue tiap baris');
  }
  /* Peti: kotak besar berisi 100 kue (nampan 10 × 10). n peti, perBaris peti per baris. opt.isi peti terisi, opt.label. */
  function peti(n, perBaris, opt) {
    opt = opt || {};
    var isi = opt.isi == null ? n : opt.isi, rows = Math.ceil(n / perBaris), s = perBaris > 6 ? 54 : 72, g = 10;
    var W = perBaris * (s + g) + g + (opt.total ? 24 + (fmt(n * 100).length + 2) * 17 : 0), H = rows * (s + g) + g + (opt.label ? 50 : 0), o = '';
    for (var i = 0; i < n; i++) {
      var x = g + (i % perBaris) * (s + g), y = g + Math.floor(i / perBaris) * (s + g), on = i < isi;
      o += '<rect x="' + x + '" y="' + (y + 4) + '" width="' + s + '" height="' + s + '" rx="8" fill="' + (on ? '#8E5A2B' : '#D9C29A') + '"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="8" fill="' + (on ? (opt.warna || '#E8A23A') : '#EAD9B6') + '" stroke="' + (on ? '#8E5A2B' : '#CDB48A') + '" stroke-width="3"/>';
      if (on) o += txt(x + s / 2, y + s / 2 + s * .14, '100', s * .36, '#5A3412');
    }
    if (opt.total) for (var b = 0; b < rows; b++) if (isi >= Math.min(n, (b + 1) * perBaris))
      o += txt(perBaris * (s + g) + g + 8, g + b * (s + g) + s / 2 + 10, '→ ' + fmt(Math.min(n, (b + 1) * perBaris) * 100), 26, MERAH, 'start', null, opt.jwb && (b + 1) * perBaris >= isi ? 'jwb' : '');
    if (opt.label) o += txt((perBaris * (s + g) + g) / 2, H - 14, opt.label, 28);
    return svg(W, H, o, n + ' peti, tiap peti 100 kue');
  }
  /* Kartu angka berdampingan, untuk menunjukkan "tempel": kartu(['18', '49'], '1849') */
  function tempel(bagian, hasil, warna, jwb) {
    var o = '', x = 10, w;
    bagian.forEach(function (p, i) {
      w = 26 + String(p).length * 26;
      o += '<rect x="' + x + '" y="10" width="' + w + '" height="70" rx="14" fill="#fff" stroke="' + (i ? (warna || MERAH) : INK) + '" stroke-width="4"/>' + txt(x + w / 2, 60, p, 40, i ? (warna || MERAH) : INK);
      x += w + 14;
    });
    if (hasil != null) { o += txt(x + 18, 60, '→', 40, SOFT); x += 48; w = 26 + String(hasil).length * 26; o += '<rect x="' + x + '" y="10" width="' + w + '" height="70" rx="14" fill="#FFF3D1" stroke="' + INK + '" stroke-width="4"/>' + txt(x + w / 2, 60, fmt(hasil), 40, null, null, null, jwb ? 'jwb' : ''); x += w; }
    return svg(x + 10, 92, o, bagian.join(' dan ') + (hasil != null ? ' jadi ' + hasil : ''));
  }
  /* susun beberapa gambar berdampingan (atau bertumpuk bila arah = 'v') */
  function jajar(list, arah) { return '<div class="gjajar' + (arah === 'v' ? ' v' : '') + '">' + list.join('') + '</div>'; }
  window.GB = { nampan: nampan, peti: peti, tempel: tempel, jajar: jajar, kue: kue, svg: svg, txt: txt, fmt: fmt, INK: INK, SOFT: SOFT, MERAH: MERAH };
})();
