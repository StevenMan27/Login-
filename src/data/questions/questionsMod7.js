const MOD = 'Negasi Kuantor dan Kuantor Bersusun';

export const questionsMod7 = [
  {
    id: 'mod7_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut apersepsi Slide 3 W10, apakah negasi yang benar dari kalimat "Semua mahasiswa lulus ujian."?',
    options: [
      'Ada mahasiswa yang tidak lulus ujian.',
      'Semua mahasiswa tidak lulus ujian.',
      'Tidak ada mahasiswa yang lulus ujian.',
      'Semua mahasiswa pasti lulus ujian.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari pernyataan universal ("semua lulus") harus bernilai Benar tepat ketika kalimat asal Salah — cukup ada minimal satu mahasiswa yang tidak lulus.',
      whyOthersWrong: [
        '"Semua mahasiswa tidak lulus" sama-sama Salah apabila separuh mahasiswa lulus dan separuh tidak.',
        '"Tidak ada mahasiswa yang lulus" bermakna sama dengan "Semua tidak lulus", bukan negasi yang tepat.',
        'Kalimat ini sekadar mengulang kalimat asal.'
      ]
    }
  },
  {
    id: 'mod7_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Tuliskan Hukum De Morgan untuk negasi kuantor universal dan negasi kuantor eksistensial:',
    options: [
      '¬∀x P(x) ≡ ∃x ¬P(x)  dan  ¬∃x P(x) ≡ ∀x ¬P(x)',
      '¬∀x P(x) ≡ ∀x ¬P(x)  dan  ¬∃x P(x) ≡ ∃x ¬P(x)',
      '¬∀x P(x) ≡ ∃x P(x)  dan  ¬∃x P(x) ≡ ∀x P(x)',
      '¬∀x P(x) ≡ ¬∃x ¬P(x)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W10 menjelaskan cara kerja De Morgan kuantor: pindahkan ¬ melewati kuantor, balik kuantornya (∀ ↔ ∃), dan negasikan fungsi proposisinya.',
      whyOthersWrong: [
        'Kuantornya lupa dibalik antara ∀ dan ∃.',
        'Fungsi proposisi P(x) lupa dinegasikan menjadi ¬P(x).',
        'Ini tetap ekuivalen dengan ∀x P(x), bukan negasinya.'
      ]
    }
  },
  {
    id: 'mod7_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berdasarkan tabel Slide 6 W10, apakah negasi yang benar dari kalimat "Ada bilangan prima yang genap."?',
    options: [
      'Semua bilangan prima tidak genap.',
      'Ada bilangan prima yang tidak genap.',
      'Semua bilangan genap adalah prima.',
      'Beberapa bilangan prima genap.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari ∃ ("Ada yang genap") adalah ∀ ("Semua tidak genap" / "Tidak ada yang genap").',
      whyOthersWrong: [
        '"Ada bilangan prima yang tidak genap" dan "Ada bilangan prima yang genap" keduanya Benar (saksi 3 dan 2), sehingga bukan negasi satu sama lain.',
        'Ini mengubah struktur subjek dan predikat.',
        'Ini mengulang kalimat asal.'
      ]
    }
  },
  {
    id: 'mod7_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berdasarkan Slide 6 W10, apakah negasi yang benar dari "Beberapa soal ujian mudah."?',
    options: [
      'Tidak ada soal ujian yang mudah.',
      'Beberapa soal ujian tidak mudah.',
      'Semua soal ujian mudah.',
      'Ada soal ujian yang mudah.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Beberapa" berarti ∃ ("ada minimal satu"). Negasi dari ∃x Mudah(x) adalah ∀x ¬Mudah(x), yakni "Tidak ada soal ujian yang mudah."',
      whyOthersWrong: [
        '"Beberapa tidak mudah" bisa bernilai Benar bersamaan dengan "Beberapa mudah".',
        'Ini justru lebih kuat dari pernyataan asal, bukan negasinya.',
        'Ini sinonim dengan kalimat asal.'
      ]
    }
  },
  {
    id: 'mod7_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa aturan uji cepat untuk memeriksa apakah sebuah kalimat hasil negasi sudah benar?',
    options: [
      'Kalimat asal dan negasinya harus selalu memiliki nilai kebenaran yang berlawanan pada setiap situasi',
      'Keduanya harus sama-sama bernilai Benar',
      'Keduanya harus selalu menggunakan kata "tidak" di posisi yang sama',
      'Keduanya harus selalu memakai kuantor ∀'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 & Slide 6 W10 menekankan: kalimat asal dan negasinya harus SELALU bernilai berlawanan (tepat satu yang Benar).',
      whyOthersWrong: [
        'Jika keduanya bisa Benar bersamaan (seperti "Ada prima genap" dan "Ada prima tidak genap"), itu bukan negasi.',
        'Menambah kata "tidak" tanpa membalik kuantor sering menghasilkan negasi keliru.',
        'Negasi dari ∀ justru memakai kuantor ∃.'
      ]
    }
  },
  {
    id: 'mod7_q006',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Menggabungkan De Morgan kuantor dan ¬(p → q) ≡ p ∧ ¬q, apakah negasi simbolik dari pola baku "Semua A adalah B": `∀x (A(x) → B(x))`?',
    options: [
      '∃x (A(x) ∧ ¬B(x))',
      '∃x (¬A(x) → ¬B(x))',
      '∀x (A(x) ∧ ¬B(x))',
      '∃x (A(x) → ¬B(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W10 menurunkan: ¬∀x (A(x) → B(x)) ≡ ∃x ¬(A(x) → B(x)) ≡ ∃x (A(x) ∧ ¬B(x)) ("Ada A yang tidak B").',
      whyOthersWrong: [
        'Negasi implikasi menghasilkan konjungsi, bukan implikasi baru.',
        'Kuantornya lupa dibalik dari ∀ menjadi ∃.',
        'Kuantor ∃ tidak dipasangkan dengan implikasi.'
      ]
    }
  },
  {
    id: 'mod7_q007',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berdasarkan Slide 7 W10, apakah negasi simbolik dari pola baku "Ada A yang B": `∃x (A(x) ∧ B(x))`?',
    options: [
      '∀x (A(x) → ¬B(x))  (atau ∀x (¬A(x) ∨ ¬B(x)))',
      '∀x (A(x) ∧ ¬B(x))',
      '∃x (¬A(x) ∧ ¬B(x))',
      '∀x (¬A(x) → B(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬∃x (A(x) ∧ B(x)) ≡ ∀x ¬(A(x) ∧ B(x)) ≡ ∀x (¬A(x) ∨ ¬B(x)) ≡ ∀x (A(x) → ¬B(x)) ("Semua A tidak B" = "Tidak ada A yang B").',
      whyOthersWrong: [
        '∀x (A(x) ∧ ¬B(x)) mengklaim semua objek di semesta adalah A dan bukan B.',
        'Kuantor ∃ lupa dibalik menjadi ∀.',
        'Negasi seharusnya diletakkan pada B(x) sebagai konsekuen, bukan pada A(x).'
      ]
    }
  },
  {
    id: 'mod7_q008',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1a Slide 8 W10, negasi dari `∀x ((M(x) ∧ R(x)) → L(x))` adalah `∃x (M(x) ∧ R(x) ∧ ¬L(x))`. Bagaimana bacaannya dalam bahasa sehari-hari?',
    options: [
      'Ada mahasiswa rajin yang tidak lulus.',
      'Semua mahasiswa rajin tidak lulus.',
      'Tidak ada mahasiswa rajin yang lulus.',
      'Ada mahasiswa malas yang lulus.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W10 menulis: ∃x (M(x) ∧ R(x) ∧ ¬L(x)) dibaca "Ada mahasiswa rajin yang tidak lulus."',
      whyOthersWrong: [
        '"Semua" adalah kuantor ∀, bukan ∃.',
        '"Tidak ada" berarti ∀x ((M ∧ R) → ¬L).',
        'R(x) tidak dinegasikan, sedangkan L(x) yang dinegasikan.'
      ]
    }
  },
  {
    id: 'mod7_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1c Slide 8 W10, tentukan negasi simbolik dari `∀x (M(x) → (R(x) ∨ L(x)))`!',
    options: [
      '∃x (M(x) ∧ ¬R(x) ∧ ¬L(x))',
      '∃x (M(x) ∧ (¬R(x) ∨ ¬L(x)))',
      '∀x (M(x) ∧ ¬R(x) ∧ ¬L(x))',
      '∃x (¬M(x) ∧ R(x) ∧ L(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Balik ∀ menjadi ∃, lalu negasikan implikasi: M(x) ∧ ¬(R(x) ∨ L(x)). Dengan De Morgan, ¬(R ∨ L) ≡ ¬R ∧ ¬L, menghasilkan ∃x (M(x) ∧ ¬R(x) ∧ ¬L(x)).',
      whyOthersWrong: [
        'Lupa membalik ∨ menjadi ∧ saat menerapkan De Morgan pada ¬(R ∨ L).',
        'Kuantor ∀ lupa dibalik menjadi ∃.',
        'Anteseden M(x) tidak ikut dinegasikan saat menegasikan implikasi.'
      ]
    }
  },
  {
    id: 'mod7_q010',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1c Slide 8 W10 tersebut (`∀x (M(x) → (R(x) ∨ L(x)))`), bagaimana bunyi negasinya dalam bahasa sehari-hari (M: mahasiswa, R: rajin, L: lulus)?',
    options: [
      'Ada mahasiswa yang tidak rajin dan tidak lulus ujian.',
      'Ada mahasiswa yang tidak rajin atau tidak lulus ujian.',
      'Semua mahasiswa tidak rajin dan tidak lulus ujian.',
      'Tidak ada mahasiswa yang rajin maupun lulus.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hasil negasi simboliknya adalah ∃x (M(x) ∧ ¬R(x) ∧ ¬L(x)), yang dibaca "Ada mahasiswa yang tidak rajin dan tidak lulus ujian."',
      whyOthersWrong: [
        'Penghubung antara ¬R dan ¬L adalah "dan" (∧), bukan "atau" (∨).',
        'Kuantornya adalah "Ada" (∃), bukan "Semua" (∀).',
        '"Tidak ada" melambangkan ∀ dengan negasi, bukan ∃.'
      ]
    }
  },
  {
    id: 'mod7_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diberikan D = bilangan bulat. Mengapa `∀x ∃y (x + y = 0)` bernilai BENAR sedangkan `∃y ∀x (x + y = 0)` bernilai SALAH (Slide 9 W10)?',
    options: [
      'Pada ∀x ∃y nilai y boleh bergantung pada x (pilih y = −x); pada ∃y ∀x harus ada SATU nilai y tetap yang cocok untuk semua x sekaligus',
      'Karena simbol ∀ tidak boleh berada di posisi kedua',
      'Karena bilangan bulat tidak memiliki angka nol',
      'Karena penjumlahan x + y tidak komutatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W10 menjelaskan pada ∀x ∃y kita bebas memilih y = −x untuk tiap x, sedangkan pada ∃y ∀x untuk y mana pun selalu gagal ketika x = 1 − y.',
      whyOthersWrong: [
        'Kuantor ∀ boleh berada di posisi kedua (seperti ∃y ∀x), hanya maknanya berbeda.',
        'Bilangan bulat memuat 0.',
        'Penjumlahan bersifat komutatif; masalahnya pada ketergantungan urutan kuantor.'
      ]
    }
  },
  {
    id: 'mod7_q012',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah aturan pertukaran urutan kuantor bersusun yang BENAR menurut Slide 10 W10?',
    options: [
      'Kuantor sejenis boleh ditukar (∀x ∀y ≡ ∀y ∀x dan ∃x ∃y ≡ ∃y ∃x); kuantor berbeda tidak boleh (∀x ∃y ≢ ∃y ∀x)',
      'Semua urutan kuantor selalu boleh ditukar bebas',
      'Tidak ada kuantor yang boleh ditukar urutannya',
      'Hanya kuantor berbeda jenis yang boleh ditukar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Judul Slide 10 W10 secara eksplisit menyatakan: "Kuantor sejenis boleh ditukar, kuantor berbeda tidak".',
      whyOthersWrong: [
        'Menukar ∀x ∃y menjadi ∃y ∀x mengubah makna kalimat secara drastis.',
        'Kuantor sejenis (∀∀ atau ∃∃) aman ditukar urutannya.',
        'Justru kebalikannya.'
      ]
    }
  },
  {
    id: 'mod7_q013',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah pernyataan yang lebih kuat antara `∃y ∀x P(x, y)` dan `∀x ∃y P(x, y)`?',
    options: [
      '∃y ∀x P(x, y) selalu lebih kuat: jika ∃y ∀x benar, maka ∀x ∃y pasti ikut benar',
      '∀x ∃y P(x, y) selalu lebih kuat',
      'Keduanya sama kuat (ekuivalen)',
      'Tidak ada hubungan implikasi di antara keduanya'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W10 mencatat: "∃y ∀x selalu lebih kuat: jika benar, ∀x ∃y ikut benar." (Sebaliknya tidak selalu berlaku).',
      whyOthersWrong: [
        '∀x ∃y lebih lemah karena y boleh berubah-ubah mengikuti x.',
        'Keduanya tidak ekuivalen (∀x ∃y (x < y) benar di ℤ, tetapi ∃y ∀x (x < y) salah).',
        'Terdapat implikasi satu arah: ∃y ∀x P(x, y) → ∀x ∃y P(x, y).'
      ]
    }
  },
  {
    id: 'mod7_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan D = bilangan bulat (Slide 10 W10), tentukan nilai kebenaran keempat pernyataan: (1) ∀x ∀y (x < y), (2) ∀x ∃y (x < y), (3) ∃y ∀x (x < y), (4) ∃x ∃y (x < y)!',
    options: [
      '(1) Salah, (2) Benar, (3) Salah, (4) Benar',
      '(1) Salah, (2) Benar, (3) Benar, (4) Benar',
      '(1) Benar, (2) Benar, (3) Salah, (4) Benar',
      '(1) Salah, (2) Salah, (3) Salah, (4) Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(1) Salah (x=y=0 gagal); (2) Benar (pilih y=x+1); (3) Salah (tidak ada bilangan bulat terbesar); (4) Benar (x=0, y=1).',
      whyOthersWrong: [
        'Tidak ada satu bilangan bulat y yang lebih besar dari semua bilangan bulat x sekaligus.',
        'x=y=0 menggagalkan (1).',
        'Untuk setiap x bulat selalu ada y = x + 1 sehingga (2) Benar.'
      ]
    }
  },
  {
    id: 'mod7_q015',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Bagaimana hasil negasi dari kuantor bersusun `¬∀x ∃y P(x, y)` menurut Slide 11 W10?',
    options: [
      '∃x ∀y ¬P(x, y)',
      '∀x ∃y ¬P(x, y)',
      '∃y ∀x ¬P(x, y)',
      '∃x ∃y ¬P(x, y)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dorong ¬ ke kanan melewati ∀x menjadi ∃x, melewati ∃y menjadi ∀y, lalu menempel di P(x, y) menjadi ¬P(x, y) — tanpa menukar urutan variabel x dan y!',
      whyOthersWrong: [
        'Kuantornya lupa dibalik.',
        'Urutan variabel x dan y tidak boleh dipindah.',
        'Kuantor kedua ∃y harus dibalik menjadi ∀y.'
      ]
    }
  },
  {
    id: 'mod7_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 2b Slide 12 W10 dengan D = bilangan real, pernyataan asal `∀x ∃y (y² = x)` bernilai Salah (x = −1 gagal). Apakah negasinya dan nilai kebenaran negasinya?',
    options: [
      'Negasi: ∃x ∀y (y² ≠ x), bernilai Benar (saksi x = −1)',
      'Negasi: ∀x ∃y (y² ≠ x), bernilai Salah',
      'Negasi: ∃x ∀y (y² = x), bernilai Benar',
      'Negasi: ∃x ∃y (y² ≠ x), bernilai Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬∀x ∃y (y² = x) ≡ ∃x ∀y (y² ≠ x). Karena x = −1 membuat y² = −1 gagal untuk semua y real, maka negasinya bernilai Benar.',
      whyOthersWrong: [
        'Kuantor lupa dibalik dan negasi harusnya bernilai Benar.',
        'Predikat y² = x lupa dinegasikan menjadi y² ≠ x.',
        'Kuantor kedua harus dibalik menjadi ∀y.'
      ]
    }
  },
  {
    id: 'mod7_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 2c Slide 12 W10: `∃x ∀y (xy = 0)` dengan D = bilangan real. Tentukan negasi dan nilai kebenaran asal → negasinya!',
    options: [
      'Negasi: ∀x ∃y (xy ≠ 0); Nilai asal → negasi: Benar → Salah',
      'Negasi: ∀x ∃y (xy ≠ 0); Nilai asal → negasi: Salah → Benar',
      'Negasi: ∃x ∀y (xy ≠ 0); Nilai asal → negasi: Benar → Salah',
      'Negasi: ∀x ∀y (xy ≠ 0); Nilai asal → negasi: Salah → Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasinya membalik ∃x ∀y menjadi ∀x ∃y dan xy = 0 menjadi xy ≠ 0. Pernyataan asal Benar karena ada saksi x = 0 (0·y = 0 untuk semua y), sehingga negasinya Salah.',
      whyOthersWrong: [
        'Saksi x = 0 membuat pernyataan asal bernilai Benar.',
        'Kuantor lupa dibalik.',
        'Kuantor kedua harus dibalik menjadi ∃y.'
      ]
    }
  },
  {
    id: 'mod7_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 1 Slide 13 W10 dengan D = {−2, −1, 0, 1, 2}, manakah negasi dan nilai kebenaran yang tepat untuk soal 1: `∀x (x² > 0)`?',
    options: [
      'Negasi: ∃x (x² ≤ 0). Asal: Salah (kontra-contoh x = 0); Negasi: Benar (saksi x = 0)',
      'Negasi: ∃x (x² < 0). Asal: Salah; Negasi: Salah',
      'Negasi: ∀x (x² ≤ 0). Asal: Benar; Negasi: Salah',
      'Negasi: ∃x (x² ≥ 0). Asal: Benar; Negasi: Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari ">" adalah "≤" (bukan "<"!), sehingga ¬(x² > 0) adalah x² ≤ 0. Di D, x = 0 memberi 0² = 0 ≤ 0 sehingga asal Salah dan negasi Benar.',
      whyOthersWrong: [
        'Negasi dari > adalah ≤, dan jika asal dan negasi sama-sama Salah pasti salah.',
        'Kuantor harus dibalik dari ∀ menjadi ∃.',
        'Asal dan negasi tidak mungkin sama-sama Benar.'
      ]
    }
  },
  {
    id: 'mod7_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 1 Slide 13 W10 dengan D = {−2, −1, 0, 1, 2}, tentukan negasi dan nilai kebenaran untuk soal 2: `∃x (x + 3 = 0)`!',
    options: [
      'Negasi: ∀x (x + 3 ≠ 0). Asal: Salah (tidak ada x = −3 di D); Negasi: Benar',
      'Negasi: ∀x (x + 3 ≠ 0). Asal: Benar; Negasi: Salah',
      'Negasi: ∃x (x + 3 ≠ 0). Asal: Salah; Negasi: Benar',
      'Negasi: ∀x (x + 3 = 0). Asal: Salah; Negasi: Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Solusi x + 3 = 0 adalah x = −3, yang tidak ada di D = {−2, −1, 0, 1, 2}. Maka asal Salah dan negasinya ∀x (x + 3 ≠ 0) Benar.',
      whyOthersWrong: [
        '−3 tidak termasuk dalam semesta D yang diberikan.',
        'Kuantor ∃ harus dibalik menjadi ∀.',
        'Persamaan harus dinegasikan menjadi ≠.'
      ]
    }
  },
  {
    id: 'mod7_q020',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 1 bagian kanan Slide 13 W10, tentukan negasi kalimat: "Ada mahasiswa yang tidak hadir tetapi mendapat nilai A." (M: mahasiswa, H: hadir, A: nilai A)',
    options: [
      '∀x ((M(x) ∧ ¬H(x)) → ¬A(x)) — "Semua mahasiswa yang tidak hadir tidak mendapat nilai A."',
      '∃x (M(x) ∧ H(x) ∧ ¬A(x)) — "Ada mahasiswa yang hadir dan tidak mendapat nilai A."',
      '∀x (M(x) → (H(x) ∧ A(x))) — "Semua mahasiswa hadir dan mendapat nilai A."',
      '∃x (M(x) ∧ ¬H(x) ∧ ¬A(x)) — "Ada mahasiswa yang tidak hadir dan tidak mendapat nilai A."'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat asal berbentuk ∃x (M(x) ∧ ¬H(x) ∧ A(x)). Negasinya adalah ∀x ¬(M(x) ∧ ¬H(x) ∧ A(x)) ≡ ∀x ((M(x) ∧ ¬H(x)) → ¬A(x)).',
      whyOthersWrong: [
        'Kuantor ∃ harus berubah menjadi ∀.',
        'Ini terlalu kuat (memaksa semua mahasiswa hadir dan dapat A).',
        'Kuantor lupa dibalik menjadi ∀.'
      ]
    }
  },
  {
    id: 'mod7_q021',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 2 Slide 14 W10 dengan D = bilangan bulat, tentukan negasi dan nilai kebenaran dari `∀x ∃y (y = x + 1)`!',
    options: [
      'Negasi: ∃x ∀y (y ≠ x + 1). Asal: Benar; Negasi: Salah',
      'Negasi: ∃x ∀y (y ≠ x + 1). Asal: Salah; Negasi: Benar',
      'Negasi: ∀x ∃y (y ≠ x + 1). Asal: Benar; Negasi: Salah',
      'Negasi: ∃x ∃y (y ≠ x + 1). Asal: Benar; Negasi: Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk setiap bilangan bulat x, selalu ada bilangan bulat y = x + 1, sehingga asal Benar dan negasinya ∃x ∀y (y ≠ x + 1) bernilai Salah.',
      whyOthersWrong: [
        'Setiap bilangan bulat punya penerus x + 1 sehingga asal Benar.',
        'Kuantor lupa dibalik.',
        'Kuantor kedua harus dibalik menjadi ∀y.'
      ]
    }
  },
  {
    id: 'mod7_q022',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 2 Slide 14 W10 dengan D = bilangan bulat, tentukan negasi dan nilai kebenaran dari `∃x ∀y (x ≤ y)`!',
    options: [
      'Negasi: ∀x ∃y (x > y). Asal: Salah; Negasi: Benar (pilih y = x − 1)',
      'Negasi: ∀x ∃y (x ≥ y). Asal: Salah; Negasi: Benar',
      'Negasi: ∀x ∃y (x > y). Asal: Benar (x = 0); Negasi: Salah',
      'Negasi: ∃x ∀y (x > y). Asal: Salah; Negasi: Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi dari x ≤ y adalah x > y. Pada bilangan bulat tidak ada bilangan terkecil (selalu ada y = x − 1 yang lebih kecil dari x), sehingga asal Salah dan negasi Benar.',
      whyOthersWrong: [
        'Negasi dari ≤ adalah >, bukan ≥.',
        'x = 0 gagal karena ada y = −1 yang lebih kecil dari 0.',
        'Kuantor lupa dibalik.'
      ]
    }
  },
  {
    id: 'mod7_q023',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Menjawab Tantangan Slide 14 W10: apakah nilai `∃x ∀y (x ≤ y)` berubah apabila semesta D = bilangan bulat diganti menjadi D = bilangan asli?',
    options: [
      'Ya, berubah dari Salah (di bilangan bulat) menjadi Benar (di bilangan asli, dengan saksi elemen terkecil x = 1 atau x = 0)',
      'Tidak berubah, tetap Salah karena selalu ada bilangan lebih kecil',
      'Berubah dari Benar menjadi Salah',
      'Tidak berubah, tetap Benar di kedua semesta'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Bilangan bulat tak punya batas bawah sehingga Salah. Sebaliknya bilangan asli memiliki elemen terkecil (1 pada {1,2,3,...}, atau 0 pada {0,1,2,...}), yang lebih kecil atau sama dengan semua bilangan asli lainnya — sehingga menjadi Benar!',
      whyOthersWrong: [
        'Bilangan asli dibatasi dari bawah (tidak memuat bilangan negatif).',
        'Nilai awalnya Salah di bilangan bulat dan menjadi Benar di bilangan asli.',
        'Di bilangan bulat ia Salah.'
      ]
    }
  },
  {
    id: 'mod7_q024',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan 2 no. 3 Slide 14 W10 dengan D = bilangan bulat, tentukan negasi dan nilai kebenaran dari `∀x ∀y (x + y = y + x)`!',
    options: [
      'Negasi: ∃x ∃y (x + y ≠ y + x). Asal: Benar (sifat komutatif); Negasi: Salah',
      'Negasi: ∀x ∀y (x + y ≠ y + x). Asal: Benar; Negasi: Salah',
      'Negasi: ∃x ∀y (x + y ≠ y + x). Asal: Salah; Negasi: Benar',
      'Negasi: ∃x ∃y (x + y = y + x). Asal: Benar; Negasi: Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kedua kuantor ∀ berubah menjadi ∃, dan "=" menjadi "≠". Karena penjumlahan bilangan bulat komutatif, asal Benar dan negasi Salah.',
      whyOthersWrong: [
        'Kedua kuantor harus dibalik.',
        'Kedua kuantor harus dibalik dan sifat komutatif bernilai Benar.',
        'Persamaan harus dinegasikan.'
      ]
    }
  },
  {
    id: 'mod7_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Negasikan ekspresi dengan 3 kuantor: `¬(∀x ∃y ∀z P(x, y, z))`!',
    options: [
      '∃x ∀y ∃z ¬P(x, y, z)',
      '∀x ∃y ∀z ¬P(x, y, z)',
      '∃x ∃y ∃z ¬P(x, y, z)',
      '∃z ∀y ∃x ¬P(x, y, z)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dorong ¬ dari kiri ke kanan melewati tiga kuantor tanpa mengubah urutan (x, y, z): ∀x → ∃x, ∃y → ∀y, ∀z → ∃z, dan P → ¬P.',
      whyOthersWrong: [
        'Kuantor tidak dibalik.',
        'Kuantor tengah ∃y harus menjadi ∀y.',
        'Urutan variabel x, y, z tidak boleh dibalik.'
      ]
    }
  },
  {
    id: 'mod7_q026',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada Slide 5 W10, diberikan D = {1, 2, 3} dan P(x): x² < 5. Mengapa ¬∀x P(x) bernilai Benar?',
    options: [
      'Karena ¬∀x P(x) ≡ ∃x (x² ≥ 5), yang memiliki saksi x = 3 (3² = 9 ≥ 5)',
      'Karena untuk semua x di D berlaku x² ≥ 5',
      'Karena x = 1 gagal memenuhi P(x)',
      'Karena x = 2 tidak ada di D'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W10 menunjukkan untuk D = {1,2,3}, P(1)=B, P(2)=B, P(3)=S, sehingga ¬∀x P(x) ≡ ∃x (x² ≥ 5) bernilai Benar dengan saksi x = 3.',
      whyOthersWrong: [
        'x = 1 dan 2 memenuhi x² < 5.',
        'x = 1 memberi 1 < 5 (Benar).',
        '2 adalah anggota D.'
      ]
    }
  },
  {
    id: 'mod7_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah yang merupakan negasi kalimat yang BENAR dari "Setiap kota punya bandara." (Slide 6 W10)?',
    options: [
      'Ada kota yang tidak punya bandara.',
      'Setiap kota tidak punya bandara.',
      'Semua negara punya bandara.',
      'Tidak ada kota yang tidak punya bandara.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W10 memberi negasi benar: "Ada kota yang tidak punya bandara."',
      whyOthersWrong: [
        '"Setiap kota tidak punya bandara" adalah negasi keliru akibat sekadar menyisipkan kata "tidak".',
        'Mengubah subjek kalimat.',
        'Double negation ini justru kembali berarti setiap kota punya bandara.'
      ]
    }
  },
  {
    id: 'mod7_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apakah negasi dari kalimat "Semua orang tidak menyukai ujian mendadak."?',
    options: [
      'Ada orang yang menyukai ujian mendadak.',
      'Semua orang menyukai ujian mendadak.',
      'Tidak ada orang yang menyukai ujian mendadak.',
      'Ada orang yang tidak menyukai ujian mendadak.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat asal berbentuk ∀x ¬Suka(x). Negasinya: ¬∀x ¬Suka(x) ≡ ∃x ¬(¬Suka(x)) ≡ ∃x Suka(x) ("Ada orang yang menyukai ujian mendadak.").',
      whyOthersWrong: [
        'Negasi dari "semua tidak" adalah "ada yang ya", bukan "semua ya".',
        'Ini ekuivalen dengan kalimat asal.',
        'Ini lebih lemah dari kalimat asal, bukan negasinya.'
      ]
    }
  },
  {
    id: 'mod7_q029',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Negasikan pernyataan: `∀x ∃y ((x < y) ∧ (y < x + 2))`!',
    options: [
      '∃x ∀y ((x ≥ y) ∨ (y ≥ x + 2))',
      '∃x ∀y ((x ≥ y) ∧ (y ≥ x + 2))',
      '∃x ∀y ((x < y) ∨ (y < x + 2))',
      '∀x ∃y ((x ≥ y) ∨ (y ≥ x + 2))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Balik kuantor menjadi ∃x ∀y. Negasikan konjungsi dalam kurung dengan De Morgan: ¬(A ∧ B) ≡ ¬A ∨ ¬B, di mana ¬(x < y) ≡ (x ≥ y) dan ¬(y < x + 2) ≡ (y ≥ x + 2).',
      whyOthersWrong: [
        'Operator ∧ lupa dibalik menjadi ∨ saat menerapkan De Morgan.',
        'Tanda < lupa dibalik menjadi ≥.',
        'Kuantor ∀x ∃y lupa dibalik.'
      ]
    }
  },
  {
    id: 'mod7_q030',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Dengan D = bilangan bulat, apakah nilai kebenaran dari `∀x ∃y (xy = 1)` dan negasinya?',
    options: [
      'Asal: Salah (kontra-contoh x = 2, tidak ada y bulat sehingga 2y = 1); Negasi ∃x ∀y (xy ≠ 1): Benar',
      'Asal: Benar (y = 1/x); Negasi: Salah',
      'Asal: Salah; Negasi: Salah',
      'Asal: Benar; Negasi: Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hati-hati pada semesta D = bilangan bulat! Untuk x = 2 (atau x = 0), tidak ada y bilangan bulat yang memenuhi 2y = 1. Jadi asal Salah dan negasinya Benar.',
      whyOthersWrong: [
        '1/2 bukan bilangan bulat.',
        'Asal dan negasi tidak mungkin bernilai sama.',
        'Asal dan negasi selalu berlawanan.'
      ]
    }
  },
  {
    id: 'mod7_q031',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada D = bilangan real, apakah `∀x ∃y (xy = 1)` bernilai Benar?',
    options: [
      'Tetap Salah, karena untuk x = 0 tidak ada bilangan real y yang memenuhi 0·y = 1',
      'Ya, menjadi Benar karena semua bilangan real punya invers perkalian 1/x',
      'Ya, karena 0·1 = 1',
      'Tidak bisa ditentukan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Meskipun semua x ≠ 0 punya invers 1/x ∈ ℝ, angka x = 0 termasuk bilangan real dan 0·y = 0 ≠ 1 untuk semua y! Jadi x = 0 tetap menjadi kontra-contoh.',
      whyOthersWrong: [
        'Nol adalah pengecualian karena 1/0 tidak terdefinisi.',
        '0 · 1 = 0, bukan 1.',
        'Dapat dipastikan Salah dengan kontra-contoh x = 0.'
      ]
    }
  },
  {
    id: 'mod7_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Negasikan pernyataan implikasi di dalam kuantor bersusun: `¬(∀x ∀y (P(x, y) → Q(x, y)))`!',
    options: [
      '∃x ∃y (P(x, y) ∧ ¬Q(x, y))',
      '∃x ∃y (¬P(x, y) → ¬Q(x, y))',
      '∀x ∀y (P(x, y) ∧ ¬Q(x, y))',
      '∃x ∃y (¬P(x, y) ∨ Q(x, y))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kedua ∀ berubah menjadi ∃, lalu ¬(P → Q) ≡ P ∧ ¬Q.',
      whyOthersWrong: [
        'Negasi implikasi bukan implikasi negasi.',
        'Kuantor lupa dibalik.',
        '¬P ∨ Q ekuivalen dengan P → Q, bukan negasinya.'
      ]
    }
  },
  {
    id: 'mod7_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Misalkan S(x, y) berarti "mahasiswa x menyukai mata kuliah y". Bagaimana arti kalimat `∀x ∃y S(x, y)`?',
    options: [
      'Setiap mahasiswa menyukai minimal satu mata kuliah (bisa berbeda-beda tiap mahasiswa).',
      'Ada satu mata kuliah tertentu yang disukai oleh semua mahasiswa.',
      'Semua mahasiswa menyukai semua mata kuliah.',
      'Ada mahasiswa yang menyukai semua mata kuliah.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '∀x ∃y berarti untuk tiap mahasiswa x, terdapat mata kuliah y yang ia sukai (y bergantung pada x).',
      whyOthersWrong: [
        'Itu adalah arti dari ∃y ∀x S(x, y).',
        'Itu adalah arti dari ∀x ∀y S(x, y).',
        'Itu adalah arti dari ∃x ∀y S(x, y).'
      ]
    }
  },
  {
    id: 'mod7_q034',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Masih dengan S(x, y): "mahasiswa x menyukai mata kuliah y". Bagaimana arti kalimat `∃y ∀x S(x, y)`?',
    options: [
      'Ada minimal satu mata kuliah tertentu yang disukai oleh seluruh mahasiswa.',
      'Setiap mahasiswa menyukai minimal satu mata kuliah.',
      'Tidak ada mahasiswa yang menyukai satu mata kuliah pun.',
      'Setiap mata kuliah disukai oleh minimal satu mahasiswa.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena ∃y di depan, satu mata kuliah y dipilih terlebih dahulu sehingga berlaku untuk ∀x (seluruh mahasiswa).',
      whyOthersWrong: [
        'Itu adalah ∀x ∃y S(x, y).',
        'Itu adalah ¬∃x ∃y S(x, y).',
        'Itu adalah ∀y ∃x S(x, y).'
      ]
    }
  },
  {
    id: 'mod7_q035',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apakah negasi kalimat sehari-hari yang tepat untuk `∀x ∃y S(x, y)` ("Setiap mahasiswa menyukai minimal satu mata kuliah")?',
    options: [
      '∃x ∀y ¬S(x, y) — "Ada mahasiswa yang tidak menyukai satu mata kuliah pun."',
      '∃x ∃y ¬S(x, y) — "Ada mahasiswa yang tidak menyukai suatu mata kuliah."',
      '∀x ∀y ¬S(x, y) — "Semua mahasiswa tidak menyukai semua mata kuliah."',
      '∃y ∀x ¬S(x, y) — "Ada satu mata kuliah yang tidak disukai semua mahasiswa."'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬∀x ∃y S(x, y) ≡ ∃x ∀y ¬S(x, y), yang berarti ada minimal satu mahasiswa x sedemikian sehingga untuk semua mata kuliah y, x tidak menyukai y.',
      whyOthersWrong: [
        'Kuantor kedua lupa dibalik menjadi ∀y.',
        'Kuantor pertama lupa dibalik menjadi ∃x.',
        'Urutan variabel x dan y terbalik.'
      ]
    }
  },
  {
    id: 'mod7_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui `¬∃x ∀y P(x, y)`, manakah bentuk ekuivalennya setelah tanda negasi didorong masuk?',
    options: [
      '∀x ∃y ¬P(x, y)',
      '∃x ∀y ¬P(x, y)',
      '∀x ∀y ¬P(x, y)',
      '∃x ∃y ¬P(x, y)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬∃x ∀y P(x, y) ≡ ∀x ¬∀y P(x, y) ≡ ∀x ∃y ¬P(x, y).',
      whyOthersWrong: [
        'Kuantor lupa dibalik.',
        'Kuantor kedua ∀y harus dibalik menjadi ∃y.',
        'Kuantor pertama ∃x harus dibalik menjadi ∀x.'
      ]
    }
  },
  {
    id: 'mod7_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada D = bilangan bulat, tentukan nilai kebenaran dari `∀x ∀y (x² + y² ≥ 0)` dan `∃x ∀y (x + y = y)`!',
    options: [
      'Keduanya Benar (kuadrat selalu ≥ 0; untuk yang kedua saksi x = 0 memberi 0 + y = y)',
      'Pertama Benar; Kedua Salah',
      'Pertama Salah; Kedua Benar',
      'Keduanya Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'x² ≥ 0 dan y² ≥ 0 sehingga jumlahnya ≥ 0 untuk semua x, y (Benar). Dan untuk x = 0, berlaku 0 + y = y untuk setiap y bulat (Benar).',
      whyOthersWrong: [
        'x = 0 adalah saksi identitas penjumlahan sehingga kedua pernyataan Benar.',
        'Jumlah dua kuadrat tidak mungkin negatif.',
        'Keduanya Benar.'
      ]
    }
  },
  {
    id: 'mod7_q038',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Dengan D = bilangan real, bandingkan `∀x ∃y (x < y²)` dan `∃y ∀x (x < y²)`. Manakah yang Benar?',
    options: [
      '∀x ∃y (x < y²) Benar; ∃y ∀x (x < y²) Salah',
      'Keduanya Benar',
      'Keduanya Salah',
      '∀x ∃y (x < y²) Salah; ∃y ∀x (x < y²) Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk setiap x real, pilih y = |x| + 1 sehingga y² > |x| ≥ x (Benar). Namun tidak ada satu bilangan real tetap y yang kuadratnya lebih besar dari seluruh x real (gagal saat x = y² + 1), sehingga ∃y ∀x Salah.',
      whyOthersWrong: [
        '∃y ∀x (x < y²) gagal saat x = y² + 1.',
        '∀x ∃y (x < y²) Benar karena y boleh dipilih bergantung pada x.',
        'Terbalik.'
      ]
    }
  },
  {
    id: 'mod7_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa pada Slide 11 W10 ditekankan aturan "Urutan variabel tetap" saat menegasikan kuantor bersusun?',
    options: [
      'Karena hanya jenis kuantor (∀ ↔ ∃) yang berubah, sedangkan memindahkan posisi x dan y akan mengubah ketergantungan makna kalimat',
      'Karena variabel y tidak pernah boleh ditulis di depan variabel x',
      'Karena variabel y tidak bisa dinegasikan',
      'Karena simbol ¬ hanya bekerja pada huruf x'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W10 mengingatkan: hanya jenis kuantor yang berubah, posisi x dan y tidak dipindah, karena ∀x ∃y berbeda makna dengan ∃y ∀x.',
      whyOthersWrong: [
        'Dalam pernyataan lain seperti ∃y ∀x P(x,y), y memang ditulis di depan x.',
        'Variabel ikut masuk ke ¬P(x, y).',
        'Simbol ¬ berlaku pada seluruh proposisi atau predikat.'
      ]
    }
  },
  {
    id: 'mod7_q040',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apakah negasi dari "Tidak ada bilangan prima yang lebih besar dari 1000" (P: prima, B: > 1000)?',
    options: [
      'Ada bilangan prima yang lebih besar dari 1000 — ∃x (P(x) ∧ B(x))',
      'Semua bilangan prima lebih besar dari 1000',
      'Semua bilangan prima tidak lebih besar dari 1000',
      'Ada bilangan prima yang tidak lebih besar dari 1000'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat asal berbentuk ¬∃x (P(x) ∧ B(x)). Negasinya (negasi ganda) kembali menjadi ∃x (P(x) ∧ B(x)): "Ada bilangan prima yang lebih besar dari 1000."',
      whyOthersWrong: [
        'Negasi dari "tidak ada" adalah "ada", bukan "semua".',
        'Ini sinonim dengan kalimat asal.',
        'Jika asal salah, "ada yang tidak > 1000" juga benar (misal 2), jadi bukan negasi.'
      ]
    }
  },
  {
    id: 'mod7_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui negasi suatu kalimat berkuantor menghasilkan `∃x ∀y (x · y ≠ 1)`. Kalimat asalnya sebelum dinegasikan adalah...',
    options: [
      '∀x ∃y (x · y = 1)',
      '∃x ∀y (x · y = 1)',
      '∀x ∀y (x · y = 1)',
      '∃x ∃y (x · y = 1)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena ¬(¬A) ≡ A, cukup negasikan kembali ∃x ∀y (x · y ≠ 1) menjadi ∀x ∃y (x · y = 1).',
      whyOthersWrong: [
        'Kuantornya tidak dibalik kembali.',
        'Kuantor kedua harus kembali menjadi ∃y.',
        'Kuantor pertama harus kembali menjadi ∀x.'
      ]
    }
  },
  {
    id: 'mod7_q042',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada himpunan bilangan bulat D = ℤ, manakah dari pernyataan berikut yang bernilai BENAR?',
    options: [
      '∀x ∀y ∃z (x + y = z)',
      '∃z ∀x ∀y (x + y = z)',
      '∀x ∃y (2y = x)',
      '∃x ∀y (x > y)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena bilangan bulat tertutup terhadap penjumlahan, untuk setiap x, y ∈ ℤ selalu ada z = x + y ∈ ℤ.',
      whyOthersWrong: [
        'Tidak ada satu angka z tetap yang sama dengan semua hasil penjumlahan x + y.',
        'Gagal saat x bilangan ganjil (misal x = 1 → y = 0,5 ∉ ℤ).',
        'Tidak ada bilangan bulat terbesar.'
      ]
    }
  },
  {
    id: 'mod7_q043',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Negasikan pernyataan: `∀x ((P(x) ∧ Q(x)) → R(x))`!',
    options: [
      '∃x (P(x) ∧ Q(x) ∧ ¬R(x))',
      '∃x ((¬P(x) ∨ ¬Q(x)) → ¬R(x))',
      '∃x (P(x) ∨ Q(x) ∨ ¬R(x))',
      '∀x (P(x) ∧ Q(x) ∧ ¬R(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '∀ berubah menjadi ∃, lalu ¬((P ∧ Q) → R) ≡ (P ∧ Q) ∧ ¬R ≡ P(x) ∧ Q(x) ∧ ¬R(x).',
      whyOthersWrong: [
        'Lupa menerapkan aturan ¬(A → B) ≡ A ∧ ¬B.',
        'Operator ∧ tidak berubah menjadi ∨ karena anteseden tidak dinegasikan.',
        'Kuantor ∀ lupa diubah menjadi ∃.'
      ]
    }
  },
  {
    id: 'mod7_q044',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam negasi kuantor bersusun Slide 11 W10, `¬(x + y = 0)` berubah menjadi...',
    options: [
      'x + y ≠ 0',
      'x + y > 0',
      'x − y = 0',
      'x + y = 1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W10 mencontohkan langsung: ¬(x + y = 0) menjadi x + y ≠ 0.',
      whyOthersWrong: [
        'Bisa saja x + y < 0, sehingga ≠ lebih tepat daripada hanya >.',
        'Negasi persamaan tidak mengubah tanda + menjadi −.',
        'Tidak memaksa hasil penjumlahan menjadi 1.'
      ]
    }
  },
  {
    id: 'mod7_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apakah negasi yang tepat dari kalimat "Ada siswa yang rajin atau pintar"? (S: siswa, R: rajin, P: pintar)',
    options: [
      '∀x (S(x) → (¬R(x) ∧ ¬P(x))) — "Semua siswa tidak rajin dan tidak pintar."',
      '∀x (S(x) → (¬R(x) ∨ ¬P(x))) — "Semua siswa tidak rajin atau tidak pintar."',
      '∃x (S(x) ∧ ¬R(x) ∧ ¬P(x))',
      '∀x (S(x) ∧ ¬R(x) ∧ ¬P(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat asal: ∃x (S(x) ∧ (R(x) ∨ P(x))). Negasinya: ∀x ¬(S(x) ∧ (R(x) ∨ P(x))) ≡ ∀x (S(x) → ¬(R(x) ∨ P(x))) ≡ ∀x (S(x) → (¬R(x) ∧ ¬P(x))).',
      whyOthersWrong: [
        'Lupa membalik ∨ menjadi ∧ saat menegasikan (R ∨ P).',
        'Kuantor ∃ lupa dibalik menjadi ∀.',
        'Kuantor ∀ harus berpasangan dengan →, bukan ∧.'
      ]
    }
  },
  {
    id: 'mod7_q046',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Diketahui D = {1, 2}. Uraikan pernyataan `∀x ∃y (x ≤ y)` dalam bentuk konjungsi dan disjungsi pada semesta berhingga tersebut!',
    options: [
      '((1 ≤ 1) ∨ (1 ≤ 2)) ∧ ((2 ≤ 1) ∨ (2 ≤ 2))',
      '((1 ≤ 1) ∧ (1 ≤ 2)) ∨ ((2 ≤ 1) ∧ (2 ≤ 2))',
      '((1 ≤ 1) ∧ (1 ≤ 2)) ∧ ((2 ≤ 1) ∧ (2 ≤ 2))',
      '((1 ≤ 1) ∨ (1 ≤ 2)) ∨ ((2 ≤ 1) ∨ (2 ≤ 2))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '∀x menjadi ∧ untuk x = 1 dan x = 2; di dalam masing-masing x, ∃y menjadi ∨ untuk y = 1 dan y = 2. Hasilnya (T ∨ T) ∧ (F ∨ T) = T ∧ T = T.',
      whyOthersWrong: [
        'Ini adalah uraian untuk ∀x ∃y? Tidak, ∨ di luar dan ∧ di dalam adalah uraian dari ∃x ∀y.',
        'Ini adalah uraian dari ∀x ∀y.',
        'Ini adalah uraian dari ∃x ∃y.'
      ]
    }
  },
  {
    id: 'mod7_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika pernyataan asal adalah P dan negasinya adalah ¬P, kondisi mana yang TIDAK MUNGKIN terjadi?',
    options: [
      'P bernilai Benar dan ¬P juga bernilai Benar (atau keduanya sama-sama Salah)',
      'P bernilai Benar dan ¬P bernilai Salah',
      'P bernilai Salah dan ¬P bernilai Benar',
      'P berupa pernyataan kuantor bersusun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 12 W10 menegaskan prinsip pemeriksaan: "tepat satu dari pernyataan dan negasinya bernilai benar."',
      whyOthersWrong: [
        'Ini kondisi sah ketika P benar.',
        'Ini kondisi sah ketika P salah.',
        'Pernyataan kuantor bersusun tetap memiliki satu nilai kebenaran berlawanan dengan negasinya.'
      ]
    }
  },
  {
    id: 'mod7_q048',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Negasikan pernyataan: "Setiap komputer di lab terhubung ke internet dan memiliki antivirus." (K: komputer di lab, I: terhubung internet, V: punya antivirus)',
    options: [
      'Ada komputer di lab yang tidak terhubung ke internet atau tidak memiliki antivirus.',
      'Semua komputer di lab tidak terhubung ke internet dan tidak memiliki antivirus.',
      'Ada komputer di lab yang tidak terhubung ke internet dan tidak memiliki antivirus.',
      'Tidak ada komputer di lab yang memiliki antivirus.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬∀x (K(x) → (I(x) ∧ V(x))) ≡ ∃x (K(x) ∧ ¬(I(x) ∧ V(x))) ≡ ∃x (K(x) ∧ (¬I(x) ∨ ¬V(x))). Cukup salah satu syarat gagal (atau) pada minimal satu komputer.',
      whyOthersWrong: [
        'Ini terlalu kuat dan memakai ∀.',
        'Jika suatu komputer terhubung internet tetapi tidak punya antivirus, kalimat asal sudah salah; syarat "dan" terlalu sempit untuk negasinya.',
        'Menghilangkan syarat koneksi internet.'
      ]
    }
  },
  {
    id: 'mod7_q049',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah pasangan yang saling bernegasi dengan benar menurut tabel Slide 6 W10?',
    options: [
      '"Semua mahasiswa lulus." ↔ "Ada mahasiswa yang tidak lulus."',
      '"Semua mahasiswa lulus." ↔ "Semua mahasiswa tidak lulus."',
      '"Ada bilangan prima yang genap." ↔ "Ada bilangan prima yang tidak genap."',
      '"Beberapa soal ujian mudah." ↔ "Beberapa soal ujian tidak mudah."'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W10 menetapkan pasangan negasi benar: "Semua mahasiswa lulus" ↔ "Ada mahasiswa yang tidak lulus."',
      whyOthersWrong: [
        '"Semua tidak lulus" tercatat di kolom NEGASI KELIRU.',
        '"Ada yang tidak genap" tercatat di kolom NEGASI KELIRU.',
        '"Beberapa tidak mudah" tercatat di kolom NEGASI KELIRU.'
      ]
    }
  },
  {
    id: 'mod7_q050',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada D = bilangan real, manakah nilai kebenaran yang benar untuk `∀x ∀y ((x ≠ 0 ∧ y ≠ 0) → (xy ≠ 0))`?',
    options: [
      'Benar (hasil kali dua bilangan real tak nol selalu tak nol)',
      'Salah (kontra-contoh x = 1, y = −1)',
      'Salah (kontra-contoh x = 0, y = 0)',
      'Bukan proposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam bilangan real tidak ada pembagi nol: jika x ≠ 0 dan y ≠ 0 maka xy ≠ 0 (Benar). Kasus x = 0 atau y = 0 membuat anteseden Salah sehingga implikasi tetap Benar.',
      whyOthersWrong: [
        '1 × (−1) = −1 ≠ 0, sehingga bukan kontra-contoh.',
        'x = 0 membuat anteseden (x ≠ 0 ∧ y ≠ 0) bernilai False.',
        'Kedua variabel terikat kuantor ∀.'
      ]
    }
  }
];
