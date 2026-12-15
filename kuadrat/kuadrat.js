/* Kotak Kuadrat: mencongak kuadrat 1 sampai 100 untuk anak SD awal.
   Urutan bab: kotak titik (1-10), puluhan, tangga (11-25), ekor 5, dekat 50, dekat 100.
   Setiap kuadrat dijelaskan dengan cerita bergambar (ajar/b*.js): nampan kue dan peti yang bisa dihitung anak.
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
    { id: 1, nama: 'Nampan 1–5', warna: '#E8742A', nums: range(1, 5) },
    { id: 2, nama: 'Nampan 6–10', warna: '#D9534F', nums: range(6, 10) },
    { id: 3, nama: 'Puluhan', warna: '#2F8F5B', nums: range(20, 100, 10) },
    { id: 4, nama: 'Tangga 11–25', warna: '#2B7BB9', nums: range(11, 25).filter(function (n) { return n !== 20; }) },
    { id: 5, nama: 'Ekor 5', warna: '#8A4FB0', nums: [35, 45, 55, 65, 75, 85, 95] },
    { id: 6, nama: 'Potong 4: 26–49', warna: '#C2185B', nums: range(26, 49).filter(function (n) { return n % 5; }) },
    { id: 7, nama: 'Potong 4: 51–74', warna: '#00897B', nums: range(51, 74).filter(function (n) { return n % 5; }) },
    { id: 8, nama: 'Potong 4: 76–99', warna: '#B8501A', nums: range(76, 99).filter(function (n) { return n % 5; }) }
  ];
  var BAB_OF = {}; BAB.forEach(function (b) { b.nums.forEach(function (n) { BAB_OF[n] = b; }); });

  function sayText(t) { return t.replace(/²/g, ' kuadrat').replace(/×/g, ' kali ').replace(/−/g, ' kurang ').replace(/\+/g, ' tambah ').replace(/=/g, ' sama dengan ').replace(/(\d)\.(\d{3})/g, '$1$2'); }

  /* ---------- simpanan ---------- */
  var S = { m: {}, stars: 0, best: 0, all: false, open: {} };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw) { S.m = raw.m || {}; S.stars = +raw.stars || 0; S.best = +raw.best || 0; S.all = !!raw.all; S.ketik = !!raw.ketik; S.open = raw.open || {}; } } catch (e) {}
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
      var open = babOpen(b), got = b.nums.filter(function (n) { return lvl(n) >= 2; }).length, pct = Math.round(babDone(b) * 100);
      return '<li><button type="button" class="bab' + (open ? '' : ' locked') + (b === cb ? ' now' : '') + '" data-bab="' + b.id + '" style="--c:' + b.warna + '">' +
        '<span class="bn">' + b.id + '</span><span class="bt"><b>' + esc(b.nama) + '</b><small>' + (open ? got + ' dari ' + b.nums.length + ' lancar' : 'Terbuka setelah bab ' + (b.id - 1) + ' lancar') + '</small>' +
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

  /* ---------- cerita bergambar (ajar/b*.js): lihat, isi, hitung, tulis ---------- */
  function strip(t) { return String(t || '').replace(/<[^>]+>/g, ''); }
  function frames(n) {
    var b = BAB_OF[n], A = window.AJAR && window.AJAR[b.id];
    var F = A ? A.cerita(n, b.warna) : null;
    if (!F || !F.length) F = [{ say: 'Jadi ' + n + '² = ' + fmt(n * n) + '!', sub: '', pic: visual(n, false), ask: { a: n * n } }];
    return F;
  }
  /* tiga pilihan: jawaban dan dua pengecoh yang masuk akal (beda sedikit, atau tertukar urutan) */
  function options(a, given) {
    if (given && given.length === 3) return shuffle(given);
    var c = [], step = a < 20 ? [1, 2, 3] : a < 100 ? [1, 2, 10, 5] : a < 1000 ? [10, 100, 1, 20] : [100, 10, 1000, 200];
    step.forEach(function (s) { c.push(a + s, a - s); });
    var pool = shuffle(c.filter(function (x, i) { return x > 0 && x !== a && c.indexOf(x) === i; }));
    return shuffle([a, pool[0], pool[1]]);
  }
  function pickButtons(opts) { return '<div class="picks">' + opts.map(function (v) { return '<button type="button" class="pick" data-v="' + v + '">' + fmt(v) + '</button>'; }).join('') + '</div>'; }

  var P = null; /* pemutar cerita: { n, F, i, where: 'main'|'kartu', reveal, end } */
  function startStory(n, where, opt) {
    opt = opt || {};
    P = { n: n, F: frames(n), i: 0, where: where, reveal: !!opt.reveal, end: opt.end, head: opt.head || '' };
    playFrame();
  }
  function storyBox() { return P.where === 'main' ? $('#guide') : $('#kStory'); }
  function playFrame() {
    var f = P.F[P.i], last = P.i === P.F.length - 1, box = storyBox();
    var vis = P.where === 'main' ? $('#mVis') : $('#kVis');
    vis.innerHTML = f.pic || '';
    /* label jawaban (.jwb) baru muncul setelah anak memilih, supaya anak menghitung, bukan menyalin */
    vis.classList.toggle('hidejwb', !!(f.ask && !P.reveal));
    var h = '<div class="sdots" aria-hidden="true">' + P.F.map(function (x, i) { return '<i class="' + (i < P.i ? 'ok' : i === P.i ? 'now' : '') + '"></i>'; }).join('') + '</div>';
    if (P.head && P.i === 0) h += '<p class="shead">' + esc(P.head) + '</p>';
    /* frame terakhir selalu bertanya (jawabannya baru muncul setelah dipilih); di kartu kalimat aslinya dipakai */
    var sayT = last && f.ask && !P.reveal ? 'Jadi, ' + P.n + '² = ?' : f.say, subT = last && f.ask && !P.reveal ? 'Pilih jawabannya.' : f.sub;
    h += '<p class="ssay">' + sayT + '</p>' + (subT ? '<p class="ssub">' + subT + '</p>' : '');
    if (f.ask && !P.reveal) h += pickButtons(options(f.ask.a, f.ask.opts));
    else {
      if (f.ask) h += '<p class="sans">' + fmt(f.ask.a) + '</p>';
      h += '<button type="button" class="btn main snext">' + (last ? (P.where === 'kartu' ? 'Latihan bab ini ▶' : 'Selesai ▶') : 'Lanjut ▶') + '</button>';
    }
    box.innerHTML = h; box.hidden = false;
    var p = [sayText(strip(sayT).replace('= ?', 'berapa?'))]; if (subT) p.push(200, sayText(strip(subT)));
    say(p);
  }
  function storyNext() {
    if (P.i < P.F.length - 1) { P.i++; playFrame(); return; }
    var end = P.end; P = null; if (end) end();
  }
  function storyClick(e) {
    if (!P) return;
    var nx = e.target.closest('.snext'); if (nx) { stopSay(); return storyNext(); }
    var k = e.target.closest('.pick'); if (!k || k.disabled) return;
    var f = P.F[P.i];
    if (+k.dataset.v === f.ask.a) {
      k.classList.add('good'); $$('.pick', storyBox()).forEach(function (x) { x.disabled = true; });
      var last = P.i === P.F.length - 1;
      (P.where === 'main' ? $('#mVis') : $('#kVis')).classList.remove('hidejwb');
      if (last) { stopSay(); return setTimeout(storyNext, 700); }
      say([praise()], function () { setTimeout(storyNext, 500); });
    } else { k.disabled = true; k.classList.add('bad'); wobble(k); say(['Belum. Lihat gambarnya lagi, ya.']); }
  }
  $('#guide').addEventListener('click', storyClick);
  $('#kStory').addEventListener('click', storyClick);

  /* ---------- kartu: cerita satu bilangan, jawaban sudah terlihat ---------- */
  var kartuN = 0;
  function openKartu(n) {
    kartuN = n; var b = BAB_OF[n];
    $('#kTitle').innerHTML = n + '<sup>2</sup> = ?';
    $('#kBab').textContent = nobreak('Bab ' + b.id + ': ' + b.nama);
    $('#kartu').style.setProperty('--c', b.warna);
    show('kartu');
    startStory(n, 'kartu', { reveal: true, end: function () { startBab(BAB_OF[kartuN]); } });
  }
  $('#kSay').addEventListener('click', function () { openKartu(kartuN); });
  $('#kPlay').addEventListener('click', function () { stopSay(); startBab(BAB_OF[kartuN]); });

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
  function nobreak(t) { return t.replace(/–/g, '⁠–⁠'); }
  function ketik() { return !!S.ketik; }
  function startBab(b) {
    stopSay();
    Q = { b: b, list: buildSession(b), i: 0, got: 0, newly: [], again: {} };
    $('#main').style.setProperty('--c', b.warna);
    $('#main').classList.toggle('ketik', ketik());
    $('#mBab').textContent = nobreak('Bab ' + b.id + ': ' + b.nama);
    drawDots(); show('main');
    /* bab baru: dengarkan dulu cerita contohnya, baru latihan */
    var A = window.AJAR && window.AJAR[b.id];
    if (!b.nums.some(seenBefore) && A) { setMode('story'); startStory(A.contoh, 'main', { head: 'Kenalan dulu, yuk!', end: ask }); }
    else ask();
  }

  var entry = '', mode = 'ask', helped = false, wrongOnce = false;
  function setMode(m) {
    mode = m; var story = m === 'story';
    $('#main').classList.toggle('instory', story);
    $('#guide').hidden = !story; $('#eq').hidden = story; $('#helpBtn').hidden = story; $('#picks').hidden = story || ketik();
    if (story) { $('#main').classList.remove('solo'); $('#cgChip').hidden = true; }
  }
  function drawDots() { $('#prog').innerHTML = Q.list.map(function (n, i) { return '<i class="' + (i < Q.i ? 'ok' : i === Q.i ? 'now' : '') + '"></i>'; }).join(''); }
  function askPic(n) { return n <= 25 && window.GB ? GB.nampan(n, n, {}) : visual(n, false); }
  function ask() {
    if (Q.i >= Q.list.length) return finish();
    var n = Q.list[Q.i]; entry = ''; helped = false; wrongOnce = false;
    setMode('ask'); drawDots();
    $('#qNum').innerHTML = n + '<sup>2</sup>';
    /* GASING: konkret dulu (gambar), lalu mencongak tanpa gambar setelah lancar */
    var cg = lvl(n) >= 2; $('#main').classList.toggle('solo', cg); $('#cgChip').hidden = !cg;
    $('#mVis').innerHTML = cg ? '' : askPic(n);
    $('#picks').innerHTML = ketik() ? '' : pickButtons(options(n * n)).replace(/^<div class="picks">|<\/div>$/g, '');
    paintEntry();
    if (!seenBefore(n)) { rec(n); save(); return help(true); }
    say([n + ' kuadrat, berapa?']);
  }
  function paintEntry() { var el = $('#ansBox'); if (el) { el.textContent = entry ? fmt(entry) : (ketik() ? '' : '?'); el.classList.toggle('empty', !entry); } }
  function help(firstTime) {
    var n = Q.list[Q.i]; helped = true; setMode('story');
    startStory(n, 'main', { head: firstTime ? 'Bilangan baru: ' + n + '²' : wrongOnce ? 'Belum tepat. Kita lihat caranya.' : 'Ayo lihat caranya.', end: function () { right(n); } });
  }
  $('#helpBtn').addEventListener('click', function () { if (mode === 'ask') help(false); });
  $('#picks').addEventListener('click', function (e) {
    var k = e.target.closest('.pick'); if (!k || mode !== 'ask') return;
    entry = k.dataset.v; paintEntry(); submit(k);
  });

  /* papan angka (mode ketik, pilihan orang tua) */
  $('#pad').addEventListener('click', function (e) {
    var k = e.target.closest('button'); if (!k || mode !== 'ask') return;
    var v = k.dataset.k;
    if (v === 'del') entry = entry.slice(0, -1);
    else if (v === 'ok') return submit();
    else if (entry.length < 5) entry = (entry === '0' ? '' : entry) + v;
    paintEntry();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'BUTTON') return; /* tombol yang sedang fokus sudah menangani Enter */
    if (!$('#kilat').hidden) { var kk = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? 'del' : e.key === 'Enter' ? 'ok' : null; if (kk && ketik()) kilatKey(kk); return; }
    if ($('#main').hidden || mode !== 'ask' || !ketik()) return;
    if (/^\d$/.test(e.key) && entry.length < 5) { entry = (entry === '0' ? '' : entry) + e.key; paintEntry(); }
    else if (e.key === 'Backspace') { entry = entry.slice(0, -1); paintEntry(); }
    else if (e.key === 'Enter') submit();
  });
  function submit(btn) {
    if (!entry) return;
    var n = Q.list[Q.i], val = +entry;
    if (val === n * n) { if (btn) btn.classList.add('good'); return right(n); }
    /* salah: turun satu tingkat, lalu lihat ceritanya; sesudahnya ditanya lagi tanpa bantuan (lihat right) */
    wrongOnce = true; levelDown(n); wobble(btn || $('#eq')); if (btn) btn.classList.add('bad');
    mode = 'wait';
    say(['Hampir! Ayo lihat caranya.'], function () { entry = ''; help(false); });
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
    $('#rNew').innerHTML = Q.newly.length ? 'Kotak baru penuh: ' + Q.newly.map(function (n) { return '<b>' + n + '²</b>'; }).join(' ') : 'Main lagi besok, kotakmu makin penuh!';
    var bm = Q.b.nums.filter(mastered).length;
    $('#rCount').innerHTML = 'Bab ' + Q.b.id + ': <b>' + bm + '</b> dari ' + Q.b.nums.length + ' kotak penuh. Kotak jadi penuh setelah 3 kali benar sendiri, di hari yang berbeda.';
    show('hasil');
    say(['Selesai! Kamu dapat ' + Q.got + ' bintang.', 300, Q.newly.length ? 'Ada ' + Q.newly.length + ' kotak baru di peta.' : 'Main lagi besok, ya.']);
  }
  $('#rAgain').addEventListener('click', function () { startBab(Q.b); });
  $$('[data-peta]').forEach(function (b) { b.addEventListener('click', function () { stopSay(); P = null; K = null; $('#kOver').hidden = true; drawPeta(); show('peta'); }); });

  /* ---------- kilat: 60 detik, hanya bilangan yang sudah pernah dilatih ---------- */
  function kilatPool() { var o = []; for (var n = 1; n <= 100; n++) if (lvl(n) >= 2) o.push(n); return o; }
  var K = null;
  $('#goKilat').addEventListener('click', function () {
    K = { pool: kilatPool(), score: 0, end: Date.now() + 60000, n: 0, entry: '', lock: false };
    $('#kOver').hidden = true; $('#kilat').classList.toggle('ketik', ketik());
    show('kilat'); nextKilat(); tickKilat();
    say(['Kilat! Jawab sebanyak-banyaknya dalam satu menit. Kalahkan rekormu.']);
  });
  function nextKilat() {
    var n; do { n = K.pool[Math.floor(Math.random() * K.pool.length)]; } while (n === K.n && K.pool.length > 1);
    K.n = n; K.entry = ''; K.lock = false; $('#kqNum').innerHTML = n + '<sup>2</sup>'; $('#kBox').textContent = ketik() ? '' : '?';
    $('#kPicks').innerHTML = ketik() ? '' : pickButtons(options(n * n)).replace(/^<div class="picks">|<\/div>$/g, '');
  }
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
  function kilatAnswer(v, btn) {
    if (!K || K.lock) return;
    if (v === K.n * K.n) { K.score++; if (btn) btn.classList.add('good'); $('#kBox').classList.add('good'); setTimeout(function () { $('#kBox').classList.remove('good'); }, 200); nextKilat(); return; }
    wobble(btn || $('#kEq')); if (btn) btn.classList.add('bad');
    $('#kBox').textContent = fmt(K.n * K.n); K.entry = ''; K.lock = true; var hold = K.n; setTimeout(function () { if (K && K.n === hold) nextKilat(); }, 900);
  }
  $('#kPicks').addEventListener('click', function (e) { var k = e.target.closest('.pick'); if (k) kilatAnswer(+k.dataset.v, k); });
  $('#kPad').addEventListener('click', function (e) { var k = e.target.closest('button'); if (k) kilatKey(k.dataset.k); });
  function kilatKey(v) {
    if (!K || K.lock) return;
    if (v === 'del') K.entry = K.entry.slice(0, -1);
    else if (v === 'ok') { if (K.entry) kilatAnswer(+K.entry); return; }
    else if (K.entry.length < 5) K.entry = (K.entry === '0' ? '' : K.entry) + v;
    $('#kBox').textContent = K.entry ? fmt(K.entry) : '';
  }
  $('#kDone').addEventListener('click', function () { $('#kOver').hidden = true; drawPeta(); show('peta'); });

  /* ---------- orang tua ---------- */
  $('#ortuBtn').addEventListener('click', function () { $('#allBab').checked = S.all; $('#ketik').checked = !!S.ketik; $('#ortu').showModal(); });
  $('#allBab').addEventListener('change', function () { S.all = this.checked; save(); drawPeta(); });
  $('#ketik').addEventListener('change', function () { S.ketik = this.checked; save(); });
  $('#resetBtn').addEventListener('click', function () { if (confirm('Hapus semua kemajuan Kotak Kuadrat di tablet ini?')) { S = { m: {}, stars: 0, best: 0, all: false, open: {} }; save(); $('#ortu').close(); drawPeta(); } });

  /* untuk uji otomatis */
  if (/[?&]uji\b/.test(location.search)) window.__KQ = { BAB: BAB, frames: frames, options: options, S: function () { return S; }, babOpen: babOpen, cur: function () { return Q && Q.list[Q.i]; }, P: function () { return P; } };

  drawPeta(); show('peta');
})();
