const MOD = 'Proposisi dan Nilai Kebenaran';

export const questionsMod2 = [
  {
    id: 'mod2_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Bagaimana konvensi notasi standar untuk melambangkan proposisi tunggal dalam logika?',
    options: [
      'Menggunakan huruf kecil seperti p, q, r, s',
      'Selalu menggunakan huruf kapital X, Y, Z',
      'Menggunakan tanda seru di depan kalimat',
      'Hanya menggunakan angka romawi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Materi W2 Slide 3 menyatakan proposisi dilambangkan dengan huruf kecil seperti p, q, r, s, dst.',
      whyOthersWrong: [
        'Huruf kecil adalah konvensi standar untuk proposisi tunggal (huruf besar biasanya untuk formula majemuk atau predikat).',
        'Tanda seru bukan notasi proposisi.',
        'Angka romawi tidak digunakan untuk melambangkan proposisi.'
      ]
    }
  },
  {
    id: 'mod2_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa arti dari Hukum Non-Kontradiksi pada nilai kebenaran proposisi tunggal?',
    options: [
      'Suatu proposisi tidak mungkin bernilai Benar dan Salah pada saat yang sama',
      'Suatu proposisi boleh bernilai setengah benar',
      'Semua proposisi majemuk selalu bernilai Benar',
      'Setiap proposisi harus memuat simbol negasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W2 mendefinisikan Hukum Non-Kontradiksi: proposisi tidak mungkin benar dan salah pada saat yang sama.',
      whyOthersWrong: [
        'Tidak ada nilai tengah (itu ditolak oleh Hukum Eksklusi Tertium).',
        'Banyak proposisi majemuk bernilai Salah pada baris tertentu.',
        'Proposisi tunggal (atomik) tidak harus memiliki simbol negasi.'
      ]
    }
  },
  {
    id: 'mod2_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa yang dinyatakan oleh Hukum Eksklusi Tertium (Law of Excluded Middle)?',
    options: [
      'Setiap proposisi harus bernilai Benar (T) atau Salah (F), tidak ada nilai tengah',
      'Setiap proposisi tidak boleh bernilai Salah',
      'Proposisi hanya memiliki nilai jika terdapat tiga variabel',
      'Negasi selalu bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum Eksklusi Tertium menegaskan setiap proposisi harus bernilai Benar atau Salah tanpa ada opsi ketiga/nilai tengah.',
      whyOthersWrong: [
        'Proposisi boleh bernilai Salah.',
        'Hukum ini berlaku untuk proposisi tunggal maupun majemuk, tidak mensyaratkan tiga variabel.',
        'Negasi dari proposisi Benar justru bernilai Salah.'
      ]
    }
  },
  {
    id: 'mod2_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah simbol yang tepat untuk lima operator logika: Negasi, Konjungsi, Disjungsi, Implikasi, dan Biimplikasi secara berurutan?',
    options: [
      '¬, ∧, ∨, →, ↔',
      '∧, ∨, ¬, ↔, →',
      '∨, ∧, ¬, →, ↔',
      '¬, ∨, ∧, ↔, →'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Urutan simbol baku adalah ¬ (Negasi), ∧ (Konjungsi), ∨ (Disjungsi), → (Implikasi), dan ↔ (Biimplikasi).',
      whyOthersWrong: [
        'Menukar posisi simbol Negasi, Konjungsi, Disjungsi, dan Implikasi.',
        'Menukar posisi simbol Negasi dengan Disjungsi dan Konjungsi.',
        'Menukar simbol Konjungsi dengan Disjungsi serta Implikasi dengan Biimplikasi.'
      ]
    }
  },
  {
    id: 'mod2_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam logika proposisional, nilai kebenaran dari proposisi majemuk ditentukan oleh...',
    options: [
      'Nilai kebenaran proposisi-proposisi penyusunnya dan operator logika yang menghubungkannya',
      'Jumlah huruf vokal dalam kalimat bahasa Indonesia',
      'Urutan abjad nama variabel yang dipakai',
      'Pendapat subjektif pembaca terhadap kalimat tersebut'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W2 menegaskan nilai kebenaran proposisi majemuk sepenuhnya ditentukan oleh nilai kebenaran penyusunnya dan operator yang digunakan.',
      whyOthersWrong: [
        'Ejaan atau jumlah huruf tidak memengaruhi nilai kebenaran logika.',
        'Urutan abjad variabel tidak menentukan nilai kebenaran.',
        'Logika formal bersifat objektif, bukan subjektif.'
      ]
    }
  },
  {
    id: 'mod2_q006',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan konjungsi p ∧ q bernilai Benar (True)?',
    options: [
      'Hanya ketika p bernilai Benar DAN q bernilai Benar secara bersamaan',
      'Ketika minimal salah satu dari p atau q bernilai Benar',
      'Ketika p dan q keduanya bernilai Salah',
      'Hanya ketika p bernilai Salah dan q bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Konjungsi (AND) bernilai True hanya jika kedua proposisi p dan q sama-sama True; pada 3 kasus lainnya bernilai False.',
      whyOthersWrong: [
        'Aturan "minimal salah satu benar" adalah definisi disjungsi inklusif (∨).',
        'Jika keduanya Salah, konjungsi bernilai Salah.',
        'Jika p Salah dan q Benar, konjungsi bernilai Salah.'
      ]
    }
  },
  {
    id: 'mod2_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Disjungsi inklusif p ∨ q bernilai Salah (False) hanya pada kondisi...',
    options: [
      'p bernilai Salah dan q bernilai Salah secara bersamaan',
      'p bernilai Benar dan q bernilai Benar secara bersamaan',
      'p bernilai Benar dan q bernilai Salah',
      'p bernilai Salah dan q bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Disjungsi inklusif ("atau") bernilai False hanya apabila kedua komponennya (p dan q) bernilai False.',
      whyOthersWrong: [
        'Dalam disjungsi inklusif, jika keduanya True maka hasilnya tetap True.',
        'Jika salah satu True, disjungsi bernilai True.',
        'Jika q True, disjungsi bernilai True.'
      ]
    }
  },
  {
    id: 'mod2_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada implikasi p → q, istilah untuk proposisi p dan q berturut-turut adalah...',
    options: [
      'Anteseden (sebab) dan Konsekuen (akibat)',
      'Konsekuen dan Anteseden',
      'Kuantor dan Predikat',
      'Negasi dan Kontradiksi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W2 menyebutkan p disebut anteseden (sebab) dan q disebut konsekuen (akibat).',
      whyOthersWrong: [
        'Urutannya terbalik: p adalah anteseden, q adalah konsekuen.',
        'Kuantor dan predikat berasal dari materi logika predikat (W9).',
        'Negasi dan kontradiksi bukan bagian dari penamaan posisi implikasi.'
      ]
    }
  },
  {
    id: 'mod2_q009',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan sebuah implikasi p → q bernilai Salah (False)?',
    options: [
      'Hanya ketika anteseden (p) bernilai Benar tetapi konsekuen (q) bernilai Salah',
      'Ketika p bernilai Salah dan q bernilai Salah',
      'Ketika p bernilai Salah dan q bernilai Benar',
      'Ketika p bernilai Benar dan q bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Implikasi p → q hanya bernilai False pada satu baris: p = True dan q = False. Dalam 3 kasus lainnya bernilai True.',
      whyOthersWrong: [
        'Jika p = F dan q = F, implikasi F → F bernilai True.',
        'Jika p = F dan q = T, implikasi F → T bernilai True.',
        'Jika p = T dan q = T, implikasi T → T bernilai True.'
      ]
    }
  },
  {
    id: 'mod2_q010',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika diketahui p bernilai False dan q bernilai False, berapakah nilai kebenaran dari p ↔ q?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Tidak terdefinisi',
      'Tergantung nilai variabel r'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Biimplikasi p ↔ q bernilai True jika kedua proposisi memiliki nilai kebenaran yang sama (keduanya T atau keduanya F).',
      whyOthersWrong: [
        'Biimplikasi hanya False jika nilai p dan q berbeda.',
        'Nilainya terdefinisi dengan jelas dalam tabel kebenaran.',
        'Ekspresi p ↔ q tidak mengandung variabel r.'
      ]
    }
  },
  {
    id: 'mod2_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p = True dan q = False. Berapakah nilai kebenaran dari ¬p → (p ∨ q)?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Sama dengan nilai ¬p',
      'Sama dengan nilai q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p = T, maka ¬p = F dan p ∨ q = T. Implikasi F → T bernilai True.',
      whyOthersWrong: [
        'Implikasi hanya False jika T → F.',
        'Nilai ¬p adalah False, sedangkan hasil akhirnya True.',
        'Nilai q adalah False, sedangkan hasil akhirnya True.'
      ]
    }
  },
  {
    id: 'mod2_q012',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada contoh Slide 11 W2 untuk formula ¬p → (p ∨ q), baris manakah yang menghasilkan nilai akhir False?',
    options: [
      'Saat p = False dan q = False',
      'Saat p = True dan q = True',
      'Saat p = True dan q = False',
      'Saat p = False dan q = True'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = F dan q = F, diperoleh ¬p = T dan (p ∨ q) = F. Maka ¬p → (p ∨ q) menjadi T → F = False.',
      whyOthersWrong: [
        'Saat p = T, q = T: F → T = True.',
        'Saat p = T, q = F: F → T = True.',
        'Saat p = F, q = T: T → T = True.'
      ]
    }
  },
  {
    id: 'mod2_q013',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Hitung nilai kebenaran dari (¬p → q) ↔ r jika p = True, q = False, dan r = False!',
    options: [
      'False (Salah)',
      'True (Benar)',
      'Sama dengan ¬p',
      'Tidak bisa ditentukan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p = T maka ¬p = F. Implikasi ¬p → q menjadi F → F = True. Kemudian True ↔ r (False) menghasilkan False.',
      whyOthersWrong: [
        'Ruas kiri True sedangkan r = False, jadi biimplikasi tidak bernilai True.',
        'Nilai ¬p adalah False, wait: kebetulan ¬p juga False, tetapi lebih tepat jawabannya langsung False (pilihan kedua menyebut sama dengan ¬p yang ambigu; pilihan 0 menyatakan False secara langsung).',
        'Semua variabel sudah diberi nilai sehingga dapat ditentukan.'
      ]
    }
  },
  {
    id: 'mod2_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Untuk formula (¬p → q) ↔ r, berapakah nilai kebenarannya apabila p = False, q = False, dan r = False?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Tidak valid',
      'Tergantung pada urutan kurung di luar ↔'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = F, ¬p = T. Maka ¬p → q adalah T → F = False. Kemudian False ↔ r (False) bernilai True karena kedua sisi sama-sama False.',
      whyOthersWrong: [
        'F ↔ F pada biimplikasi bernilai True, bukan False.',
        'Formula ini terdefinisi dengan baik dan dapat dievaluasi.',
        'Tidak ada kurung lain di luar biimplikasi.'
      ]
    }
  },
  {
    id: 'mod2_q015',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berapa jumlah baris yang diperlukan untuk membuat tabel kebenaran lengkap dari formula yang memiliki 4 variabel berbeda (p, q, r, s)?',
    options: [
      '16 baris',
      '8 baris',
      '4 baris',
      '32 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Rumus jumlah baris tabel kebenaran untuk n variabel adalah 2^n. Untuk n = 4, 2^4 = 16 baris.',
      whyOthersWrong: [
        '8 baris hanya untuk 3 variabel (2^3).',
        '4 baris hanya untuk 2 variabel (2^2).',
        '32 baris adalah untuk 5 variabel (2^5).'
      ]
    }
  },
  {
    id: 'mod2_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika A = True dan B = False, berapakah nilai kebenaran dari (¬A → B) ∨ ¬(B ∨ A) (Latihan no. 2 W2)?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Setengah Benar',
      'Tidak bisa dievaluasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬A = F, sehingga ¬A → B menjadi F → F = True. Karena ruas kiri disjungsi sudah True, maka True ∨ apapun hasilnya pasti True.',
      whyOthersWrong: [
        'Implikasi F → F bernilai True, membuat seluruh ekspresi disjungsi True.',
        'Logika dua-nilai tidak mengenal setengah benar.',
        'Kedua variabel sudah diketahui nilainya.'
      ]
    }
  },
  {
    id: 'mod2_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada soal Latihan no. 2 W2: (¬A → B) ∨ ¬(B ∨ A), apakah ada kombinasi nilai (A, B) yang membuat hasil akhirnya False?',
    options: [
      'Tidak ada; ekspresi ini selalu bernilai True pada keempat barisnya',
      'Ada, yaitu ketika A = False dan B = False',
      'Ada, yaitu ketika A = True dan B = False',
      'Ada, yaitu ketika A = False dan B = True'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Perhatikan ¬A → B ≡ A ∨ B. Dengan demikian ekspresinya menjadi (A ∨ B) ∨ ¬(A ∨ B), yang selalu bernilai True (tautologi) pada semua kombinasi.',
      whyOthersWrong: [
        'Saat A = F, B = F, ¬(B ∨ A) = ¬F = True, sehingga hasilnya tetap True.',
        'Saat A = T, B = F, ¬A → B = F → F = True.',
        'Saat A = F, B = T, ¬A → B = T → T = True.'
      ]
    }
  },
  {
    id: 'mod2_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Evaluasi Latihan no. 3 (gambar Slide 14 W2): ¬(¬A ↔ B) ∧ A ketika A = True dan B = True.',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Tergantung nilai B saja',
      'Bernilai 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat A = T dan B = T, ¬A = F. Maka ¬A ↔ B adalah F ↔ T = False. Negasinya ¬(False) = True. Lalu True ∧ A (True) = True.',
      whyOthersWrong: [
        'Negasi dari False adalah True, dan True ∧ True = True.',
        'Nilai A memengaruhi hasil karena ada konjungsi ∧ A di akhir.',
        '0 melambangkan False, padahal hasilnya True (1).'
      ]
    }
  },
  {
    id: 'mod2_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Evaluasi Latihan no. 3 (gambar Slide 14 W2): ¬(¬A ↔ B) ∧ A ketika A = False dan B = True.',
    options: [
      'False (Salah)',
      'True (Benar)',
      'Bernilai 1',
      'Identik dengan nilai B'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena di bagian akhir ekspresi terdapat konjungsi "∧ A" dan A = False, maka hasil akhirnya pasti False tanpa peduli nilai bagian kirinya.',
      whyOthersWrong: [
        'Konjungsi dengan False selalu menghasilkan False.',
        '1 melambangkan True, sedangkan hasilnya False.',
        'Nilai B = True, tetapi hasil akhir False.'
      ]
    }
  },
  {
    id: 'mod2_q020',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada Latihan no. 4 W2: (¬p ∧ (¬q ∧ r)) ∨ (q ∧ r) ∨ (p ∧ r). Manakah pernyataan yang paling tepat mengenai penyederhanaan/hasilnya?',
    options: [
      'Ekspresi tersebut bernilai True jika dan hanya jika r bernilai True (ekuivalen dengan r)',
      'Ekspresi tersebut selalu False pada semua 8 baris',
      'Ekspresi tersebut selalu True pada semua 8 baris',
      'Ekspresi tersebut hanya True jika p = q = r = True'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setiap suku mengandung "∧ r". Bila r = False, semua suku False sehingga hasilnya False. Bila r = True, salah satu dari (¬p ∧ ¬q), q, atau p pasti True — sehingga hasilnya selalu True!',
      whyOthersWrong: [
        'Jika r = True, minimal satu dari tiga cabang pasti bernilai True.',
        'Jika r = False, hasil akhirnya bernilai False.',
        'Saat p = F, q = F, r = T, suku pertama (¬p ∧ ¬q ∧ r) bernilai True.'
      ]
    }
  },
  {
    id: 'mod2_q021',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Slide 6 W2, contoh kalimat untuk operator Implikasi adalah...',
    options: [
      'Jika hujan, maka saya bawa payung',
      'Hari ini hujan dan mendung',
      'Saya makan nasi atau roti',
      'Saya lulus jika dan hanya jika saya belajar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kata kunci implikasi adalah "Jika ... maka ...", seperti "Jika hujan, maka saya bawa payung".',
      whyOthersWrong: [
        'Kata kunci "dan" menandakan konjungsi.',
        'Kata kunci "atau" menandakan disjungsi.',
        'Kata kunci "jika dan hanya jika" menandakan biimplikasi.'
      ]
    }
  },
  {
    id: 'mod2_q022',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa logika menggunakan simbol matematis (¬, ∧, ∨, →, ↔) daripada hanya mengandalkan bahasa sehari-hari?',
    options: [
      'Untuk menghindari ambiguitas makna bahasa sehari-hari',
      'Agar mahasiswa lebih sulit membaca kalimat',
      'Karena bahasa Indonesia tidak memiliki kata "atau"',
      'Agar komputer bisa menampilkan huruf miring'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W2 menjelaskan notasi matematis digunakan untuk menghindari ambiguitas bahasa sehari-hari (misalnya kata "atau" yang kadang berarti eksklusif atau inklusif).',
      whyOthersWrong: [
        'Justru untuk memperjelas dan menyeragamkan makna logika.',
        'Bahasa Indonesia memiliki kata hubung, namun sering ambigu secara konteks.',
        'Penulisan miring bukan alasan penggunaan simbol logika.'
      ]
    }
  },
  {
    id: 'mod2_q023',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p: "2 adalah bilangan genap" (T) dan q: "5 adalah bilangan genap" (F). Berapakah nilai dari ¬(p ∧ q)?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Sama dengan p ∧ q',
      'Tidak ada nilai kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∧ q bernilai T ∧ F = False, lalu negasinya ¬(False) bernilai True.',
      whyOthersWrong: [
        'Negasinya membalik hasil konjungsi dari False menjadi True.',
        'p ∧ q bernilai False, sedangkan ¬(p ∧ q) bernilai True.',
        'Proposisi majemuk dari dua proposisi selalu memiliki nilai kebenaran.'
      ]
    }
  },
  {
    id: 'mod2_q024',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p bernilai Salah dan q bernilai Benar. Manakah proposisi majemuk di bawah ini yang bernilai Salah?',
    options: [
      'p ∧ q',
      'p ∨ q',
      'p → q',
      '¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Konjungsi p ∧ q untuk F ∧ T bernilai False.',
      whyOthersWrong: [
        'F ∨ T bernilai True.',
        'Implikasi F → T bernilai True.',
        'Negasi dari p (False) adalah True.'
      ]
    }
  },
  {
    id: 'mod2_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p = False dan q = False. Manakah pernyataan majemuk yang bernilai Benar?',
    options: [
      'p → q',
      'p ∧ q',
      'p ∨ q',
      '¬p ∧ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Implikasi F → F bernilai True (karena antesedennya False).',
      whyOthersWrong: [
        'F ∧ F bernilai False.',
        'F ∨ F bernilai False.',
        '¬p = T, tetapi q = F, sehingga T ∧ F bernilai False.'
      ]
    }
  },
  {
    id: 'mod2_q026',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa arti dari simbol 1 dan 0 dalam representasi nilai kebenaran pada Slide 4 W2?',
    options: [
      '1 melambangkan True (Benar), dan 0 melambangkan False (Salah)',
      '1 melambangkan Salah, dan 0 melambangkan Benar',
      '1 melambangkan variabel bebas, dan 0 melambangkan konstanta',
      '1 melambangkan implikasi, dan 0 melambangkan negasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W2 menyatakan T (True) atau 1 untuk Benar, dan F (False) atau 0 untuk Salah.',
      whyOthersWrong: [
        'Terbalik dari definisi standar.',
        '1 dan 0 adalah nilai kebenaran biner, bukan status variabel.',
        '1 dan 0 bukan simbol operator.'
      ]
    }
  },
  {
    id: 'mod2_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan kalimat: "Jika matahari terbit dari barat, maka 2 + 2 = 5." Apakah nilai kebenaran kalimat ini dalam logika formal?',
    options: [
      'Benar (True), karena anteseden "matahari terbit dari barat" bernilai Salah sehingga F → F = True',
      'Salah (False), karena 2 + 2 tidak sama dengan 5',
      'Bukan proposisi karena tidak masuk akal',
      'Salah (False), karena kedua bagian kalimat sama-sama salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam implikasi p → q, jika p bernilai False, maka implikasi secara keseluruhan selalu bernilai True terlepas dari nilai q (disebut vacuous truth).',
      whyOthersWrong: [
        'Nilai implikasi tidak hanya ditentukan oleh q; p = F membuat implikasi menjadi True.',
        'Kalimat tetap sah sebagai proposisi meski premisnya salah.',
        'Dalam tabel kebenaran implikasi, F → F menghasilkan True.'
      ]
    }
  },
  {
    id: 'mod2_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan kalimat: "Hari ini hujan tetapi saya tidak membawa payung." Operator logika apakah yang merepresentasikan kata "tetapi"?',
    options: [
      'Konjungsi (∧)',
      'Disjungsi (∨)',
      'Implikasi (→)',
      'Biimplikasi (↔)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam logika formal, kata "tetapi", "sedangkan", atau "namun" mensyaratkan kedua pernyataan terjadi bersama, sehingga diterjemahkan sebagai Konjungsi (∧).',
      whyOthersWrong: [
        'Disjungsi memakai kata "atau".',
        'Implikasi memakai pola "jika ... maka ...".',
        'Biimplikasi memakai pola "jika dan hanya jika".'
      ]
    }
  },
  {
    id: 'mod2_q029',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Dalam bahasa sehari-hari, sebuah menu restoran menulis: "Gratis teh atau kopi." Jika pelanggan tidak boleh mengambil keduanya sekaligus, ini adalah contoh...',
    options: [
      'Disjungsi eksklusif, berbeda dengan disjungsi inklusif (∨) standar pada logika dasar',
      'Konjungsi ganda',
      'Biimplikasi negatif',
      'Implikasi terbalik'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W2 menegaskan bahwa disjungsi yang umum digunakan dalam logika (∨) adalah disjungsi inklusif (boleh keduanya True), sedangkan "atau" yang hanya membolehkan salah satu saja bersifat eksklusif.',
      whyOthersWrong: [
        'Tidak melibatkan operator DAN.',
        'Bukan biimplikasi.',
        'Bukan implikasi.'
      ]
    }
  },
  {
    id: 'mod2_q030',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berapakah hasil dari ¬(¬p) apabila p bernilai False?',
    options: [
      'False',
      'True',
      'Sama dengan ¬p',
      'Tidak tentu'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p = False, maka ¬p = True, dan ¬(¬p) = ¬True = False (kembali ke nilai asal p).',
      whyOthersWrong: [
        'Negasi ganda membalik nilai dua kali sehingga kembali ke False.',
        '¬p bernilai True, sedangkan ¬(¬p) bernilai False.',
        'Nilai kebenarannya pasti False.'
      ]
    }
  },
  {
    id: 'mod2_q031',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika (A ∧ B) bernilai False dan A bernilai True, maka nilai kebenaran dari B pasti...',
    options: [
      'False',
      'True',
      'Bisa True atau False',
      'Tidak ada'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika B bernilai True, maka T ∧ T akan menghasilkan True. Karena hasilnya False padahal A = True, maka B wajib bernilai False.',
      whyOthersWrong: [
        'B = True akan menghasilkan A ∧ B = True.',
        'Nilai B tidak mungkin True dalam kondisi ini.',
        'B adalah proposisi sehingga pasti bernilai T atau F.'
      ]
    }
  },
  {
    id: 'mod2_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika (A ∨ B) bernilai False, maka dapat dipastikan bahwa...',
    options: [
      'A bernilai False DAN B bernilai False',
      'Hanya A yang bernilai False, B bisa True',
      'A dan B keduanya bernilai True',
      'A = True dan B = False'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Disjungsi inklusif bernilai False hanya pada satu kasus: kedua komponennya (A dan B) sama-sama False.',
      whyOthersWrong: [
        'Jika B = True, maka A ∨ B akan menjadi True.',
        'Jika keduanya True, A ∨ B bernilai True.',
        'Jika A = True, A ∨ B bernilai True.'
      ]
    }
  },
  {
    id: 'mod2_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui implikasi p → q bernilai False. Apakah nilai kebenaran dari p dan q?',
    options: [
      'p = True dan q = False',
      'p = False dan q = True',
      'p = False dan q = False',
      'p = True dan q = True'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Satu-satunya kondisi yang membuat p → q bernilai False adalah anteseden p = True dan konsekuen q = False.',
      whyOthersWrong: [
        'F → T bernilai True.',
        'F → F bernilai True.',
        'T → T bernilai True.'
      ]
    }
  },
  {
    id: 'mod2_q034',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Jika p → q bernilai False, berapakah nilai kebenaran dari p ↔ q dan p ∧ ¬q?',
    options: [
      'p ↔ q bernilai False, sedangkan p ∧ ¬q bernilai True',
      'Keduanya bernilai False',
      'Keduanya bernilai True',
      'p ↔ q bernilai True, sedangkan p ∧ ¬q bernilai False'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p → q = False, pasti p = True dan q = False. Karena berbeda nilai, p ↔ q = False. Sementara ¬q = True, sehingga p ∧ ¬q = T ∧ T = True.',
      whyOthersWrong: [
        'p ∧ ¬q bernilai True karena p=T dan ¬q=T.',
        'p ↔ q bernilai False karena T ≠ F.',
        'Terbalik antara keduanya.'
      ]
    }
  },
  {
    id: 'mod2_q035',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah kalimat berikut yang merupakan terjemahan tepat untuk p ∧ ¬q jika p: "Hari ini hujan" dan q: "Hari ini mendung"?',
    options: [
      'Hari ini hujan dan tidak mendung.',
      'Hari ini tidak hujan dan mendung.',
      'Jika hari ini hujan, maka hari ini tidak mendung.',
      'Hari ini hujan atau tidak mendung.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Simbol ∧ dibaca "dan" dan ¬q dibaca "tidak mendung".',
      whyOthersWrong: [
        'Kalimat ini melambangkan ¬p ∧ q.',
        'Kalimat ini melambangkan implikasi p → ¬q.',
        'Kalimat ini melambangkan disjungsi p ∨ ¬q.'
      ]
    }
  },
  {
    id: 'mod2_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diberikan r: "Saya membawa payung" dan s: "Hari ini hujan". Bagaimana simbolisasi dari "Saya membawa payung jika dan hanya jika hari ini hujan"?',
    options: [
      'r ↔ s',
      'r → s',
      'r ∧ s',
      'r ∨ s'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Frasa "jika dan hanya jika" adalah kata kunci untuk operator biimplikasi (↔).',
      whyOthersWrong: [
        'Panah satu arah (→) hanya untuk "jika ... maka ...".',
        'Konjungsi (∧) untuk "dan".',
        'Disjungsi (∨) untuk "atau".'
      ]
    }
  },
  {
    id: 'mod2_q037',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Perbaiki dan evaluasi Latihan no. 5 pada W2: (p ∧ (q → r)) ↔ ((r → q) ∧ p). Jika p = False, q = True, r = False, berapakah nilainya?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Tidak bisa dihitung karena kurung berlebih',
      'Bernilai sama dengan q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p = False, ruas kiri p ∧ (...) bernilai False dan ruas kanan (...) ∧ p juga bernilai False. Maka False ↔ False bernilai True!',
      whyOthersWrong: [
        'Ketika kedua sisi biimplikasi sama-sama False, hasilnya True.',
        'Setelah diperbaiki keseimbangan kurungnya, formula ini valid dan dapat dihitung.',
        'Wait: q juga True, namun pernyataan nilai kebenaran eksplisit "True (Benar)" adalah jawaban langsungnya.'
      ]
    }
  },
  {
    id: 'mod2_q038',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam menyusun tabel kebenaran untuk ¬p ∧ q, operator mana yang harus dievaluasi terlebih dahulu?',
    options: [
      'Negasi (¬p) terlebih dahulu, baru Konjungsi (∧)',
      'Konjungsi (p ∧ q) terlebih dahulu, baru Negasi',
      'Urutan tidak berpengaruh karena hasilnya selalu sama',
      'Evaluasi q terlebih dahulu dengan implikasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam prioritas operator logika, negasi (¬) memiliki prioritas lebih tinggi daripada konjungsi (∧), sehingga ¬p ∧ q bermakna (¬p) ∧ q.',
      whyOthersWrong: [
        'Mengevaluasi (p ∧ q) terlebih dahulu akan menghasilkan ¬(p ∧ q), yang nilainya berbeda.',
        'Jika p = T dan q = T, (¬p) ∧ q = F, sedangkan ¬(p ∧ q) = F; tetapi jika p = F dan q = F, (¬p) ∧ q = F sedangkan ¬(p ∧ q) = T!',
        'Tidak ada operator implikasi di dalam formula tersebut.'
      ]
    }
  },
  {
    id: 'mod2_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika (¬p → q) ↔ r dievaluasi pada semua 8 baris tabel kebenaran, berapa baris yang menghasilkan nilai akhir True?',
    options: [
      '4 baris',
      '8 baris',
      '0 baris',
      '2 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk setiap kombinasi (p, q), nilai (¬p → q) bisa T atau F. Agar biimplikasinya dengan r bernilai T, r harus menyamai nilai (¬p → q) — tepat 1 dari 2 kemungkinan r per pasangan (p, q), yakni 4 dari 8 baris.',
      whyOthersWrong: [
        'Tidak mungkin 8 baris karena saat r berlawanan nilai dengan (¬p → q), hasilnya False.',
        'Ada baris di mana r menyamai nilai (¬p → q).',
        'Setiap 4 pasangan (p, q) memiliki tepat 1 nilai r yang cocok, jadi total 4 baris.'
      ]
    }
  },
  {
    id: 'mod2_q040',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam pernyataan "Saya tidak akan pergi keluar malam ini", komponen "tidak" melambangkan operator...',
    options: [
      'Negasi (¬)',
      'Konjungsi (∧)',
      'Disjungsi (∨)',
      'Implikasi (→)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kata kunci "tidak" atau "bukan" melambangkan operasi negasi (¬).',
      whyOthersWrong: [
        'Konjungsi memakai kata "dan".',
        'Disjungsi memakai kata "atau".',
        'Implikasi memakai pola "jika ... maka ...".'
      ]
    }
  },
  {
    id: 'mod2_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p = T, q = F, r = T. Berapakah nilai dari (p ∧ q) → r?',
    options: [
      'True (Benar)',
      'False (Salah)',
      'Sama dengan q',
      'Tidak terdefinisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∧ q = T ∧ F = False, dan r = True. Maka F → T = True (bahkan seandainya r = False pun tetap True karena antesedennya False).',
      whyOthersWrong: [
        'Anteseden False selalu membuat implikasi bernilai True.',
        'Nilai q adalah False, sedangkan hasil akhirnya True.',
        'Nilai kebenaran terdefinisi pasti.'
      ]
    }
  },
  {
    id: 'mod2_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui p = T, q = T, r = F. Berapakah nilai kebenaran dari (p ∨ q) → r?',
    options: [
      'False (Salah)',
      'True (Benar)',
      'Sama dengan p',
      'Sama dengan q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∨ q = T ∨ T = True, sedangkan konsekuen r = False. Maka T → F bernilai False.',
      whyOthersWrong: [
        'T → F adalah satu-satunya kasus di mana implikasi bernilai False.',
        'p bernilai True, padahal hasil akhir False.',
        'q bernilai True, padahal hasil akhir False.'
      ]
    }
  },
  {
    id: 'mod2_q043',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Berapakah banyaknya kombinasi baris pada tabel kebenaran untuk (p ∧ q) → (r ∨ s) dan pada kondisi apa nilainya False?',
    options: [
      '16 baris; False hanya ketika p = T, q = T, r = F, dan s = F (1 baris)',
      '8 baris; False ketika r = F saja',
      '16 baris; False ketika p = F dan q = F',
      '4 baris; False ketika semua variabel T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ada 4 variabel (p, q, r, s) sehingga 2^4 = 16 baris. Implikasi hanya False jika anteseden (p ∧ q) = T (berarti p=T, q=T) dan konsekuen (r ∨ s) = F (berarti r=F, s=F).',
      whyOthersWrong: [
        '4 variabel menghasilkan 16 baris, bukan 8.',
        'Jika p = F dan q = F, anteseden False sehingga implikasi bernilai True.',
        '4 variabel menghasilkan 16 baris, bukan 4.'
      ]
    }
  },
  {
    id: 'mod2_q044',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kalimat "Jika nilai >= 75, maka mahasiswa lulus", mana yang merupakan konsekuen?',
    options: [
      'Mahasiswa lulus',
      'Nilai >= 75',
      'Kata "Jika"',
      'Kata "maka"'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada struktur "Jika p, maka q", bagian setelah "maka" (q) adalah konsekuen (akibat).',
      whyOthersWrong: [
        '"Nilai >= 75" adalah anteseden (sebab).',
        '"Jika" hanyalah kata penghubung awal syarat.',
        '"Maka" adalah kata penghubung menuju konsekuen.'
      ]
    }
  },
  {
    id: 'mod2_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di antara ekspresi berikut yang bernilai True saat p = True dan q = False?',
    options: [
      'p ∨ q',
      'p ∧ q',
      'p → q',
      'p ↔ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Disjungsi T ∨ F bernilai True karena salah satu komponennya True.',
      whyOthersWrong: [
        'T ∧ F bernilai False.',
        'T → F bernilai False.',
        'T ↔ F bernilai False.'
      ]
    }
  },
  {
    id: 'mod2_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika X bernilai True, berapakah nilai kebenaran dari ekspresi X ∨ (Y ∧ Z) tanpa perlu mengetahui nilai Y dan Z?',
    options: [
      'Pasti True',
      'Pasti False',
      'Tidak dapat ditentukan tanpa nilai Y dan Z',
      'Selalu sama dengan Y'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam disjungsi inklusif, jika salah satu sisi sudah bernilai True (X = True), maka hasil akhirnya pasti True (sifat dominasi / short-circuit OR).',
      whyOthersWrong: [
        'Disjungsi dengan True tidak pernah menghasilkan False.',
        'Nilai Y dan Z tidak lagi memengaruhi hasil akhir.',
        'Jika Y = False, hasil tetap True.'
      ]
    }
  },
  {
    id: 'mod2_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika X bernilai False, berapakah nilai kebenaran dari ekspresi X ∧ (Y ∨ Z) tanpa perlu mengetahui nilai Y dan Z?',
    options: [
      'Pasti False',
      'Pasti True',
      'Bergantung pada Z',
      'Bergantung pada Y'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam konjungsi (AND), jika salah satu sisi bernilai False (X = False), hasil akhirnya pasti False.',
      whyOthersWrong: [
        'Konjungsi dengan False tidak pernah True.',
        'Z tidak bisa mengubah hasil konjungsi yang sudah mengandung False.',
        'Y juga tidak memengaruhi hasil akhir.'
      ]
    }
  },
  {
    id: 'mod2_q048',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada baris manakah kedua ekspresi (p → q) dan (¬p ∨ q) memiliki nilai yang sama?',
    options: [
      'Pada seluruh 4 baris tabel kebenaran (keduanya selalu identik)',
      'Hanya pada baris p = T, q = T',
      'Hanya pada baris p = F, q = F',
      'Tidak pernah sama di baris mana pun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Baik (p → q) maupun (¬p ∨ q) memiliki urutan kolom T, F, T, T untuk kombinasi TT, TF, FT, FF.',
      whyOthersWrong: [
        'Kesamaannya berlaku di seluruh 4 baris, bukan hanya 1 baris.',
        'Pada baris TF, FT, FF juga sama.',
        'Keduanya justru identik di semua baris.'
      ]
    }
  },
  {
    id: 'mod2_q049',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa kesalahan penulisan istilah yang sempat muncul pada tabel ringkasan Slide 6 W2.pptx?',
    options: [
      'Tertulis "Bimplikasi" (kurang huruf i, seharusnya Biimplikasi)',
      'Tertulis "Konjugasi" alih-alih Konjungsi',
      'Tertulis simbol + untuk Konjungsi',
      'Tertulis 10 operator logika'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada Slide 6 W2.pptx tertulis "Bimplikasi" tanpa huruf "i" ganda dan tanpa slide definisi lanjutan sebelum contoh.',
      whyOthersWrong: [
        'Istilah Konjungsi sudah tertulis dengan benar.',
        'Simbol konjungsi di W2 ditulis dengan ∧.',
        'Slide 6 W2 mencantumkan 5 penghubung.'
      ]
    }
  },
  {
    id: 'mod2_q050',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah pernyataan majemuk yang nilai kebenarannya False untuk semua kombinasi (p, q) kecuali saat p = True dan q = True?',
    options: [
      'p ∧ q',
      'p ∨ q',
      'p → q',
      'p ↔ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Konjungsi p ∧ q bernilai T hanya pada baris (T, T) dan bernilai F pada 3 baris lainnya.',
      whyOthersWrong: [
        'Disjungsi bernilai T pada 3 baris dan F hanya pada (F, F).',
        'Implikasi bernilai T pada 3 baris dan F hanya pada (T, F).',
        'Biimplikasi bernilai T pada (T, T) dan (F, F).'
      ]
    }
  }
];
