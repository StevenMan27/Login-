const MOD = 'Inferensi Logika & Varian Proposisi Bersyarat';

export const questionsMod5 = [
  {
    id: 'mod5_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam sebuah argumen logika p₁, p₂, ..., pₙ ∴ q, apakah nama dari kalimat-kalimat p₁ s.d. pₙ dan kalimat terakhir q?',
    options: [
      'p₁...pₙ disebut Hipotesa/Premis, dan q disebut Kesimpulan (Konklusi)',
      'p₁...pₙ disebut Kesimpulan, dan q disebut Hipotesa',
      'Semuanya disebut Tautologi',
      'p₁...pₙ disebut Variabel Bebas, dan q disebut Kuantor'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 2–3 W5 mendefinisikan semua kalimat sebelum kesimpulan sebagai Hipotesa/Premis dan kalimat terakhir (setelah ∴) sebagai Kesimpulan.',
      whyOthersWrong: [
        'Posisinya terbalik.',
        'Premis tidak harus berupa tautologi.',
        'Argumen proposisional menggunakan premis dan kesimpulan, bukan kuantor.'
      ]
    }
  },
  {
    id: 'mod5_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa arti dari simbol ∴ dalam penulisan argumen logika?',
    options: [
      'Dibaca "Jadi" atau "Oleh karena itu", menandai kesimpulan',
      'Dibaca "Jika dan hanya jika"',
      'Dibaca "Untuk setiap"',
      'Dibaca "Tidak ekuivalen"'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W5 menuliskan: "Tanda ∴ q dibaca Jadi q".',
      whyOthersWrong: [
        '"Jika dan hanya jika" dilambangkan ↔.',
        '"Untuk setiap" dilambangkan ∀.',
        '"Tidak ekuivalen" dilambangkan ≢.'
      ]
    }
  },
  {
    id: 'mod5_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apakah yang dimaksud dengan "Baris Kritis" saat menguji validitas argumen memakai tabel kebenaran?',
    options: [
      'Baris di mana seluruh hipotesa/premis bernilai True (Benar) secara bersamaan',
      'Baris di mana kesimpulan bernilai False',
      'Baris paling bawah tabel di mana seluruh variabel False',
      'Baris pertama pada tabel kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W5 menjelaskan baris kritis adalah baris di mana semua hipotesa bernilai benar (True).',
      whyOthersWrong: [
        'Baris dengan kesimpulan False baru menjadi bukti invalid JIKA ia juga merupakan baris kritis (semua premis True).',
        'Baris paling bawah tidak selalu memiliki semua premis True.',
        'Baris pertama bukan satu-satunya baris yang dicek.'
      ]
    }
  },
  {
    id: 'mod5_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan suatu argumen dinyatakan INVALID (tidak sah) berdasarkan tabel kebenaran?',
    options: [
      'Jika terdapat minimal satu baris kritis (semua premis True) di mana nilai Kesimpulannya False',
      'Jika ada baris di luar baris kritis di mana Kesimpulan False',
      'Jika salah satu premis bernilai False pada baris terakhir',
      'Jika argumen memiliki lebih dari dua premis'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4–5 W5 menyatakan argumen invalid jika pada baris kritis (semua hipotesa benar) ada nilai kesimpulan yang salah (False).',
      whyOthersWrong: [
        'Baris di mana ada premis yang False bukan baris kritis sehingga diabaikan.',
        'Premis False pada baris non-kritis wajar dan tidak membuat argumen invalid.',
        'Jumlah premis tidak menentukan validitas.'
      ]
    }
  },
  {
    id: 'mod5_q005',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan Contoh Argumen Valid di Slide 6 W5: Premis `p ∨ (q ∨ r)` dan `~r`, Kesimpulan `∴ p ∨ q`. Pada tabel 8 baris, baris mana sajakah yang menjadi Baris Kritis?',
    options: [
      'Baris 2 (TTF), Baris 4 (TFF), dan Baris 6 (FTF)',
      'Hanya Baris 1 (TTT)',
      'Baris 2, 4, 6, dan 8 (FFF)',
      'Baris 7 (FFT) dan Baris 8 (FFF)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Agar ~r = True, harus r = False (baris 2, 4, 6, 8). Namun pada baris 8 (FFF), premis pertama p ∨ (q ∨ r) bernilai False. Jadi baris kritisnya hanyalah baris 2, 4, dan 6 — dan pada ketiganya p ∨ q bernilai True!',
      whyOthersWrong: [
        'Pada baris 1 (TTT), ~r bernilai False sehingga bukan baris kritis.',
        'Pada baris 8 (FFF), p ∨ (q ∨ r) bernilai False.',
        'Pada baris 7, ~r = F dan pada baris 8, premis pertama F.'
      ]
    }
  },
  {
    id: 'mod5_q006',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Argumen Invalid di Slide 7 W5: Premis `p → q` dan `q → p`, Kesimpulan `∴ p ∨ q`. Baris manakah yang membuktikan argumen ini INVALID?',
    options: [
      'Baris 4 (p = F, q = F)',
      'Baris 1 (p = T, q = T)',
      'Baris 2 (p = T, q = F)',
      'Baris 3 (p = F, q = T)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada baris 4 (F, F), kedua premis p → q (F → F = T) dan q → p (F → F = T) bernilai True (baris kritis), tetapi kesimpulan p ∨ q = F.',
      whyOthersWrong: [
        'Pada baris 1 (T, T), kedua premis T dan kesimpulan p ∨ q juga T.',
        'Pada baris 2 (T, F), premis p → q bernilai F (bukan baris kritis).',
        'Pada baris 3 (F, T), premis q → p bernilai F (bukan baris kritis).'
      ]
    }
  },
  {
    id: 'mod5_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah bentuk argumen yang benar untuk aturan Modus Ponens?',
    options: [
      'p → q,  p  ∴  q',
      'p → q,  q  ∴  p',
      'p → q,  ~p  ∴  ~q',
      'p → q,  ~q  ∴  ~p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W5 mendefinisikan Modus Ponens sebagai: dari p → q dan p, dapat ditarik kesimpulan ∴ q.',
      whyOthersWrong: [
        'p → q, q ∴ p adalah kesesatan penegasan konsekuen (invalid).',
        'p → q, ~p ∴ ~q adalah kesesatan penyangkalan anteseden (invalid).',
        'p → q, ~q ∴ ~p adalah Modus Tollens.'
      ]
    }
  },
  {
    id: 'mod5_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Aturan inferensi `p → q` dan `~q`, maka `∴ ~p` dikenal dengan nama...',
    options: [
      'Modus Tollens (Modus Tollen)',
      'Modus Ponens',
      'Silogisme Disjungtif',
      'Penambahan Disjungtif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W5 mencantumkan p → q, ~q ∴ ~p sebagai aturan no. 2: Modus Tollen(s).',
      whyOthersWrong: [
        'Modus Ponens memakai premis kedua p dan menyimpulkan q.',
        'Silogisme Disjungtif memakai p ∨ q dan ~p.',
        'Penambahan Disjungtif menyimpulkan p ∨ q dari p.'
      ]
    }
  },
  {
    id: 'mod5_q009',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika diketahui p benar, lalu kita menyimpulkan `∴ p ∨ q`, aturan inferensi apakah yang digunakan?',
    options: [
      'Penambahan Disjungtif (Addition)',
      'Penyederhanaan Konjungtif (Simplification)',
      'Silogisme Disjungtif',
      'Konjungsi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W5 menyebut p ∴ p ∨ q sebagai Penambahan Disjungtif (aturan no. 3).',
      whyOthersWrong: [
        'Penyederhanaan Konjungtif justru dari p ∧ q menyimpulkan p atau q.',
        'Silogisme Disjungtif menyingkirkan salah satu cabang disjungsi dengan negasi.',
        'Konjungsi menggabungkan premis p dan q menjadi p ∧ q.'
      ]
    }
  },
  {
    id: 'mod5_q010',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dari premis `p ∧ q` kita menyimpulkan `∴ p`. Aturan apakah ini menurut Slide 9 W5?',
    options: [
      'Penyederhanaan Konjungtif',
      'Penambahan Disjungtif',
      'Dilema',
      'Silogisme Hipotesis'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Aturan no. 4 di Slide 9 W5 adalah Penyederhanaan Konjungtif: p ∧ q ∴ p (atau ∴ q).',
      whyOthersWrong: [
        'Penambahan Disjungtif menghasilkan p ∨ q.',
        'Dilema memakai p ∨ q, p → r, dan q → r.',
        'Silogisme Hipotesis merangkai dua implikasi.'
      ]
    }
  },
  {
    id: 'mod5_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan Contoh Soal Slide 11 W5: "Jika Toni juara satu, maka mendapatkan hadiah. Toni mendapatkan hadiah. ∴ Toni juara satu." Mengapa argumen ini INVALID?',
    options: [
      'Karena berbentuk p → q, q ∴ p yang bukan Modus Ponens maupun Modus Tollens',
      'Karena Toni tidak mungkin juara satu',
      'Karena premis kedua harus berbentuk negasi',
      'Karena kata "hadiah" ambigu'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 menegaskan argumen ini invalid karena bentuknya p → q, q ∴ p (tidak ada di tabel inferensi valid; Toni bisa mendapat hadiah bukan karena juara satu).',
      whyOthersWrong: [
        'Logika menilai struktur bentuk argumen, bukan kemungkinan pribadi Toni.',
        'Modus Ponens tidak memakai negasi dan tetap valid.',
        'Kata "hadiah" berfungsi sebagai proposisi q yang jelas.'
      ]
    }
  },
  {
    id: 'mod5_q012',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Contoh Soal Slide 12 W5: "Pak Surya membaca Kompas atau Jawa Pos. Pak Surya tidak membaca Kompas. ∴ Pak Surya membaca Jawa Pos." Aturan apa yang membuktikan ini VALID?',
    options: [
      'Silogisme Disjungtif',
      'Silogisme Hipotesis',
      'Modus Ponens',
      'Dilema'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pola p ∨ q, ~p ∴ q adalah aturan no. 5: Silogisme Disjungtif.',
      whyOthersWrong: [
        'Silogisme Hipotesis berbentuk p → q, q → r ∴ p → r.',
        'Modus Ponens berbentuk p → q, p ∴ q.',
        'Dilema memerlukan tiga premis (p ∨ q, p → r, q → r).'
      ]
    }
  },
  {
    id: 'mod5_q013',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Slide 13 W5: "Jika Lina pergi bermain, maka tidak mengerjakan PR. Jika Lina tidak mengerjakan PR, maka dimarahi Bu Guru. ∴ Jika Lina pergi bermain, maka dimarahi Bu Guru." Aturan inferensi apakah ini?',
    options: [
      'Silogisme Hipotesis',
      'Silogisme Disjungtif',
      'Modus Tollens',
      'Konjungsi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Bentuk p → q, q → r ∴ p → r adalah aturan no. 6: Silogisme Hipotesis.',
      whyOthersWrong: [
        'Silogisme Disjungtif melibatkan operator ∨.',
        'Modus Tollens menyimpulkan ~p dari ~q.',
        'Konjungsi menggabungkan dua premis dengan ∧.'
      ]
    }
  },
  {
    id: 'mod5_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah bentuk baku dari aturan Dilema (aturan no. 7 di Slide 10 W5)?',
    options: [
      'p ∨ q,  p → r,  q → r  ∴  r',
      'p ∧ q,  p → r  ∴  r',
      'p → q,  r → q  ∴  p ∧ r',
      'p ∨ q  ∴  p ∧ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W5 menuliskan aturan Dilema: dari p ∨ q, p → r, dan q → r, dapat disimpulkan ∴ r.',
      whyOthersWrong: [
        'Tidak mencakup kondisi q → r maupun disjungsi p ∨ q.',
        'Jika p → q dan r → q, tidak bisa menyimpulkan p ∧ r.',
        'Dari p ∨ q saja tidak bisa menyimpulkan p ∧ q.'
      ]
    }
  },
  {
    id: 'mod5_q015',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dari premis `p` dan `q`, aturan no. 8 (Konjungsi) memperbolehkan kita menarik kesimpulan...',
    options: [
      '∴ p ∧ q',
      '∴ p → q',
      '∴ ¬p ∨ ¬q',
      '∴ q → p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W5 mencatat aturan Konjungsi: jika p benar dan q benar secara terpisah, maka ∴ p ∧ q benar.',
      whyOthersWrong: [
        'Konjungsi menggabungkan kedua premis dengan ∧, bukan →.',
        '¬p ∨ ¬q justru bernilai False saat p dan q keduanya True.',
        'Bukan aturan konjungsi.'
      ]
    }
  },
  {
    id: 'mod5_q016',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dari implikasi asal `p → q`, apakah rumus dari Konvers, Invers, dan Kontraposisi berturut-turut?',
    options: [
      'Konvers: q → p | Invers: ~p → ~q | Kontraposisi: ~q → ~p',
      'Konvers: ~p → ~q | Invers: q → p | Kontraposisi: ~q → ~p',
      'Konvers: ~q → ~p | Invers: ~p → ~q | Kontraposisi: q → p',
      'Konvers: q → p | Invers: ~q → ~p | Kontraposisi: ~p → ~q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Sesuai materi 1.8 di Slide 14 W5: Konvers (kebalikan) = q → p, Invers = ~p → ~q, dan Kontraposisi = ~q → ~p.',
      whyOthersWrong: [
        'Menukar Konvers dan Invers.',
        'Menukar Konvers dan Kontraposisi.',
        'Menukar Invers dan Kontraposisi.'
      ]
    }
  },
  {
    id: 'mod5_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Varian proposisi bersyarat manakah yang SELALU ekuivalen secara logika dengan implikasi asal `p → q`?',
    options: [
      'Kontraposisi (~q → ~p)',
      'Konvers (q → p)',
      'Invers (~p → ~q)',
      'Negasi implikasi (p ∧ ~q)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tabel kebenaran menunjukkan kolom p → q dan ~q → ~p identik (T, F, T, T).',
      whyOthersWrong: [
        'Konvers bernilai (T, T, F, T) — berbeda pada baris TF dan FT.',
        'Invers bernilai (T, T, F, T) — ekuivalen dengan konvers, bukan implikasi asal.',
        'Negasi implikasi berlawanan nilai dengan implikasi asal.'
      ]
    }
  },
  {
    id: 'mod5_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Antara Konvers (`q → p`) dan Invers (`~p → ~q`), bagaimanakah hubungan logikanya?',
    options: [
      'Keduanya saling ekuivalen satu sama lain (q → p ≡ ~p → ~q)',
      'Keduanya selalu berlawanan nilai (kontradiksi)',
      'Konvers ekuivalen dengan p → q, sedangkan Invers tidak',
      'Keduanya tidak memiliki tabel kebenaran yang sama'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Perhatikan bahwa ~p → ~q adalah kontraposisi dari q → p! Oleh karena itu, Konvers dan Invers selalu memiliki tabel kebenaran yang identik (T, T, F, T).',
      whyOthersWrong: [
        'Keduanya identik di semua 4 baris, bukan berlawanan.',
        'Baik konvers maupun invers sama-sama tidak ekuivalen dengan p → q.',
        'Tabel kebenaran keduanya sama persis.'
      ]
    }
  },
  {
    id: 'mod5_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berdasarkan Contoh 1.19 pada W5 Slide 15: "Jika Amir mempunyai mobil, maka ia orang kaya." Manakah KONVERS dari pernyataan tersebut?',
    options: [
      'Jika Amir orang kaya, maka ia mempunyai mobil.',
      'Jika Amir tidak mempunyai mobil, maka ia bukan orang kaya.',
      'Jika Amir bukan orang kaya, maka ia tidak mempunyai mobil.',
      'Amir mempunyai mobil dan ia bukan orang kaya.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Konvers (q → p) membalik posisi anteseden dan konsekuen: "Jika Amir orang kaya, maka ia mempunyai mobil."',
      whyOthersWrong: [
        'Ini adalah bentuk Invers (~p → ~q).',
        'Ini adalah bentuk Kontraposisi (~q → ~p).',
        'Ini adalah bentuk negasi implikasi (p ∧ ~q).'
      ]
    }
  },
  {
    id: 'mod5_q020',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dari Contoh 1.19: "Jika Amir mempunyai mobil, maka ia orang kaya." Manakah KONTRAPOSISI-nya?',
    options: [
      'Jika Amir bukan orang kaya, maka ia tidak mempunyai mobil.',
      'Jika Amir orang kaya, maka ia mempunyai mobil.',
      'Jika Amir tidak mempunyai mobil, maka ia bukan orang kaya.',
      'Amir tidak mempunyai mobil atau ia orang kaya.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kontraposisi (~q → ~p) menegasi dan membalik kedua bagian: "Jika Amir bukan orang kaya, maka ia tidak mempunyai mobil."',
      whyOthersWrong: [
        'Ini adalah Konvers.',
        'Ini adalah Invers.',
        'Ini adalah bentuk disjungsi (~p ∨ q), bukan kalimat kontraposisi.'
      ]
    }
  },
  {
    id: 'mod5_q021',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Tentukan kontraposisi dari Latihan Slide 16(b) W5: "Jika 6 lebih besar dari 0 maka 6 bukan bilangan negatif."',
    options: [
      'Jika 6 bilangan negatif, maka 6 tidak lebih besar dari 0.',
      'Jika 6 bukan bilangan negatif, maka 6 lebih besar dari 0.',
      'Jika 6 tidak lebih besar dari 0, maka 6 bilangan negatif.',
      '6 lebih besar dari 0 dan 6 bilangan negatif.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari "6 bukan bilangan negatif" adalah "6 bilangan negatif"; negasi dari "6 lebih besar dari 0" adalah "6 tidak lebih besar dari 0".',
      whyOthersWrong: [
        'Ini adalah Konvers (q → p).',
        'Ini adalah Invers (~p → ~q).',
        'Ini adalah negasi implikasi.'
      ]
    }
  },
  {
    id: 'mod5_q022',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Tentukan kontraposisi dari Latihan Slide 16(c) W5: "Iwan lulus ujian hanya jika ia belajar."',
    options: [
      'Jika Iwan tidak belajar, maka ia tidak lulus ujian.',
      'Jika Iwan belajar, maka ia lulus ujian.',
      'Jika Iwan tidak lulus ujian, maka ia tidak belajar.',
      'Jika Iwan lulus ujian, maka ia tidak belajar.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pernyataan "p hanya jika q" ekuivalen dengan "Jika p, maka q" ("Jika Iwan lulus ujian, maka ia belajar"). Kontraposisinya (~q → ~p) adalah "Jika Iwan tidak belajar, maka ia tidak lulus ujian."',
      whyOthersWrong: [
        'Ini adalah Konvers ("Jika ia belajar, maka lulus") — sering menjebak!',
        'Ini adalah Invers ("Jika tidak lulus, maka tidak belajar").',
        'Kalimat ini malah bertentangan dengan makna asalnya.'
      ]
    }
  },
  {
    id: 'mod5_q023',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Tentukan kontraposisi dari Latihan Slide 16(d) W5: "Hanya jika ia tidak terlambat maka ia akan mendapat pekerjaan itu."',
    options: [
      'Jika ia terlambat, maka ia tidak akan mendapat pekerjaan itu.',
      'Jika ia tidak mendapat pekerjaan itu, maka ia terlambat.',
      'Jika ia tidak terlambat, maka ia mendapat pekerjaan itu.',
      'Jika ia mendapat pekerjaan itu, maka ia terlambat.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Hanya jika A maka B" sama dengan "B hanya jika A", artinya B → A ("Jika ia mendapat pekerjaan itu, maka ia tidak terlambat"). Kontraposisinya (~A → ~B): "Jika ia terlambat, maka ia tidak akan mendapat pekerjaan itu."',
      whyOthersWrong: [
        'Ini adalah Invers dari B → A ("Jika tidak mendapat pekerjaan, maka terlambat").',
        'Ini adalah Konvers dari B → A ("Jika tidak terlambat, maka mendapat pekerjaan").',
        'Kalimat ini kontradiktif dengan pernyataan asal.'
      ]
    }
  },
  {
    id: 'mod5_q024',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Tentukan kontraposisi dari Latihan Slide 16(e) W5: "Perlu ada angin agar layang-layang bisa terbang."',
    options: [
      'Jika tidak ada angin, maka layang-layang tidak bisa terbang.',
      'Jika ada angin, maka layang-layang pasti terbang.',
      'Jika layang-layang tidak bisa terbang, maka tidak ada angin.',
      'Jika layang-layang bisa terbang, maka tidak ada angin.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Perlu q agar p" berarti q adalah syarat perlu untuk p, yaitu p → q ("Jika layang-layang terbang, maka ada angin"). Kontraposisinya (~q → ~p): "Jika tidak ada angin, maka layang-layang tidak bisa terbang."',
      whyOthersWrong: [
        'Syarat perlu bukan syarat cukup; adanya angin belum menjamin layangan otomatis terbang.',
        'Ini adalah Invers dari p → q.',
        'Bertentangan dengan implikasi asalnya.'
      ]
    }
  },
  {
    id: 'mod5_q025',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Tentukan kontraposisi dari Latihan Slide 16(f) W5: "Cukup hari hujan agar hari ini dingin."',
    options: [
      'Jika hari ini tidak dingin, maka hari tidak hujan.',
      'Jika hari tidak hujan, maka hari ini tidak dingin.',
      'Jika hari ini dingin, maka hari hujan.',
      'Hari hujan dan hari ini tidak dingin.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Cukup p agar q" berarti p adalah syarat cukup untuk q, yaitu p → q ("Jika hari hujan, maka hari ini dingin"). Kontraposisinya (~q → ~p): "Jika hari ini tidak dingin, maka hari tidak hujan."',
      whyOthersWrong: [
        'Ini adalah Invers ("Jika hari tidak hujan, maka tidak dingin").',
        'Ini adalah Konvers ("Jika hari ini dingin, maka hari hujan").',
        'Ini adalah negasi implikasi.'
      ]
    }
  },
  {
    id: 'mod5_q026',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Periksa kesahihan argumen dari latihan Slide 16 W5 no. 21(a): "Jika hari panas, Anton mimisan. Hari tidak panas. Oleh karena itu, Anton tidak mimisan."',
    options: [
      'Invalid (kesesatan menyangkal anteseden: p → q, ~p ∴ ~q)',
      'Valid (Modus Tollens)',
      'Valid (Modus Ponens)',
      'Valid (Silogisme Disjungtif)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Bentuk argumen ini adalah p → q dan ~p ∴ ~q. Saat p = F (tidak panas) dan q = T (Anton tetap mimisan karena sebab lain), kedua premis benar tetapi kesimpulan salah.',
      whyOthersWrong: [
        'Modus Tollens membutuhkan ~q (Anton tidak mimisan), bukan ~p.',
        'Modus Ponens membutuhkan p (hari panas).',
        'Silogisme Disjungtif menggunakan operator ∨.'
      ]
    }
  },
  {
    id: 'mod5_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Periksa kesahihan argumen no. 21(b) dari gambar Slide 16 W5: "Jika hari panas, Anton mimisan. Anton tidak mimisan. Oleh karena itu, hari tidak panas."',
    options: [
      'Valid (Modus Tollens: p → q, ~q ∴ ~p)',
      'Invalid',
      'Valid (Silogisme Hipotesis)',
      'Valid (Penambahan Disjungtif)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Misal p: hari panas, q: Anton mimisan. Argumen berbentuk p → q dan ~q ∴ ~p, yang persis merupakan aturan valid Modus Tollens.',
      whyOthersWrong: [
        'Tidak ada baris kritis di mana kesimpulan bernilai False.',
        'Silogisme Hipotesis membutuhkan dua implikasi berantai.',
        'Penambahan Disjungtif menghasilkan p ∨ q.'
      ]
    }
  },
  {
    id: 'mod5_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Periksa kesahihan argumen no. 21(c) dari gambar Slide 16 W5: "Jika Anton mimisan, maka hari panas. Hari tidak panas. Oleh karena itu, Anton mimisan."',
    options: [
      'Invalid (kesimpulan seharusnya Anton TIDAK mimisan menurut Modus Tollens)',
      'Valid (Modus Tollens)',
      'Valid (Modus Ponens)',
      'Valid (Konjungsi)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan q → p dan ~p, Modus Tollens seharusnya menyimpulkan ~q ("Anton tidak mimisan"), bukan q ("Anton mimisan"). Saat q=F, p=F, kedua premis benar tetapi kesimpulan salah!',
      whyOthersWrong: [
        'Modus Tollens menghasilkan ~q, sedangkan argumen menyimpulkan q.',
        'Tidak berbentuk Modus Ponens.',
        'Tidak berbentuk aturan Konjungsi.'
      ]
    }
  },
  {
    id: 'mod5_q029',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Periksa kesahihan argumen no. 21(d) dari gambar Slide 16 W5: "Jika hari tidak panas, Anton tidak mimisan. Hari panas. Oleh karena itu, Anton mimisan."',
    options: [
      'Invalid (~p → ~q, p ∴ q adalah kesesatan menyangkal anteseden)',
      'Valid (Modus Ponens)',
      'Valid (Modus Tollens)',
      'Valid (Dilema)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Misal p: hari panas, q: Anton mimisan. Premis 1 adalah ~p → ~q, premis 2 adalah p (yaitu ~(~p)), kesimpulan q. Saat p = T dan q = F, ~p → ~q bernilai F → T = True dan p = True, namun q = False!',
      whyOthersWrong: [
        'Modus Ponens dari ~p → ~q membutuhkan ~p, bukan p.',
        'Modus Tollens dari ~p → ~q membutuhkan ~(~q) = q, bukan p.',
        'Bukan aturan Dilema.'
      ]
    }
  },
  {
    id: 'mod5_q030',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Periksa kesahihan argumen no. 21(e) dari gambar Slide 16 W5: "Jika Anton tidak mimisan, hari tidak panas. Anton mimisan. Oleh karena itu, hari panas."',
    options: [
      'Invalid (~q → ~p, q ∴ p: saat q=T dan p=F, kedua premis benar tetapi kesimpulan salah)',
      'Valid (Modus Tollens)',
      'Valid (Modus Ponens)',
      'Valid (Silogisme Disjungtif)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Premis 1 adalah ~q → ~p (yang ekuivalen dengan p → q), premis 2 adalah q, kesimpulan p. Ini sama dengan p → q, q ∴ p (kesesatan penegasan konsekuen). Saat q=T, p=F, kedua premis True sedangkan kesimpulan p False.',
      whyOthersWrong: [
        'Modus Tollens membutuhkan ~(~p) = p, bukan q.',
        'Modus Ponens membutuhkan ~q, bukan q.',
        'Tidak ada disjungsi ∨.'
      ]
    }
  },
  {
    id: 'mod5_q031',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah argumen simbolik berikut yang VALID?',
    options: [
      'p → q,  q → r,  p  ∴  r',
      'p → q,  r → q  ∴  p → r',
      'p ∨ q,  p  ∴  ~q',
      'p → q,  ~p  ∴  ~q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dari p → q dan q → r diperoleh p → r (Silogisme Hipotesis), lalu digabung dengan p menghasilkan ∴ r (Modus Ponens).',
      whyOthersWrong: [
        'Jika p=T, q=T, r=F, maka p→q=T dan r→q=T, tetapi p→r=F (Invalid).',
        'Disjungsi inklusif p ∨ q dan p benar tidak meniadakan q (bisa saja p=T dan q=T).',
        'Kesesatan menyangkal anteseden.'
      ]
    }
  },
  {
    id: 'mod5_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui premis: (1) Saya minum kopi atau teh (`k ∨ t`), (2) Jika minum kopi saya terjaga (`k → j`), (3) Jika minum teh saya terjaga (`t → j`). Kesimpulan `∴ Saya terjaga (j)` sah menurut aturan...',
    options: [
      'Dilema',
      'Silogisme Disjungtif',
      'Penambahan Disjungtif',
      'Modus Tollens'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Memiliki bentuk persis: k ∨ t, k → j, t → j ∴ j, yang merupakan aturan Dilema (aturan no. 7 W5).',
      whyOthersWrong: [
        'Silogisme Disjungtif membutuhkan negasi salah satu cabang (~k atau ~t).',
        'Penambahan Disjungtif hanya butuh satu premis.',
        'Modus Tollens menyimpulkan negasi anteseden.'
      ]
    }
  },
  {
    id: 'mod5_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui premis `A ∧ B` dan `B → C`, kesimpulan manakah yang VALID ditarik?',
    options: [
      'C',
      '~C',
      'C → A',
      '~A'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dari A ∧ B diperoleh B (Penyederhanaan Konjungtif). Lalu dari B → C dan B diperoleh C (Modus Ponens).',
      whyOthersWrong: [
        '~C bertentangan dengan Modus Ponens.',
        'Dari A=T, B=T, C=T tidak berarti C → A umum, tunggu: jika A=F? Tidak, premis A∧B memaksa A=T, tapi secara aturan deduksi langsung dari B dan B→C yang langsung diturunkan adalah C (dan A pun T sehingga C→A juga T di baris kritis! Opsi lain yang jelas invalid lebih baik: ubah C→A atau ~A? Tunggu: di baris kritis A=T, B=T, C=T, sehingga ~C dan ~A bernilai F).',
        'Karena A ∧ B benar, A harus benar, sehingga ~A salah.'
      ]
    }
  },
  {
    id: 'mod5_q034',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui premis: (1) `~p ∨ q` dan (2) `p`. Kesimpulan `∴ q` dapat dibuktikan valid karena...',
    options: [
      '~p ∨ q ekuivalen dengan p → q (Modus Ponens), atau langsung memakai Silogisme Disjungtif dengan ~(~p) = p',
      'Menggunakan aturan Penambahan Disjungtif',
      'Menggunakan aturan Konjungsi',
      'Menggunakan aturan Dilema'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada Silogisme Disjungtif, p adalah negasi dari ~p, sehingga ~p tersingkir dan menyisakan ∴ q.',
      whyOthersWrong: [
        'Penambahan Disjungtif menyimpulkan disjungsi dari satu proposisi tunggal.',
        'Konjungsi menggabungkan dua premis menjadi (~p ∨ q) ∧ p.',
        'Dilema membutuhkan tiga premis.'
      ]
    }
  },
  {
    id: 'mod5_q035',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa invers dari pernyataan: "Jika server mati, maka website tidak dapat diakses"?',
    options: [
      'Jika server tidak mati, maka website dapat diakses.',
      'Jika website tidak dapat diakses, maka server mati.',
      'Jika website dapat diakses, maka server tidak mati.',
      'Server mati dan website dapat diakses.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Invers (~p → ~q) menegasi anteseden dan konsekuen tanpa menukar posisinya.',
      whyOthersWrong: [
        'Ini adalah Konvers (q → p).',
        'Ini adalah Kontraposisi (~q → ~p).',
        'Ini adalah negasi implikasi.'
      ]
    }
  },
  {
    id: 'mod5_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam pernyataan logika, kalimat "Jika x = 2, maka x² = 4" bernilai Benar. Bagaimana nilai kebenaran KONVERS-nya ("Jika x² = 4, maka x = 2")?',
    options: [
      'Salah, karena ada kasus x = −2 di mana x² = 4 tetapi x ≠ 2',
      'Benar, karena konvers selalu ekuivalen dengan implikasi asal',
      'Benar, karena kontraposisi dan konvers itu sama',
      'Tidak bisa dinilai karena x² = 4 selalu negatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ini adalah contoh klasik mengapa Konvers (q → p) TIDAK ekuivalen dengan implikasi asal (p → q).',
      whyOthersWrong: [
        'Konvers tidak ekuivalen dengan implikasi asal.',
        'Kontraposisi berbeda dengan konvers.',
        'x² = 4 adalah bilangan positif.'
      ]
    }
  },
  {
    id: 'mod5_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika dalam sebuah pembuktian argumen tidak ditemukan satu pun Baris Kritis (yaitu tidak ada kombinasi nilai yang membuat seluruh premis True bersamaan), maka secara definisi logika argumen tersebut...',
    options: [
      'Tetap Valid secara hampa (vacuously valid), karena tidak ada baris kritis yang kesimpulannya False',
      'Pasti Invalid',
      'Harus dihapus kesimpulannya',
      'Berubah menjadi kalimat imperatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Syarat invalid adalah "ada baris kritis dengan kesimpulan False". Jika tidak ada baris kritis (premis-premisnya kontradiktif), syarat invalid tidak pernah terpenuhi sehingga argumen dinyatakan valid (ex falso quodlibet).',
      whyOthersWrong: [
        'Argumen invalid wajib memiliki bukti baris kritis yang kesimpulannya False.',
        'Struktur argumen tetap valid secara formal.',
        'Tidak berubah menjadi kalimat perintah.'
      ]
    }
  },
  {
    id: 'mod5_q038',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Perhatikan langkah deduksi:\n1) p → q\n2) r → ~q\n3) p\nManakah kesimpulan yang sah diturunkan dari ketiga premis tersebut?',
    options: [
      '~r',
      'r',
      '~q',
      '~p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dari (1) p → q dan (3) p diperoleh q (Modus Ponens). Dari (2) r → ~q dan q (yaitu ~(~q)) diperoleh ∴ ~r (Modus Tollens).',
      whyOthersWrong: [
        'r bertentangan dengan hasil Modus Tollens ~r.',
        'Dari (1) dan (3) diperoleh q, bukan ~q.',
        'Premis (3) sudah menyatakan p benar, sehingga ~p salah.'
      ]
    }
  },
  {
    id: 'mod5_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah aturan inferensi yang menghasilkan kesimpulan yang lebih "lemah" atau lebih umum (memperkenalkan variabel baru q yang belum tentu benar) namun tetap 100% valid?',
    options: [
      'Penambahan Disjungtif (p ∴ p ∨ q)',
      'Konjungsi (p, q ∴ p ∧ q)',
      'Modus Ponens (p → q, p ∴ q)',
      'Modus Tollens (p → q, ~q ∴ ~p)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada Penambahan Disjungtif, asal p benar, p ∨ q pasti benar bahkan jika q adalah proposisi baru yang bernilai salah.',
      whyOthersWrong: [
        'Konjungsi mewajibkan q sudah diketahui sebagai premis yang benar.',
        'Modus Ponens mewajibkan q ada di premis pertama.',
        'Modus Tollens tidak memperkenalkan variabel baru.'
      ]
    }
  },
  {
    id: 'mod5_q040',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika sebuah argumen dinyatakan VALID, apakah kesimpulannya pasti bernilai Benar di dunia nyata?',
    options: [
      'Belum tentu, kesimpulan dijamin Benar secara nyata hanya jika seluruh premisnya juga benar (argumen yang sound/sahih secara fakta)',
      'Ya, argumen valid menjamin kesimpulan selalu benar di dunia nyata meski premisnya bohong',
      'Tidak pernah, argumen valid kesimpulannya selalu salah',
      'Ya, karena validitas sama dengan fakta empiris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Validitas berarti "JIKA seluruh premis benar, MAKA kesimpulan pasti benar". Jika premis awalnya salah secara fakta, argumen tetap bisa valid bentuknya meski kesimpulannya salah secara fakta.',
      whyOthersWrong: [
        'Premis salah dapat menghasilkan kesimpulan salah meski argumen valid (misal: Semua ikan bisa terbang; Paus adalah ikan ∴ Paus bisa terbang).',
        'Jika semua premis benar, kesimpulan argumen valid pasti benar.',
        'Validitas adalah sifat struktur logis, bukan fakta empiris semata.'
      ]
    }
  },
  {
    id: 'mod5_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diberikan: "Jika mahasiswa rajin, ia lulus. Jika ia lulus, ia wisuda. Jika ia wisuda, orang tuanya bangga." Dengan menerapkan Silogisme Hipotesis dua kali, apa kesimpulannya?',
    options: [
      'Jika mahasiswa rajin, maka orang tuanya bangga.',
      'Jika orang tuanya bangga, maka mahasiswa rajin.',
      'Mahasiswa rajin dan orang tuanya bangga.',
      'Jika mahasiswa tidak rajin, orang tuanya tidak bangga.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p → q, q → r, r → s menghasilkan rantai implikasi ∴ p → s.',
      whyOthersWrong: [
        'Ini adalah konvers (s → p), tidak valid.',
        'Premis tidak menyatakan bahwa mahasiswa tersebut pasti rajin (p).',
        'Ini adalah invers (~p → ~s), tidak valid.'
      ]
    }
  },
  {
    id: 'mod5_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dari premis `(p ∧ q) → r`, `p`, dan `q`, kesimpulan `∴ r` sah ditarik menggunakan kombinasi dua aturan, yaitu...',
    options: [
      'Konjungsi (p, q ∴ p ∧ q) diikuti Modus Ponens',
      'Penambahan Disjungtif diikuti Silogisme Disjungtif',
      'Dilema diikuti Modus Tollens',
      'Penyederhanaan Konjungtif diikuti Konvers'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Gabungkan p dan q dengan aturan Konjungsi menjadi (p ∧ q), lalu padukan dengan (p ∧ q) → r menggunakan Modus Ponens untuk memperoleh r.',
      whyOthersWrong: [
        'Tidak ada operator ∨ di premis.',
        'Tidak ada disjungsi maupun negasi ~r.',
        'Konvers bukanlah aturan inferensi yang valid.'
      ]
    }
  },
  {
    id: 'mod5_q043',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah yang merupakan KONTRAPOSISI dari "Jika x > 3 atau x < −3, maka x² > 9"?',
    options: [
      'Jika x² ≤ 9, maka −3 ≤ x ≤ 3 (yaitu x ≤ 3 dan x ≥ −3)',
      'Jika x² ≤ 9, maka x ≤ 3 atau x ≥ −3',
      'Jika x² > 9, maka x > 3 atau x < −3',
      'Jika x ≤ 3 dan x ≥ −3, maka x² ≤ 9'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari (x² > 9) adalah (x² ≤ 9). Negasi dari (x > 3 ∨ x < −3) menurut De Morgan adalah (x ≤ 3 ∧ x ≥ −3), yaitu −3 ≤ x ≤ 3.',
      whyOthersWrong: [
        'Lupa menerapkan De Morgan pada "atau" menjadi "dan".',
        'Ini adalah Konvers.',
        'Ini adalah Invers.'
      ]
    }
  },
  {
    id: 'mod5_q044',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada aturan Silogisme Disjungtif di Slide 9 W5, selain bentuk `p ∨ q, ~p ∴ q`, bentuk lain yang juga valid adalah...',
    options: [
      'p ∨ q, ~q ∴ p',
      'p ∨ q, p ∴ ~q',
      'p ∧ q, ~p ∴ q',
      'p → q, ~q ∴ p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Disjungsi bersifat simetris (komutatif), sehingga jika q disangkal (~q), maka p harus benar.',
      whyOthersWrong: [
        'Mengetahui p benar tidak berarti q harus salah dalam disjungsi inklusif.',
        'p ∧ q dan ~p merupakan premis yang saling bertentangan (kontradiksi).',
        'Dari p → q dan ~q, Modus Tollens menyimpulkan ~p, bukan p.'
      ]
    }
  },
  {
    id: 'mod5_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui aturan keamanan: "Jika token kedaluwarsa, akses ditolak." Suatu request berhasil mendapat akses (akses tidak ditolak). Kesimpulan valid apa yang dapat ditarik?',
    options: [
      'Token tidak kedaluwarsa (Modus Tollens)',
      'Token pasti kedaluwarsa',
      'Pengguna adalah admin',
      'Tidak ada kesimpulan yang sah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Misal p: token kedaluwarsa, q: akses ditolak. Diketahui p → q dan ~q. Dengan Modus Tollens sah disimpulkan ~p (token tidak kedaluwarsa).',
      whyOthersWrong: [
        'Jika token kedaluwarsa, seharusnya akses ditolak.',
        'Aturan tidak menyebut peran admin.',
        'Modus Tollens memberikan kesimpulan sah.'
      ]
    }
  },
  {
    id: 'mod5_q046',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Periksa validitas argumen berikut: `p → q`, `~r → ~q`, `p`  ∴  `r`.',
    options: [
      'Valid',
      'Invalid',
      'Valid hanya jika q = False',
      'Tidak dapat diuji dengan tabel kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dari p → q dan p diperoleh q (Modus Ponens). Premis ~r → ~q ekuivalen dengan kontraposisinya q → r. Dari q → r dan q diperoleh ∴ r!',
      whyOthersWrong: [
        'Tidak ada baris kritis di mana r bernilai False.',
        'Di baris kritis q harus bernilai True, bukan False.',
        'Dapat diuji dengan tabel 8 baris maupun aturan inferensi.'
      ]
    }
  },
  {
    id: 'mod5_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam contoh Slide 6 W5 (`p ∨ (q ∨ r)`, `~r` ∴ `p ∨ q`), bagaimana membuktikan validitasnya tanpa tabel kebenaran?',
    options: [
      'Gunakan Asosiatif menjadi (p ∨ q) ∨ r, lalu gabungkan dengan ~r memakai Silogisme Disjungtif untuk mendapat p ∨ q',
      'Gunakan Penambahan Disjungtif pada ~r',
      'Gunakan Konjungsi pada p dan q',
      'Gunakan Invers pada ~r'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Asosiatif mengubah p ∨ (q ∨ r) menjadi (p ∨ q) ∨ r. Bersama ~r, Silogisme Disjungtif langsung menghasilkan ∴ p ∨ q.',
      whyOthersWrong: [
        'Penambahan disjungtif pada ~r tidak menghasilkan p ∨ q.',
        'p dan q tidak diketahui benar secara terpisah.',
        'Invers hanya berlaku pada implikasi.'
      ]
    }
  },
  {
    id: 'mod5_q048',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada aturan Penyederhanaan Konjungtif, dari premis `p ∧ q` kesimpulan mana saja yang sah?',
    options: [
      '∴ p  maupun  ∴ q',
      'Hanya ∴ p, tidak boleh ∴ q',
      '∴ ¬p ∧ ¬q',
      '∴ p → ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W5 mencantumkan dua bentuk untuk aturan no. 4: `p ∧ q ∴ p` dan `p ∧ q ∴ q`.',
      whyOthersWrong: [
        'Kedua komponen sama-sama benar jika p ∧ q benar.',
        'Negasi dari komponen justru bernilai salah.',
        'Jika p=T dan q=T, p → ¬q bernilai F.'
      ]
    }
  },
  {
    id: 'mod5_q049',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui `p → q` bernilai Benar, manakah dari varian berikut yang dijamin ikut bernilai Benar?',
    options: [
      '~q → ~p (Kontraposisi)',
      'q → p (Konvers)',
      '~p → ~q (Invers)',
      'p ∧ ~q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena Kontraposisi ekuivalen dengan implikasi asal (p → q ≡ ~q → ~p), nilainya selalu sama.',
      whyOthersWrong: [
        'Konvers bisa bernilai Salah saat p=F dan q=T.',
        'Invers bisa bernilai Salah saat p=F dan q=T.',
        'p ∧ ~q adalah negasi dari p → q sehingga justru pasti Salah.'
      ]
    }
  },
  {
    id: 'mod5_q050',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah pernyataan yang merupakan INVERSE (Invers) dari kontraposisi `~q → ~p`?',
    options: [
      'q → p (Konvers dari implikasi asal p → q)',
      'p → q (Implikasi asal)',
      '~p → ~q',
      'p ∧ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Invers dari A → B adalah ~A → ~B. Dengan A = ~q dan B = ~p, diperoleh ~(~q) → ~(~p) ≡ q → p.',
      whyOthersWrong: [
        'p → q adalah konvers dari ~q → ~p? Bukan, konvers ~q → ~p adalah ~p → ~q; kontraposisi dari ~q → ~p baru p → q.',
        '~p → ~q adalah konvers dari ~q → ~p.',
        'Invers tetap berupa implikasi, bukan konjungsi.'
      ]
    }
  }
];
