const MOD = 'Ekuivalensi Logika & Hukum Penyederhanaan';

export const questionsMod3 = [
  {
    id: 'mod3_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan dua proposisi majemuk P dan Q dikatakan ekuivalen secara logika (P ≡ Q)?',
    options: [
      'Jika keduanya memiliki nilai kebenaran yang sama untuk setiap kemungkinan nilai variabelnya',
      'Jika keduanya memiliki jumlah huruf dan simbol yang persis sama',
      'Jika keduanya bernilai True pada minimal satu baris saja',
      'Jika P dan Q selalu menggunakan operator yang sama'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 2–3 W3 mendefinisikan P ≡ Q berarti keduanya memiliki nilai kebenaran sama pada seluruh baris kemungkinan variabelnya.',
      whyOthersWrong: [
        'Ekspresi seperti p → q dan ¬p ∨ q simbolnya berbeda tetapi tetap ekuivalen.',
        'Sama pada satu baris saja belum cukup; harus identik di seluruh baris tabel kebenaran.',
        'Operatornya boleh berbeda (misalnya → diubah ke ∨ dan ¬).'
      ]
    }
  },
  {
    id: 'mod3_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa hubungan antara pernyataan P ≡ Q dengan biimplikasi P ↔ Q?',
    options: [
      'P ≡ Q jika dan hanya jika P ↔ Q merupakan sebuah tautologi (selalu T)',
      'P ≡ Q jika dan hanya jika P ↔ Q merupakan sebuah kontradiksi (selalu F)',
      'P ≡ Q tidak ada hubungannya dengan operator biimplikasi',
      'P ≡ Q berlaku jika P ↔ Q bernilai T pada baris pertama saja'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena biimplikasi bernilai T saat kedua sisinya bernilai sama, maka P dan Q sama di semua baris berarti P ↔ Q selalu T (tautologi).',
      whyOthersWrong: [
        'Jika P ↔ Q selalu F, berarti P dan Q justru selalu berlawanan (negasi satu sama lain).',
        'Materi Slide 3–4 W3 menjelaskan keterkaitan erat keduanya.',
        'Harus T di seluruh baris, bukan hanya baris pertama.'
      ]
    }
  },
  {
    id: 'mod3_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut Hukum Identitas, berapakah hasil penyederhanaan dari p ∧ T dan p ∨ F?',
    options: [
      'p ∧ T ≡ p  dan  p ∨ F ≡ p',
      'p ∧ T ≡ T  dan  p ∨ F ≡ F',
      'p ∧ T ≡ F  dan  p ∨ F ≡ T',
      'p ∧ T ≡ ¬p  dan  p ∨ F ≡ ¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'T adalah elemen identitas untuk konjungsi (∧) dan F adalah elemen identitas untuk disjungsi (∨), sehingga nilainya tetap p.',
      whyOthersWrong: [
        'Itu tertukar dengan hasil Hukum Dominasi (p ∨ T ≡ T dan p ∧ F ≡ F).',
        'Hasilnya mengikuti nilai p, tidak menjadi kebalikan atau terbalik konstan.',
        'Identitas mempertahankan nilai p, bukan menegaskannya menjadi ¬p.'
      ]
    }
  },
  {
    id: 'mod3_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa hasil dari p ∧ F dan p ∨ T menurut Hukum Dominasi?',
    options: [
      'p ∧ F ≡ F  dan  p ∨ T ≡ T',
      'p ∧ F ≡ p  dan  p ∨ T ≡ p',
      'p ∧ F ≡ T  dan  p ∨ T ≡ F',
      'p ∧ F ≡ ¬p  dan  p ∨ T ≡ ¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Konjungsi dengan F (kontradiksi) selalu F, dan disjungsi dengan T (tautologi) selalu T.',
      whyOthersWrong: [
        'Elemen F pada ∧ dan T pada ∨ mendominasi nilai p.',
        'Tanda T dan F-nya terbalik.',
        'Hukum dominasi menghasilkan konstanta logika F atau T, bukan ¬p.'
      ]
    }
  },
  {
    id: 'mod3_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Nama hukum yang menyatakan bahwa p ∧ p ≡ p dan p ∨ p ≡ p adalah...',
    options: [
      'Hukum Idempoten',
      'Hukum Absorpsi',
      'Hukum Asosiatif',
      'Hukum Komutatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W3 menamai p ∧ p ≡ p dan p ∨ p ≡ p sebagai Hukum Idempoten.',
      whyOthersWrong: [
        'Hukum Absorpsi berbentuk p ∧ (p ∨ q) ≡ p atau p ∨ (p ∧ q) ≡ p.',
        'Hukum Asosiatif berkaitan dengan pengelompokan tanda kurung pada 3 variabel.',
        'Hukum Komutatif berkaitan dengan pertukaran posisi (p ∧ q ≡ q ∧ p).'
      ]
    }
  },
  {
    id: 'mod3_q006',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut Hukum Negasi pada Slide 7 W3, apakah hasil dari p ∧ ¬p dan p ∨ ¬p?',
    options: [
      'p ∧ ¬p ≡ F  dan  p ∨ ¬p ≡ T',
      'p ∧ ¬p ≡ T  dan  p ∨ ¬p ≡ F',
      'p ∧ ¬p ≡ p  dan  p ∨ ¬p ≡ ¬p',
      'Keduanya sama-sama bernilai p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Proposisi dan negasinya tidak mungkin sama-sama benar (sehingga ∧ menghasilkan F), dan salah satunya pasti benar (sehingga ∨ menghasilkan T).',
      whyOthersWrong: [
        'Terbalik: konjungsi menghasilkan kontradiksi (F), disjungsi menghasilkan tautologi (T).',
        'Hasilnya konstanta F dan T, tidak bergantung pada p.',
        'Nilainya konstan F dan T, bukan p.'
      ]
    }
  },
  {
    id: 'mod3_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah bentuk yang benar untuk kedua Hukum De Morgan?',
    options: [
      '¬(p ∧ q) ≡ ¬p ∨ ¬q  dan  ¬(p ∨ q) ≡ ¬p ∧ ¬q',
      '¬(p ∧ q) ≡ ¬p ∧ ¬q  dan  ¬(p ∨ q) ≡ ¬p ∨ ¬q',
      '¬(p ∧ q) ≡ p ∨ q  dan  ¬(p ∨ q) ≡ p ∧ q',
      '¬(p ∧ q) ≡ ¬p → ¬q  dan  ¬(p ∨ q) ≡ ¬p ↔ ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum De Morgan menegasikan setiap komponen sekaligus membalik operator konjungsi (∧) menjadi disjungsi (∨) dan sebaliknya.',
      whyOthersWrong: [
        'Operator ∧ dan ∨ lupa dibalik.',
        'Komponen p dan q lupa dinegasikan.',
        'Bukan mengubah menjadi operator implikasi maupun biimplikasi.'
      ]
    }
  },
  {
    id: 'mod3_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Bentuk manakah yang merupakan Hukum Absorpsi?',
    options: [
      'p ∧ (p ∨ q) ≡ p  dan  p ∨ (p ∧ q) ≡ p',
      'p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)',
      '(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)',
      '¬(¬p) ≡ p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W3 mencantumkan p ∧ (p ∨ q) ≡ p dan p ∨ (p ∧ q) ≡ p sebagai dua bentuk Hukum Absorpsi.',
      whyOthersWrong: [
        'Ini adalah Hukum Distributif.',
        'Ini adalah Hukum Asosiatif.',
        'Ini adalah Hukum Negasi Ganda.'
      ]
    }
  },
  {
    id: 'mod3_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dua bentuk ekuivalensi untuk Implikasi (p → q) pada Slide 9 W3 adalah...',
    options: [
      '¬p ∨ q  dan  ¬q → ¬p (kontraposisi)',
      'p ∨ ¬q  dan  q → p',
      '¬p ∧ q  dan  ¬p → ¬q',
      'p ∧ ¬q  dan  q ↔ p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p → q ekuivalen dengan disjungsi ¬p ∨ q maupun dengan kontraposisinya ¬q → ¬p.',
      whyOthersWrong: [
        'p ∨ ¬q ekuivalen dengan q → p (konvers), bukan p → q.',
        '¬p → ¬q adalah invers, tidak ekuivalen dengan p → q.',
        'p ∧ ¬q adalah negasi dari p → q, bukan ekuivalennya.'
      ]
    }
  },
  {
    id: 'mod3_q010',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Menurut Slide 9 W3, biimplikasi p ↔ q ekuivalen dengan...',
    options: [
      '(p → q) ∧ (q → p)  dan  (p ∧ q) ∨ (¬p ∧ ¬q)',
      '(p → q) ∨ (q → p)  dan  (p ∨ q) ∧ (¬p ∨ ¬q)',
      '¬p ∨ q  dan  p ∧ ¬q',
      'p ⊕ q  dan  ¬(p ∧ q)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ↔ q bernilai benar jika implikasi dua arah (p → q) ∧ (q → p) benar, atau ketika p dan q sama-sama T (p ∧ q) atau sama-sama F (¬p ∧ ¬q).',
      whyOthersWrong: [
        'Penghubung tengah pada bentuk pertama harus ∧, bukan ∨.',
        '¬p ∨ q adalah implikasi, bukan biimplikasi.',
        'p ⊕ q (XOR) justru kebalikan dari biimplikasi.'
      ]
    }
  },
  {
    id: 'mod3_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ¬(p ∨ ¬q) ∨ (¬p ∧ q) berdasarkan Contoh Penyederhanaan 1 pada Slide 10 W3!',
    options: [
      '¬p ∧ q',
      'p ∧ ¬q',
      '¬p ∨ q',
      'T (Tautologi)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'De Morgan: (¬p ∧ ¬¬q) ∨ (¬p ∧ q); Negasi ganda: (¬p ∧ q) ∨ (¬p ∧ q); Idempoten: ¬p ∧ q.',
      whyOthersWrong: [
        'Negasi dari ¬q menjadi q (bukan tetap ¬q), dan p menjadi ¬p.',
        'Operator utamanya tetap ∧ setelah penyederhanaan Idempoten.',
        'Saat p = T, nilainya False, sehingga bukan tautologi.'
      ]
    }
  },
  {
    id: 'mod3_q012',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada langkah pertama penyederhanaan ¬(p ∨ ¬q) ∨ (¬p ∧ q) menjadi (¬p ∧ ¬¬q) ∨ (¬p ∧ q), hukum apakah yang diterapkan?',
    options: [
      'Hukum De Morgan',
      'Hukum Idempoten',
      'Hukum Absorpsi',
      'Hukum Dominasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tanda negasi di luar kurung ¬(p ∨ ¬q) disebarkan masuk dan membalik ∨ menjadi ∧ menggunakan Hukum De Morgan.',
      whyOthersWrong: [
        'Hukum Idempoten dipakai pada langkah terakhir untuk menggabungkan dua suku yang identik.',
        'Tidak ada pola p ∧ (p ∨ q) yang diserap di langkah ini.',
        'Tidak ada konstanta T atau F.'
      ]
    }
  },
  {
    id: 'mod3_q013',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Hasil akhir penyederhanaan ekspresi p → (q → p) pada Slide 11 W3 adalah...',
    options: [
      'T (Tautologi)',
      'F (Kontradiksi)',
      'p ∧ q',
      '¬p ∨ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p → (q → p) ≡ ¬p ∨ (¬q ∨ p) ≡ (¬p ∨ p) ∨ ¬q ≡ T ∨ ¬q ≡ T.',
      whyOthersWrong: [
        'T ∨ ¬q menghasilkan T menurut Hukum Dominasi, bukan F.',
        'Ekspresi tersebut konstan T, tidak bergantung pada p ∧ q.',
        '¬p ∨ q adalah p → q, bukan p → (q → p).'
      ]
    }
  },
  {
    id: 'mod3_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada penyederhanaan p → (q → p) di Slide 11 W3, perubahan dari T ∨ ¬q menjadi T menggunakan hukum...',
    options: [
      'Hukum Dominasi',
      'Hukum Identitas',
      'Hukum Negasi',
      'Hukum Komutatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum Dominasi menyatakan bahwa p ∨ T ≡ T (atau T ∨ ¬q ≡ T).',
      whyOthersWrong: [
        'Hukum Identitas adalah dengan F pada disjungsi (p ∨ F ≡ p).',
        'Hukum Negasi mengubah (¬p ∨ p) menjadi T pada langkah sebelumnya.',
        'Hukum Komutatif mengubah urutan ¬q ∨ p menjadi p ∨ ¬q.'
      ]
    }
  },
  {
    id: 'mod3_q015',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah hukum yang mengubah p ∧ (q ∨ r) menjadi (p ∧ q) ∨ (p ∧ r)?',
    options: [
      'Hukum Distributif',
      'Hukum Asosiatif',
      'Hukum Komutatif',
      'Hukum De Morgan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Menyebarkan operator ∧ terhadap ∨ disebut Hukum Distributif.',
      whyOthersWrong: [
        'Hukum Asosiatif hanya menggeser tanda kurung pada operator yang sama.',
        'Hukum Komutatif menukar posisi dua operan.',
        'Hukum De Morgan berkaitan dengan distribusi tanda negasi.'
      ]
    }
  },
  {
    id: 'mod3_q016',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada latihan Slide 12 W3 no. 5 tertulis: "(p ∨ ~q) ∧ (r ∨ ¬q) ≡ (p ∧ r) ∨ ¬r". Mengapa pernyataan di slide tersebut KELIRU?',
    options: [
      'Menurut Hukum Distributif, ruas kanan seharusnya (p ∧ r) ∨ ¬q, bukan ∨ ¬r',
      'Karena simbol ∧ tidak boleh didistribusikan terhadap ∨',
      'Karena simbol ~q tidak pernah bisa digabung dengan ¬q',
      'Karena hasil yang benar adalah p ∧ q ∧ r'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Faktor persekutuannya adalah "∨ ¬q", sehingga (p ∨ ¬q) ∧ (r ∨ ¬q) ≡ (p ∧ r) ∨ ¬q. Uji p=F, q=F, r=T menunjukkan ruas kiri T tetapi (p ∧ r) ∨ ¬r bernilai F.',
      whyOthersWrong: [
        'Hukum Distributif berlaku dua arah antara ∧ dan ∨.',
        'Simbol ~ dan ¬ keduanya mewakili negasi, masalah utamanya ada pada huruf r vs q di ruas kanan.',
        '(p ∨ ¬q) ∧ (r ∨ ¬q) bernilai T saat q=F bahkan jika p=r=F, sehingga tidak sama dengan p ∧ q ∧ r.'
      ]
    }
  },
  {
    id: 'mod3_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika dalam kode program tertulis `!(isAdmin || isEditor)`, bentuk ekuivalennya menurut Hukum De Morgan adalah...',
    options: [
      '!isAdmin && !isEditor',
      '!isAdmin || !isEditor',
      'isAdmin && !isEditor',
      '!isAdmin && isEditor'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum De Morgan ¬(p ∨ q) ≡ ¬p ∧ ¬q mengubah OR (||) menjadi AND (&&) dan menegasi kedua variabel.',
      whyOthersWrong: [
        'Operator OR (||) lupa dibalik menjadi AND (&&).',
        'isAdmin lupa dinegasikan.',
        'isEditor lupa dinegasikan.'
      ]
    }
  },
  {
    id: 'mod3_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah ekspresi yang ekuivalen dengan ¬(p → q)?',
    options: [
      'p ∧ ¬q',
      '¬p ∧ q',
      '¬p → ¬q',
      'p ∨ ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena p → q ≡ ¬p ∨ q, maka ¬(p → q) ≡ ¬(¬p ∨ q) ≡ ¬(¬p) ∧ ¬q ≡ p ∧ ¬q.',
      whyOthersWrong: [
        '¬p ∧ q adalah negasi dari q → p, bukan p → q.',
        '¬p → ¬q adalah invers, tidak sama dengan negasi implikasi.',
        'p ∨ ¬q ekuivalen dengan q → p.'
      ]
    }
  },
  {
    id: 'mod3_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ekspresi (p ∧ q) ∨ (p ∧ ¬q) menggunakan hukum ekuivalensi!',
    options: [
      'p',
      'q',
      'p ∨ q',
      'F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan Hukum Distributif: p ∧ (q ∨ ¬q). Hukum Negasi memberi p ∧ T. Hukum Identitas menghasilkan p.',
      whyOthersWrong: [
        'q saling meniadakan karena muncul bersama ¬q.',
        'Saat p = F dan q = T, ekspresi awal bernilai F sedangkan p ∨ q bernilai T.',
        'Saat p = T, ekspresi bernilai T, sehingga bukan F.'
      ]
    }
  },
  {
    id: 'mod3_q020',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bentuk sederhana dari ¬(¬p ∧ ¬q) adalah...',
    options: [
      'p ∨ q',
      'p ∧ q',
      '¬p ∨ ¬q',
      'p → q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'De Morgan menghasilkan ¬¬p ∨ ¬¬q, lalu Negasi Ganda menyederhanakannya menjadi p ∨ q.',
      whyOthersWrong: [
        'Tanda ∧ harus dibalik menjadi ∨.',
        'Negasi ganda menghilangkan tanda ¬.',
        'p → q setara dengan ¬p ∨ q, bukan p ∨ q.'
      ]
    }
  },
  {
    id: 'mod3_q021',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada pembuktian p → q ≡ ¬p ∨ q dengan tabel kebenaran (Slide 5 W3), bagaimanakah urutan nilai kebenaran kedua kolom tersebut untuk (TT, TF, FT, FF)?',
    options: [
      'T, F, T, T',
      'T, T, F, T',
      'T, F, F, T',
      'F, T, T, T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p → q hanya False saat p=T dan q=F (baris kedua), sehingga urutannya adalah T, F, T, T.',
      whyOthersWrong: [
        'Baris kedua seharusnya F dan baris ketiga T.',
        'Urutan ini milik biimplikasi (↔).',
        'Urutan ini milik NAND ¬(p ∧ q).'
      ]
    }
  },
  {
    id: 'mod3_q022',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ekspresi p ∧ (¬p ∨ q) menggunakan hukum distributif dan negasi!',
    options: [
      'p ∧ q',
      'p ∨ q',
      '¬p ∧ q',
      'F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Distributif: (p ∧ ¬p) ∨ (p ∧ q) ≡ F ∨ (p ∧ q) ≡ p ∧ q.',
      whyOthersWrong: [
        'Saat p = T, q = F: p ∧ (¬p ∨ q) = T ∧ F = F, sedangkan p ∨ q = T.',
        'Suku (p ∧ ¬p) menjadi F dan hilang.',
        'Saat p = T, q = T, nilainya T, jadi bukan kontradiksi F.'
      ]
    }
  },
  {
    id: 'mod3_q023',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ekspresi p ∨ (¬p ∧ q)!',
    options: [
      'p ∨ q',
      'p ∧ q',
      '¬p ∨ q',
      'T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Distributif: (p ∨ ¬p) ∧ (p ∨ q) ≡ T ∧ (p ∨ q) ≡ p ∨ q.',
      whyOthersWrong: [
        'Saat p = T, q = F: p ∨ (¬p ∧ q) = T, sedangkan p ∧ q = F.',
        'Saat p = T, q = F: nilainya T, tetapi ¬p ∨ q = F.',
        'Saat p = F, q = F: nilainya F, bukan T.'
      ]
    }
  },
  {
    id: 'mod3_q024',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah di antara ekspresi berikut yang TIDAK ekuivalen dengan p → q?',
    options: [
      'q → p',
      '¬q → ¬p',
      '¬p ∨ q',
      '¬(p ∧ ¬q)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'q → p adalah konvers dari p → q. Saat p = F dan q = T, p → q = T sedangkan q → p = F.',
      whyOthersWrong: [
        '¬q → ¬p adalah kontraposisi yang selalu ekuivalen dengan p → q.',
        '¬p ∨ q adalah definisi disjungsi yang ekuivalen dengan p → q.',
        'Menurut De Morgan, ¬(p ∧ ¬q) ≡ ¬p ∨ q ≡ p → q.'
      ]
    }
  },
  {
    id: 'mod3_q025',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Simbol lain yang sering digunakan untuk menuliskan P ≡ Q adalah...',
    options: [
      'P ⇔ Q',
      'P ∧ Q',
      'P ⊕ Q',
      'P ⊢ F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 2–3 W3 mencatat bahwa P ≡ Q juga dapat ditulis P ⇔ Q.',
      whyOthersWrong: [
        'P ∧ Q adalah operator konjungsi biasa.',
        'P ⊕ Q adalah disjungsi eksklusif (XOR).',
        'P ⊢ F tidak melambangkan ekuivalensi.'
      ]
    }
  },
  {
    id: 'mod3_q026',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apakah ekspresi (p → q) ∧ (p → r) ekuivalen dengan p → (q ∧ r)?',
    options: [
      'Ya, ekuivalen',
      'Tidak, karena operator implikasi tidak bisa digabung',
      'Tidak, karena hasilnya berbeda saat p = False',
      'Hanya ekuivalen jika q = r'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(p → q) ∧ (p → r) ≡ (¬p ∨ q) ∧ (¬p ∨ r) ≡ ¬p ∨ (q ∧ r) ≡ p → (q ∧ r). Terbukti ekuivalen dengan Hukum Implikasi dan Distributif!',
      whyOthersWrong: [
        'Melalui konversi ke ¬p ∨ q, hukum distributif berlaku.',
        'Saat p = F, kedua ekspresi sama-sama bernilai True.',
        'Berlaku untuk semua kombinasi p, q, dan r.'
      ]
    }
  },
  {
    id: 'mod3_q027',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Manakah ekspresi yang ekuivalen dengan (p → r) ∧ (q → r)?',
    options: [
      '(p ∨ q) → r',
      '(p ∧ q) → r',
      'r → (p ∨ q)',
      '¬r → (p ∧ q)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(¬p ∨ r) ∧ (¬q ∨ r) ≡ (¬p ∧ ¬q) ∨ r ≡ ¬(p ∨ q) ∨ r ≡ (p ∨ q) → r.',
      whyOthersWrong: [
        '(p ∧ q) → r ekuivalen dengan (p → r) ∨ (q → r), bukan konjungsinya.',
        'Arah implikasi terbalik.',
        'Jika p=T, q=F, r=F, (p→r)∧(q→r) = F∧T = F, sedangkan ¬r → (p∧q) = T → F = F — coba p=F, q=F, r=F: ruas asal T∧T=T, sedangkan T→F=F.'
      ]
    }
  },
  {
    id: 'mod3_q028',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam penyederhanaan logika, hukum apa yang menyatakan bahwa p ∨ (q ∨ r) ≡ (p ∨ q) ∨ r?',
    options: [
      'Hukum Asosiatif',
      'Hukum Komutatif',
      'Hukum Absorpsi',
      'Hukum Idempoten'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pengubahan posisi tanda kurung pada operator yang sama (∨ atau ∧) disebut Hukum Asosiatif.',
      whyOthersWrong: [
        'Hukum Komutatif menukar urutan operan, bukan hanya kurung.',
        'Hukum Absorpsi menyerap suku dalam kurung.',
        'Hukum Idempoten menggabungkan dua suku yang sama.'
      ]
    }
  },
  {
    id: 'mod3_q029',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ¬(p ∨ q) ∨ (¬p ∧ ¬q)!',
    options: [
      '¬p ∧ ¬q  (atau ¬(p ∨ q))',
      'p ∧ q',
      '¬p ∨ ¬q',
      'T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan De Morgan, ¬(p ∨ q) ≡ ¬p ∧ ¬q. Lalu dengan Hukum Idempoten, (¬p ∧ ¬q) ∨ (¬p ∧ ¬q) ≡ ¬p ∧ ¬q.',
      whyOthersWrong: [
        'Saat p = T, q = T, hasilnya False.',
        'Negasi dari disjungsi adalah konjungsi negasi (∧), bukan disjungsi negasi (∨).',
        'Bukan tautologi karena bernilai False saat p = T.'
      ]
    }
  },
  {
    id: 'mod3_q030',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui P ≡ Q dan Q ≡ R, apakah kesimpulan yang sah?',
    options: [
      'P ≡ R (ekuivalensi bersifat transitif)',
      'P ≡ ¬R',
      'P ∧ R ≡ F',
      'Tidak ada kesimpulan yang dapat ditarik'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena kolom kebenaran P sama dengan Q, dan Q sama dengan R di seluruh baris, maka kolom kebenaran P pasti sama dengan R.',
      whyOthersWrong: [
        'Nilainya sama, bukan berlawanan.',
        'Jika P dan R keduanya True di suatu baris, P ∧ R = True.',
        'Sifat transitivitas selalu berlaku untuk kesamaan nilai kebenaran.'
      ]
    }
  },
  {
    id: 'mod3_q031',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Latihan no. 4 pada Slide 12 W3 meminta membuktikan (p ↔ q) ↔ r ≡ p ↔ (q ↔ r). Mengapa ekuivalensi ini bernilai benar?',
    options: [
      'Karena operator biimplikasi (↔) bersifat asosiatif',
      'Karena biimplikasi selalu bernilai True di seluruh 8 baris',
      'Karena biimplikasi sama dengan implikasi (→)',
      'Karena kedua sisi selalu bernilai False'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Baik (p ↔ q) ↔ r maupun p ↔ (q ↔ r) bernilai True tepat ketika jumlah variabel bernilai True adalah 1 atau 3 (ganjil), sehingga ↔ bersifat asosiatif.',
      whyOthersWrong: [
        'Nilai akhirnya campuran T dan F (kontingensi), bukan selalu True.',
        'Implikasi (→) justru TIDAK bersifat asosiatif ((p → q) → r ≢ p → (q → r)).',
        'Nilainya tidak selalu False.'
      ]
    }
  },
  {
    id: 'mod3_q032',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Apakah operator implikasi (→) bersifat asosiatif, yakni apakah (p → q) → r ≡ p → (q → r)?',
    options: [
      'Tidak ekuivalen (uji p = F, q = F, r = F memberi hasil berbeda)',
      'Ya, selalu ekuivalen seperti biimplikasi',
      'Ya, menurut Hukum Asosiatif pada Slide 8',
      'Tidak ekuivalen hanya jika p = T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = F, q = F, r = F: (F → F) → F = T → F = False, sedangkan F → (F → F) = F → T = True. Jadi TIDAK ekuivalen.',
      whyOthersWrong: [
        'Asosiatif berlaku untuk ∧, ∨, ↔, dan ⊕, tetapi tidak untuk →.',
        'Slide 8 W3 hanya mencantumkan Hukum Asosiatif untuk ∧ dan ∨.',
        'Saat p = T justru kedua sisi bernilai sama di semua kombinasi (q, r)!'
      ]
    }
  },
  {
    id: 'mod3_q033',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berdasarkan Hukum Negasi Ganda, apakah penyederhanaan dari ¬(¬(¬p))?',
    options: [
      '¬p',
      'p',
      'T',
      'F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬(¬(¬p)) ≡ ¬(p) ≡ ¬p karena dua negasi paling dalam saling meniadakan dan menyisakan satu ¬.',
      whyOthersWrong: [
        'Tiga tanda negasi (ganjil) tidak hilang seluruhnya.',
        'Nilainya masih bergantung pada p.',
        'Bukan konstanta False.'
      ]
    }
  },
  {
    id: 'mod3_q034',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika dalam kondisi program tertulis `if (a > 0 || (a > 0 && b > 0))`, hukum apa yang membuktikan kondisi tersebut dapat disederhanakan menjadi `if (a > 0)`?',
    options: [
      'Hukum Absorpsi',
      'Hukum De Morgan',
      'Hukum Implikasi',
      'Hukum Kontraposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Bentuk p ∨ (p ∧ q) ≡ p adalah Hukum Absorpsi langsung.',
      whyOthersWrong: [
        'Tidak ada operator negasi yang disebarkan.',
        'Tidak ada operator implikasi.',
        'Tidak ada kontraposisi.'
      ]
    }
  },
  {
    id: 'mod3_q035',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sederhanakan ¬(p → ¬q) menjadi bentuk konjungsi tanpa tanda implikasi!',
    options: [
      'p ∧ q',
      'p ∧ ¬q',
      '¬p ∧ q',
      '¬p ∨ ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '¬(p → ¬q) ≡ ¬(¬p ∨ ¬q) ≡ p ∧ ¬(¬q) ≡ p ∧ q.',
      whyOthersWrong: [
        '¬q ikut dinegasikan menjadi q.',
        'p yang di luar menjadi tidak ternegasi setelah De Morgan pada ¬p.',
        'Hasil akhirnya berbentuk konjungsi, bukan disjungsi.'
      ]
    }
  },
  {
    id: 'mod3_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah yang merupakan penyederhanaan dari (p ∨ F) ∧ (q ∨ T)?',
    options: [
      'p',
      'q',
      'p ∧ q',
      'T'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum Identitas: (p ∨ F) ≡ p. Hukum Dominasi: (q ∨ T) ≡ T. Lalu p ∧ T ≡ p (Identitas).',
      whyOthersWrong: [
        'q terserap oleh T melalui Hukum Dominasi.',
        'q sudah hilang menjadi T.',
        'Hasil akhirnya bergantung pada p.'
      ]
    }
  },
  {
    id: 'mod3_q037',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Tentukan hasil penyederhanaan dari (p ∧ T) ∨ (q ∧ F)!',
    options: [
      'p',
      'q',
      'F',
      'p ∨ q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∧ T ≡ p (Identitas) dan q ∧ F ≡ F (Dominasi). Maka p ∨ F ≡ p (Identitas).',
      whyOthersWrong: [
        'q menghilang karena dikonjungsikan dengan F.',
        'Karena masih ada p ∨ F, nilainya mengikuti p.',
        'q sudah bernilai F pada suku kedua.'
      ]
    }
  },
  {
    id: 'mod3_q038',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana cara menyederhanakan ekspresi ¬(p ∨ ¬p) menggunakan hukum ekuivalensi?',
    options: [
      'Hukum Negasi mengubah (p ∨ ¬p) menjadi T, lalu ¬T menjadi F',
      'Hukum Dominasi menghasilkan p',
      'Hukum Identitas menghasilkan T',
      'Hukum Absorpsi menghasilkan ¬p'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'p ∨ ¬p ≡ T (Hukum Negasi), sehingga ¬(p ∨ ¬p) ≡ ¬T ≡ F (atau lewat De Morgan: ¬p ∧ p ≡ F).',
      whyOthersWrong: [
        'Hasilnya konstan F, bukan p.',
        'Hasilnya F, bukan T.',
        'Tidak bernilai ¬p.'
      ]
    }
  },
  {
    id: 'mod3_q039',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Hukum Komutatif pada Slide 8 W3 menyatakan bahwa...',
    options: [
      'p ∧ q ≡ q ∧ p  dan  p ∨ q ≡ q ∨ p',
      'p → q ≡ q → p',
      'p ∧ (q ∨ r) ≡ (p ∧ q) ∨ r',
      '¬(p ∧ q) ≡ ¬p ∧ ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum Komutatif berlaku untuk konjungsi (∧) dan disjungsi (∨), serta biimplikasi (↔).',
      whyOthersWrong: [
        'Implikasi TIDAK komutatif (p → q ≢ q → p).',
        'Menggabungkan ∧ dan ∨ tanpa distribusi tidak sah.',
        'De Morgan membalik operator ∧ menjadi ∨.'
      ]
    }
  },
  {
    id: 'mod3_q040',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Latihan no. 2 pada Slide 12 W3 meminta membuktikan ¬q ∧ p ≡ p ∧ ¬q. Hukum apakah yang langsung membuktikan ini dalam satu langkah?',
    options: [
      'Hukum Komutatif',
      'Hukum De Morgan',
      'Hukum Absorpsi',
      'Hukum Dominasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pertukaran urutan dua operan pada konjungsi (A ∧ B ≡ B ∧ A) adalah Hukum Komutatif.',
      whyOthersWrong: [
        'Tidak ada penyebaran negasi ke luar/dalam kurung.',
        'Tidak ada penyerapan variabel kedua.',
        'Tidak ada konstanta T atau F.'
      ]
    }
  },
  {
    id: 'mod3_q041',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Sederhanakan ekspresi (p → q) ∧ (p → ¬q)!',
    options: [
      '¬p',
      'p',
      '¬q',
      'F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(¬p ∨ q) ∧ (¬p ∨ ¬q) ≡ ¬p ∨ (q ∧ ¬q) ≡ ¬p ∨ F ≡ ¬p.',
      whyOthersWrong: [
        'Jika p = T, salah satu dari q atau ¬q pasti F sehingga implikasinya F.',
        'Nilai q dan ¬q saling meniadakan menjadi F.',
        'Jika p = F, kedua implikasi bernilai T sehingga hasilnya T (bukan F).'
      ]
    }
  },
  {
    id: 'mod3_q042',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Sederhanakan ekspresi (p → q) ∨ (¬p → q)!',
    options: [
      'T (Tautologi)',
      'q',
      'p',
      'F (Kontradiksi)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(¬p ∨ q) ∨ (p ∨ q) ≡ (¬p ∨ p) ∨ (q ∨ q) ≡ T ∨ q ≡ T!',
      whyOthersWrong: [
        'Saat q = F, jika p = T maka ¬p → q = T; jika p = F maka p → q = T. Jadi hasilnya selalu T meski q = F.',
        'p ikut hilang bersama ¬p menjadi T.',
        'Ekspresi ini selalu T.'
      ]
    }
  },
  {
    id: 'mod3_q043',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah pasangan proposisi di bawah ini yang merupakan contoh Kontraposisi yang ekuivalen dengan ¬p → q?',
    options: [
      '¬q → p',
      'q → ¬p',
      'p → ¬q',
      '¬p → ¬q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kontraposisi dari A → B adalah ¬B → ¬A. Dengan A = ¬p dan B = q, diperoleh ¬q → ¬(¬p) ≡ ¬q → p.',
      whyOthersWrong: [
        'q → ¬p adalah konvers dari ¬p → q.',
        'p → ¬q adalah invers dari ¬p → q.',
        '¬p → ¬q tidak ekuivalen dengan ¬p → q.'
      ]
    }
  },
  {
    id: 'mod3_q044',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui kondisi program `(x < 10) && ((x < 10) || (y > 5))`, nilai kondisi tersebut ekuivalen dengan...',
    options: [
      'x < 10',
      'y > 5',
      '(x < 10) && (y > 5)',
      'false'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan p = (x < 10) dan q = (y > 5), ekspresi tersebut berbentuk p ∧ (p ∨ q) yang menurut Hukum Absorpsi ekuivalen dengan p (x < 10).',
      whyOthersWrong: [
        'Jika x >= 10 dan y > 5, kondisi keseluruhan bernilai false.',
        'Jika x < 10 dan y <= 5, kondisi keseluruhan bernilai true.',
        'Saat x < 10 nilainya true.'
      ]
    }
  },
  {
    id: 'mod3_q045',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam daftar Hukum Ekuivalensi pada Slide 7 W3, huruf kapital T dan F masing-masing menyatakan...',
    options: [
      'T = tautologi (selalu benar) dan F = kontradiksi (selalu salah)',
      'T = variabel bebas dan F = fungsi proposisi',
      'T = teorema dan F = fakta',
      'T = tidak ada dan F = fungsional'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Catatan kaki Slide 7 W3 menuliskan: "T = tautologi (selalu benar), F = kontradiksi (selalu salah)".',
      whyOthersWrong: [
        'Bukan variabel bebas maupun fungsi proposisi.',
        'Bukan singkatan teorema dan fakta.',
        'Bukan singkatan tersebut.'
      ]
    }
  },
  {
    id: 'mod3_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah hukum yang diperlukan untuk mengubah (p ∧ q) ∨ (p ∧ r) kembali menjadi p ∧ (q ∨ r)?',
    options: [
      'Hukum Distributif (pemfaktoran)',
      'Hukum Idempoten',
      'Hukum Negasi',
      'Hukum De Morgan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setiap ekuivalensi berlaku dua arah, sehingga menarik faktor p keluar menggunakan Hukum Distributif.',
      whyOthersWrong: [
        'Idempoten hanya menyederhanakan dua suku yang identik persis.',
        'Tidak ada tanda negasi.',
        'De Morgan hanya untuk negasi di luar kurung.'
      ]
    }
  },
  {
    id: 'mod3_q047',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Buktikan penyederhanaan dari ¬(p ∨ (¬p ∧ q)) menjadi bentuk paling ringkas:',
    options: [
      '¬p ∧ ¬q',
      'p ∨ q',
      '¬p ∨ q',
      'F'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Bagian dalam: p ∨ (¬p ∧ q) ≡ (p ∨ ¬p) ∧ (p ∨ q) ≡ T ∧ (p ∨ q) ≡ p ∨ q. Lalu negasi di luarnya (De Morgan): ¬(p ∨ q) ≡ ¬p ∧ ¬q.',
      whyOthersWrong: [
        'Ada tanda negasi di luar kurung yang membalik hasil p ∨ q.',
        'Harus memakai ∧ di antara ¬p dan ¬q.',
        'Saat p = F dan q = F, hasilnya T, jadi bukan F.'
      ]
    }
  },
  {
    id: 'mod3_q048',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa pembuktian ekuivalensi dengan hukum aljabar proposisi sering lebih disukai daripada tabel kebenaran saat variabelnya banyak?',
    options: [
      'Karena jumlah baris tabel kebenaran tumbuh eksponensial (2^n), sedangkan aljabar cukup beberapa langkah hukum',
      'Karena tabel kebenaran tidak bisa dipakai untuk 3 variabel',
      'Karena hukum ekuivalensi tidak memerlukan ketelitian logika',
      'Karena tabel kebenaran tidak sah untuk De Morgan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk 5 atau 10 variabel, tabel kebenaran membutuhkan 32 hingga 1024 baris, sementara penyederhanaan aljabar jauh lebih ringkas.',
      whyOthersWrong: [
        'Tabel kebenaran sah untuk berapapun jumlah variabelnya, hanya tidak praktis jika terlalu banyak.',
        'Penyederhanaan aljabar tetap menuntut ketelitian aturan langkah demi langkah.',
        'Slide 6 W3 justru membuktikan De Morgan dengan tabel kebenaran.'
      ]
    }
  },
  {
    id: 'mod3_q049',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Bentuk mana yang ekuivalen dengan ¬(¬p ∨ q)?',
    options: [
      'p ∧ ¬q',
      'p ∨ ¬q',
      '¬p ∧ ¬q',
      'p → q'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan De Morgan dan Negasi Ganda: ¬(¬p ∨ q) ≡ ¬(¬p) ∧ ¬q ≡ p ∧ ¬q.',
      whyOthersWrong: [
        'Operator ∨ harus berubah menjadi ∧.',
        '¬p yang dinegasikan menjadi p, bukan tetap ¬p.',
        'p → q ekuivalen dengan ¬p ∨ q (tanpa negasi luar).'
      ]
    }
  },
  {
    id: 'mod3_q050',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam Slide 6 W3, pada pembuktian tabel kebenaran ¬(p ∧ q) ≡ ¬p ∨ ¬q, di baris manakah kedua ekspresi sama-sama bernilai False?',
    options: [
      'Baris pertama (saat p = T dan q = T)',
      'Baris terakhir (saat p = F dan q = F)',
      'Baris kedua (saat p = T dan q = F)',
      'Di seluruh 4 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat p = T dan q = T, p ∧ q = T sehingga ¬(p ∧ q) = F; sementara ¬p ∨ ¬q = F ∨ F = F.',
      whyOthersWrong: [
        'Saat p = F, q = F, keduanya bernilai True.',
        'Saat p = T, q = F, keduanya bernilai True.',
        'Hanya 1 baris yang bernilai False, sedangkan 3 baris lainnya True.'
      ]
    }
  }
];
