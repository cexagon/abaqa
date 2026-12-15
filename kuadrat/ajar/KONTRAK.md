# Kontrak cerita bab (ajar/b<N>.js)

Tujuan: anak umur 6 tahun ke bawah paham kuadrat dari **gambar yang bisa dihitung**, bukan dari kalimat.
Pola: lihat → isi → hitung → tulis. Anak menjawab dengan **memilih 1 dari 3 angka** (tidak mengetik).

Setiap file mendaftarkan:

```js
window.AJAR = window.AJAR || {};
AJAR[N] = {
  contoh: 3,                    // bilangan contoh untuk pengenalan bab
  cerita: function (n, warna) { // warna = warna bab (hex)
    return [ /* frame */ ];
  }
};
```

Frame: `{ say, sub, pic, ask }`
- `say`: kalimat utama, paling banyak 7 kata, dibacakan suara. Angka ditulis sebagai angka.
- `sub`: kalimat bantu, paling banyak 8 kata, boleh ''.
- `pic`: string SVG/HTML dari `GB` (ajar/gambar.js) atau SVG sendiri. Gambar harus membuat jawaban
  `ask` bisa ditemukan anak dengan **menghitung benda atau membaca label di gambar**.
- `ask`: `null` atau `{ a: angka, opts: [3 angka berbeda, termasuk a] }` (opts boleh dihilangkan; pengecoh dibuat otomatis).
- Frame terakhir wajib `ask.a === n*n`, `say` seperti `'Jadi 3² = 9!'`.
- 3 sampai 6 frame per bilangan. Satu ide per frame.

Bahasa: Indonesia sederhana untuk anak TK. Hindari: "kuadrat" di kalimat penjelasan (kecuali frame terakhir), "bernilai", "hasil kali",
"jarak", istilah abstrak. Pakai benda: kue, nampan, peti isi 100 kue, baris, lajur. Simbol ×, − boleh tapi jangan bertumpuk.
`²` dibacakan "kuadrat". Angka ribuan tulis dengan titik lewat `GB.fmt`.

Lihat hasil: buka `ajar/lihat.html?bab=N` (semua bilangan bab itu, semua frame).
Cek: `node /tmp/ajar/cek.js` (aritmetika, panjang kalimat, frame terakhir).

## Label jawaban
Beri class `jwb` pada elemen SVG (text/rect/g) yang menuliskan jawaban `ask` frame itu. Game menyembunyikannya sampai anak memilih jawaban yang benar, lalu menampilkannya. Jangan sembunyikan hal yang dibutuhkan untuk menghitung jawabannya.
