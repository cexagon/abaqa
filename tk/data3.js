// Abaqa TK Tahap 3: Siap SD. Gambar: Microsoft Fluent Emoji (MIT).
// Dasar: Gerakan Transisi PAUD ke SD yang Menyenangkan (Merdeka Belajar episode 24, 2023) dan enam
// kemampuan fondasi: nilai agama dan budi pekerti, sosial dan bahasa, kematangan emosi, kematangan
// kognitif (literasi, numerasi), motorik dan perawatan diri, serta pemaknaan belajar yang positif.
window.TK3 = {
  /* menebalkan huruf kecil dan angka. Kotak 100 x 115: garis atas 12, garis tengah 45, garis dasar 80,
     garis bawah 108. Satu string = satu goresan, urutan goresan seperti di buku menulis SD. */
  tulis: [
    {"h": "a", "g": ["M66 51 A17.5 17.5 0 1 0 66 74", "M67 45 L67 80"]},
    {"h": "b", "g": ["M33 12 L33 80", "M33 62.5 A17.5 17.5 0 1 1 68 62.5 A17.5 17.5 0 1 1 33 62.5"]},
    {"h": "c", "g": ["M66 51 A17.5 17.5 0 1 0 66 74"]},
    {"h": "d", "g": ["M66 51 A17.5 17.5 0 1 0 66 74", "M67 12 L67 80"]},
    {"h": "e", "g": ["M33 62 L67 62 A17.5 17.5 0 1 0 63 74"]},
    {"h": "f", "g": ["M64 17 C56 10 42 12 42 26 L42 80", "M30 45 L58 45"]},
    {"h": "g", "g": ["M66 51 A17.5 17.5 0 1 0 66 74", "M67 45 L67 96 C67 108 50 110 36 102"]},
    {"h": "h", "g": ["M34 12 L34 80", "M34 58 C38 48 46 45 52 45 C62 45 66 52 66 60 L66 80"]},
    {"h": "i", "g": ["M50 45 L50 80", "M50 27 L50 32"]},
    {"h": "j", "g": ["M55 45 L55 96 C55 106 44 109 35 102", "M55 27 L55 32"]},
    {"h": "k", "g": ["M35 12 L35 80", "M64 45 L35 66", "M45 59 L66 80"]},
    {"h": "l", "g": ["M50 12 L50 80"]},
    {"h": "m", "g": ["M24 45 L24 80", "M24 56 C26 48 31 45 36 45 C43 45 47 50 47 57 L47 80", "M47 57 C47 50 51 45 58 45 C65 45 70 50 70 57 L70 80"]},
    {"h": "n", "g": ["M34 45 L34 80", "M34 58 C38 48 46 45 52 45 C62 45 66 52 66 60 L66 80"]},
    {"h": "o", "g": ["M50 45 A17.5 17.5 0 1 0 50 80 A17.5 17.5 0 1 0 50 45"]},
    {"h": "p", "g": ["M33 45 L33 108", "M33 62.5 A17.5 17.5 0 1 1 68 62.5 A17.5 17.5 0 1 1 33 62.5"]},
    {"h": "q", "g": ["M66 51 A17.5 17.5 0 1 0 66 74", "M67 45 L67 108"]},
    {"h": "r", "g": ["M38 45 L38 80", "M38 60 C41 50 50 45 62 47"]},
    {"h": "s", "g": ["M64 50 C60 45 54 44 49 44 C40 44 35 49 36 55 C37 61 45 62 51 63 C59 64 65 67 65 73 C65 79 58 81 50 81 C43 81 37 79 34 75"]},
    {"h": "t", "g": ["M46 22 L46 74 C46 79 50 81 56 81 C59 81 62 80 64 78", "M33 45 L60 45"]},
    {"h": "u", "g": ["M34 45 L34 66 C34 75 40 80 49 80 C58 80 66 75 66 66", "M66 45 L66 80"]},
    {"h": "v", "g": ["M32 45 L50 80 L68 45"]},
    {"h": "w", "g": ["M22 45 L34 80 L50 50 L66 80 L78 45"]},
    {"h": "x", "g": ["M34 45 L66 80", "M66 45 L34 80"]},
    {"h": "y", "g": ["M33 45 L50 80", "M67 45 L44 100 C41 106 37 108 32 107"]},
    {"h": "z", "g": ["M34 45 L66 45 L34 80 L66 80"]},
    {"h": "1", "g": ["M40 24 L54 12 L54 80"]},
    {"h": "2", "g": ["M34 28 C36 16 46 12 52 12 C62 12 68 19 68 28 C68 40 52 52 34 80 L68 80"]},
    {"h": "3", "g": ["M35 20 C40 13 47 12 51 12 C60 12 66 18 66 27 C66 37 58 44 48 44 C60 44 68 51 68 61 C68 72 60 80 50 80 C43 80 37 77 33 72"]},
    {"h": "4", "g": ["M56 12 L30 58 L72 58", "M60 30 L60 80"]},
    {"h": "5", "g": ["M66 12 L38 12 L35 42 C40 38 46 37 51 37 C61 37 68 45 68 58 C68 71 60 80 50 80 C43 80 37 77 33 72"]},
    {"h": "6", "g": ["M63 16 C58 12 54 12 50 12 C38 12 32 28 32 50 C32 70 40 80 50 80 C61 80 68 72 68 62 C68 51 61 45 51 45 C42 45 34 51 32 58"]},
    {"h": "7", "g": ["M32 12 L68 12 L44 80"]},
    {"h": "8", "g": ["M63 20 C60 14 55 12 50 12 C42 12 36 18 36 27 C36 36 43 41 50 44 C59 48 67 53 67 62 C67 73 59 80 50 80 C41 80 33 73 33 62 C33 53 41 48 50 44 C57 41 64 36 64 27 C64 24 64 22 63 20"]},
    {"h": "9", "g": ["M67 30 C67 20 60 12 50 12 C40 12 33 19 33 30 C33 41 40 48 50 48 C59 48 65 43 67 34 L67 80"]},
    {"h": "0", "g": ["M50 12 C38 12 32 26 32 46 C32 66 38 80 50 80 C62 80 68 66 68 46 C68 26 62 12 50 12"]}
  ],

  /* kalimat pendek: kata yang sudah dikenal di Tahap 2 + ini/itu/ada + bilangan */
  benda: [
    {"kata": "bola", "gambar": "aset/soccer-ball.svg"},
    {"kata": "buku", "gambar": "aset/closed-book.svg"},
    {"kata": "topi", "gambar": "aset/billed-cap.svg"},
    {"kata": "roti", "gambar": "aset/bread.svg"},
    {"kata": "sapi", "gambar": "aset/cow.svg"},
    {"kata": "kuda", "gambar": "aset/horse.svg"},
    {"kata": "kado", "gambar": "aset/wrapped-gift.svg"},
    {"kata": "dadu", "gambar": "aset/game-die.svg"},
    {"kata": "pita", "gambar": "aset/ribbon.svg"},
    {"kata": "palu", "gambar": "aset/hammer.svg"}
  ],
  kalimat: [
    {"k": "Ini bola.", "b": 0, "n": 1},
    {"k": "Ini buku.", "b": 1, "n": 1},
    {"k": "Itu sapi.", "b": 4, "n": 1},
    {"k": "Itu kuda.", "b": 5, "n": 1},
    {"k": "Ada dua topi.", "b": 2, "n": 2},
    {"k": "Ada tiga roti.", "b": 3, "n": 3},
    {"k": "Ada dua kado.", "b": 6, "n": 2},
    {"k": "Ada satu dadu.", "b": 7, "n": 1},
    {"k": "Ada tiga pita.", "b": 8, "n": 3},
    {"k": "Ada dua palu.", "b": 9, "n": 2}
  ],

  /* perasaan: nama, wajah, contoh kejadian, dan apa yang bisa dilakukan. "kunci" sama = tidak muncul bersama di kuis */
  rasa: [
    {"nama": "senang", "gambar": "aset/grinning-face-with-big-eyes.svg", "kunci": "senang",
     "cerita": ["Ayah mengajak Dodi bermain bola.", "Sari mendapat hadiah dari Nenek.", "Teman mengajak Rani bermain bersama."],
     "lakukan": "Bagikan senangmu. Ajak teman bermain bersama."},
    {"nama": "sedih", "gambar": "aset/crying-face.svg", "kunci": "sedih",
     "cerita": ["Mainan Rina rusak.", "Kucing Budi hilang dan belum pulang.", "Ani tidak diajak bermain."],
     "lakukan": "Boleh menangis. Ceritakan pada Ibu atau Bu Guru, lalu minta dipeluk."},
    {"nama": "marah", "gambar": "aset/angry-face.svg", "kunci": "marah",
     "cerita": ["Pensil Ani diambil teman tanpa izin.", "Menara balok Dika ditendang.", "Antrean Sari diserobot teman."],
     "lakukan": "Tarik napas pelan, hitung sampai lima. Bilang dengan kata-kata, jangan memukul."},
    {"nama": "takut", "gambar": "aset/fearful-face.svg", "kunci": "takut",
     "cerita": ["Lampu tiba-tiba mati. Gelap sekali.", "Petir menyambar keras sekali.", "Budi tersesat dan tidak melihat Ibu."],
     "lakukan": "Cari orang dewasa yang kamu kenal. Kalau tersesat, tetap di tempat dan minta tolong satpam atau petugas. Bilang kamu takut."},
    {"nama": "kaget", "gambar": "aset/astonished-face.svg", "kunci": "takut",
     "cerita": ["Balon tiba-tiba meletus. Dor!", "Pintu tertutup keras sekali. Brak!"],
     "lakukan": "Diam sebentar, tarik napas, lalu lihat apa yang terjadi."}
  ],

  /* kata santun */
  santun: [
    {"kata": "Tolong", "gambar": "aset/folded-hands.svg", "kapan": "saat minta bantuan",
     "cerita": ["Kamu ingin diambilkan buku di rak yang tinggi.", "Tutup botol minummu susah dibuka."]},
    {"kata": "Terima kasih", "gambar": "aset/smiling-face-with-hearts.svg", "kapan": "saat dibantu atau diberi sesuatu",
     "cerita": ["Teman meminjamkan pensilnya kepadamu.", "Bu Guru memberimu buku baru."]},
    {"kata": "Maaf", "gambar": "aset/pleading-face.svg", "kapan": "saat berbuat salah",
     "cerita": ["Kamu tidak sengaja menginjak kaki teman.", "Kamu menumpahkan minum teman."]},
    {"kata": "Permisi", "gambar": "aset/person-walking.svg", "kapan": "saat mau lewat atau menyela",
     "cerita": ["Kamu mau lewat di depan Bu Guru yang sedang berbicara.", "Kamu mau lewat di antara dua teman yang mengobrol."]},
    {"kata": "Assalamu'alaikum", "pendek": "Salam", "ucap": "Assalamualaikum", "gambar": "aset/waving-hand.svg", "kapan": "saat datang dan bertemu",
     "cerita": ["Kamu masuk ke kelas pagi hari.", "Kamu sampai di rumah sepulang sekolah."]},
    {"kata": "Sama-sama", "gambar": "aset/smiling-face-with-smiling-eyes.svg", "kapan": "saat ada yang berterima kasih kepadamu",
     "cerita": ["Teman bilang terima kasih karena kamu membantunya."]}
  ],

  /* urutan kegiatan sehari-hari: langkah sesuai urutan yang benar */
  urut: [
    {"nama": "Cuci tangan", "gambar": "aset/soap.svg", "langkah": [
      {"t": "Basahi dengan air mengalir", "g": "aset/potable-water.svg"}, {"t": "Pakai sabun", "g": "aset/soap.svg"},
      {"t": "Gosok semua bagian tangan", "g": "aset/clapping-hands.svg"}, {"t": "Bilas sampai bersih", "g": "aset/droplet.svg"}]},
    {"nama": "Pagi sebelum sekolah", "gambar": "aset/school.svg", "langkah": [
      {"t": "Bangun tidur", "g": "aset/alarm-clock.svg"}, {"t": "Mandi", "g": "aset/shower.svg"},
      {"t": "Sarapan", "g": "aset/cooked-rice.svg"}, {"t": "Berangkat sekolah", "g": "aset/school.svg"}]},
    {"nama": "Gosok gigi", "gambar": "aset/toothbrush.svg", "langkah": [
      {"t": "Beri pasta gigi", "g": "aset/toothbrush.svg"}, {"t": "Sikat gigi pelan-pelan", "g": "aset/tooth.svg"},
      {"t": "Berkumur", "g": "aset/potable-water.svg"}]},
    {"nama": "Makan", "gambar": "aset/fork-and-knife-with-plate.svg", "langkah": [
      {"t": "Cuci tangan", "g": "aset/soap.svg"}, {"t": "Berdoa", "g": "aset/palms-up-together.svg"},
      {"t": "Makan tangan kanan", "g": "aset/fork-and-knife-with-plate.svg"}]},
    {"nama": "Pulang sekolah", "gambar": "aset/backpack.svg", "langkah": [
      {"t": "Lepas dan rapikan sepatu", "g": "aset/running-shoe.svg"}, {"t": "Masuk sambil ucapkan salam", "g": "aset/waving-hand.svg"},
      {"t": "Ganti baju", "g": "aset/t-shirt.svg"}, {"t": "Istirahat", "g": "aset/bed.svg"}]},
    {"nama": "Sebelum tidur", "gambar": "aset/bed.svg", "langkah": [
      {"t": "Gosok gigi", "g": "aset/toothbrush.svg"}, {"t": "Berdoa", "g": "aset/palms-up-together.svg"},
      {"t": "Tidur", "g": "aset/bed.svg"}]}
  ],

  /* posisi: kucing terhadap kotak */
  /* posisi kucing. "grup" sama = benda acuan sama, jadi pengecoh diambil dari grup yang sama dulu */
  posisi: [
    {"id": "atas", "kalimat": "Kucing di atas meja", "grup": "meja"},
    {"id": "bawah", "kalimat": "Kucing di bawah meja", "grup": "meja"},
    {"id": "kiri", "kalimat": "Kucing di sebelah kiri meja", "grup": "meja"},
    {"id": "kanan", "kalimat": "Kucing di sebelah kanan meja", "grup": "meja"},
    {"id": "dalam", "kalimat": "Kucing di dalam keranjang", "grup": "lain"},
    {"id": "antara", "kalimat": "Kucing di antara dua kotak", "grup": "lain"}
  ]
};
