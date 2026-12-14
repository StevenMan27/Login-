const MOD = 'Tautologi, Kontradiksi, dan Kontingensi';

export const questionsMod4 = [
  {
    id: 'mod4_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa definisi dari Tautologi?',
    options: [
      'Proposisi majemuk yang kolom hasilnya bernilai Benar (T) pada semua baris tabel kebenaran',
      'Proposisi majemuk yang bernilai Salah pada semua baris tabel kebenaran',
      'Proposisi majemuk yang bernilai T pada sebagian baris dan F pada sebagian lainnya',
      'Kalimat terbuka yang belum memiliki nilai kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W4 mendefinisikan tautologi sebagai proposisi majemuk yang bernilai T pada semua baris tabel kebenaran.',
      whyOthersWrong: [
        'Bernilai F pada semua baris adalah definisi kontradiksi.',
        'Campuran T dan F adalah definisi kontingensi.',
        'Kalimat terbuka bukan proposisi majemuk.'
      ]
    }
  },
  {
    id: 'mod4_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Hukum logika klasik yang diwakili oleh tautologi p ∨ ¬p disebut...',
    options: [
      'Hukum Excluded Middle (Eksklusi Tertium)',
      'Hukum Absorpsi',
      'Hukum De Morgan',
      'Hukum Kontraposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W4 menyebut p ∨ ¬p sebagai contoh klasik hukum excluded middle.',
      whyOthersWrong: [
        'Hukum Absorpsi berbentuk p ∨ (p ∧ q) ≡ p.',
        'Hukum De Morgan membalik ∧ dan ∨ saat dinegasikan.',
        'Kontraposisi berbentuk p → q ≡ ¬q → ¬p.'
      ]
    }
  },
  {
    id: 'mod4_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Istilah lain yang menggambarkan sifat Kontradiksi dalam Slide 5 & 8 W4 adalah...',
    options: [
      'Unsatisfiable (tidak pernah dapat dipenuhi)',
      'Valid (selalu benar)',
      'Satisfiable tetapi tidak valid',
      'Ekuivalen universal'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W4 menyebut kontradiksi sebagai proposisi yang tidak pernah dapat dipenuhi (unsatisfiable) karena selalu F.',
      whyOthersWrong: [
        'Valid adalah sifat milik tautologi.',
        'Satisfiable tetapi tidak valid adalah sifat milik kontingensi.',
        'Ekuivalensi adalah relasi antara dua proposisi, bukan klasifikasi kontradiksi.'
      ]
    }
  },
  {
    id: 'mod4_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan definisi Kontingensi?',
    options: [
      'Proposisi majemuk yang bernilai T pada sebagian baris dan F pada sebagian baris lainnya',
      'Proposisi yang selalu bernilai T apa pun nilai variabelnya',
      'Proposisi yang selalu bernilai F di semua baris',
      'Proposisi yang hanya memiliki satu baris pada tabel kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W4 mendefinisikan kontingensi sebagai proposisi yang kolom hasilnya memuat T dan F (bergantung pada variabel).',
      whyOthersWrong: [
        'Selalu bernilai T adalah tautologi.',
        'Selalu bernilai F adalah kontradiksi.',
        'Tabel kebenaran proposisi minimal memiliki 2^1 = 2 baris.'
      ]
    }
  },
  {
    id: 'mod4_q005',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh 1 Slide 4 W4, formula ((p → q) ∧ ¬q) → ¬p termasuk jenis proposisi apa?',
    options: [
      'Tautologi (mewakili pola sah Modus Tollens)',
      'Kontradiksi',
      'Kontingensi',
      'Kalimat terbuka'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk semua 4 kombinasi (p, q), formula implikasi ((p → q) ∧ ¬q) → ¬p selalu bernilai T, yang merupakan bentuk tautologis Modus Tollens.',
      whyOthersWrong: [
        'Tidak pernah bernilai F di baris manapun.',
        'Karena seluruh barisnya T, bukan campuran T dan F.',
        'Semua variabel sudah dirangkum dalam tabel kebenaran proposisi majemuk.'
      ]
    }
  },
  {
    id: 'mod4_q006',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 3 W4, formula (p ∧ (p → q)) → q merupakan contoh tautologi yang berkaitan dengan aturan...',
    options: [
      'Modus Ponens',
      'Silogisme Disjungtif',
      'Hukum Identitas',
      'Kesesatan Logika'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p benar DAN p → q benar, maka q pasti benar — itulah bentuk implikasi tautologis dari aturan Modus Ponens.',
      whyOthersWrong: [
        'Silogisme Disjungtif melibatkan p ∨ q dan ¬p.',
        'Hukum Identitas berkaitan dengan p ∧ T ≡ p.',
        'Justru merupakan bentuk penalaran yang valid, bukan kesesatan.'
      ]
    }
  },
  {
    id: 'mod4_q007',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa p ↔ ¬p selalu merupakan kontradiksi?',
    options: [
      'Karena p dan ¬p selalu memiliki nilai kebenaran yang berlawanan pada setiap baris',
      'Karena biimplikasi selalu bernilai F untuk semua proposisi',
      'Karena p harus selalu bernilai F',
      'Karena negasi hanya berlaku jika q ada'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W4 menjelaskan p ↔ ¬p adalah kontradiksi karena p dan ¬p selalu berbeda nilai (T↔F = F dan F↔T = F).',
      whyOthersWrong: [
        'Biimplikasi p ↔ p justru bernilai True (tautologi).',
        'Meski p bernilai T maupun F, p ↔ ¬p tetap False.',
        'Negasi berlaku pada satu variabel p saja.'
      ]
    }
  },
  {
    id: 'mod4_q008',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa (p → q) ∧ p ∧ ¬q disebut kontradiksi pada Slide 6 W4?',
    options: [
      'Karena melanggar Modus Ponens (memaksa p → q benar dan p benar, tetapi q salah)',
      'Karena mengandung dua variabel berbeda',
      'Karena operator implikasi tidak boleh digabung dengan konjungsi',
      'Karena hasilnya T pada baris p = F, q = F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p = T dan q = F maka p → q = F; pada kombinasi lain p = F atau ¬q = F. Jadi konjungsi ketiganya selalu F.',
      whyOthersWrong: [
        'Banyak formula 2 variabel merupakan tautologi atau kontingensi.',
        'Implikasi dan konjungsi sah digabungkan.',
        'Saat p = F, q = F, suku "∧ p" membuat seluruh konjungsi bernilai F.'
      ]
    }
  },
  {
    id: 'mod4_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 7 W4, ekspresi (p ∨ q) → p diklasifikasikan sebagai kontingensi. Pada baris manakah ekspresi ini bernilai False?',
    options: [
      'Hanya saat p = False dan q = True',
      'Hanya saat p = True dan q = False',
      'Saat p = False dan q = False',
      'Saat p = True dan q = True'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ketika p = F dan q = T, p ∨ q = T, sehingga (p ∨ q) → p menjadi T → F = False. Di tiga baris lainnya hasilnya True.',
      whyOthersWrong: [
        'Saat p = T, q = F: T → T = True.',
        'Saat p = F, q = F: F → F = True.',
        'Saat p = T, q = T: T → T = True.'
      ]
    }
  },
  {
    id: 'mod4_q010',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah sifat yang tepat untuk Kontingensi menurut tabel perbandingan di Slide 8 W4?',
    options: [
      'Terpenuhi (satisfiable), tetapi tidak valid',
      'Valid dan tidak terpenuhi',
      'Tidak terpenuhi (unsatisfiable)',
      'Selalu menghasilkan nilai F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W4 menulis sifat Tautologi = Valid, Kontradiksi = Tidak terpenuhi, dan Kontingensi = Terpenuhi, tetapi tidak valid.',
      whyOthersWrong: [
        'Valid berarti selalu T (tautologi), yang tidak mungkin sekaligus tidak terpenuhi.',
        'Tidak terpenuhi adalah milik kontradiksi.',
        'Kontingensi memuat campuran T dan F.'
      ]
    }
  },
  {
    id: 'mod4_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 1 Slide 9 W4: (p ∧ q) → (p ∨ q)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Bukan proposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setiap kali p ∧ q benar (p=T, q=T), p ∨ q pasti benar juga. Sehingga T → F tidak pernah terjadi; seluruh 4 baris bernilai T (Tautologi).',
      whyOthersWrong: [
        'Tidak pernah bernilai F di baris mana pun.',
        'Karena seluruh 4 baris bernilai T, tidak ada nilai F.',
        'Merupakan proposisi majemuk yang valid.'
      ]
    }
  },
  {
    id: 'mod4_q012',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 2 Slide 9 W4: (p ∨ q) ∧ ¬p ∧ ¬q!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Menurut De Morgan, ¬p ∧ ¬q ≡ ¬(p ∨ q). Sehingga formula tersebut menjadi (p ∨ q) ∧ ¬(p ∨ q) yang selalu bernilai F (Kontradiksi).',
      whyOthersWrong: [
        'Tidak pernah bernilai T pada baris manapun.',
        'Semua barisnya F, tidak ada campuran T dan F.',
        'Valid adalah istilah untuk tautologi.'
      ]
    }
  },
  {
    id: 'mod4_q013',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 3 Slide 9 W4: p → ¬p!',
    options: [
      'Kontingensi',
      'Tautologi',
      'Kontradiksi',
      'Unsatisfiable'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p = T maka T → F = False; jika p = F maka F → T = True. Karena memuat T dan F, formula ini adalah kontingensi.',
      whyOthersWrong: [
        'Saat p = T nilainya False, sehingga bukan tautologi.',
        'Saat p = F nilainya True, sehingga bukan kontradiksi.',
        'Unsatisfiable sama dengan kontradiksi, padahal formula ini terpenuhi saat p = F.'
      ]
    }
  },
  {
    id: 'mod4_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 4 Slide 9 W4: (p → q) ↔ (¬q → ¬p)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Tidak terpenuhi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬q → ¬p adalah kontraposisi dari p → q sehingga keduanya selalu memiliki nilai kebenaran identik. Biimplikasi dua formula ekuivalen selalu menghasilkan tautologi.',
      whyOthersWrong: [
        'Kedua sisi tidak pernah berlawanan nilai.',
        'Seluruh 4 baris bernilai T, bukan campuran.',
        'Karena selalu T, ia valid dan terpenuhi.'
      ]
    }
  },
  {
    id: 'mod4_q015',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 5 Slide 9 W4: ¬(p ∧ q) ∧ p ∧ q!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ekspresi ini memiliki bentuk ¬A ∧ A dengan A = (p ∧ q), sehingga selalu bernilai False di semua baris (Kontradiksi).',
      whyOthersWrong: [
        'Tidak mungkin A dan ¬A benar bersamaan.',
        'Seluruh 4 barisnya bernilai F.',
        'Valid berarti selalu T.'
      ]
    }
  },
  {
    id: 'mod4_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan Latihan no. 6 Slide 9 W4: (p → q) → (q → p)!',
    options: [
      'Kontingensi',
      'Tautologi',
      'Kontradiksi',
      'Unsatisfiable'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = F dan q = T, p → q = T tetapi q → p = F, sehingga T → F = False. Pada tiga baris lainnya hasilnya True. Campuran T dan F berarti Kontingensi.',
      whyOthersWrong: [
        'Bernilai False saat p = F, q = T, sehingga bukan tautologi.',
        'Bernilai True saat p = T, q = T, sehingga bukan kontradiksi.',
        'Karena ada baris yang bernilai True, ia satisfiable (terpenuhi).'
      ]
    }
  },
  {
    id: 'mod4_q017',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa hasil negasi dari sebuah Tautologi, dan apa hasil negasi dari sebuah Kontradiksi?',
    options: [
      'Negasi tautologi adalah kontradiksi; negasi kontradiksi adalah tautologi',
      'Keduanya selalu menjadi kontingensi',
      'Negasi tautologi tetap tautologi; negasi kontradiksi menjadi kontingensi',
      'Negasi tidak memengaruhi nilai kebenaran tautologi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ringkasan Slide 10 W4 menyatakan: "Negasi membalik tautologi menjadi kontradiksi, dan sebaliknya."',
      whyOthersWrong: [
        'Membalik semua T menjadi semua F menghasilkan kontradiksi, bukan kontingensi.',
        'Negasi membalik semua nilai pada setiap baris.',
        'Negasi justru mengubah seluruh nilai T menjadi F.'
      ]
    }
  },
  {
    id: 'mod4_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana hasil negasi dari sebuah Kontingensi?',
    options: [
      'Tetap menjadi Kontingensi',
      'Pasti menjadi Tautologi',
      'Pasti menjadi Kontradiksi',
      'Tidak memiliki tabel kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena kontingensi memiliki minimal satu baris T dan satu baris F, maka negasinya juga memiliki minimal satu baris F dan satu baris T — tetap kontingensi.',
      whyOthersWrong: [
        'Hanya kontradiksi yang negasinya menjadi tautologi.',
        'Hanya tautologi yang negasinya menjadi kontradiksi.',
        'Tabel kebenaran negasi tinggal membalik tiap baris.'
      ]
    }
  },
  {
    id: 'mod4_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika A adalah tautologi dan B adalah kontradiksi, maka klasifikasi dari A ∨ B adalah...',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Tidak tentu'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'A selalu bernilai T dan B selalu F. Menurut Hukum Identitas/Dominasi, T ∨ F selalu bernilai T (Tautologi).',
      whyOthersWrong: [
        'Disjungsi dengan tautologi selalu menghasilkan tautologi.',
        'Tidak ada baris bernilai F.',
        'Nilainya konstan T.'
      ]
    }
  },
  {
    id: 'mod4_q020',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika A adalah tautologi dan B adalah kontradiksi, maka klasifikasi dari A ∧ B adalah...',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'T ∧ F selalu menghasilkan F di setiap baris sehingga merupakan kontradiksi.',
      whyOthersWrong: [
        'Tidak mungkin T karena B selalu bernilai F.',
        'Tidak ada baris yang menghasilkan T.',
        'Valid berarti selalu T.'
      ]
    }
  },
  {
    id: 'mod4_q021',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Jika A adalah tautologi dan B adalah kontingensi, apakah klasifikasi dari B → A?',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Unsatisfiable'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena konsekuen A selalu bernilai T, maka B → T selalu bernilai T baik saat B = T maupun B = F (T → T = T, F → T = T).',
      whyOthersWrong: [
        'Tidak pernah terjadi T → F karena A selalu T.',
        'Tidak ada baris bernilai F.',
        'B → A selalu bernilai T.'
      ]
    }
  },
  {
    id: 'mod4_q022',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Jika A adalah tautologi dan B adalah kontingensi, apakah klasifikasi dari A → B?',
    options: [
      'Kontingensi (bernilai sama dengan B)',
      'Tautologi',
      'Kontradiksi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena A selalu T, maka T → B bernilai T jika B = T dan bernilai F jika B = F. Jadi nilai kebenarannya persis mengikuti kontingensi B.',
      whyOthersWrong: [
        'Saat B = F, hasilnya T → F = F.',
        'Saat B = T, hasilnya T → T = T.',
        'Tidak valid karena memuat baris F.'
      ]
    }
  },
  {
    id: 'mod4_q023',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam pemrograman, kondisi `if (x > 10 && x < 5)` akan menyebabkan...',
    options: [
      'Dead code (kode di dalam blok if tidak pernah dieksekusi karena kondisi merupakan kontradiksi)',
      'Blok if selalu dieksekusi untuk semua angka x',
      'Program mengeksekusi blok if untuk angka negatif',
      'Kondisi tersebut merupakan tautologi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tidak ada bilangan x yang bisa sekaligus > 10 dan < 5, sehingga kondisi tersebut selalu False (kontradiksi / unsatisfiable).',
      whyOthersWrong: [
        'Kondisi tidak pernah bernilai True.',
        'Angka negatif gagal pada syarat x > 10.',
        'Justru kebalikannya, ini adalah kontradiksi.'
      ]
    }
  },
  {
    id: 'mod4_q024',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam pemrograman, kondisi `if (x >= 0 || x < 0)` pada tipe bilangan bulat adalah contoh...',
    options: [
      'Tautologi (selalu True untuk setiap bilangan)',
      'Kontradiksi',
      'Kontingensi',
      'Dead code'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setiap bilangan real/bulat pasti memenuhi x >= 0 atau x < 0, sehingga kondisi disjungsi ini selalu bernilai True (tautologi).',
      whyOthersWrong: [
        'Tidak ada bilangan bulat yang membuat kedua syarat salah bersamaan.',
        'Tidak pernah menghasilkan False untuk bilangan bulat/real.',
        'Blok kode di dalamnya justru selalu dijalankan.'
      ]
    }
  },
  {
    id: 'mod4_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan ekspresi (p ∧ q) ∧ ¬p dari Slide 6 W4:',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W4 mencontohkan (p ∧ q) ∧ ¬p sebagai kontradiksi karena memuat p dan lawannya (¬p) dalam satu rantai konjungsi.',
      whyOthersWrong: [
        'Tidak mungkin p dan ¬p bernilai True bersamaan.',
        'Seluruh 4 barisnya bernilai F.',
        'Valid berarti selalu T.'
      ]
    }
  },
  {
    id: 'mod4_q026',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan formula ¬(p ∨ ¬p). Apakah klasifikasinya?',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Identitas'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p ∨ ¬p adalah tautologi, negasinya ¬(p ∨ ¬p) adalah kontradiksi (Slide 6 W4).',
      whyOthersWrong: [
        'Negasi dari tautologi bukan tautologi.',
        'Semua barisnya bernilai F.',
        'Identitas bukan kategori klasifikasi tiga jenis proposisi.'
      ]
    }
  },
  {
    id: 'mod4_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika ekspresi P → Q adalah sebuah tautologi, apa kesimpulan paling tepat?',
    options: [
      'Setiap kali P bernilai T, Q dijamin bernilai T (implikasi logis)',
      'P dan Q pasti sama-sama kontradiksi',
      'Q harus selalu bernilai F',
      'P pasti selalu bernilai T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Agar P → Q selalu T di semua baris, tidak boleh pernah ada baris di mana P = T tetapi Q = F.',
      whyOthersWrong: [
        'Bisa saja P dan Q keduanya kontingensi (misal P = p ∧ q, Q = p ∨ q).',
        'Jika Q selalu F dan P bisa T, maka P → Q bernilai F.',
        'P boleh bernilai F (misal p ∧ ¬p → q tetap tautologi).'
      ]
    }
  },
  {
    id: 'mod4_q028',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah di antara ekspresi berikut yang merupakan TAUTOLOGI?',
    options: [
      'p → (p ∨ q)',
      '(p ∨ q) → p',
      '(p → q) → p',
      'p ↔ ¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika p = T, maka p ∨ q pasti T sehingga T → T = T; jika p = F, maka F → (p ∨ q) = T. Jadi seluruh baris bernilai T.',
      whyOthersWrong: [
        'Bernilai F saat p = F, q = T (kontingensi).',
        'Saat p = F, q = T: (F → T) → F = T → F = F (kontingensi).',
        'Selalu bernilai F (kontradiksi).'
      ]
    }
  },
  {
    id: 'mod4_q029',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah di antara ekspresi berikut yang merupakan KONTRADIKSI?',
    options: [
      '(p → q) ∧ (p ∧ ¬q)',
      '(p → q) ∨ (p ∧ ¬q)',
      'p → (q → p)',
      'p ∨ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p ∧ ¬q ≡ ¬(p → q), mengkonjungsikan (p → q) dengan negasinya sendiri selalu bernilai F.',
      whyOthersWrong: [
        '(p → q) ∨ ¬(p → q) adalah tautologi.',
        'p → (q → p) adalah tautologi (dibuktikan di W3).',
        'p ∨ q adalah kontingensi (T di 3 baris, F di 1 baris).'
      ]
    }
  },
  {
    id: 'mod4_q030',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di antara ekspresi berikut yang merupakan KONTINGENSI?',
    options: [
      'p → q',
      'p ∨ ¬p',
      'p ∧ ¬p',
      '((p → q) ∧ ¬q) → ¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W4 mencontohkan p → q sebagai kontingensi karena bernilai T pada 3 baris dan F pada 1 baris (T, F).',
      whyOthersWrong: [
        'p ∨ ¬p adalah tautologi.',
        'p ∧ ¬p adalah kontradiksi.',
        '((p → q) ∧ ¬q) → ¬p adalah tautologi (Contoh 1 Slide 4).'
      ]
    }
  },
  {
    id: 'mod4_q031',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berapa banyak baris pada kolom hasil yang harus bernilai True agar sebuah formula 3 variabel disebut Tautologi?',
    options: [
      'Semua 8 baris',
      'Minimal 7 baris',
      'Minimal 4 baris',
      'Minimal 1 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Syarat tautologi adalah seluruh baris (100% baris, yakni 8 dari 8 baris untuk 3 variabel) bernilai T.',
      whyOthersWrong: [
        'Jika ada 1 baris saja bernilai F, maka formula tersebut termasuk kontingensi.',
        '4 baris True dan 4 baris False adalah kontingensi.',
        'Minimal 1 baris True adalah definisi satisfiable (terpenuhi), mencakup kontingensi maupun tautologi.'
      ]
    }
  },
  {
    id: 'mod4_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika sebuah formula 2 variabel memiliki kolom hasil: T, T, T, F. Termasuk kategori apakah formula ini?',
    options: [
      'Kontingensi',
      'Tautologi',
      'Kontradiksi',
      'Ekuivalensi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena kolom hasil memuat campuran T dan F (meski hanya 1 baris yang F), formula tersebut adalah kontingensi.',
      whyOthersWrong: [
        'Tautologi mewajibkan keempat baris bernilai T.',
        'Kontradiksi mewajibkan keempat baris bernilai F.',
        'Ekuivalensi membandingkan dua formula, bukan klasifikasi satu kolom hasil.'
      ]
    }
  },
  {
    id: 'mod4_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 5 W4, kesalahan apa yang terjadi pada gambar tabel `slide5_image3.png` di materi aslinya?',
    options: [
      'Kolom ¬q keliru ditulis T, F, T, F (sama dengan q) alih-alih F, T, F, T',
      'Kolom p seluruhnya ditulis F',
      'Jumlah baris tabel hanya 2 baris padahal ada 2 variabel',
      'Judul tabel tertukar dengan Kontingensi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam gambar tabel Slide 5 W4.pptx, kolom q dan ¬q identik (T, F, T, F), yang merupakan kesalahan ketik pada tabel sumber.',
      whyOthersWrong: [
        'Kolom p tetap T, T, F, F.',
        'Tabel memiliki 4 baris untuk 2 variabel.',
        'Judul slide sudah benar 5.2 Kontradiksi.'
      ]
    }
  },
  {
    id: 'mod4_q034',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Klasifikasikan proposisi: (p → q) ∨ (q → p)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Tidak terpenuhi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(¬p ∨ q) ∨ (¬q ∨ p) ≡ (¬p ∨ p) ∨ (q ∨ ¬q) ≡ T ∨ T ≡ T. Untuk dua proposisi p dan q apa pun, salah satu dari p → q atau q → p pasti benar!',
      whyOthersWrong: [
        'Tidak mungkin kedua implikasi salah secara bersamaan.',
        'Tidak ada baris bernilai False.',
        'Karena selalu T, proposisi ini valid.'
      ]
    }
  },
  {
    id: 'mod4_q035',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Klasifikasikan proposisi: (p ↔ q) ∧ (p ∧ ¬q)!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Agar p ∧ ¬q = T, harus p = T dan q = F. Namun saat p = T dan q = F, p ↔ q bernilai F. Jadi kedua sisi tidak pernah bisa T bersamaan (Kontradiksi).',
      whyOthersWrong: [
        'Selalu bernilai F pada semua 4 baris.',
        'Tidak ada kombinasi (p, q) yang menghasilkan T.',
        'Valid hanya untuk tautologi.'
      ]
    }
  },
  {
    id: 'mod4_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di antara pernyataan berikut yang bernilai BENAR tentang hubungan tautologi, kontradiksi, dan kontingensi?',
    options: [
      'Setiap tautologi pasti satisfiable (terpenuhi), tetapi tidak setiap formula yang satisfiable adalah tautologi',
      'Setiap formula yang satisfiable pasti merupakan tautologi',
      'Kontradiksi merupakan bagian dari kontingensi',
      'Tautologi dan kontingensi sama-sama memiliki minimal satu baris F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Satisfiable berarti "minimal ada satu baris bernilai T". Tautologi punya semua baris T (jelas satisfiable), sementara kontingensi juga satisfiable tetapi bukan tautologi.',
      whyOthersWrong: [
        'Kontingensi bersifat satisfiable, tetapi bukan tautologi.',
        'Kontradiksi tidak pernah T, sedangkan kontingensi punya minimal satu T dan satu F.',
        'Tautologi tidak memiliki baris F sama sekali.'
      ]
    }
  },
  {
    id: 'mod4_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan proposisi: (p ∧ q) ↔ (q ∧ p)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Unsatisfiable'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p ∧ q ≡ q ∧ p (Hukum Komutatif), biimplikasi dua proposisi yang ekuivalen selalu merupakan Tautologi.',
      whyOthersWrong: [
        'Kedua sisi selalu sama nilainya, tidak pernah berlawanan.',
        'Tidak ada baris bernilai F.',
        'Selalu T berarti valid dan satisfiable.'
      ]
    }
  },
  {
    id: 'mod4_q038',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan proposisi: ¬(p ↔ q) ↔ (p ↔ ¬q)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Bukan proposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬(p ↔ q) bernilai T saat p ≠ q; demikian pula p ↔ ¬q bernilai T tepat saat p ≠ q. Karena keduanya selalu bernilai sama, biimplikasinya adalah Tautologi.',
      whyOthersWrong: [
        'Kedua sisi identik di seluruh 4 baris.',
        'Tidak ada baris bernilai F.',
        'Merupakan proposisi majemuk yang valid.'
      ]
    }
  },
  {
    id: 'mod4_q039',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika suatu proposisi majemuk P disebut "valid", dalam istilah tabel kebenaran hal itu berarti P adalah...',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Variabel bebas'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 & 10 W4 menghubungkan istilah "Valid" langsung dengan Tautologi (semua baris T).',
      whyOthersWrong: [
        'Kontradiksi disebut tidak terpenuhi (unsatisfiable).',
        'Kontingensi disebut terpenuhi tetapi tidak valid.',
        'Variabel bebas bukan proposisi.'
      ]
    }
  },
  {
    id: 'mod4_q040',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh 1 Slide 4 W4: ((p → q) ∧ ¬q) → ¬p, berapakah nilai dari kolom tengah (p → q) ∧ ¬q saat p = F dan q = F?',
    options: [
      'True (T)',
      'False (F)',
      'Tidak terdefinisi',
      'Sama dengan p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = F dan q = F: p → q = T, dan ¬q = T. Maka (p → q) ∧ ¬q = T ∧ T = True. Lalu ¬p = T, sehingga T → T = True.',
      whyOthersWrong: [
        'F → F bernilai T dan ¬F bernilai T, sehingga konjungsinya T.',
        'Nilainya terdefinisi jelas.',
        'p = F, sedangkan hasil konjungsi adalah T.'
      ]
    }
  },
  {
    id: 'mod4_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh 1 Slide 4 W4: ((p → q) ∧ ¬q) → ¬p, pada baris mana saja (p → q) ∧ ¬q bernilai False?',
    options: [
      'Saat (p=T, q=T), (p=T, q=F), dan (p=F, q=T)',
      'Hanya saat (p=F, q=F)',
      'Di semua 4 baris',
      'Tidak di baris mana pun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat q = T, ¬q = F sehingga konjungsi menjadi F (baris TT dan FT). Saat p = T dan q = F, p → q = F sehingga konjungsi juga F (baris TF). Hanya baris (F, F) yang menghasilkan T.',
      whyOthersWrong: [
        'Di baris (F, F) justru bernilai True.',
        'Baris keempat bernilai True.',
        'Ada 3 baris yang bernilai False.'
      ]
    }
  },
  {
    id: 'mod4_q042',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Diketahui formula F(p, q) adalah kontradiksi. Apakah hasil dari F(p, q) → (p ∧ ¬q)?',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Sama dengan ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena anteseden F(p, q) selalu bernilai False, maka implikasi False → (apapun) selalu bernilai True di semua baris (Tautologi)!',
      whyOthersWrong: [
        'Implikasi dengan anteseden selalu False tidak pernah menghasilkan False.',
        'Seluruh barisnya bernilai T, bukan campuran.',
        'Nilainya konstan T, tidak bergantung pada q.'
      ]
    }
  },
  {
    id: 'mod4_q043',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Diketahui formula T(p, q) adalah tautologi. Apakah hasil dari (p ∨ q) ↔ T(p, q)?',
    options: [
      'Kontingensi (ekuivalen dengan p ∨ q)',
      'Tautologi',
      'Kontradiksi',
      'Selalu False'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Biimplikasi dengan konstanta T menghasilkan nilai ekspresi pasangannya sendiri: (p ∨ q) ↔ T ≡ p ∨ q, yang bernilai T di 3 baris dan F di 1 baris (Kontingensi).',
      whyOthersWrong: [
        'Saat p = F dan q = F, F ↔ T bernilai F.',
        'Saat p = T, T ↔ T bernilai T.',
        'Hanya 1 baris yang bernilai False.'
      ]
    }
  },
  {
    id: 'mod4_q044',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan ekspresi: ¬p ∧ (p ∨ q) ∧ ¬q!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬p ∧ ¬q ≡ ¬(p ∨ q). Digabung dengan (p ∨ q) membentuk ¬(p ∨ q) ∧ (p ∨ q) yang selalu False (Kontradiksi).',
      whyOthersWrong: [
        'Tidak ada pasangan (p, q) yang membuat semua suku T.',
        'Semua 4 baris bernilai F.',
        'Valid berarti semua baris T.'
      ]
    }
  },
  {
    id: 'mod4_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan ekspresi: (p ∧ ¬p) → (q ∨ ¬q)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Tidak terpenuhi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Anteseden (p ∧ ¬p) selalu F dan konsekuen (q ∨ ¬q) selalu T. Implikasi F → T selalu bernilai True di semua baris (Tautologi).',
      whyOthersWrong: [
        'F → T bernilai T, bukan F.',
        'Semua baris bernilai T.',
        'Tautologi pasti terpenuhi (valid).'
      ]
    }
  },
  {
    id: 'mod4_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan ekspresi: (q ∨ ¬q) → (p ∧ ¬p)!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Anteseden (q ∨ ¬q) selalu T dan konsekuen (p ∧ ¬p) selalu F. Implikasi T → F selalu bernilai False di seluruh baris (Kontradiksi).',
      whyOthersWrong: [
        'T → F bernilai F.',
        'Semua baris bernilai F.',
        'Tidak valid karena selalu F.'
      ]
    }
  },
  {
    id: 'mod4_q047',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika suatu argumen dinyatakan dalam bentuk implikasi (Premis₁ ∧ Premis₂ ∧ ... ∧ Premisₙ) → Kesimpulan, maka argumen itu valid jika implikasi tersebut berupa...',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Kalimat terbuka'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Argumen valid berarti tidak pernah ada kasus seluruh premis T tetapi kesimpulan F — artinya implikasi (konjungsi premis → kesimpulan) harus selalu T (tautologi).',
      whyOthersWrong: [
        'Jika kontradiksi, maka seluruh premis selalu T sementara kesimpulan selalu F (sangat invalid).',
        'Jika kontingensi, berarti ada baris kritis di mana premis T tetapi kesimpulan F (argumen tidak valid).',
        'Argumen tersusun dari proposisi, bukan kalimat terbuka tak terikat.'
      ]
    }
  },
  {
    id: 'mod4_q048',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Klasifikasikan ekspresi p ∨ (p → q)!',
    options: [
      'Tautologi',
      'Kontradiksi',
      'Kontingensi',
      'Unsatisfiable'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∨ (¬p ∨ q) ≡ (p ∨ ¬p) ∨ q ≡ T ∨ q ≡ T. Seluruh baris bernilai T!',
      whyOthersWrong: [
        'Saat p = F, ¬p = T membuat (p → q) bernilai T, sehingga tidak pernah F.',
        'Semua baris bernilai T.',
        'Selalu T berarti valid dan satisfiable.'
      ]
    }
  },
  {
    id: 'mod4_q049',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Klasifikasikan ekspresi (p → q) ∧ (q → p) ∧ (p ⊕ q), di mana ⊕ berarti XOR (bernilai T jika p ≠ q)!',
    options: [
      'Kontradiksi',
      'Tautologi',
      'Kontingensi',
      'Valid'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(p → q) ∧ (q → p) ekuivalen dengan (p ↔ q) yang bernilai T saat p = q. Sedangkan (p ⊕ q) bernilai T saat p ≠ q. Mengkonjungsikan keduanya selalu menghasilkan F!',
      whyOthersWrong: [
        'Tidak ada pasangan nilai yang membuat p = q sekaligus p ≠ q.',
        'Semua 4 baris bernilai F.',
        'Valid berarti semua baris T.'
      ]
    }
  },
  {
    id: 'mod4_q050',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa syarat minimal agar suatu proposisi majemuk dikatakan "terpenuhi" (satisfiable)?',
    options: [
      'Terdapat minimal satu baris dalam tabel kebenarannya yang bernilai True (mencakup Tautologi dan Kontingensi)',
      'Semua barisnya harus bernilai False',
      'Semua barisnya harus bernilai True',
      'Jumlah baris T harus sama persis dengan jumlah baris F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Proposisi satisfiable jika ada minimal satu penugasan variabel yang membuatnya bernilai T. Tautologi dan kontingensi memenuhi syarat ini, sedangkan kontradiksi tidak.',
      whyOthersWrong: [
        'Semua baris False adalah unsatisfiable (kontradiksi).',
        'Semua baris True adalah syarat valid/tautologi, bukan syarat minimal satisfiable.',
        'Kontingensi dengan 3 baris T dan 1 baris F tetap satisfiable.'
      ]
    }
  }
];
