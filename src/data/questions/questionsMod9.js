const MOD = 'Istilah Fundamental dalam Logika Informatika';

export const questionsMod9 = [
  {
    id: 'mod9_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa yang dimaksud dengan Aksioma (Axiom) menurut Slide 2 W12?',
    options: [
      'Pernyataan yang diasumsikan benar dan berlaku universal sehingga tidak perlu dibuktikan lagi, menjadi titik awal membuktikan pernyataan lain',
      'Pernyataan yang belum diketahui nilai kebenarannya',
      'Pernyataan yang harus dibuktikan dari teorema yang lebih besar',
      'Pernyataan majemuk yang selalu bernilai Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 2 W12 mendefinisikan aksioma sebagai pernyataan yang diasumsikan benar, bersifat umum, tidak perlu dibuktikan, dan menjadi titik awal pembuktian lain.',
      whyOthersWrong: [
        'Pernyataan yang belum diketahui kebenarannya adalah Konjektur.',
        'Teorema harus dibuktikan dari aksioma/definisi.',
        'Pernyataan yang selalu bernilai Salah adalah Kontradiksi.'
      ]
    }
  },
  {
    id: 'mod9_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Bagaimana hubungan antara istilah "Aksioma" dan "Postulat" dalam matematika modern vs. sejarah Euclid?',
    options: [
      'Dalam matematika modern maknanya sama dan dapat saling ditukar; secara historis Euclid memakai postulat untuk asumsi khusus geometri dan aksioma untuk kebenaran umum',
      'Postulat adalah pernyataan yang salah sedangkan aksioma benar',
      'Postulat wajib dibuktikan sedangkan aksioma tidak',
      'Keduanya sinonim dari konjektur'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 2 W12 menjelaskan secara eksplisit perbedaan historis pada masa Euclid dan kesamaan penggunaan istilahnya di matematika modern.',
      whyOthersWrong: [
        'Baik aksioma maupun postulat sama-sama diterima benar sebagai dasar.',
        'Postulat juga tidak dibuktikan.',
        'Konjektur adalah dugaan yang belum terbukti, berbeda dengan aksioma/postulat.'
      ]
    }
  },
  {
    id: 'mod9_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan contoh Aksioma yang tercantum pada Slide 3 W12?',
    options: [
      'Untuk semua bilangan real x dan y, berlaku x + y = y + x (hukum komutatif penjumlahan)',
      'Nilai dari 0! adalah 1',
      'Rumus akar persamaan kuadrat ax² + bx + c = 0',
      'Konjektur Goldbach'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W12 mencantumkan x + y = y + x pada bilangan real dan beberapa postulat geometri Euclid sebagai contoh Aksioma.',
      whyOthersWrong: [
        '0! = 1 adalah contoh Definisi (Slide 5).',
        'Rumus kuadrat adalah contoh Teorema (Slide 7).',
        'Konjektur Goldbach adalah contoh Konjektur (Slide 10).'
      ]
    }
  },
  {
    id: 'mod9_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa yang dimaksud dengan Definisi pada Slide 4 W12?',
    options: [
      'Pernyataan terkait konsep tertentu yang merupakan hasil kesepakatan bersama',
      'Dugaan terbuka dalam forum ilmiah yang menunggu bukti',
      'Pernyataan yang diturunkan langsung dari sebuah teorema',
      'Pernyataan majemuk yang selalu bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W12 mendefinisikan Definisi sebagai pernyataan terkait konsep tertentu yang merupakan hasil kesepakatan bersama.',
      whyOthersWrong: [
        'Dugaan terbuka adalah Konjektur.',
        'Akibat langsung dari teorema adalah Korolari.',
        'Pernyataan majemuk yang selalu benar adalah Tautologi.'
      ]
    }
  },
  {
    id: 'mod9_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kajian geometri dasar, tiga konsep apakah yang dicontohkan Slide 4 W12 sebagai konsep yang TIDAK diberi definisi (primitive/undefined terms)?',
    options: [
      'Titik, garis, dan bidang',
      'Segitiga, persegi, dan lingkaran',
      'Sudut siku-siku, hipotenusa, dan jari-jari',
      'Matriks nol, faktorial, dan bilangan prima'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W12 menulis: "Sebagai contoh, titik, garis, dan bidang tidak memiliki definisi dalam kajian geometri."',
      whyOthersWrong: [
        'Segitiga sama kaki dan bangun datar lainnya memiliki definisi formal.',
        'Sudut dan hipotenusa didefinisikan menggunakan titik dan garis.',
        'Ketiganya justru merupakan contoh Definisi pada Slide 5.'
      ]
    }
  },
  {
    id: 'mod9_q006',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Menurut Catatan Slide 4 W12, berapakah nilai dari `1 ÷ 0`?',
    options: [
      'Tidak didefinisikan (bukan 0 dan bukan ∞)',
      'Sama dengan ∞ (tak hingga)',
      'Sama dengan 0',
      'Sama dengan 1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Catatan Slide 4 W12 menegaskan: "Contoh lain yang sering menyesatkan adalah 1 ÷ 0. Nilainya tidak didefinisikan — bukan 0 dan bukan ∞."',
      whyOthersWrong: [
        'Secara tegas slide menyatakan bukan ∞.',
        'Secara tegas slide menyatakan bukan 0.',
        '0 × 1 = 0 ≠ 1.'
      ]
    }
  },
  {
    id: 'mod9_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah di bawah ini yang merupakan definisi tepat bilangan genap dan bilangan prima menurut Slide 5 W12?',
    options: [
      'Genap: sisa bagi n oleh 2 adalah 0; Prima: bilangan bulat p > 1 yang pembagi positifnya hanya 1 dan p itu sendiri',
      'Genap: habis dibagi 3; Prima: semua bilangan ganjil',
      'Genap: bilangan > 0; Prima: termasuk angka 1',
      'Genap: tidak bisa dibagi 2; Prima: punya 3 pembagi positif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W12 mendefinisikan genap melalui sisa hasil bagi oleh 2 sama dengan 0, dan prima adalah bulat p > 1 yang pembagi positifnya hanyalah 1 dan p.',
      whyOthersWrong: [
        '9 adalah ganjil namun bukan prima (habis dibagi 3).',
        'Definisi prima mensyaratkan p > 1, sehingga 1 bukan prima.',
        'Bilangan prima hanya memiliki 2 pembagi positif (1 dan dirinya sendiri).'
      ]
    }
  },
  {
    id: 'mod9_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa pengertian Teorema (Dalil) menurut Slide 6 W12?',
    options: [
      'Pernyataan yang kebenarannya dapat ditunjukkan melalui suatu pembuktian (umumnya terdiri dari hipotesis dan konklusi)',
      'Kesepakatan penamaan konsep yang tidak perlu dibuktikan',
      'Pernyataan yang pasti salah pada semua kasus',
      'Dugaan sementara dalam pemrograman yang belum tentu benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W12 menjelaskan teorema adalah pernyataan yang kebenarannya ditunjukkan lewat pembuktian, terdiri dari dugaan (hipotesis) dan kesimpulan (konklusi).',
      whyOthersWrong: [
        'Kesepakatan tanpa bukti adalah Definisi.',
        'Selalu salah adalah Kontradiksi.',
        'Dugaan sementara adalah Asumsi atau Konjektur.'
      ]
    }
  },
  {
    id: 'mod9_q009',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa pada Slide 6 W12 disebut "dalil L’Hospital" lebih lazim dipakai daripada "teorema L’Hospital"?',
    options: [
      'Karena teorema dan dalil adalah sinonim yang dapat saling ditukar, dan perbedaan pemakaiannya hanya kecenderungan kebiasaan bahasa, bukan kesalahan',
      'Karena dalil L’Hospital belum pernah dibuktikan',
      'Karena dalil adalah lawan kata dari teorema',
      'Karena dalil hanya berlaku untuk ilmu komputer'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W12 menyatakan teorema dan dalil adalah sinonim; beberapa kasus cenderung memakai istilah tertentu dan itu bukan kesalahan.',
      whyOthersWrong: [
        'Aturan L’Hospital sudah terbukti sah secara matematis.',
        'Keduanya sinonim, bukan lawan kata.',
        'Dalil L’Hospital adalah materi kalkulus.'
      ]
    }
  },
  {
    id: 'mod9_q010',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apakah fungsi utama dari Lema (Lemma) menurut Slide 8 W12?',
    options: [
      'Teorema sederhana/kecil yang dibuktikan secara individual untuk membantu membuktikan teorema lain yang lebih besar/kompleks',
      'Pernyataan yang dianggap benar tanpa bukti apa pun',
      'Pernyataan yang diturunkan sesudah teorema utama sebagai akibat langsung',
      'Dugaan yang belum pernah terbukti'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W12 menjelaskan lema adalah teorema sederhana yang digunakan untuk membuktikan teorema lain yang lebih besar.',
      whyOthersWrong: [
        'Pernyataan tanpa bukti adalah Aksioma.',
        'Akibat sesudah teorema adalah Korolari.',
        'Dugaan belum terbukti adalah Konjektur.'
      ]
    }
  },
  {
    id: 'mod9_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Menurut Lema Jabat Tangan (Handshaking Lemma) pada Slide 8 W12, berapakah jumlah derajat semua simpul pada sembarang graf?',
    options: [
      'Selalu genap, yaitu 2 kali jumlah sisi di dalam graf tersebut',
      'Selalu ganjil',
      'Sama dengan jumlah simpul dikurangi 1',
      'Sama dengan kuadrat jumlah sisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W12 menyatakan jumlah derajat semua simpul pada setiap graf adalah genap, yaitu 2 × jumlah sisi di dalam graf (karena tiap sisi menyumbang 1 derajat di kedua ujungnya).',
      whyOthersWrong: [
        'Karena merupakan kelipatan 2, jumlah derajat total tidak pernah ganjil.',
        'n − 1 adalah jumlah sisi pada pohon (tree), bukan total derajat sembarang graf.',
        'Bukan kuadrat jumlah sisi.'
      ]
    }
  },
  {
    id: 'mod9_q012',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa pengertian Korolari (Corollary) pada Slide 9 W12?',
    options: [
      'Teorema yang merupakan konsekuensi atau akibat langsung yang mengikuti dari teorema lain yang sudah ada',
      'Teorema pembantu sebelum membuktikan teorema utama',
      'Dugaan terbuka yang belum ada buktinya',
      'Asumsi awal dalam fungsi pemrograman'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W12 mendefinisikan korolari sebagai konsekuensi/akibat langsung dari teorema lain (contoh: ketiga sudut segitiga sama sisi sama besar sebagai akibat teorema segitiga sama kaki).',
      whyOthersWrong: [
        'Teorema pembantu sebelum teorema utama adalah Lema.',
        'Dugaan tanpa bukti adalah Konjektur.',
        'Asumsi pada kode adalah Asumsi.'
      ]
    }
  },
  {
    id: 'mod9_q013',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa yang terjadi secara otomatis apabila sebuah Konjektur (Conjecture) berhasil dibuktikan benar secara formal?',
    options: [
      'Konjektur tersebut berubah status menjadi Teorema',
      'Konjektur berubah menjadi Kontradiksi',
      'Konjektur berubah menjadi Konsep Tak Terdefinisi',
      'Konjektur dihapus dari matematika'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W12 menyatakan: "Jika terbukti benar, maka konjektur tersebut secara otomatis berubah menjadi teorema."',
      whyOthersWrong: [
        'Jika terbukti salah (lewat kontra-contoh), konjektur gugur; jika terbukti benar, menjadi teorema.',
        'Konsep tak terdefinisi seperti titik dan garis tidak dibuktikan.',
        'Justru menjadi teorema yang diakui.'
      ]
    }
  },
  {
    id: 'mod9_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apa bunyi Konjektur Goldbach pada Slide 10 W12 dan mengapa ia masih berstatus konjektur meski sudah diperiksa hingga 4 × 10¹⁸?',
    options: [
      'Setiap bilangan bulat genap > 2 dapat ditulis sebagai jumlah dua bilangan prima; masih konjektur karena belum ada bukti formal untuk seluruh bilangan genap',
      'Setiap bilangan ganjil adalah prima; masih konjektur karena angka 9 gagal',
      'Setiap bilangan genap adalah hasil kali dua prima; belum ada komputer yang mampu mengecek',
      'Setiap bilangan prima adalah genap; sudah terbukti salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W12 memaparkan Konjektur Goldbach (misal 4=2+2, 6=3+3, 8=3+5, 10=5+5=3+7) yang telah dicek s.d. 4 × 10¹⁸ tetapi belum memiliki bukti formal umum.',
      whyOthersWrong: [
        'Bukan tentang bilangan ganjil dan 9 bukan kontra-contoh Goldbach.',
        'Goldbach membahas penjumlahan dua prima, bukan perkalian.',
        'Satu-satunya prima genap adalah 2.'
      ]
    }
  },
  {
    id: 'mod9_q015',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Slide 11 W12, bagaimana cara menggunakan tabel kebenaran Tautologi untuk menguji validitas sebuah argumen?',
    options: [
      'Susun implikasi (premis → kesimpulan); argumen valid jika kolom terakhirnya bernilai benar semua (tautologi)',
      'Susun konjungsi (premis ∧ kesimpulan); argumen valid jika kolom terakhir salah semua',
      'Cukup cek baris terakhir saja',
      'Tautologi tidak bisa dipakai menguji argumen'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W12 menjelaskan argumen valid jika implikasi (premis → kesimpulan) merupakan tautologi (kolom terakhir bernilai B semua).',
      whyOthersWrong: [
        'Jika kolom terakhir salah semua berarti kontradiksi, bukan argumen valid.',
        'Semua baris tabel kebenaran harus diperiksa.',
        'Tautologi justru alat uji validitas formal.'
      ]
    }
  },
  {
    id: 'mod9_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Tautologi Slide 12 W12: `(p → ¬q) ↔ (q → ¬p)`. Mengapa kolom akhirnya selalu bernilai B pada keempat barisnya?',
    options: [
      'Karena kedua sisi (p → ¬q) dan (q → ¬p) merupakan kontraposisi satu sama lain sehingga nilainya identik di setiap baris (S, B, B, B)',
      'Karena p → ¬q selalu B di keempat baris',
      'Karena q → ¬p selalu S di keempat baris',
      'Karena biimplikasi selalu bernilai B untuk formula apa pun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada Slide 12 W12, untuk (BB, BS, SB, SS) kolom p → ¬q adalah (S, B, B, B) dan kolom q → ¬p juga (S, B, B, B). Karena selalu sama, biimplikasinya bernilai (B, B, B, B).',
      whyOthersWrong: [
        'Saat p=B, q=B: p → ¬q bernilai B → S = S.',
        'Saat p=S, q=S: q → ¬p bernilai S → B = B.',
        'Biimplikasi hanya B jika kedua sisinya bernilai sama.'
      ]
    }
  },
  {
    id: 'mod9_q017',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa sinonim dari kata kontradiksi yang tercantum di Slide 13 W12 (dalam konteks bahasa umum), dan apa artinya dalam logika matematika?',
    options: [
      'Sinonim umum: pertentangan, konflik, antitesis, inkonsistensi, paradoks; dalam logika: pernyataan majemuk yang selalu bernilai Salah',
      'Sinonim umum: kesepakatan; dalam logika: selalu bernilai Benar',
      'Sinonim umum: dugaan; dalam logika: belum terbukti',
      'Sinonim umum: konsekuensi; dalam logika: akibat teorema'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 13 W12 merangkum makna umum serta definisi logika matematika bahwa kontradiksi berlawanan dengan tautologi (selalu bernilai Salah).',
      whyOthersWrong: [
        'Kesepakatan merujuk pada Definisi; selalu Benar adalah Tautologi.',
        'Dugaan merujuk pada Konjektur/Asumsi.',
        'Konsekuensi merujuk pada Korolari.'
      ]
    }
  },
  {
    id: 'mod9_q018',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Slide 14 W12, apakah hasil negasi dari sebuah kontradiksi `¬(p ∧ ¬p)`?',
    options: [
      'Tautologi, yaitu p ∨ ¬p',
      'Kontradiksi lain',
      'Konjektur',
      'Tidak terdefinisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 14 W12 menulis: "Perhatikan: negasi dari kontradiksi adalah tautologi, yaitu ¬(p ∧ ¬p) ≡ p ∨ ¬p."',
      whyOthersWrong: [
        'Negasi dari nilai Salah semua menjadi Benar semua (tautologi).',
        'Konjektur tidak diturunkan dari negasi kontradiksi.',
        'Nilainya terdefinisi jelas sebagai Benar di semua baris.'
      ]
    }
  },
  {
    id: 'mod9_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Ekuivalensi Slide 16 W12, tabel kebenaran membandingkan `¬(p → q)` dan `p ∧ ¬q`. Pada baris manakah kedua kolom tersebut sama-sama bernilai B?',
    options: [
      'Baris kedua (saat p = B dan q = S)',
      'Baris pertama (saat p = B dan q = B)',
      'Baris ketiga (saat p = S dan q = B)',
      'Baris keempat (saat p = S dan q = S)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tabel Slide 16 W12 menunjukkan kolom ke-5 dan ke-6 bernilai (S, B, S, S) untuk (BB, BS, SB, SS). Jadi bernilai B hanya pada baris p = B, q = S.',
      whyOthersWrong: [
        'Saat p = B, q = B: p → q = B sehingga negasinya S.',
        'Saat p = S, q = B: p → q = B sehingga negasinya S.',
        'Saat p = S, q = S: p → q = B sehingga negasinya S.'
      ]
    }
  },
  {
    id: 'mod9_q020',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut Slide 17 W12, apakah arti Asumsi dalam KBBI dan logika model matematika, serta contohnya dalam pemrograman?',
    options: [
      'Dugaan sementara yang diterima sebagai dasar berpikir; dalam pemrograman fungsi a / b mengasumsikan b ≠ 0 dan harus ditangani bila dilanggar',
      'Kebenaran mutlak yang tidak pernah mungkin dilanggar saat program berjalan',
      'Perintah untuk membagi setiap bilangan dengan nol',
      'Sinonim dari korolari dalam teori graf'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 17 W12 mengutip definisi KBBI dan mencontohkan fungsi pembagian a / b yang mengasumsikan b ≠ 0 (harus ditangani misalnya dengan pesan kesalahan jika dilanggar).',
      whyOthersWrong: [
        'Slide 17 justru mengingatkan bahwa asumsi bisa tidak terpenuhi sehingga model perlu direvisi atau error ditangani.',
        'Pembagian dengan nol dilarang/tak terdefinisi.',
        'Korolari berbeda arti dengan asumsi.'
      ]
    }
  },
  {
    id: 'mod9_q021',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan contoh definisi pada Slide 5 W12: "Suatu bilangan bulat n membagi habis bilangan bulat m (n | m) jika terdapat bilangan bulat k sehingga m = kn." Berdasarkan definisi ini, apakah `3 | −12` dan `5 | 0` bernilai Benar?',
    options: [
      'Keduanya Benar (karena −12 = (−4)·3 dan 0 = 0·5, dengan k = −4 dan k = 0 ∈ ℤ)',
      'Hanya 3 | −12 yang Benar; 5 | 0 Salah',
      'Hanya 5 | 0 yang Benar; 3 | −12 Salah',
      'Keduanya Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena k boleh sembarang bilangan bulat (termasuk negatif dan nol), k = −4 membuktikan 3 | −12 dan k = 0 membuktikan 5 | 0.',
      whyOthersWrong: [
        '0 habis dibagi oleh 5 karena 0 = 0 · 5.',
        '−12 habis dibagi 3 karena −12 = (−4) · 3.',
        'Keduanya memenuhi definisi keterbagian m = kn.'
      ]
    }
  },
  {
    id: 'mod9_q022',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Menurut definisi `n | m` pada Slide 5 W12, apakah `0 | 5` (nol membagi habis 5) bernilai Benar?',
    options: [
      'Salah, karena tidak ada bilangan bulat k sehingga 5 = k · 0',
      'Benar, dengan k = 5',
      'Benar, dengan k = 0',
      'Benar karena 5 ÷ 0 = ∞'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk sembarang bilangan bulat k, k · 0 selalu bernilai 0 ≠ 5. Jadi 0 tidak membagi habis 5.',
      whyOthersWrong: [
        '5 · 0 = 0 ≠ 5.',
        '0 · 0 = 0 ≠ 5.',
        '5 ÷ 0 tidak terdefinisi, bukan ∞.'
      ]
    }
  },
  {
    id: 'mod9_q023',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Urutkan hierarki logis pembentukan pengetahuan matematika berikut dari titik awal paling dasar hingga akibat langsungnya:',
    options: [
      'Aksioma & Definisi → Lema → Teorema → Korolari',
      'Korolari → Teorema → Lema → Aksioma',
      'Konjektur → Aksioma → Korolari → Definisi',
      'Teorema → Definisi → Aksioma → Lema'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Aksioma & definisi menjadi titik awal; lema membantu membuktikan teorema; korolari diturunkan langsung dari teorema.',
      whyOthersWrong: [
        'Urutannya terbalik total.',
        'Konjektur adalah dugaan yang belum terbukti, bukan dasar aksioma.',
        'Aksioma lebih mendasar daripada teorema dan lema.'
      ]
    }
  },
  {
    id: 'mod9_q024',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa pada Slide 5 W12 dinyatakan "Nilai dari 0! adalah 1" sebagai sebuah Definisi, bukan Teorema?',
    options: [
      'Karena 0! = 1 merupakan kesepakatan matematis agar pola faktorial n! = n·(n−1)! tetap konsisten (1! = 1·0!)',
      'Karena faktorial nol belum pernah dibuktikan sehingga termasuk konjektur',
      'Karena 0 dikali 1 hasilnya 1',
      'Karena semua angka di bawah 1 faktorialnya 1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Definisi adalah hasil kesepakatan bersama untuk menjaga konsistensi konsep dan rumus (seperti rumus permutasi dan kombinasi).',
      whyOthersWrong: [
        '0! = 1 bukan dugaan terbuka (konjektur).',
        '0 × 1 = 0, bukan 1.',
        'Faktorial standar hanya didefinisikan untuk bilangan bulat non-negatif.'
      ]
    }
  },
  {
    id: 'mod9_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Identitas trigonometri `sin²x + cos²x = 1` dan rumus kuadrat `x = (−b ± √(b² − 4ac)) / 2a` termasuk ke dalam kategori...',
    options: [
      'Teorema / Dalil (Slide 7 W12)',
      'Konjektur (Slide 10 W12)',
      'Konsep Tak Terdefinisi (Slide 4 W12)',
      'Kontradiksi (Slide 13 W12)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W12 mencantumkan rumus akar kuadrat, Teorema Pythagoras, dan identitas sin²x + cos²x = 1 sebagai Contoh Teorema (rumus yang dapat dibuktikan).',
      whyOthersWrong: [
        'Keduanya sudah memiliki bukti formal sehingga bukan konjektur.',
        'Keduanya terdefinisi dan terbukti.',
        'Keduanya bernilai benar (identitas), bukan selalu salah.'
      ]
    }
  },
  {
    id: 'mod9_q026',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Contoh pada Slide 9 W12: Teorema menyatakan "Jika dua sisi segitiga sama panjang, maka sudut di hadapan keduanya sama besar." Mengapa pernyataan tentang segitiga sama sisi ("ketiga sudutnya sama besar") disebut Korolari?',
    options: [
      'Karena langsung mengikuti dari teorema tersebut: segitiga sama sisi memiliki tiga pasang sisi sama panjang, sehingga ketiga sudutnya otomatis sama besar',
      'Karena segitiga sama sisi belum bisa dibuktikan secara geometri',
      'Karena pernyataan itu lebih sulit dibuktikan daripada teoremanya',
      'Karena pernyataan itu merupakan aksioma baru'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Korolari adalah akibat langsung dan mudah dari teorema yang sudah terbukti.',
      whyOthersWrong: [
        'Justru langsung terbukti dari teorema segitiga sama kaki.',
        'Korolari umumnya jauh lebih singkat/mudah diturunkan daripada teorema asalnya.',
        'Bukan aksioma karena diturunkan dari teorema.'
      ]
    }
  },
  {
    id: 'mod9_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sebuah graf sederhana memiliki 5 simpul dan 6 sisi. Berdasarkan Lema Jabat Tangan (Slide 8 W12), berapakah jumlah derajat seluruh simpul graf tersebut?',
    options: [
      '12',
      '6',
      '10',
      '11'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Lema Jabat Tangan menyatakan jumlah derajat semua simpul = 2 × jumlah sisi = 2 × 6 = 12.',
      whyOthersWrong: [
        '6 adalah jumlah sisinya, bukan jumlah derajatnya.',
        '10 adalah 2 × jumlah simpul (keliru rumus).',
        'Jumlah derajat total tidak pernah ganjil.'
      ]
    }
  },
  {
    id: 'mod9_q028',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Menurut Lema Jabat Tangan, mungkinkah ada sebuah graf yang memiliki 5 simpul dengan derajat masing-masing 3, 3, 3, 2, 2?',
    options: [
      'Tidak mungkin, karena jumlah seluruh derajatnya 3+3+3+2+2 = 13 (ganjil), bertentangan dengan lema bahwa jumlah derajat harus genap',
      'Mungkin, dengan 6 sisi',
      'Mungkin, dengan 7 sisi',
      'Mungkin asalkan grafnya tidak berarah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jumlah derajat = 2 × jumlah sisi harus selalu genap. Total 13 adalah ganjil sehingga graf seperti itu mustahil dibuat.',
      whyOthersWrong: [
        '6 sisi membutuhkan total derajat 12.',
        '7 sisi membutuhkan total derajat 14.',
        'Lema Jabat Tangan berlaku pada graf tak berarah.'
      ]
    }
  },
  {
    id: 'mod9_q029',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut Slide 5 W12, apakah definisi "Matriks Nol"?',
    options: [
      'Matriks yang semua entrinya bernilai 0',
      'Matriks berukuran 0 × 0 tanpa elemen',
      'Matriks yang determinannya 1',
      'Matriks yang hanya diagonal utamanya 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W12 mendefinisikan: "Matriks nol adalah matriks yang semua entrinya bernilai 0."',
      whyOthersWrong: [
        'Matriks nol bisa berukuran m × n apa pun asalkan seluruh entrinya 0.',
        'Determinan matriks nol persegi adalah 0, bukan 1.',
        'Seluruh entrinya harus 0, bukan hanya diagonal.'
      ]
    }
  },
  {
    id: 'mod9_q030',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berdasarkan Konjektur Goldbach (Slide 10 W12), manakah penulisan angka genap 12 sebagai jumlah dua bilangan prima?',
    options: [
      '12 = 5 + 7',
      '12 = 1 + 11',
      '12 = 3 + 9',
      '12 = 2 + 10'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '5 dan 7 keduanya bilangan prima, dan 5 + 7 = 12.',
      whyOthersWrong: [
        '1 bukan bilangan prima.',
        '9 bukan bilangan prima (3 × 3).',
        '10 bukan bilangan prima (2 × 5).'
      ]
    }
  },
  {
    id: 'mod9_q031',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan bagian penyusun umum dari sebuah Teorema menurut Slide 6 W12?',
    options: [
      'Dugaan (hipotesis) dan kesimpulan (konklusi)',
      'Saksi dan kontra-contoh saja',
      'Variabel bebas tanpa kuantor',
      'Kalimat tanya dan kalimat perintah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W12 menyatakan: "Teorema umumnya terdiri dari dua bagian, yakni dugaan (hipotesis) dan kesimpulan (konklusi)."',
      whyOthersWrong: [
        'Saksi dan kontra-contoh adalah alat uji nilai kuantor.',
        'Teorema tidak memiliki variabel bebas yang menggantung.',
        'Teorema berbentuk kalimat deklaratif (umumnya implikasi).'
      ]
    }
  },
  {
    id: 'mod9_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam sebuah model prediksi cuaca berbasis matematika, seorang peneliti mengasumsikan tekanan udara konstan. Mengapa asumsi ini wajib diketahui oleh pengguna model (Slide 17 W12)?',
    options: [
      'Karena asumsi memengaruhi keakuratan prediksi; jika asumsi tidak terpenuhi di lapangan, model mungkin perlu direvisi atau diganti',
      'Karena asumsi membuat model tidak pernah salah',
      'Karena asumsi adalah aksioma mutlak alam semesta',
      'Karena asumsi otomatis menghapus kebutuhan data'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 17 W12 menegaskan pentingnya mengetahui asumsi dalam model matematika karena memengaruhi akurasi, dan jika dilanggar model harus direvisi atau diganti.',
      whyOthersWrong: [
        'Asumsi yang meleset justru menurunkan akurasi.',
        'Asumsi hanya dugaan sementara dalam konteks tertentu, bukan aksioma universal.',
        'Model tetap membutuhkan data.'
      ]
    }
  },
  {
    id: 'mod9_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada contoh Slide 3 W12, salah satu postulat/aksioma geometri menyatakan: "Jika diberikan dua titik yang berbeda, maka..."',
    options: [
      'Hanya ada satu garis lurus yang melalui dua titik tersebut',
      'Ada tak hingga garis lurus berbeda yang melalui kedua titik itu',
      'Tidak ada garis lurus yang dapat melalui keduanya',
      'Kedua titik selalu membentuk segitiga'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Postulat pertama Euclid di Slide 3 W12: hanya ada tepat satu garis lurus yang melalui dua titik berbeda.',
      whyOthersWrong: [
        'Dalam geometri Euclid garis lurusnya unik (tunggal).',
        'Garis lurus selalu dapat ditarik melalui dua titik berbeda.',
        'Segitiga membutuhkan minimal 3 titik tidak segaris.'
      ]
    }
  },
  {
    id: 'mod9_q034',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Masih dari contoh aksioma Slide 3 W12: apabila sebuah garis dan sebuah bidang memiliki dua atau lebih titik persekutuan, maka...',
    options: [
      'Garis itu seluruhnya terletak pada bidang tersebut',
      'Garis itu pasti tegak lurus terhadap bidang',
      'Bidang tersebut pasti terbelah dua bagian terpisah tanpa menyentuh garis',
      'Garis itu tidak berada pada bidang'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W12 menulis: "Apabila suatu garis dan suatu bidang memiliki dua atau lebih titik persekutuan, maka garis itu seluruhnya terletak pada bidang."',
      whyOthersWrong: [
        'Garis yang menembus tegak lurus hanya memotong di tepat 1 titik.',
        'Tidak bertentangan dengan bidang.',
        'Garis justru seluruhnya berada di dalam bidang.'
      ]
    }
  },
  {
    id: 'mod9_q035',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut Slide 5 W12, bagaimana definisi bilangan prima?',
    options: [
      'Bilangan bulat p > 1 yang pembagi positifnya hanyalah 1 dan p itu sendiri',
      'Semua bilangan bulat positif termasuk 1',
      'Bilangan bulat yang hanya habis dibagi 2',
      'Semua bilangan real yang tidak negatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W12 secara tepat mengecualikan angka 1 dengan syarat "bilangan bulat p > 1".',
      whyOthersWrong: [
        'Angka 1 bukan bilangan prima.',
        'Bilangan yang habis dibagi 2 adalah bilangan genap (hanya 2 yang prima).',
        'Bilangan prima adalah himpunan bagian bilangan bulat > 1, bukan seluruh bilangan real.'
      ]
    }
  },
  {
    id: 'mod9_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah pernyataan yang BENAR mengenai perbedaan Aksioma dan Asumsi?',
    options: [
      'Aksioma diterima sebagai kebenaran universal mutlak dalam suatu sistem formal, sedangkan asumsi adalah dugaan sementara yang masih membutuhkan pembuktian atau validasi kasus',
      'Aksioma harus dibuktikan, sedangkan asumsi tidak pernah boleh diuji',
      'Aksioma hanya ada di pemrograman, sedangkan asumsi hanya di geometri',
      'Keduanya selalu bernilai Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Membandingkan Slide 2 dan Slide 17 W12: aksioma dipandang kebenaran mutlak sistem, sedangkan asumsi adalah dugaan sementara yang membutuhkan pembuktian atau pengecekan syarat.',
      whyOthersWrong: [
        'Aksioma tidak dibuktikan.',
        'Justru contoh asumsi di Slide 17 ada di pemrograman (b ≠ 0) dan aksioma di geometri.',
        'Aksioma dipandang benar, bukan salah.'
      ]
    }
  },
  {
    id: 'mod9_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika seseorang mengajukan pernyataan: "Setiap bilangan genap ≥ 6 dapat ditulis sebagai penjumlahan dua bilangan prima ganjil." Namun suatu saat ditemukan angka genap yang gagal memenuhi syarat itu, maka pernyataan tersebut...',
    options: [
      'Terbukti Salah dan tidak bisa menjadi Teorema (gugur oleh kontra-contoh)',
      'Tetap otomatis menjadi Teorema',
      'Menjadi Aksioma baru',
      'Berubah menjadi Lema'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W12 menyatakan konjektur diajukan untuk dibuktikan benar atau salah; jika ditemukan kontra-contoh yang menyalahkannya, ia gugur dan tidak menjadi teorema.',
      whyOthersWrong: [
        'Teorema hanya untuk pernyataan yang terbukti benar.',
        'Pernyataan yang terbukti salah tidak bisa menjadi aksioma.',
        'Lema juga merupakan teorema yang benar.'
      ]
    }
  },
  {
    id: 'mod9_q038',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Perhatikan contoh lema pada Slide 8 W12: "Jika n adalah bilangan real positif, maka 1/n > 0." Mengapa pernyataan sederhana ini sering dijadikan lema?',
    options: [
      'Karena meskipun sederhana dan kurang menarik secara terpisah, ia sering dipakai sebagai batu loncatan membuktikan teorema pertidaksamaan atau kalkulus yang lebih kompleks',
      'Karena pernyataan ini tidak bisa dibuktikan',
      'Karena pernyataan ini bertentangan dengan aksioma',
      'Karena 1/n bisa bernilai negatif untuk n > 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W12 mencatat bahwa lema umumnya tidak terlalu menarik sendiri, tetapi penting karena dipakai membuktikan hal-hal yang lebih kompleks.',
      whyOthersWrong: [
        'Setiap lema tetap dibuktikan secara individual.',
        'Lema sejalan dan diturunkan dari aksioma.',
        'Jika n > 0 maka 1/n pasti positif.'
      ]
    }
  },
  {
    id: 'mod9_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Di Slide 12 W12, untuk membuktikan `(p → ¬q) ↔ (q → ¬p)` adalah tautologi, berapa kolom bantu dan baris yang dibuat pada tabel kebenaran?',
    options: [
      '4 baris (2² untuk p dan q), dengan kolom bantu ¬p, ¬q, (p → ¬q), dan (q → ¬p)',
      '8 baris',
      '2 baris',
      '16 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena hanya ada 2 variabel (p dan q), tabel Slide 12 W12 memiliki 4 baris dan 7 kolom termasuk kolom hasil akhir.',
      whyOthersWrong: [
        '8 baris untuk 3 variabel.',
        '2 baris untuk 1 variabel.',
        '16 baris untuk 4 variabel.'
      ]
    }
  },
  {
    id: 'mod9_q040',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa bunyi contoh definisi untuk operator konjungsi pada Slide 5 W12?',
    options: [
      'Pernyataan A DAN B (ditulis A ∧ B) benar jika dan hanya jika A benar dan B benar secara bersamaan',
      'A ∧ B benar jika salah satu saja benar',
      'A ∧ B hanya benar jika A dan B keduanya salah',
      'A ∧ B selalu benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W12 menuliskan definisi persis tersebut untuk A ∧ B.',
      whyOthersWrong: [
        'Itu definisi disjungsi (OR).',
        'Itu definisi NOR.',
        'Konjungsi bukan tautologi.'
      ]
    }
  },
  {
    id: 'mod9_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 15 W12, dua contoh ekuivalensi yang disebut paling sering dipakai adalah...',
    options: [
      'Kontraposisi (p → q ≡ ¬q → ¬p) dan De Morgan (¬(p ∧ q) ≡ ¬p ∨ ¬q)',
      'Konvers (p → q ≡ q → p) dan Invers',
      'Komutatif implikasi dan pembagian nol',
      'Kontradiksi dan Konjektur'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 15 W12 menuliskan dua contoh persis itu: Kontraposisi dan De Morgan.',
      whyOthersWrong: [
        'Konvers dan invers tidak ekuivalen dengan p → q.',
        'Implikasi tidak komutatif.',
        'Bukan hukum ekuivalensi.'
      ]
    }
  },
  {
    id: 'mod9_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam Teorema Pythagoras (`c² = a² + b²`, Slide 7 W12), apakah posisi/peran variabel `c`?',
    options: [
      'Sisi miring (hipotenusa) pada segitiga siku-siku',
      'Sisi terpendek pada segitiga sembarang',
      'Tinggi segitiga sama sisi',
      'Besar sudut siku-siku (90°)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W12 menekankan: "c² = a² + b² dengan c sisi miring (hipotenusa) pada segitiga siku-siku."',
      whyOthersWrong: [
        'Hipotenusa adalah sisi terpanjang di hadapan sudut 90°, bukan terpendek.',
        'Rumus tidak berlaku langsung seperti itu untuk tinggi sembarang.',
        'c adalah panjang sisi, bukan besar sudut.'
      ]
    }
  },
  {
    id: 'mod9_q043',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah di antara pernyataan berikut yang membedakan pembuktian Teorema dengan verifikasi kasus Konjektur secara komputasional?',
    options: [
      'Pembuktian teorema berlaku umum untuk tak terhingga kasus sekaligus melalui deduksi logis, sedangkan verifikasi komputer (misal s.d. 4 × 10¹⁸) hanya membuktikan kebenaran pada kasus terbatas',
      'Verifikasi komputer lebih kuat daripada bukti matematis umum',
      'Teorema hanya dicek untuk 10 angka pertama saja',
      'Konjektur tidak bisa diuji memakai komputer'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Seperti pada Konjektur Goldbach di Slide 10 W12, meskipun sudah dicek komputer hingga 4 × 10¹⁸, itu belum menjadi bukti formal untuk setiap bilangan bulat genap tak berhingga.',
      whyOthersWrong: [
        'Uji hingga tidak dapat mencakup semesta tak berhingga.',
        'Teorema memerlukan bukti deduktif umum.',
        'Komputer dapat memeriksa kasus hingga dalam skala besar (dan mencari kontra-contoh).'
      ]
    }
  },
  {
    id: 'mod9_q044',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sebuah fungsi `bagi(a, b)` ditulis dengan pengecekan `if (b === 0) throw new Error("Pembagi nol");`. Tindakan ini sesuai dengan konsep pada Slide 17 W12, yaitu...',
    options: [
      'Menangani pelanggaran asumsi (b ≠ 0) secara eksplisit dengan pesan kesalahan',
      'Membuktikan Konjektur Goldbach',
      'Mengubah fungsi menjadi tautologi',
      'Menerapkan Lema Jabat Tangan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 17 W12 mencontohkan fungsi pembagian a / b mengasumsikan b ≠ 0; jika tidak dipenuhi, program harus menanganinya (misalnya dengan pesan kesalahan).',
      whyOthersWrong: [
        'Tidak berkaitan dengan Goldbach.',
        'Tidak berkaitan dengan tautologi.',
        'Tidak berkaitan dengan teori graf.'
      ]
    }
  },
  {
    id: 'mod9_q045',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika dalam definisi segitiga sama kaki (Slide 5 W12) disebutkan "dua sisinya sama panjang", bagaimanakah hubungan dengan segitiga sama sisi yang ketiga sisinya sama panjang?',
    options: [
      'Segitiga sama sisi memenuhi syarat "minimal dua sisinya sama panjang", sehingga hasil teorema segitiga sama kaki juga berlaku untuknya (menjadi korolari)',
      'Segitiga sama sisi tidak bisa memakai teorema segitiga sama kaki',
      'Segitiga sama sisi melanggar definisi segitiga',
      'Ketiga sudut segitiga sama sisi berbeda besar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Inilah mengapa Slide 9 W12 menurunkan sifat ketiga sudut segitiga sama sisi sama besar sebagai Korolari langsung dari teorema segitiga sama kaki.',
      whyOthersWrong: [
        'Justru korolarinya diturunkan langsung dari sana.',
        'Segitiga sama sisi adalah kasus khusus segitiga sama kaki.',
        'Ketiga sudutnya sama besar (60°).'
      ]
    }
  },
  {
    id: 'mod9_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada contoh aksioma ke-5 Slide 3 W12: apabila sebuah garis memotong dua garis sejajar, maka besar sudut-sudut yang bersesuaian (berkorespondensi) adalah...',
    options: [
      'Sama besar',
      'Berjumlah 90°',
      'Selalu berbeda dua kali lipat',
      'Tidak dapat dibandingkan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W12 menulis: "Besar sudut yang bersesuaian (berkorespondensi) yang dibentuk oleh perpotongan sebuah garis dengan dua garis sejajar adalah sama."',
      whyOthersWrong: [
        'Sudut bersesuaian sama besar, tidak harus 45° + 45°.',
        'Bukan dua kali lipat.',
        'Dapat dibandingkan dan bernilai sama.'
      ]
    }
  },
  {
    id: 'mod9_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam pembuktian sebuah teorema yang rumit, seringkali dibutuhkan beberapa lema sekaligus. Bagaimana status pembuktian tiap lema tersebut menurut Slide 8 W12?',
    options: [
      'Setiap lema dibuktikan secara individual (sendiri-sendiri) terlebih dahulu',
      'Lema tidak pernah dibuktikan karena dianggap aksioma',
      'Lema baru dibuktikan setelah teoremanya selesai tanpa lema',
      'Lema cukup diuji untuk 2 contoh angka'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W12 menjelaskan: "Setiap lema dibuktikan secara individual (sendiri-sendiri), tetapi pembuktian teorema terkadang memerlukan beberapa lema sekaligus."',
      whyOthersWrong: [
        'Lema adalah teorema kecil, jadi tetap wajib dibuktikan.',
        'Lema dibuktikan sebelum atau sebagai komponen pembuktian teorema utama.',
        'Uji 2 contoh angka tidak membuktikan kebenaran umum.'
      ]
    }
  },
  {
    id: 'mod9_q048',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan contoh Lema sederhana yang tercantum di Slide 8 W12?',
    options: [
      'Jika n adalah bilangan bulat positif, maka n − 1 ≥ 0',
      'x + y = y + x untuk semua real',
      'Titik dan garis tidak didefinisikan',
      'Semua bilangan genap > 2 adalah jumlah dua prima'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W12 mencantumkan tiga contoh Lema: (1) jika n bulat positif maka n − 1 ≥ 0, (2) jika n real positif maka 1/n > 0, dan (3) Handshaking Lemma.',
      whyOthersWrong: [
        'Ini dicontohkan sebagai Aksioma (Slide 3).',
        'Ini dicontohkan sebagai konsep tanpa Definisi (Slide 4).',
        'Ini adalah Konjektur Goldbach (Slide 10).'
      ]
    }
  },
  {
    id: 'mod9_q049',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pernyataan `P ≡ Q` dibuktikan pada Slide 15 W12 menggunakan tabel kebenaran. Cara lain menyatakan bahwa P dan Q ekuivalen menggunakan satu formula tunggal adalah...',
    options: [
      'Menunjukkan bahwa P ↔ Q merupakan sebuah tautologi',
      'Menunjukkan bahwa P ∧ Q merupakan kontradiksi',
      'Menunjukkan bahwa P → Q bernilai salah semua',
      'Menunjukkan bahwa P ∨ Q bernilai benar semua'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 15 W12 menulis: "Dengan kata lain, P ≡ Q jika P ↔ Q merupakan tautologi."',
      whyOthersWrong: [
        'Jika P ∧ Q kontradiksi, tidak berarti P ≡ Q (bisa jadi P = ¬Q).',
        'P → Q salah semua mustahil terjadi pada P dan Q yang sama.',
        'P ∨ Q benar semua bisa terjadi pada P = p dan Q = ¬p yang jelas tidak ekuivalen.'
      ]
    }
  },
  {
    id: 'mod9_q050',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa istilah seperti Tautologi, Kontradiksi, Ekuivalensi, Aksioma, hingga Asumsi menjadi penting dipelajari mahasiswa informatika?',
    options: [
      'Karena menjadi bahasa formal untuk menyusun spesifikasi yang presisi, membuktikan kebenaran algoritma, dan menjaga asumsi program agar tidak error',
      'Karena hanya digunakan untuk menggambar desain logo aplikasi',
      'Karena komputer tidak mampu membaca ekspresi boolean',
      'Agar program tidak perlu menggunakan struktur kondisi sama sekali'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Keseluruhan materi W12 memadukan bahasa pembuktian formal (aksioma, definisi, teorema, lema, korolari, konjektur) dengan fondasi logika proposisional dan penanganan asumsi program.',
      whyOthersWrong: [
        'Tidak berkaitan dengan menggambar logo.',
        'Komputer justru bekerja penuh di atas ekspresi boolean (0/1).',
        'Struktur kondisi tetap inti alur kontrol program.'
      ]
    }
  }
];
