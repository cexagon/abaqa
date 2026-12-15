/* Bab 1: kuadrat 1–5. Nampan diisi baris demi baris, jumlah berjalan di kanan (3, 6, 9). */
(function () {
  'use strict';
  /* 3 pilihan: jawaban + 2 pengecoh sejarak "langkah", urutan diputar supaya jawaban tidak selalu di tengah */
  function pilih(a, langkah, putar) {
    var o = [a, a + langkah, a - langkah > 0 ? a - langkah : a + 2 * langkah];
    if (o[2] === o[0] || o[2] === o[1]) o[2] = a + 3 * langkah;
    var k = ((putar % 3) + 3) % 3;
    return o.slice(k).concat(o.slice(0, k));
  }
  window.AJAR = window.AJAR || {};
  AJAR[1] = {
    contoh: 3,
    cerita: function (n) {
      var G = window.GB, f = [], nn = n * n;
      f.push({ say: 'Ada berapa baris?', sub: 'Ini nampan kue kosong. Hitung dari atas.',
        pic: G.nampan(n, n, { isi: 0 }),
        ask: { a: n, opts: pilih(n, 1, n) } });
      f.push({ say: 'Satu baris ada berapa kue?', sub: 'Hitung kue di baris atas.',
        pic: G.nampan(n, n, { isi: n, total: true, jwb: true }),
        ask: { a: n, opts: pilih(n, 1, n + 1) } });
      if (n >= 3) f.push({ say: 'Tambah 1 baris. Sekarang berapa kue?', sub: 'Hitung terus dari ' + n + '.',
        pic: G.nampan(n, n, { isi: 2 * n, total: true, jwb: true }),
        ask: { a: 2 * n, opts: pilih(2 * n, n, n + 2) } });
      if (n >= 2) f.push({ say: 'Nampan penuh! Ada berapa kue?', sub: n > 1 ? 'Hitung terus dari ' + (nn - n) + '.' : 'Hitung kuenya.',
        pic: G.nampan(n, n, { total: true, jwb: true }),
        ask: { a: nn, opts: pilih(nn, n, n) } });
      f.push({ say: 'Jadi ' + n + '² = ' + nn + '! Berapa ' + n + '²?', sub: n + ' baris, tiap baris ' + n + ' kue.',
        pic: G.nampan(n, n, { total: true, label: n + '² = ' + nn }),
        ask: { a: nn, opts: pilih(nn, n, n + 1) } });
      return f;
    }
  };
})();
