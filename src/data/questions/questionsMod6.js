const MOD = 'Fungsi Proposisi dan Kuantor';

export const questionsMod6 = [
  {
    id: 'mod6_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apakah yang dimaksud dengan Fungsi Proposisi P(x)?',
    options: [
      'Kalimat terbuka yang menjadi proposisi apabila variabel x diganti anggota semesta pembicaraan D',
      'Kalimat perintah yang selalu memuat huruf x',
      'Proposisi tertutup yang selalu bernilai Benar tanpa syarat',
      'Fungsi matematika yang selalu menghasilkan bilangan real'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W9 mendefinisikan fungsi proposisi P(x) sebagai kalimat terbuka yang menjadi proposisi bila x diganti anggota semesta pembicaraan D.',
      whyOthersWrong: [
        'Fungsi proposisi berupa kalimat terbuka deklaratif, bukan perintah.',
        'P(x) sendiri belum bernilai Benar/Salah sebelum disubstitusi atau dikuantifikasi.',
        'Hasil fungsi proposisi adalah nilai kebenaran (Benar/Salah), bukan bilangan real.'
      ]
    }
  },
  {
    id: 'mod6_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa semesta pembicaraan D wajib disebutkan dalam pembahasan fungsi proposisi dan kuantor?',
    options: [
      'Karena tanpa D kita tidak tahu himpunan nilai x mana yang boleh dicoba, dan nilai kebenaran kalimat kuantor bisa berubah jika semesta berbeda',
      'Karena simbol ∀ hanya berlaku untuk himpunan huruf',
      'Agar variabel x tidak bisa diganti dengan angka',
      'Karena semesta D selalu berupa himpunan kosong'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 & Slide 9 W9 menekankan bahwa semesta wajib disebut sebab kalimat yang sama (misal ∃x (x² = 2)) bisa Salah di bilangan bulat tetapi Benar di bilangan real.',
      whyOthersWrong: [
        'Kuantor ∀ berlaku untuk sembarang semesta objek, tidak terbatas pada huruf.',
        'Justru D menentukan nilai apa saja yang boleh menggantikan x.',
        'Semesta pembicaraan umumnya tidak kosong.'
      ]
    }
  },
  {
    id: 'mod6_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berdasarkan Slide 5 W9, sebutkan dua cara mengubah fungsi proposisi P(x) menjadi sebuah proposisi!',
    options: [
      'Substitusi (mengganti x dengan satu anggota D) dan Kuantifikasi (menambahkan ∀ atau ∃)',
      'Eliminasi dan Integrasi',
      'Kontraposisi dan Invers',
      'Konjungsi dan Tautologi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W9 menjelaskan dua jalan mengubah P(x) menjadi proposisi bernilai pasti: (1) Substitusi dan (2) Kuantifikasi.',
      whyOthersWrong: [
        'Eliminasi dan integrasi adalah istilah aljabar/kalkulus.',
        'Kontraposisi dan invers adalah varian implikasi.',
        'Konjungsi dan tautologi tidak mengikat variabel bebas pada P(x).'
      ]
    }
  },
  {
    id: 'mod6_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Setelah fungsi proposisi P(x) diberi kuantor menjadi ∀x P(x) atau ∃x P(x), disebut apakah variabel x tersebut?',
    options: [
      'Variabel terikat (bound variable)',
      'Variabel bebas (free variable)',
      'Konstanta acak',
      'Kontra-contoh'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 5 W9 menjelaskan setelah dikuantifikasi, x disebut variabel terikat; ia tidak lagi bebas diisi nilai sebarang.',
      whyOthersWrong: [
        'Variabel bebas adalah x sebelum dikuantifikasi atau disubstitusi.',
        'x tetap variabel terikat, bukan konstanta.',
        'Kontra-contoh adalah nilai spesifik yang menggugurkan pernyataan universal.'
      ]
    }
  },
  {
    id: 'mod6_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan pernyataan kuantor universal ∀x P(x) bernilai SALAH?',
    options: [
      'Jika terdapat minimal satu anggota x di semesta D yang membuat P(x) salah (disebut kontra-contoh)',
      'Jika hanya satu anggota x yang membuat P(x) benar',
      'Jika seluruh anggota D membuat P(x) benar',
      'Jika semesta D berupa bilangan bulat'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W9 menyatakan ∀x P(x) salah jika ada satu x yang membuat P(x) salah (kontra-contoh).',
      whyOthersWrong: [
        'Satu contoh yang cocok belum cukup untuk membuktikan ∀ benar, tapi tidak otomatis membuktikannya salah.',
        'Jika seluruh anggota D membuat P(x) benar, ∀x P(x) bernilai Benar.',
        'Jenis himpunan bilangan bulat tidak otomatis membuat ∀ salah.'
      ]
    }
  },
  {
    id: 'mod6_q006',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan pernyataan kuantor eksistensial ∃x P(x) bernilai BENAR?',
    options: [
      'Jika ada minimal satu anggota x di semesta D yang membuat P(x) benar (disebut saksi)',
      'Jika semua anggota D harus membuat P(x) benar',
      'Jika P(x) salah untuk semua x di D',
      'Jika tidak ada saksi sama sekali'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W9 menyatakan ∃x P(x) benar jika ada minimal satu x yang membuat P(x) benar (disebut saksi / witness).',
      whyOthersWrong: [
        'Itu syarat untuk ∀x P(x) benar, bukan syarat minimal ∃x P(x).',
        'Jika P(x) salah untuk semua x, maka ∃x P(x) bernilai Salah.',
        'Tanpa saksi, ∃x P(x) bernilai Salah.'
      ]
    }
  },
  {
    id: 'mod6_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam logika formal, kata "beberapa" pada kalimat "Beberapa bilangan prima adalah genap" bermakna...',
    options: [
      'Minimal satu (∃), tidak harus lebih dari satu',
      'Wajib lebih dari dua',
      'Semua kecuali satu',
      'Tepat setengah dari semesta'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 7 W9 menegaskan bahwa kata "beberapa" dalam logika berarti minimal satu (sekurang-kurangnya satu), sehingga "Beberapa bilangan prima genap" bernilai Benar (saksinya x = 2).',
      whyOthersWrong: [
        'Dalam bahasa sehari-hari mungkin terasa jamak, tetapi dalam logika cukup 1 saksi.',
        'Bukan bermakna universal.',
        'Tidak mensyaratkan proporsi setengah.'
      ]
    }
  },
  {
    id: 'mod6_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika semesta pembicaraan berhingga D = {a₁, a₂, ..., aₙ}, maka ∀x P(x) dan ∃x P(x) berturut-turut ekuivalen dengan...',
    options: [
      'P(a₁) ∧ P(a₂) ∧ ... ∧ P(aₙ)  dan  P(a₁) ∨ P(a₂) ∨ ... ∨ P(aₙ)',
      'P(a₁) ∨ P(a₂) ∨ ... ∨ P(aₙ)  dan  P(a₁) ∧ P(a₂) ∧ ... ∧ P(aₙ)',
      'P(a₁) → P(aₙ)  dan  P(a₁) ↔ P(aₙ)',
      '¬P(a₁) ∧ ¬P(aₙ)  dan  ¬P(a₁) ∨ ¬P(aₙ)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W9 menyatakan untuk semesta berhingga, ∀ adalah konjungsi panjang (∧) dan ∃ adalah disjungsi panjang (∨).',
      whyOthersWrong: [
        'Urutan ∧ dan ∨ terbalik.',
        'Bukan rantai implikasi maupun biimplikasi.',
        'Tidak menambahkan negasi pada masing-masing suku.'
      ]
    }
  },
  {
    id: 'mod6_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diberikan D = bilangan asli {1, 2, 3, ...} dan P(x): x + 3 > 5. Apakah nilai kebenaran dari ∀x P(x) dan ∃x P(x)?',
    options: [
      '∀x P(x) Salah (kontra-contoh x = 1 atau 2); ∃x P(x) Benar (saksi x = 3)',
      'Keduanya Benar',
      'Keduanya Salah',
      '∀x P(x) Benar; ∃x P(x) Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk x = 1 diperoleh 4 > 5 (Salah), sehingga ∀x P(x) Salah. Untuk x = 3 diperoleh 6 > 5 (Benar), sehingga ∃x P(x) Benar.',
      whyOthersWrong: [
        'x = 1 dan x = 2 menggagalkan ∀x P(x).',
        'x = 3, 4, 5, ... memenuhi sehingga ∃x P(x) benar.',
        'Terbalik antara nilai ∀ dan ∃.'
      ]
    }
  },
  {
    id: 'mod6_q010',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 9 W9, untuk kalimat ∃x (x + 5 = 2), bagaimana nilai kebenarannya pada semesta Bilangan Asli, Bilangan Bulat, dan Bilangan Real?',
    options: [
      'Asli: Salah | Bulat: Benar | Real: Benar',
      'Asli: Benar | Bulat: Benar | Real: Benar',
      'Asli: Salah | Bulat: Salah | Real: Benar',
      'Asli: Salah | Bulat: Salah | Real: Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Solusi x + 5 = 2 adalah x = −3. Bilangan −3 tidak ada di bilangan asli, namun ada di bilangan bulat dan bilangan real.',
      whyOthersWrong: [
        'Bilangan asli hanya berisi bilangan bulat positif {1, 2, 3, ...}, tidak memuat −3.',
        '−3 termasuk anggota himpunan bilangan bulat.',
        '−3 menjadi saksi valid di bilangan bulat dan real.'
      ]
    }
  },
  {
    id: 'mod6_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Slide 9 W9, untuk kalimat ∀x (x² ≥ x), mengapa kalimat ini BERNILAI BENAR pada bilangan bulat tetapi SALAH pada bilangan real?',
    options: [
      'Karena pada bilangan real terdapat pecahan antara 0 dan 1 seperti x = 0,5 yang memberi 0,25 ≥ 0,5 (Salah)',
      'Karena bilangan real tidak punya angka negatif',
      'Karena pada bilangan bulat x = 0 gagal',
      'Karena bilangan real tidak bisa dikuadratkan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk semua bilangan bulat (negatif → kuadrat positif; 0 → 0 ≥ 0; ≥ 1 → x² ≥ x) benar. Namun untuk x = 0,5 ∈ ℝ, (0,5)² = 0,25 < 0,5!',
      whyOthersWrong: [
        'Bilangan real justru lengkap termasuk pecahan antara 0 dan 1 serta bilangan negatif.',
        'Untuk x = 0 berlaku 0² = 0 ≥ 0 (Benar).',
        'Semua bilangan real dapat dikuadratkan.'
      ]
    }
  },
  {
    id: 'mod6_q012',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1 Slide 10 W9 dengan D = {1, 2, 3, 4, 5}, tentukan nilai kebenaran untuk c. ∀x (x prima) dan d. ∃x (2x − 1 = 9)!',
    options: [
      'c. Salah (kontra-contoh x = 1 atau 4); d. Benar (saksi x = 5)',
      'c. Benar; d. Salah',
      'Keduanya Benar',
      'Keduanya Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam D = {1, 2, 3, 4, 5}, 1 bukan prima (hanya punya 1 faktor) dan 4 bukan prima, sehingga (c) Salah. Untuk (d), 2(5) − 1 = 9 dan 5 ∈ D, sehingga (d) Benar.',
      whyOthersWrong: [
        'Angka 1 dan 4 menggugurkan klaim semua prima; x = 5 memenuhi 2x − 1 = 9.',
        '4 habis dibagi 2 sehingga jelas bukan prima.',
        'x = 5 adalah saksi yang sah di D.'
      ]
    }
  },
  {
    id: 'mod6_q013',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam menerjemahkan kalimat sehari-hari ke bentuk logika predikat (Slide 11 W9), operator apakah yang berpasangan baku dengan ∀ dan dengan ∃?',
    options: [
      '∀ berpasangan dengan → (implikasi), sedangkan ∃ berpasangan dengan ∧ (konjungsi)',
      '∀ berpasangan dengan ∧, sedangkan ∃ berpasangan dengan →',
      'Keduanya selalu berpasangan dengan ↔',
      '∀ berpasangan dengan ∨, sedangkan ∃ berpasangan dengan ¬'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W9 menekankan: "∀ berpasangan dengan →, ∃ berpasangan dengan ∧".',
      whyOthersWrong: [
        '∀x (A(x) ∧ B(x)) berarti SEMUA objek di semesta adalah A sekaligus B (terlalu kuat!), sedangkan ∃x (A(x) → B(x)) bisa benar hanya karena ada objek non-A (terlalu lemah!).',
        'Bukan berpasangan dengan ↔.',
        'Tidak berpasangan seperti itu.'
      ]
    }
  },
  {
    id: 'mod6_q014',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Mengapa menerjemahkan "Semua siswa menyukai matematika" (S: siswa, M: suka matematika) menjadi `∀x (S(x) ∧ M(x))` adalah SALAH?',
    options: [
      'Karena ∀x (S(x) ∧ M(x)) mengklaim setiap objek di semesta (termasuk kursi, kucing, dosen) adalah siswa dan suka matematika',
      'Karena simbol ∧ tidak boleh dipakai bersama huruf kapital',
      'Karena kalimat universal harus memakai simbol ∃',
      'Karena M(x) seharusnya diletakkan sebelum S(x)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dengan pola implikasi ∀x (S(x) → M(x)), objek yang bukan siswa (S(x) = False) membuat implikasi bernilai benar (tidak dipersoalkan), sehingga hanya menyaring siswa.',
      whyOthersWrong: [
        'Predikat memang ditulis dengan huruf kapital dan boleh dihubungkan ∧.',
        'Kalimat "semua" menggunakan kuantor universal ∀.',
        'Urutan dalam ∧ bersifat komutatif dan tidak mengubah kesalahan maknanya.'
      ]
    }
  },
  {
    id: 'mod6_q015',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Mengapa menerjemahkan "Ada siswa yang menyukai matematika" menjadi `∃x (S(x) → M(x))` adalah KELIRU?',
    options: [
      'Karena keberadaan satu objek yang BUKAN siswa (misal seekor kucing) sudah membuat S(x) = F sehingga implikasi F → M(x) bernilai Benar meski tak ada siswa yang suka matematika',
      'Karena simbol → hanya boleh digunakan tanpa kuantor',
      'Karena ∃x hanya berlaku untuk bilangan bulat',
      'Karena S(x) → M(x) berarti semua siswa tidak suka matematika'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Implikasi bernilai Benar jika antesedennya Salah! Jadi ∃x (S(x) → M(x)) bisa benar secara semu hanya karena ada objek bukan S di semesta. Harus pakai konjungsi: ∃x (S(x) ∧ M(x)).',
      whyOthersWrong: [
        'Implikasi sah dipakai bersama kuantor universal ∀.',
        '∃x berlaku pada sembarang semesta, termasuk manusia/siswa.',
        'Makna kalimatnya tidak berarti semua siswa tidak suka matematika.'
      ]
    }
  },
  {
    id: 'mod6_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan S(x): x siswa dan M(x): x menyukai matematika (Slide 12 W9), bagaimanakah terjemahan simbolik dari "Tidak ada siswa yang menyukai matematika"?',
    options: [
      '∀x (S(x) → ¬M(x))  atau ekuivalen dengan  ¬∃x (S(x) ∧ M(x))',
      '∃x (S(x) ∧ ¬M(x))',
      '∀x (S(x) ∧ ¬M(x))',
      '∀x (¬S(x) → M(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Tidak ada A yang B" berarti "Semua A tidak B": ∀x (S(x) → ¬M(x)), yang juga ekuivalen dengan ¬∃x (S(x) ∧ M(x)).',
      whyOthersWrong: [
        '∃x (S(x) ∧ ¬M(x)) hanya berarti "Ada siswa yang tidak menyukai matematika".',
        '∀x (S(x) ∧ ¬M(x)) mengklaim semua objek di semesta adalah siswa.',
        '∀x (¬S(x) → M(x)) berarti semua yang bukan siswa menyukai matematika.'
      ]
    }
  },
  {
    id: 'mod6_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan M(x): mahasiswa, R(x): rajin, L(x): lulus ujian (Contoh Soal 2 Slide 13 W9), terjemahkan "Ada mahasiswa yang rajin tetapi tidak lulus."',
    options: [
      '∃x (M(x) ∧ R(x) ∧ ¬L(x))',
      '∃x ((M(x) ∧ R(x)) → ¬L(x))',
      '∀x (M(x) ∧ R(x) ∧ ¬L(x))',
      '∃x (M(x) ∨ R(x) ∨ ¬L(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kata "ada" memakai ∃, dan semua syarat (mahasiswa, rajin, dan tidak lulus; kata "tetapi" = "dan") digabung dengan konjungsi ∧.',
      whyOthersWrong: [
        'Kuantor ∃ tidak boleh dipasangkan dengan →.',
        'Kuantor ∀ berarti "semua", bukan "ada".',
        'Disjungsi ∨ berarti "atau", bukan "dan/tetapi".'
      ]
    }
  },
  {
    id: 'mod6_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Terjemahkan kalimat Slide 13c W9: "Tidak ada mahasiswa malas yang lulus." (M: mahasiswa, R: rajin, L: lulus)',
    options: [
      '∀x ((M(x) ∧ ¬R(x)) → ¬L(x))',
      '∀x ((M(x) ∧ R(x)) → ¬L(x))',
      '∃x (M(x) ∧ ¬R(x) ∧ ¬L(x))',
      '∀x (M(x) → (¬R(x) ∧ L(x)))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Malas = tidak rajin (¬R(x)). Kalimat tersebut berarti "Semua mahasiswa yang tidak rajin tidak lulus": ∀x ((M(x) ∧ ¬R(x)) → ¬L(x)).',
      whyOthersWrong: [
        'Ini berarti tidak ada mahasiswa rajin yang lulus.',
        'Ini hanya menyatakan ada satu mahasiswa malas yang tidak lulus.',
        'Ini mengklaim semua mahasiswa adalah malas dan lulus.'
      ]
    }
  },
  {
    id: 'mod6_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan no. 1 Slide 14 W9 dengan D = {−2, −1, 0, 1, 2}, tentukan nilai kebenaran dari ∀x (x² ≥ 0) dan ∃x (x² = 3):',
    options: [
      '∀x (x² ≥ 0) Benar; ∃x (x² = 3) Salah',
      'Keduanya Benar',
      'Keduanya Salah',
      '∀x (x² ≥ 0) Salah; ∃x (x² = 3) Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kuadrat dari −2, −1, 0, 1, 2 adalah 4, 1, 0, 1, 4 — semuanya ≥ 0 (Benar), dan tidak ada satu pun yang bernilai 3 (Salah).',
      whyOthersWrong: [
        '√3 bukan anggota D = {−2, −1, 0, 1, 2}.',
        'Semua elemen di D menghasilkan kuadrat non-negatif.',
        'Terbalik.'
      ]
    }
  },
  {
    id: 'mod6_q020',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan no. 2 Slide 15 W9 dengan D = bilangan real, tentukan nilai kebenaran dari ∃x (x² = x)!',
    options: [
      'Benar (saksi: x = 0 atau x = 1)',
      'Salah (tidak ada bilangan real yang memenuhi x² = x)',
      'Benar hanya jika semesta berupa bilangan negatif',
      'Bukan proposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Persamaan x² = x dipenuhi oleh x = 0 (0² = 0) dan x = 1 (1² = 1), keduanya bilangan real, sehingga terdapat saksi yang sah.',
      whyOthersWrong: [
        '0 dan 1 adalah saksi yang memenuhi.',
        'Justru saksinya 0 dan 1 (non-negatif).',
        'Karena x diikat kuantor ∃, kalimat sudah menjadi proposisi.'
      ]
    }
  },
  {
    id: 'mod6_q021',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan M(x): mahasiswa, K(x): mengerjakan tugas, A(x): mendapat nilai A (Latihan Slide 16 W9), terjemahkan "Semua mahasiswa yang mengerjakan tugas mendapat nilai A."',
    options: [
      '∀x ((M(x) ∧ K(x)) → A(x))',
      '∀x (M(x) → (K(x) ∧ A(x)))',
      '∃x (M(x) ∧ K(x) ∧ A(x))',
      '∀x (K(x) → (M(x) ∧ A(x)))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Penyaring objek adalah "mahasiswa yang mengerjakan tugas" (M(x) ∧ K(x)), dipasang sebagai anteseden menuju A(x).',
      whyOthersWrong: [
        'Bentuk kedua berarti semua mahasiswa pasti mengerjakan tugas dan mendapat nilai A.',
        'Bentuk ketiga berarti hanya ada sebagian mahasiswa.',
        'Bentuk keempat memaksa siapa pun yang mengerjakan tugas pasti mahasiswa.'
      ]
    }
  },
  {
    id: 'mod6_q022',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Terjemahkan kalimat kedua Slide 16 W9: "Ada mahasiswa yang mengerjakan tugas tetapi tidak mendapat nilai A."',
    options: [
      '∃x (M(x) ∧ K(x) ∧ ¬A(x))',
      '∀x ((M(x) ∧ K(x)) → ¬A(x))',
      '∃x ((M(x) ∧ K(x)) → ¬A(x))',
      '∃x (M(x) ∧ ¬K(x) ∧ A(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kata "Ada" memakai ∃ dengan seluruh kondisi digabung konjungsi ∧: mahasiswa (M), mengerjakan tugas (K), dan tidak mendapat nilai A (¬A).',
      whyOthersWrong: [
        '∀ berarti semua, bukan ada.',
        'Kuantor ∃ tidak dipasangkan dengan →.',
        '¬K(x) ∧ A(x) berarti tidak mengerjakan tugas tetapi mendapat nilai A (terbalik).'
      ]
    }
  },
  {
    id: 'mod6_q023',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dari manakah asal simbol kuantor universal ∀ dan eksistensial ∃ menurut materi W9?',
    options: [
      '∀ dari huruf A terbalik (All) dan ∃ dari huruf E terbalik (Exists)',
      '∀ dari huruf V (Valid) dan ∃ dari angka 3',
      'Keduanya dari huruf Yunani Alpha dan Beta',
      'Dari simbol himpunan gabungan dan irisan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 6 dan 7 W9 menyebutkan ∀ berasal dari huruf A terbalik (All) dan ∃ berasal dari huruf E terbalik (Exists).',
      whyOthersWrong: [
        'Bukan dari huruf V atau angka 3.',
        'Bukan huruf Yunani Alpha/Beta.',
        'Simbol himpunan gabungan/irisan adalah ∪ dan ∩.'
      ]
    }
  },
  {
    id: 'mod6_q024',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui D = {1, 2, 3} dan P(x): x² < 5 (Slide 8 W9). Bagaimanakah hasil evaluasi konjungsi ∀x P(x) dan disjungsi ∃x P(x)?',
    options: [
      '∀x P(x) = B ∧ B ∧ S = Salah; ∃x P(x) = B ∨ B ∨ S = Benar',
      '∀x P(x) = Benar; ∃x P(x) = Benar',
      '∀x P(x) = Salah; ∃x P(x) = Salah',
      '∀x P(x) = Benar; ∃x P(x) = Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'P(1): 1<5 (B), P(2): 4<5 (B), P(3): 9<5 (S). Konjungsi B ∧ B ∧ S = Salah; Disjungsi B ∨ B ∨ S = Benar.',
      whyOthersWrong: [
        'x = 3 membuat P(3) Salah sehingga konjungsinya Salah.',
        'x = 1 dan 2 membuat disjungsinya Benar.',
        'Terbalik.'
      ]
    }
  },
  {
    id: 'mod6_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Notes Slide 6 W9, ditanyakan: apakah ∀x (x + 3 > 3) bernilai benar jika semestanya Bilangan Asli ({1, 2, ...}), dan bagaimana jika semestanya Bilangan Bulat?',
    options: [
      'Pada Bilangan Asli: Benar; pada Bilangan Bulat: Salah (kontra-contoh x = 0 memberi 3 > 3 yang Salah)',
      'Keduanya Benar',
      'Keduanya Salah',
      'Pada Bilangan Asli: Salah; pada Bilangan Bulat: Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setiap bilangan asli x ≥ 1 memberi x + 3 ≥ 4 > 3 (Benar). Namun di bilangan bulat, x = 0 memberi 0 + 3 > 3 yang Salah (x = −1 juga gagal).',
      whyOthersWrong: [
        'x = 0 dan bilangan negatif menggagalkan pernyataan pada bilangan bulat.',
        'Pada bilangan asli semua elemen positif sehingga benar.',
        'Terbalik.'
      ]
    }
  },
  {
    id: 'mod6_q026',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah kata-kata bahasa Indonesia berikut yang sepadan dengan kuantor universal (∀)?',
    options: [
      'Semua, setiap, untuk sembarang, seluruh',
      'Ada, terdapat, beberapa, sekurang-kurangnya satu',
      'Mungkin, terkadang, hampir semua',
      'Tidak ada, mustahil, jarang'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 6 W9 mencantumkan kata yang sepadan dengan ∀: semua, setiap, untuk sembarang, seluruh.',
      whyOthersWrong: [
        'Daftar ini sepadan dengan kuantor eksistensial (∃).',
        'Bukan kuantor standar logika klasik.',
        'Mengandung negasi eksistensial atau istilah frekuensi.'
      ]
    }
  },
  {
    id: 'mod6_q027',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika diketahui P(x): x² − 9 = 0 dengan semesta D = bilangan asli {1, 2, 3, ...}, berapakah nilai x yang dapat menjadi saksi bagi ∃x P(x)?',
    options: [
      'Hanya x = 3 (karena −3 bukan anggota bilangan asli)',
      'x = 3 dan x = −3',
      'x = 9',
      'Tidak ada saksi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Akar persamaan adalah 3 dan −3, tetapi karena D dibatasi pada bilangan asli, hanya x = 3 yang merupakan saksi valid di D.',
      whyOthersWrong: [
        '−3 bukan bilangan asli.',
        '9² − 9 = 72 ≠ 0.',
        'x = 3 adalah saksi valid di D.'
      ]
    }
  },
  {
    id: 'mod6_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Untuk semesta tak berhingga seperti D = bilangan real, mengapa kita tidak bisa menentukan nilai ∀x P(x) dengan membuat tabel satu per satu?',
    options: [
      'Karena jumlah anggotanya tak terhingga sehingga harus bernalar menggunakan sifat umum bilangan atau mencari kontra-contoh',
      'Karena bilangan real tidak dapat dimasukkan ke fungsi proposisi',
      'Karena tabel hanya boleh berisi maksimal 2 baris',
      'Karena bilangan real selalu membuat ∀x P(x) bernilai Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 8 W9 menyatakan untuk semesta tak berhingga seperti bilangan real kita tidak bisa membuat tabel seluruh kasus, sehingga harus bernalar memakai sifat bilangan.',
      whyOthersWrong: [
        'Bilangan real dapat dipakai dalam fungsi proposisi (seperti x² + 1 > 0).',
        'Tabel untuk 3 elemen punya 3 baris, dan untuk n elemen berhingga punya n kasus.',
        'Contoh ∀x (x² + 1 > 0) pada ℝ justru bernilai Benar.'
      ]
    }
  },
  {
    id: 'mod6_q029',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diberikan D = {2, 4, 6, 8} dan P(x): x adalah bilangan genap. Berapakah nilai dari ∀x P(x) dan alasannya?',
    options: [
      'Benar, karena seluruh anggota D (2, 4, 6, 8) habis dibagi 2',
      'Salah, karena 2 adalah bilangan prima',
      'Salah, karena tidak memuat angka 10',
      'Benar, cukup karena ada angka 2 saja'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk membuktikan ∀x P(x) Benar, seluruh anggota semesta D wajib memenuhi P(x); di sini keempat angka genap.',
      whyOthersWrong: [
        'Bilangan prima tidak menghalangi 2 menjadi bilangan genap.',
        'Evaluasi hanya dilakukan pada anggota D yang tercantum.',
        'Satu contoh benar (saksi) hanya cukup untuk ∃, tidak cukup untuk ∀.'
      ]
    }
  },
  {
    id: 'mod6_q030',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Perhatikan kalimat: "Semua mahasiswa yang rajin atau cerdas mendapat beasiswa." (M: mahasiswa, R: rajin, C: cerdas, B: beasiswa). Manakah simbolisasi yang benar?',
    options: [
      '∀x ((M(x) ∧ (R(x) ∨ C(x))) → B(x))',
      '∀x ((M(x) ∨ R(x) ∨ C(x)) → B(x))',
      '∀x ((M(x) ∧ R(x) ∧ C(x)) → B(x))',
      '∃x ((M(x) ∧ (R(x) ∨ C(x))) ∧ B(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Objeknya harus mahasiswa (M) DAN memenuhi sifat (rajin ATAU cerdas: R ∨ C), lalu berimplikasi mendapat beasiswa (→ B).',
      whyOthersWrong: [
        'M(x) ∨ R(x) akan mencakup non-mahasiswa yang rajin.',
        'R(x) ∧ C(x) mewajibkan rajin sekaligus cerdas, padahal kalimatnya memakai "atau".',
        'Kalimat memakai "Semua", bukan "Ada".'
      ]
    }
  },
  {
    id: 'mod6_q031',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika D = {−3, −2, −1, 0, 1, 2, 3} dan P(x): |x| < 3, apakah nilai dari ∀x P(x)?',
    options: [
      'Salah (kontra-contoh: x = 3 atau x = −3, karena |3| = 3 tidak kurang dari 3)',
      'Benar (semua angka bernilai mutlak kurang dari 3)',
      'Benar (karena x = 0 memenuhi)',
      'Salah (kontra-contoh: x = −2)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pertidaksamaan ketat "<" mengharuskan nilai mutlak benar-benar lebih kecil dari 3; x = 3 dan x = −3 gagal karena |±3| = 3.',
      whyOthersWrong: [
        '3 dan −3 melanggar ketaksamaan ketat < 3.',
        'Satu contoh cocok tidak membuat kuantor ∀ menjadi Benar.',
        '|−2| = 2 < 3 sehingga −2 bukan kontra-contoh.'
      ]
    }
  },
  {
    id: 'mod6_q032',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kalimat berkuantor, apa perbedaan peran "saksi" dan "kontra-contoh"?',
    options: [
      'Saksi dipakai membuktikan ∃x P(x) Benar; kontra-contoh dipakai membuktikan ∀x P(x) Salah',
      'Saksi dipakai membuktikan ∀x P(x) Benar; kontra-contoh dipakai membuktikan ∃x P(x) Benar',
      'Keduanya sama-sama untuk membuktikan ∀x P(x) Benar',
      'Keduanya hanya digunakan jika semesta kosong'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 10 & 14 W9 menekankan: saksi untuk ∃ benar, kontra-contoh untuk ∀ salah.',
      whyOthersWrong: [
        'Satu contoh tidak pernah cukup membuktikan ∀ benar.',
        'Untuk ∀ benar harus menggunakan alasan umum atau memeriksa seluruh anggota semesta berhingga.',
        'Keduanya membutuhkan anggota nyata di semesta.'
      ]
    }
  },
  {
    id: 'mod6_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan D = bilangan bulat, tentukan nilai kebenaran dari ∀x (2x adalah bilangan genap) dan ∃x (2x = 7)!',
    options: [
      'Pertama Benar; Kedua Salah',
      'Keduanya Benar',
      'Pertama Salah; Kedua Benar',
      'Keduanya Salah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk setiap bilangan bulat x, 2x kelipatan 2 sehingga selalu genap (Benar). Persamaan 2x = 7 menghasilkan x = 3,5 yang bukan bilangan bulat, sehingga tidak ada saksi di D (Salah).',
      whyOthersWrong: [
        '3,5 bukan bilangan bulat.',
        '2x tidak mungkin ganjil jika x bulat.',
        'Pernyataan pertama selalu Benar.'
      ]
    }
  },
  {
    id: 'mod6_q034',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana jika pada soal sebelumnya (∃x (2x = 7)), semestanya diubah menjadi D = bilangan rasional atau bilangan real?',
    options: [
      'Menjadi Benar, dengan saksi x = 3,5 (atau 7/2)',
      'Tetap Salah',
      'Menjadi kalimat terbuka',
      'Menjadi kontradiksi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '7/2 = 3,5 adalah anggota bilangan rasional maupun bilangan real, sehingga terdapat saksi yang valid.',
      whyOthersWrong: [
        'Dengan berubahnya semesta D, nilai kebenaran ∃x (2x = 7) berubah menjadi Benar.',
        'Tetap proposisi karena ada kuantor ∃.',
        'Kalimat ini bukan kontradiksi di ℝ.'
      ]
    }
  },
  {
    id: 'mod6_q035',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Diberikan D = {1, 2, 3, 4} dan fungsi proposisi P(x): x² − 5x + 6 = 0. Ekspresi manakah yang bernilai Benar?',
    options: [
      '∃x P(x)  (dengan saksi x = 2 atau x = 3)',
      '∀x P(x)',
      '∀x ¬P(x)',
      'P(1)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'x² − 5x + 6 = (x − 2)(x − 3) = 0 dipenuhi oleh x = 2 dan x = 3 yang ada di D, sehingga ∃x P(x) Benar.',
      whyOthersWrong: [
        'x = 1 dan x = 4 gagal sehingga ∀x P(x) Salah.',
        'Karena P(2) Benar maka ¬P(2) Salah, sehingga ∀x ¬P(x) Salah.',
        'P(1): 1 − 5 + 6 = 2 ≠ 0 (Salah).'
      ]
    }
  },
  {
    id: 'mod6_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa pernyataan ∃x (x < 0) bernilai Salah pada D = bilangan asli, tetapi Benar pada D = bilangan bulat?',
    options: [
      'Karena bilangan asli dimulai dari 1 (tidak punya bilangan negatif), sedangkan bilangan bulat memuat ..., −3, −2, −1',
      'Karena bilangan asli memuat 0 yang bernilai kurang dari 0',
      'Karena bilangan bulat hanya positif',
      'Karena tanda < berubah arah di bilangan bulat'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tidak ada saksi x < 0 di bilangan asli {1, 2, 3, ...}, sedangkan di bilangan bulat tersedia banyak saksi seperti x = −1.',
      whyOthersWrong: [
        '0 tidak kurang dari 0 (0 < 0 Salah).',
        'Bilangan bulat mencakup negatif, nol, dan positif.',
        'Makna simbol ketaksamaan tetap sama.'
      ]
    }
  },
  {
    id: 'mod6_q037',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kalimat "Semua bilangan ganjil tidak habis dibagi 2", jika G(x): x bilangan ganjil dan H(x): x habis dibagi 2, bentuk simboliknya adalah...',
    options: [
      '∀x (G(x) → ¬H(x))',
      '∃x (G(x) ∧ ¬H(x))',
      '∀x (G(x) ∧ ¬H(x))',
      '∀x (¬G(x) → H(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pola "Semua A tidak B" diterjemahkan sebagai ∀x (A(x) → ¬B(x)).',
      whyOthersWrong: [
        '∃ hanya menyatakan "ada", bukan "semua".',
        '∀ tidak dipasangkan dengan ∧ untuk menyaring predikat.',
        '¬G(x) → H(x) berarti semua yang bukan ganjil habis dibagi 2 (memang benar untuk bilangan bulat, tetapi bukan terjemahan harfiah kalimat soal jika semestanya lebih luas).'
      ]
    }
  },
  {
    id: 'mod6_q038',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam terjemahan simbolik, jika S(x): x adalah programmer dan B(x): x menguasai bahasa C, bagaimana membaca kalimat `∃x (S(x) ∧ ¬B(x))`?',
    options: [
      'Ada programmer yang tidak menguasai bahasa C.',
      'Semua programmer tidak menguasai bahasa C.',
      'Tidak ada programmer yang menguasai bahasa C.',
      'Jika seseorang programmer, ia tidak menguasai bahasa C.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '∃x dibaca "Ada", S(x) ∧ ¬B(x) menyatakan objek tersebut sekaligus programmer dan tidak menguasai bahasa C.',
      whyOthersWrong: [
        'Itu adalah bacaan untuk ∀x (S(x) → ¬B(x)).',
        'Itu juga bacaan untuk ∀x (S(x) → ¬B(x)).',
        'Ini bentuk implikasi universal, bukan eksistensial.'
      ]
    }
  },
  {
    id: 'mod6_q039',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Misal D = bilangan real. Apakah nilai kebenaran dari `∀x ((x > 0) → (1/x > 0))`?',
    options: [
      'Benar (setiap bilangan real positif memiliki kebalikan yang juga positif; x ≤ 0 membuat anteseden Salah sehingga implikasi tetap Benar)',
      'Salah (kontra-contoh x = 0 karena 1/0 tidak terdefinisi)',
      'Salah (kontra-contoh x = −1)',
      'Bukan proposisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat x = 0, anteseden (x > 0) bernilai False, sehingga dalam logika kondisi x = 0 tidak melanggar implikasi (atau syarat x > 0 langsung menyaring hanya bilangan positif, yang semuanya memenuhi 1/x > 0).',
      whyOthersWrong: [
        'x = 0 tidak memenuhi syarat anteseden x > 0.',
        'x = −1 membuat anteseden False.',
        'Variabel x sudah diikat oleh ∀.'
      ]
    }
  },
  {
    id: 'mod6_q040',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada D = {0, 1, 2}, manakah pernyataan yang bernilai SALAH?',
    options: [
      '∀x (x > 0)',
      '∃x (x > 0)',
      '∀x (x ≥ 0)',
      '∃x (x = 0)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Anggota x = 0 di dalam D tidak memenuhi 0 > 0, sehingga menjadi kontra-contoh bagi ∀x (x > 0).',
      whyOthersWrong: [
        'Saksi x = 1 dan 2 membuat ∃x (x > 0) Benar.',
        '0 ≥ 0, 1 ≥ 0, 2 ≥ 0 semuanya Benar.',
        'Saksi x = 0 membuat ∃x (x = 0) Benar.'
      ]
    }
  },
  {
    id: 'mod6_q041',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Perhatikan contoh Slide 4 W9: D = bilangan asli, P(x): x + 3 > 5. Untuk nilai x = 1, 2, 3, 4, manakah yang menghasilkan nilai kebenaran Benar?',
    options: [
      'P(3) dan P(4)',
      'P(1) dan P(2)',
      'Hanya P(4)',
      'P(1), P(2), P(3), dan P(4)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'P(1): 4 > 5 (Salah), P(2): 5 > 5 (Salah), P(3): 6 > 5 (Benar), P(4): 7 > 5 (Benar).',
      whyOthersWrong: [
        '4 > 5 dan 5 > 5 bernilai Salah.',
        'P(3) yaitu 6 > 5 juga Benar.',
        'P(1) dan P(2) Salah.'
      ]
    }
  },
  {
    id: 'mod6_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika semesta D adalah himpunan kosong atau tidak memiliki anggota, dalam logika predikat standar bagaimana sifat ∀x P(x) dan ∃x P(x)? (Catatan: biasanya dalam kuliah dasar D diasumsikan tak kosong).',
    options: [
      '∀x P(x) bernilai Benar secara hampa (tidak ada kontra-contoh), sedangkan ∃x P(x) bernilai Salah (tidak ada saksi)',
      'Keduanya bernilai Benar',
      'Keduanya bernilai Salah',
      '∀x P(x) Salah dan ∃x P(x) Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena tidak ada anggota di himpunan kosong, mustahil menemukan kontra-contoh bagi ∀ (sehingga vacuously true) dan mustahil menemukan saksi bagi ∃ (sehingga false).',
      whyOthersWrong: [
        'Tidak mungkin ada saksi pada himpunan kosong.',
        '∀ tidak punya kontra-contoh pada himpunan kosong.',
        'Terbalik.'
      ]
    }
  },
  {
    id: 'mod6_q043',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 2b Slide 13 W9: "Ada mahasiswa yang rajin tetapi tidak lulus." Mengapa kata "tetapi" diterjemahkan dengan ∧, bukan ¬?',
    options: [
      'Karena dalam logika, "tetapi" bermakna konjungsi (dan) yang menghubungkan dua kondisi yang sama-sama terpenuhi; negasinya hanya menempel pada kata "tidak lulus" (¬L)',
      'Karena kata "tetapi" berarti disjungsi inklusif',
      'Karena simbol ∧ memang kependekan dari "tetapi"',
      'Karena "tetapi" selalu bermakna implikasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Notes Slide 13 W9 menegaskan: "Kata tetapi dalam logika sama dengan dan."',
      whyOthersWrong: [
        '"Tetapi" tidak berarti "atau".',
        '∧ melambangkan konjungsi ("dan").',
        'Implikasi memakai "jika ... maka ...".'
      ]
    }
  },
  {
    id: 'mod6_q044',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Jika diketahui `∀x P(x)` bernilai Benar pada semesta tak kosong D, apakah dapat disimpulkan `∃x P(x)` pasti bernilai Benar?',
    options: [
      'Ya, karena semua anggota D memenuhi P(x) dan D tak kosong, maka setiap anggota D menjadi saksi bagi ∃x P(x)',
      'Tidak, karena ∀ dan ∃ tidak berhubungan',
      'Tidak, kecuali D hanya punya 1 anggota',
      'Ya, hanya jika P(x) memuat negasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika setiap elemen x ∈ D memenuhi P(x) dan D memiliki minimal satu elemen a, maka P(a) Benar sehingga ∃x P(x) pasti Benar.',
      whyOthersWrong: [
        'Pada semesta tak kosong, ∀x P(x) → ∃x P(x) selalu valid.',
        'Berlaku untuk berapa pun jumlah anggota D selama ≥ 1.',
        'Tidak bergantung pada ada tidaknya negasi di P(x).'
      ]
    }
  },
  {
    id: 'mod6_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Sebaliknya, jika diketahui `∃x P(x)` bernilai Benar, apakah `∀x P(x)` pasti Benar?',
    options: [
      'Tidak selalu, karena cukup ada 1 saksi untuk membuat ∃ Benar, sementara anggota lain di D bisa saja membuat P(x) Salah',
      'Ya, selalu Benar',
      'Pasti Salah',
      'Tidak bisa dievaluasi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Contoh: pada D = {1, 2, 3} dengan P(x): x² < 5, ∃x P(x) Benar (saksi x=1), tetapi ∀x P(x) Salah (kontra-contoh x=3).',
      whyOthersWrong: [
        '1 saksi tidak menjamin semua anggota memenuhi.',
        'Bisa saja ∀x P(x) kebetulan Benar jika semua anggota memenuhi, jadi tidak "pasti Salah".',
        'Dapat dievaluasi jelas.'
      ]
    }
  },
  {
    id: 'mod6_q046',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada fungsi proposisi P(x, y): x + y = 10, berapa variabel bebas yang harus diikat agar ia menjadi sebuah proposisi tertutup?',
    options: [
      'Kedua variabel (x dan y)',
      'Cukup variabel x saja',
      'Cukup variabel y saja',
      'Tidak ada yang perlu diikat'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W9 & Slide 9 W10 menegaskan bahwa setiap variabel dalam fungsi proposisi harus diikat (atau disubstitusi) agar menjadi proposisi.',
      whyOthersWrong: [
        'Jika hanya x yang diikat (misal ∀x (x + y = 10)), y masih bebas sehingga nilainya belum pasti.',
        'Jika hanya y yang diikat, x masih bebas.',
        'Tanpa pengikatan, ekspresi tetap merupakan kalimat terbuka.'
      ]
    }
  },
  {
    id: 'mod6_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dengan D = bilangan bulat, tentukan nilai kebenaran dari ∀x (x² > 0):',
    options: [
      'Salah (kontra-contoh: x = 0, karena 0² = 0 tidak lebih besar dari 0)',
      'Benar (semua kuadrat selalu positif)',
      'Salah (kontra-contoh: x = −1)',
      'Benar (karena 1² = 1 > 0)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Angka 0 termasuk bilangan bulat, dan 0² = 0 tidak memenuhi 0 > 0, sehingga x = 0 adalah kontra-contohnya.',
      whyOthersWrong: [
        'Kuadrat bilangan nol bernilai 0 (non-negatif, bukan positif).',
        '(−1)² = 1 > 0, sehingga −1 memenuhi.',
        'Satu contoh yang memenuhi tidak membenarkan kuantor universal.'
      ]
    }
  },
  {
    id: 'mod6_q048',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana jika pernyataan ∀x (x² > 0) tersebut diuji pada D = bilangan asli {1, 2, 3, ...}?',
    options: [
      'Benar (karena 0 bukan bilangan asli dan kuadrat setiap bilangan asli ≥ 1 > 0)',
      'Tetap Salah',
      'Tidak terdefinisi',
      'Kontradiksi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada bilangan asli {1, 2, 3, ...}, tidak ada 0 maupun bilangan negatif, dan untuk semua x ≥ 1 berlaku x² ≥ 1 > 0.',
      whyOthersWrong: [
        'Satu-satunya kontra-contoh di ℝ atau ℤ adalah x = 0, yang tidak ada di himpunan bilangan asli.',
        'Terdefinisi jelas.',
        'Nilainya Benar, bukan kontradiksi.'
      ]
    }
  },
  {
    id: 'mod6_q049',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Dalam kalimat "Semua mahasiswa yang tidak hadir tidak mendapat nilai A" (M: mahasiswa, H: hadir, A: nilai A), manakah penulisan simbolik yang benar?',
    options: [
      '∀x ((M(x) ∧ ¬H(x)) → ¬A(x))',
      '∃x (M(x) ∧ ¬H(x) ∧ ¬A(x))',
      '∀x (M(x) → (¬H(x) ∧ ¬A(x)))',
      '∀x ((M(x) ∨ ¬H(x)) → ¬A(x))'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Subjek yang disaring adalah mahasiswa yang tidak hadir: M(x) ∧ ¬H(x), dan konsekuennya tidak mendapat nilai A: → ¬A(x).',
      whyOthersWrong: [
        '∃x hanya menyatakan "ada", bukan "semua".',
        'Ini menyatakan semua mahasiswa tidak hadir dan tidak mendapat nilai A.',
        'Disjungsi M(x) ∨ ¬H(x) mencakup objek bukan mahasiswa yang tidak hadir.'
      ]
    }
  },
  {
    id: 'mod6_q050',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Ketika membaca simbol `∃x (x + 3 > 5)` dalam bahasa Indonesia yang tepat sesuai Slide 5 W9, kalimatnya adalah...',
    options: [
      'Terdapat x sehingga x + 3 > 5',
      'Untuk setiap x berlaku x + 3 > 5',
      'Tidak ada x yang memenuhi x + 3 > 5',
      'Semua x gagal memenuhi x + 3 > 5'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Simbol ∃x dibaca "terdapat x sehingga..." atau "ada x yang memenuhi...".',
      whyOthersWrong: [
        '"Untuk setiap x" adalah bacaan untuk ∀x.',
        '"Tidak ada" adalah bacaan untuk ¬∃x.',
        '"Semua x gagal" adalah bacaan untuk ∀x ¬P(x).'
      ]
    }
  }
];
