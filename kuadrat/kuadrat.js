/* Kotak Kuadrat: mencongak kuadrat 1 sampai 100 untuk anak SD awal.
   Urutan bab: kotak titik (1-10), puluhan, tangga (11-25), ekor 5, dekat 50, dekat 100.
   Setiap kuadrat dikerjakan dengan jurus yang hanya memakai tambah, kurang, dan kuadrat yang sudah dikenal.
   Penguasaan: naik satu tingkat tiap jawaban benar tanpa bantuan (paling banyak 2 kali sehari), dikuasai di tingkat 3,
   jadi butuh latihan di dua hari berbeda (latihan berjarak). Sesi pendek, paling banyak 4 bilangan baru. */
(function () {
  'use strict';
  var KEY = 'abaqa-kuadrat';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(a, b, step) { var o = []; for (var i = a; i <= b; i += (step || 1)) o.push(i); return o; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ---------- bab ---------- */
  var BAB = [
    { id: 1, nama: 'Kotak titik 1–5', warna: '#E8742A', nums: range(1, 5),
      jurus: 'Kuadrat artinya kotak: 3 kuadrat itu 3 baris, tiap baris 3 titik. Jumlahkan barisnya: 3 + 3 + 3 = 9. Untuk 4, gandakan dua kali: 4 + 4 = 8, 8 + 8 = 16.' },
    { id: 2, nama: 'Kotak titik 6–10', warna: '#D9534F', nums: range(6, 10),
      jurus: 'Pakai jari! 7 kuadrat: tekuk 2 jari di tiap tangan. Tiap jari tertekuk bernilai 10, jadi 4 jari = 40. Jari tegak 3 dan 3, 3 kali 3 = 9. 40 tambah 9 = 49.' },
    { id: 3, nama: 'Puluhan', warna: '#2F8F5B', nums: range(20, 100, 10),
      jurus: '30 kuadrat: 3 kali 3 sama dengan 9, lalu tempel dua nol. Jadi 900.' },
    { id: 4, nama: 'Tangga 11–25', warna: '#2B7BB9', nums: range(11, 25).filter(function (n) { return n !== 20; }),
      jurus: 'Naik satu anak tangga: kuadrat sebelumnya, tambah bilangan sebelumnya, tambah bilangan itu sendiri. 13 kuadrat: 144 + 12 = 156, lalu 156 + 13 = 169.' },
    { id: 5, nama: 'Ekor 5', warna: '#8A4FB0', nums: [35, 45, 55, 65, 75, 85, 95],
      jurus: 'Bilangan berakhiran 5: ambil angka depannya. 45 kuadrat: angka depannya 4. 4 kuadrat 16, tambah 4 jadi 20. Tempel 25: 2025.' },
    { id: 6, nama: 'Dekat 50 (26–49)', warna: '#C2185B', nums: range(26, 49).filter(function (n) { return n % 5; }),
      jurus: 'Lihat jaraknya ke 50. 43 kuadrat: jaraknya 7. 25 kurang 7 = 18, tempel dua nol: 1800. Tambah 7 kuadrat, 49. Jadi 1849.' },
    { id: 7, nama: 'Dekat 50 (51–74)', warna: '#00897B', nums: range(51, 74).filter(function (n) { return n % 5; }),
      jurus: 'Lewat 50: 57 kuadrat, jaraknya 7. 25 tambah 7 = 32, tempel dua nol: 3200. Tambah 7 kuadrat, 49. Jadi 3249.' },
    { id: 8, nama: 'Dekat 100 (76–99)', warna: '#B8501A', nums: range(76, 99).filter(function (n) { return n % 5; }),
      jurus: 'Lihat jaraknya ke 100. 96 kuadrat: jaraknya 4. 96 kurang 4 = 92, tempel dua nol: 9200. Tambah 4 kuadrat, 16. Jadi 9216.' }
  ];
  var BAB_OF = {}; BAB.forEach(function (b) { b.nums.forEach(function (n) { BAB_OF[n] = b; }); });

  /* langkah jurus untuk n. Tiap langkah: teks dengan {} = isian, jawaban a. Langkah terakhir selalu n kuadrat. */
  function steps(n) {
    var b = BAB_OF[n].id, sq = n * n, d;
    /* bab 1-2 mengikuti urutan perkalian GASING (Yohanes Surya): penjumlahan berulang, gandakan dua kali untuk 4,
       hitung lompat 5, jari untuk 6-9 (tekuk n-5 jari tiap tangan: tertekuk = puluhan, tegak dikalikan), tambah 0 untuk 10 */
    if (n === 1) return [{ t: '1 baris, 1 titik: {}', a: 1 }];
    if (n === 2) return [{ t: '2 + 2 = {}', a: 4 }];
    if (n === 3) return [{ t: '3 + 3 = {}', a: 6 }, { t: '6 + 3 = {}', a: 9 }];
    if (n === 4) return [{ t: '4 + 4 = {}', a: 8 }, { t: '8 + 8 = {}', a: 16 }];
    if (n === 5) return [{ t: '5, 10, 15, 20, {}', a: 25 }];
    if (n === 10) return [{ t: '10, tempel satu nol: {}', a: 100 }];
    if (b === 2) { var f = n - 5, u = 10 - n; return [
      { t: 'Tekuk ' + f + ' jari tiap tangan. Jari tertekuk: {}', a: 2 * f },
      { t: 'Tiap jari tertekuk bernilai 10. ' + 2 * f + ' jari = {}', a: 20 * f },
      { t: 'Jari tegak ' + u + ' dan ' + u + ': ' + u + ' × ' + u + ' = {}', a: u * u },
      { t: (20 * f) + ' + ' + (u * u) + ' = {}', a: sq }
    ]; }
    if (b === 3) { var k = n / 10; return [
      { t: k + ' × ' + k + ' = {}', a: k * k },
      { t: (k * k) + ', tempel dua nol: {}', a: sq }
    ]; }
    if (b === 4) { var p = n - 1; return [
      { t: p + '² = {}', a: p * p },
      { t: (p * p) + ' + ' + p + ' = {}', a: p * p + p },
      { t: (p * p + p) + ' + ' + n + ' = {}', a: sq }
    ]; }
    if (b === 5) { var a = (n - 5) / 10; return [
      { t: a + '² = {}', a: a * a },
      { t: (a * a) + ' + ' + a + ' = {}', a: a * (a + 1) },
      { t: (a * (a + 1)) + ', tempel 25: {}', a: sq }
    ]; }
    /* 26-29 lebih mudah naik tangga dari 25² daripada lewat 50 */
    if (b === 6 && n < 30) { var t2 = n - 1; return [
      { t: t2 + '² = {}', a: t2 * t2 },
      { t: fmt(t2 * t2) + ' + ' + t2 + ' = {}', a: t2 * t2 + t2 },
      { t: fmt(t2 * t2 + t2) + ' + ' + n + ' = {}', a: sq }
    ]; }
    if (b === 6 || b === 7) {
      d = Math.abs(n - 50); var r = b === 6 ? 25 - d : 25 + d;
      return [
        { t: (b === 6 ? '50 − ' + n : n + ' − 50') + ' = {}', a: d },
        { t: '25 ' + (b === 6 ? '−' : '+') + ' ' + d + ' = {}', a: r },
        { t: r + ', tempel dua nol: {}', a: r * 100 },
        { t: d + '² = {}', a: d * d },
        { t: fmt(r * 100) + ' + ' + (d * d) + ' = {}', a: sq }
      ];
    }
    d = 100 - n; var q = n - d;
    return [
      { t: '100 − ' + n + ' = {}', a: d },
      { t: n + ' − ' + d + ' = {}', a: q },
      { t: q + ', tempel dua nol: {}', a: q * 100 },
      { t: d + '² = {}', a: d * d },
      { t: fmt(q * 100) + ' + ' + (d * d) + ' = {}', a: sq }
    ];
  }
  function sayText(t) { return t.replace(/²/g, ' kuadrat').replace(/×/g, ' kali ').replace(/−/g, ' kurang ').replace(/\+/g, ' tambah ').replace(/=/g, ' sama dengan ').replace(/(\d)\.(\d{3})/g, '$1$2'); }

  /* ---------- simpanan ---------- */
  var S = { m: {}, stars: 0, best: 0, all: false, open: {} };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw) { S.m = raw.m || {}; S.stars = +raw.stars || 0; S.best = +raw.best || 0; S.all = !!raw.all; S.open = raw.open || {}; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function lvl(n) { return S.m[n] ? S.m[n].l : 0; }
  function mastered(n) { return lvl(n) >= 3; }
  function seenBefore(n) { return !!S.m[n]; }
  function rec(n) { return S.m[n] || (S.m[n] = { l: 0, d: '', u: 0 }); }
  function levelUp(n) { var r = rec(n), t = today(); if (r.d !== t) { r.d = t; r.u = 0; } if (r.u < 2 && r.l < 3) { r.l++; r.u++; } save(); }
  function levelDown(n) { var r = rec(n); r.l = Math.max(0, r.l - 1); save(); }
  function babDone(b) { return b.nums.filter(function (n) { return lvl(n) >= 2; }).length / b.nums.length; }
  /* sekali terbuka, bab tetap terbuka walau ada jawaban salah */
  function babOpen(b) { if (b.id === 1 || S.all || S.open[b.id]) return true; var prev = BAB[b.id - 2]; if (babOpen(prev) && babDone(prev) >= 0.6) { S.open[b.id] = 1; save(); return true; } return false; }
  function countMastered() { var c = 0; for (var n = 1; n <= 100; n++) if (mastered(n)) c++; return c; }

  /* ---------- suara ---------- */
  var synth = window.speechSynthesis || null, voice = null, token = 0, timer = null;
  function pickVoice() { try { var vs = synth ? synth.getVoices() : []; voice = null; for (var i = 0; i < vs.length; i++) if (/^id([-_]|$)/i.test(vs[i].lang)) { voice = vs[i]; break; } } catch (e) { voice = null; } }
  if (synth) { pickVoice(); try { synth.addEventListener('voiceschanged', pickVoice); } catch (e) { synth.onvoiceschanged = pickVoice; } }
  function stopSay() { token++; clearTimeout(timer); try { if (synth) synth.cancel(); } catch (e) {} }
  function say(parts, done) {
    stopSay(); var my = token, i = 0;
    function next() {
      if (my !== token) return;
      if (i >= parts.length) { if (done) done(); return; }
      var p = parts[i++];
      if (typeof p === 'number') { timer = setTimeout(next, p); return; }
      var finished = false;
      function fin() { if (finished || my !== token) return; finished = true; clearTimeout(timer); next(); }
      try {
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined') throw 0;
        var u = new SpeechSynthesisUtterance(p); u.lang = 'id-ID'; u.rate = 0.85; u.pitch = 1.1; if (voice) u.voice = voice;
        u.onend = fin; u.onerror = fin; synth.speak(u); timer = setTimeout(fin, 1500 + p.length * 130);
      } catch (e) { timer = setTimeout(fin, 400); }
    }
    next();
  }
  var PRAISE = ['Hebat!', 'Pintar!', 'Masyaallah, benar!', 'Bagus sekali!', 'Mantap!'];
  function praise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }

  /* ---------- gambar ---------- */
  /* kotak titik n x n; total per baris ditampilkan saat dibantu */
  function dots(n, rowsum, color) {
    var c = 30, pad = 18, w = n * c + pad * 2 + (rowsum ? 64 : 0), h = n * c + pad * 2, o = '';
    for (var r = 0; r < n; r++) {
      for (var k = 0; k < n; k++) o += '<circle cx="' + (pad + k * c + c / 2) + '" cy="' + (pad + r * c + c / 2) + '" r="' + (c * 0.34) + '" fill="' + color + '"/>';
      if (rowsum) o += '<text x="' + (pad + n * c + 12) + '" y="' + (pad + r * c + c / 2 + 6) + '" class="rs">' + ((r + 1) * n) + '</text>';
    }
    return '<svg class="dots" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + n + ' baris, tiap baris ' + n + ' titik">' + o + '</svg>';
  }
  /* kotak petak n x n untuk tangga: bagian lama abu, baris dan kolom baru berwarna */
  function stairs(n, color) {
    var c = Math.min(16, 360 / n), w = n * c, o = '';
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) {
      var fresh = r === n - 1 || k === n - 1;
      o += '<rect x="' + (k * c + 1) + '" y="' + (r * c + 1) + '" width="' + (c - 2) + '" height="' + (c - 2) + '" rx="2" fill="' + (fresh ? color : '#E9D9B8') + '"/>';
    }
    return '<svg class="stairs" viewBox="-2 -2 ' + (w + 4) + ' ' + (w + 4) + '" role="img" aria-label="Kotak ' + (n - 1) + ' kali ' + (n - 1) + ' ditambah satu baris dan satu kolom">' + o + '</svg>';
  }
  /* kotak berlabel sisi untuk bilangan besar */
  function areaBox(n, color) {
    return '<div class="area" style="--c:' + color + '"><span class="side top">' + n + '</span><span class="side left">' + n + '</span><span class="sq">?</span></div>';
  }
  /* dua tangan: jari tertekuk berwarna, jari tegak abu (cara jari GASING untuk 6-9) */
  function hands(n, color) {
    var f = n - 5, o = '';
    for (var h = 0; h < 2; h++) {
      var x0 = 20 + h * 190;
      o += '<rect x="' + x0 + '" y="120" width="150" height="70" rx="26" fill="#F3D3AE"/>';
      for (var k = 0; k < 5; k++) {
        var bent = k < f, x = x0 + 6 + k * 29, hgt = bent ? 34 : 96;
        o += '<rect x="' + x + '" y="' + (124 - hgt) + '" width="22" height="' + (hgt + 20) + '" rx="11" fill="' + (bent ? color : '#F3D3AE') + '" stroke="#C99A6B" stroke-width="2"/>';
      }
    }
    return '<svg class="hands" viewBox="0 0 380 200" role="img" aria-label="Dua tangan, ' + f + ' jari tertekuk di tiap tangan">' + o + '</svg>';
  }
  /* garis bilangan untuk bab dekat 50 / dekat 100: tanda di n, jarak ke patokan diberi kurung */
  function numline(n, color, showD) {
    var ref = n < 50 || (n > 50 && n < 75) ? 50 : 100, lo = ref === 100 ? 70 : (n < 50 ? 20 : 50), hi = ref === 100 ? 100 : (n < 50 ? 50 : 80);
    var X = function (v) { return 30 + (v - lo) / (hi - lo) * 400; }, d = Math.abs(ref - n), o = '';
    o += '<line x1="30" y1="120" x2="430" y2="120" stroke="#3B2614" stroke-width="4" stroke-linecap="round"/>';
    for (var v = lo; v <= hi; v++) { var big = v % 10 === 0; o += '<line x1="' + X(v) + '" y1="' + (big ? 106 : 113) + '" x2="' + X(v) + '" y2="127" stroke="#3B2614" stroke-width="' + (big ? 3 : 1.5) + '"/>'; if (big) o += '<text x="' + X(v) + '" y="156" class="nl">' + v + '</text>'; }
    var a = X(Math.min(n, ref)), z = X(Math.max(n, ref));
    o += '<rect x="' + a + '" y="112" width="' + (z - a) + '" height="16" rx="6" fill="' + color + '" opacity=".35"/>';
    o += '<path d="M' + a + ' 92 V82 H' + z + ' V92" fill="none" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>';
    o += '<text x="' + (a + z) / 2 + '" y="70" class="nd" fill="' + color + '">' + (showD ? d : '?') + '</text>';
    o += '<circle cx="' + X(n) + '" cy="120" r="11" fill="' + color + '"/><text x="' + X(n) + '" y="196" class="nn" fill="' + color + '">' + n + '</text>';
    o += '<circle cx="' + X(ref) + '" cy="120" r="8" fill="#fff" stroke="#3B2614" stroke-width="3"/>';
    return '<svg class="numline" viewBox="0 0 460 210" role="img" aria-label="' + n + ' berjarak ' + d + ' dari ' + ref + '">' + o + '</svg>';
  }
  function visual(n, helped, showD) {
    var b = BAB_OF[n];
    if (n >= 6 && n <= 9 && helped) return hands(n, b.warna);
    if (n <= 10) return dots(n, false, b.warna);
    if (b.id === 4) return stairs(n, b.warna);
    if (b.id >= 6 && !(b.id === 6 && n < 30)) return numline(n, b.warna, showD);
    return areaBox(n, b.warna);
  }

  /* ---------- peta ---------- */
  var screens = ['peta', 'main', 'kartu', 'hasil', 'kilat'];
  function show(id) { screens.forEach(function (s) { var el = $('#' + s); if (el) el.hidden = s !== id; }); window.scrollTo(0, 0); }

  /* bab yang sedang dikerjakan: bab terbuka pertama yang belum lancar (di bawah 60%); kalau semua lancar, bab terbuka terakhir yang belum penuh */
  function currentBab() {
    for (var i = 0; i < BAB.length; i++) if (babOpen(BAB[i]) && babDone(BAB[i]) < 0.6) return BAB[i];
    var cur = BAB[0]; BAB.forEach(function (b) { if (babOpen(b) && b.nums.some(function (n) { return !mastered(n); })) cur = b; }); return cur;
  }
  function drawPeta() {
    var g = $('#grid'), h = '', cb = currentBab();
    for (var n = 1; n <= 100; n++) {
      var b = BAB_OF[n], open = babOpen(b), L = lvl(n);
      h += '<button type="button" class="cell' + (open ? '' : ' locked') + (L >= 3 ? ' done' : '') + '" data-n="' + n + '" style="--c:' + b.warna + '" aria-label="' + n + ' kuadrat' + (L >= 3 ? ', sudah dikuasai: ' + (n * n) : open ? '' : ', belum terbuka') + '">' +
        '<b>' + n + '</b>' + (L >= 3 ? '<small>' + fmt(n * n) + '</small>' : L > 0 ? '<i class="pips">' + '<i></i>'.repeat(L) + '</i>' : '') + '</button>';
    }
    g.innerHTML = h;
    $('#babList').innerHTML = BAB.map(function (b) {
      var open = babOpen(b), got = b.nums.filter(mastered).length, pct = Math.round(babDone(b) * 100);
      return '<li><button type="button" class="bab' + (open ? '' : ' locked') + (b === cb ? ' now' : '') + '" data-bab="' + b.id + '" style="--c:' + b.warna + '">' +
        '<span class="bn">' + b.id + '</span><span class="bt"><b>' + esc(b.nama) + '</b><small>' + (open ? got + ' dari ' + b.nums.length + ' dikuasai' : 'Terbuka setelah bab ' + (b.id - 1) + ' lancar') + '</small>' +
        '<span class="pbar"><i style="width:' + pct + '%"></i></span></span>' + (open ? '<span class="pl" aria-hidden="true">▶</span>' : '<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>') + '</button></li>';
    }).join('');
    var go = $('#goOn'); go.style.setProperty('--c', cb.warna); go.dataset.bab = cb.id;
    go.innerHTML = '<span>' + (BAB.some(function (b) { return b.nums.some(seenBefore); }) ? 'Lanjut' : 'Mulai') + ' bab ' + cb.id + '</span><small>' + esc(cb.nama) + ' ▶</small>';
    var m = countMastered();
    $('#count').textContent = m;
    $$('.chip.stars b').forEach(function (x) { x.textContent = S.stars; });
    var kil = $('#goKilat'); kil.hidden = kilatPool().length < 8;
    $('#bestKilat').textContent = S.best;
  }
  $('#grid').addEventListener('click', function (e) {
    var c = e.target.closest('.cell'); if (!c) return;
    var n = +c.dataset.n, b = BAB_OF[n];
    if (!babOpen(b)) { c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); say(['Bab ' + b.id + ' belum terbuka. Lancarkan dulu bab ' + (b.id - 1) + '.']); return; }
    openKartu(n);
  });
  $('#goOn').addEventListener('click', function () { startBab(BAB[+this.dataset.bab - 1]); });
  $('#babList').addEventListener('click', function (e) {
    var t = e.target.closest('.bab'); if (!t) return;
    var b = BAB[+t.dataset.bab - 1];
    if (!babOpen(b)) { say(['Bab ini terbuka setelah bab ' + (b.id - 1) + ' lancar.']); return; }
    startBab(b);
  });

  /* ---------- kartu jurus ---------- */
  var kartuN = 0;
  function openKartu(n) {
    kartuN = n; var b = BAB_OF[n], st = steps(n);
    $('#kTitle').innerHTML = n + '<sup>2</sup>';
    $('#kBab').textContent = nobreak('Bab ' + b.id + ': ' + b.nama);
    $('#kartu').style.setProperty('--c', b.warna);
    $('#kVis').innerHTML = visual(n, true, true);
    $('#kSteps').innerHTML = st.map(function (s, i) { return '<li style="--d:' + (i * 0.35) + 's">' + esc(s.t).replace('{}', '<b>' + fmt(s.a) + '</b>') + '</li>'; }).join('');
    $('#kAns').textContent = n + '² = ' + fmt(n * n);
    show('kartu');
    var p = [n + ' kuadrat.', 300];
    st.forEach(function (s) { p.push(sayText(s.t.replace('{}', s.a)) + '.', 250); });
    say(p);
  }
  $('#kSay').addEventListener('click', function () { openKartu(kartuN); });
  $('#kPlay').addEventListener('click', function () { startBab(BAB_OF[kartuN]); });

  /* ---------- sesi latihan ---------- */
  var Q = null;
  function buildSession(b) {
    var pool = b.nums.slice(), fresh = pool.filter(function (n) { return !seenBefore(n); }),
      learning = pool.filter(function (n) { return seenBefore(n) && !mastered(n); }),
      done = pool.filter(mastered), earlier = [];
    BAB.forEach(function (x) { if (x.id < b.id && babOpen(x)) x.nums.forEach(function (n) { if (lvl(n) >= 1) earlier.push(n); }); });
    var list = shuffle(learning).concat(fresh.slice(0, 4));
    list = list.concat(shuffle(done).slice(0, 3), shuffle(earlier).slice(0, 3));
    var uniq = []; list.forEach(function (n) { if (uniq.indexOf(n) < 0) uniq.push(n); });
    uniq = uniq.slice(0, 10);
    /* bilangan baru tidak berurutan rapat: sisipkan di antara yang lain */
    var news = uniq.filter(function (n) { return !seenBefore(n); }), rest = shuffle(uniq.filter(function (n) { return seenBefore(n); })), out = [];
    while (news.length || rest.length) { if (news.length) out.push(news.shift()); if (rest.length) out.push(rest.shift()); if (rest.length && out.length % 3 === 2) out.push(rest.shift()); }
    return out;
  }
  /* angka ribuan pakai titik, dan hitungan (mis. 8 + 8 = 16) tidak terpotong baris */
  function jurusLine(x) { return esc(x).replace(/\b\d{4,}\b/g, function (m) { return fmt(m); }).replace(/\d[\d.]*(?:\s*[+×−=]\s*\d[\d.]*)+/g, function (m) { return '<span class="nw">' + m + '</span>'; }); }
  function nobreak(t) { return t.replace(/–/g, '\u2060–\u2060'); }
  function startBab(b) {
    Q = { b: b, list: buildSession(b), i: 0, got: 0, newly: [], again: {} };
    $('#main').style.setProperty('--c', b.warna);
    $('#mBab').textContent = nobreak('Bab ' + b.id + ': ' + b.nama);
    /* jurus ditampilkan per kalimat sebagai langkah bernomor */
    $('#jurusText').innerHTML = (b.jurus.match(/[^.!]+[.!]*/g) || []).map(function (x) { return '<li>' + jurusLine(x.trim()) + '</li>'; }).join('');
    Q.i = 0; drawDots(); $('#main').classList.remove('solo'); $('#cgChip').hidden = true;
    $('#eq').hidden = true; $('#helpBtn').hidden = true; $('#guide').hidden = true; $('#mVis').innerHTML = '';
    show('main');
    if (!b.nums.some(seenBefore)) { $('#jurus').hidden = false; $('#main').classList.add('intro'); say([b.jurus]); }
    else { $('#jurus').hidden = true; ask(); }
  }
  $('#jurusGo').addEventListener('click', function () { $('#jurus').hidden = true; if ($('#main').classList.contains('intro')) { $('#main').classList.remove('intro'); ask(); } });
  $('#jurusOpen').addEventListener('click', function () { $('#jurus').hidden = false; say([Q.b.jurus]); });

  var entry = '', mode = 'ask', st = null, si = 0, helped = false, wrongOnce = false;
  function drawDots() { $('#prog').innerHTML = Q.list.map(function (n, i) { return '<i class="' + (i < Q.i ? 'ok' : i === Q.i ? 'now' : '') + '"></i>'; }).join(''); }
  function ask() {
    if (Q.i >= Q.list.length) return finish();
    var n = Q.list[Q.i]; entry = ''; helped = false; wrongOnce = false; mode = 'ask';
    drawDots();
    $('#qNum').innerHTML = n + '<sup>2</sup>';
    /* GASING: konkret dulu (gambar), lalu mencongak tanpa gambar setelah lancar */
    var cg = lvl(n) >= 2; $('#main').classList.toggle('solo', cg); $('#cgChip').hidden = !cg;
    $('#mVis').innerHTML = cg ? '' : visual(n, false);
    $('#guide').hidden = true; $('#guide').innerHTML = '';
    $('#eq').hidden = false; $('#helpBtn').hidden = false;
    paintEntry();
    if (!seenBefore(n)) { rec(n); save(); startGuide(true); return; }
    say([n + ' kuadrat, berapa?']);
  }
  function paintEntry() { var el = mode === 'guide' ? $('#guide .now .box') : $('#ansBox'); if (el) { el.textContent = entry ? fmt(entry) : ''; el.classList.toggle('empty', !entry); } }
  function startGuide(firstTime) {
    var n = Q.list[Q.i]; st = steps(n); si = 0; mode = 'guide'; helped = true; entry = '';
    $('#main').classList.remove('solo'); $('#cgChip').hidden = true; $('#mVis').innerHTML = visual(n, true);
    $('#eq').hidden = true; $('#helpBtn').hidden = true;
    var g = $('#guide'); g.hidden = false;
    g.innerHTML = '<p class="gq">' + n + '<sup>2</sup> = ?</p><p class="gh">' + (firstTime ? 'Bilangan baru! Ayo pakai jurusnya.' : wrongOnce ? 'Belum tepat. Ayo pakai jurusnya, langkah demi langkah.' : 'Ayo pakai jurusnya, langkah demi langkah.') + '</p><ol>' +
      st.map(function (s, i) { return '<li data-i="' + i + '">' + esc(s.t).replace('{}', '<span class="box empty"></span>') + '</li>'; }).join('') + '</ol>';
    markGuide();
    say([(firstTime ? 'Bilangan baru, ' + n + ' kuadrat. ' : '') + 'Ayo pakai jurusnya.', 300, sayText(st[0].t.replace('{}', 'berapa')) + '?']);
  }
  function markGuide() { $$('#guide li').forEach(function (li, i) { li.className = i < si ? 'ok' : i === si ? 'now' : ''; }); }
  $('#helpBtn').addEventListener('click', function () { if (mode === 'ask') startGuide(false); });

  /* papan angka */
  $('#pad').addEventListener('click', function (e) {
    var k = e.target.closest('button'); if (!k || mode === 'wait') return;
    var v = k.dataset.k;
    if (v === 'del') entry = entry.slice(0, -1);
    else if (v === 'ok') return submit();
    else if (entry.length < 5) entry = (entry === '0' ? '' : entry) + v;
    paintEntry();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'BUTTON') return; /* tombol yang sedang fokus sudah menangani Enter */
    if (!$('#kilat').hidden) { var kk = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? 'del' : e.key === 'Enter' ? 'ok' : null; if (kk) kilatKey(kk); return; }
    if ($('#main').hidden || mode === 'wait' || !$('#jurus').hidden) return;
    if (/^\d$/.test(e.key) && entry.length < 5) { entry = (entry === '0' ? '' : entry) + e.key; paintEntry(); }
    else if (e.key === 'Backspace') { entry = entry.slice(0, -1); paintEntry(); }
    else if (e.key === 'Enter') submit();
  });
  function submit() {
    if (!entry) return;
    var n = Q.list[Q.i], val = +entry;
    if (mode === 'guide') {
      var s = st[si];
      if (val === s.a) {
        var li = $('#guide li[data-i="' + si + '"]'); li.querySelector('.box').textContent = fmt(s.a); li.querySelector('.box').classList.remove('empty');
        si++; entry = '';
        if (si >= st.length) return right(n);
        markGuide(); say([sayText(st[si].t.replace('{}', 'berapa')) + '?']);
      } else { wobble($('#guide .now')); entry = ''; paintEntry(); say(['Coba lagi.', 200, sayText(s.t.replace('{}', 'berapa')) + '?']); }
      return;
    }
    if (val === n * n) return right(n);
    /* salah: turun satu tingkat, tunjukkan jurusnya; sesudahnya ditanya lagi tanpa bantuan (lihat right) */
    wrongOnce = true; levelDown(n); wobble($('#eq'));
    mode = 'wait'; entry = ''; paintEntry();
    say(['Hampir! Ayo lihat jurusnya.'], function () { startGuide(false); });
  }
  function wobble(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function right(n) {
    mode = 'wait';
    var was = mastered(n);
    if (!helped && !wrongOnce) levelUp(n);
    /* setelah dibantu: tanya lagi tanpa bantuan 3 soal kemudian (latihan mengingat) */
    else if (!Q.again[n]) { Q.again[n] = 1; Q.list.splice(Math.min(Q.i + 3, Q.list.length), 0, n); }
    if (!was && mastered(n)) Q.newly.push(n);
    Q.got++; S.stars++; save();
    $$('.chip.stars b').forEach(function (x) { x.textContent = S.stars; });
    var done = $('#done'); done.innerHTML = n + '² = <b>' + fmt(n * n) + '</b>'; done.hidden = false;
    say([praise(), 200, n + ' kuadrat sama dengan ' + (n * n) + '.'], function () { setTimeout(function () { done.hidden = true; Q.i++; ask(); }, 300); });
  }
  function finish() {
    $('#rStars').textContent = Q.got;
    $('#rNew').innerHTML = Q.newly.length ? 'Kotak baru penuh: ' + Q.newly.map(function (n) { return '<b>' + n + '²</b>'; }).join(' ') : 'Kotak di peta jadi penuh setelah 3 kali benar tanpa bantuan. Main lagi besok, kotakmu makin penuh!';
    var bm = Q.b.nums.filter(mastered).length;
    $('#rCount').innerHTML = 'Bab ' + Q.b.id + ': <b>' + bm + '</b> dari ' + Q.b.nums.length + ' kotak dikuasai';
    show('hasil');
    say(['Selesai! Kamu dapat ' + Q.got + ' bintang.', 300, Q.newly.length ? 'Ada ' + Q.newly.length + ' kotak baru di peta.' : 'Latihan lagi besok, ya.']);
  }
  $('#rAgain').addEventListener('click', function () { startBab(Q.b); });
  $$('[data-peta]').forEach(function (b) { b.addEventListener('click', function () { stopSay(); K = null; $('#kOver').hidden = true; drawPeta(); show('peta'); }); });

  /* ---------- kilat: 60 detik, hanya bilangan yang sudah pernah dilatih ---------- */
  function kilatPool() { var o = []; for (var n = 1; n <= 100; n++) if (lvl(n) >= 2) o.push(n); return o; }
  var K = null;
  $('#goKilat').addEventListener('click', function () {
    K = { pool: kilatPool(), score: 0, end: Date.now() + 60000, n: 0, entry: '', lock: false };
    $('#kOver').hidden = true;
    show('kilat'); nextKilat(); tickKilat();
    say(['Kilat! Jawab sebanyak-banyaknya dalam satu menit. Kalahkan rekormu.']);
  });
  function nextKilat() { var n; do { n = K.pool[Math.floor(Math.random() * K.pool.length)]; } while (n === K.n && K.pool.length > 1); K.n = n; K.entry = ''; K.lock = false; $('#kqNum').innerHTML = n + '<sup>2</sup>'; $('#kBox').textContent = ''; }
  function tickKilat() {
    if (!K) return; var left = Math.max(0, Math.ceil((K.end - Date.now()) / 1000));
    $('#kTime').textContent = left; $('#kScore').textContent = K.score;
    $('#kBar').style.width = (left / 60 * 100) + '%';
    if (left <= 0) return endKilat();
    setTimeout(tickKilat, 250);
  }
  function endKilat() {
    var s = K.score, rec2 = s > S.best; if (rec2) { S.best = s; save(); }
    K = null; $('#kOver').hidden = false;
    $('#kOverText').innerHTML = 'Skor <b>' + s + '</b>' + (rec2 ? '<br>Rekor baru!' : '<br>Rekor: ' + S.best);
    say([rec2 ? 'Rekor baru! ' + s + ' benar.' : s + ' benar. Rekormu ' + S.best + '.']);
  }
  $('#kPad').addEventListener('click', function (e) { var k = e.target.closest('button'); if (k) kilatKey(k.dataset.k); });
  function kilatKey(v) {
    if (!K || K.lock) return;
    if (v === 'del') K.entry = K.entry.slice(0, -1);
    else if (v === 'ok') {
      if (!K.entry) return;
      if (+K.entry === K.n * K.n) { K.score++; $('#kBox').classList.add('good'); setTimeout(function () { $('#kBox').classList.remove('good'); }, 200); nextKilat(); return; }
      wobble($('#kEq')); $('#kBox').textContent = fmt(K.n * K.n); K.entry = ''; K.lock = true; var hold = K.n; setTimeout(function () { if (K && K.n === hold) nextKilat(); }, 900); return;
    } else if (K.entry.length < 5) K.entry = (K.entry === '0' ? '' : K.entry) + v;
    $('#kBox').textContent = K.entry ? fmt(K.entry) : '';
  }
  $('#kDone').addEventListener('click', function () { $('#kOver').hidden = true; drawPeta(); show('peta'); });

  /* ---------- orang tua ---------- */
  $('#ortuBtn').addEventListener('click', function () { $('#allBab').checked = S.all; $('#ortu').showModal(); });
  $('#allBab').addEventListener('change', function () { S.all = this.checked; save(); drawPeta(); });
  $('#resetBtn').addEventListener('click', function () { if (confirm('Hapus semua kemajuan Kotak Kuadrat di tablet ini?')) { S = { m: {}, stars: 0, best: 0, all: false, open: {} }; save(); $('#ortu').close(); drawPeta(); } });

  /* untuk uji otomatis */
  if (/[?&]uji\b/.test(location.search)) window.__KQ = { BAB: BAB, steps: steps, S: function () { return S; }, babOpen: babOpen, cur: function () { return Q && Q.list[Q.i]; } };

  drawPeta(); show('peta');
})();
