const MOD = 'Gerbang Logika & Rangkaian Digital';

export const questionsMod8 = [
  {
    id: 'mod8_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada apersepsi rangkaian listrik Slide 3 W11, bagaimana kondisi saklar agar lampu menyala pada rangkaian seri dan rangkaian paralel?',
    options: [
      'Seri: menyala jika A DAN B tertutup (A ∧ B); Paralel: menyala jika A ATAU B tertutup (A ∨ B)',
      'Seri: A ∨ B; Paralel: A ∧ B',
      'Keduanya menyala hanya jika A dan B terbuka',
      'Seri dan paralel sama-sama membutuhkan A ⊕ B'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 3 W11 menjelaskan arus pada rangkaian seri harus melewati A dan B (A ∧ B), sedangkan pada paralel cukup salah satu jalur A atau B tertutup (A ∨ B).',
      whyOthersWrong: [
        'Terbalik antara seri dan paralel.',
        'Saklar terbuka berarti 0 (mati).',
        'Rangkaian seri dan paralel tidak membentuk XOR.'
      ]
    }
  },
  {
    id: 'mod8_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam konversi logika ke Aljabar Boolean dan rangkaian elektronik pada Slide 4 W11, bagaimana nilai Benar (B) dan Salah (S) direpresentasikan?',
    options: [
      'Benar = 1 (tegangan tinggi); Salah = 0 (tegangan rendah)',
      'Benar = 0 (tegangan tinggi); Salah = 1 (tegangan rendah)',
      'Benar = 1 (tegangan rendah); Salah = 0 (tegangan tinggi)',
      'Benar = +; Salah = ·'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tabel Slide 4 W11 mencantumkan Benar (B) = 1 = tegangan tinggi, dan Salah (S) = 0 = tegangan rendah.',
      whyOthersWrong: [
        'Angka 1 untuk Benar dan 0 untuk Salah.',
        'Tegangan tinggi untuk 1, tegangan rendah untuk 0.',
        '+ dan · adalah operator OR dan AND, bukan nilai kebenaran.'
      ]
    }
  },
  {
    id: 'mod8_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam Aljabar Boolean (Slide 4 W11), apakah arti dari simbol `+` dan `·` serta hasil dari `1 + 1`?',
    options: [
      '`+` berarti OR, `·` berarti AND, dan `1 + 1 = 1`',
      '`+` berarti penjumlahan aritmetika biasa sehingga `1 + 1 = 2`',
      '`+` berarti AND dan `·` berarti OR',
      '`1 + 1 = 0` pada gerbang OR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 W11 memberi peringatan: "Hati-hati: tanda + di sini berarti OR, bukan penjumlahan. Jadi 1 + 1 = 1."',
      whyOthersWrong: [
        'Aljabar Boolean hanya memiliki dua nilai {0, 1}, bukan angka 2.',
        'Terbalik: · adalah AND dan + adalah OR.',
        '1 OR 1 menghasilkan 1 (0 hanya untuk XOR).'
      ]
    }
  },
  {
    id: 'mod8_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah tiga gerbang logika dasar pada Slide 5 W11?',
    options: [
      'NOT, AND, dan OR',
      'NAND, NOR, dan XOR',
      'XOR, XNOR, dan NAND',
      'AND, OR, dan XNOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 5 W11 membahas 3 gerbang dasar: NOT (negasi, F = A′), AND (konjungsi, F = A · B), dan OR (disjungsi, F = A + B).',
      whyOthersWrong: [
        'NAND, NOR, XOR, dan XNOR adalah empat gerbang turunan (gabungan).',
        'Ketiganya adalah gerbang turunan.',
        'XNOR termasuk gerbang turunan.'
      ]
    }
  },
  {
    id: 'mod8_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam membaca simbol diagram gerbang logika (Slide 6 W11), apakah arti "bulatan kecil (bubble) di ujung keluaran" dan "garis lengkung tambahan di sisi masukan"?',
    options: [
      'Bulatan kecil di ujung keluaran berarti NOT; garis lengkung tambahan di sisi masukan menandai XOR',
      'Bulatan kecil berarti AND; garis lengkung berarti OR',
      'Bulatan kecil berarti masukan bercabang; garis lengkung berarti keluaran terputus',
      'Keduanya menandakan gerbang pembagi tegangan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kotak "Cara membaca" Slide 6 W11 menyatakan persis: bulatan kecil di ujung keluaran berarti NOT, dan garis lengkung tambahan di sisi masukan menandai XOR.',
      whyOthersWrong: [
        'Bulatan kecil selalu bermakna negasi/inverter (seperti pada NOT, NAND, NOR, XNOR).',
        'Masukan bercabang ditandai titik hitam pada persimpangan kabel.',
        'Bukan pembagi tegangan.'
      ]
    }
  },
  {
    id: 'mod8_q006',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kapan gerbang NAND bernilai 0, dan kapan gerbang NOR bernilai 1?',
    options: [
      'NAND bernilai 0 hanya jika semua masukan 1; NOR bernilai 1 hanya jika semua masukan 0',
      'NAND bernilai 0 jika semua masukan 0; NOR bernilai 1 jika semua masukan 1',
      'NAND selalu bernilai 0; NOR selalu bernilai 1',
      'Keduanya identik dengan XOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W11: NAND adalah (A · B)′ sehingga bernilai 0 hanya jika A=1 dan B=1; NOR adalah (A + B)′ sehingga bernilai 1 hanya jika A=0 dan B=0.',
      whyOthersWrong: [
        'Saat semua masukan 0, NAND menghasilkan 1 dan NOR menghasilkan 1.',
        'Keluarannya bergantung pada kombinasi masukan.',
        'XOR bernilai 1 saat masukan berbeda, berbeda dengan NAND dan NOR.'
      ]
    }
  },
  {
    id: 'mod8_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Gerbang turunan manakah yang keluarannya bernilai 1 apabila kedua masukannya BERBEDA, dan gerbang manakah yang bernilai 1 apabila kedua masukannya SAMA?',
    options: [
      'XOR bernilai 1 jika masukan berbeda; XNOR bernilai 1 jika masukan sama',
      'XNOR jika berbeda; XOR jika sama',
      'AND jika berbeda; OR jika sama',
      'NAND jika berbeda; NOR jika sama'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 W11 mendefinisikan XOR (F = A ⊕ B) bernilai 1 jika masukan berbeda (01, 10), sedangkan XNOR (F = (A ⊕ B)′) bernilai 1 jika masukan sama (00, 11).',
      whyOthersWrong: [
        'Terbalik antara XOR dan XNOR.',
        'AND bernilai 1 hanya saat (1,1); OR bernilai 1 kecuali (0,0).',
        'NAND dan NOR juga bernilai 1 atau 0 pada kombinasi yang berbeda.'
      ]
    }
  },
  {
    id: 'mod8_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada tabel ringkasan 7 gerbang di Slide 7 W11, gerbang manakah yang tabel kebenarannya tepat sama dengan operator biimplikasi `p ↔ q`?',
    options: [
      'XNOR',
      'XOR',
      'NAND',
      'NOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kotak "Perhatikan" Slide 7 W11 menyatakan: "XNOR sama dengan biimplikasi p ↔ q." (1, 0, 0, 1 untuk 00, 01, 10, 11).',
      whyOthersWrong: [
        'XOR menghasilkan 0, 1, 1, 0 (kebalikan biimplikasi).',
        'NAND menghasilkan 1, 1, 1, 0 (sama dengan ¬(p ∧ q)).',
        'NOR menghasilkan 1, 0, 0, 0 (sama dengan ¬(p ∨ q)).'
      ]
    }
  },
  {
    id: 'mod8_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1 Slide 8–9 W11: `F = A · B + C′`. Pada berapa baris (dari 8 baris) keluaran F bernilai 0?',
    options: [
      '3 baris, yaitu saat C = 1 dan A, B tidak keduanya 1',
      '1 baris, yaitu saat A = 0, B = 0, C = 0',
      '4 baris, yaitu setiap kali C = 1',
      '7 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 9 W11 menjelaskan F = 0 hanya pada tiga baris yang disorot: (0,0,1), (0,1,1), dan (1,0,1) — saat C = 1 (sehingga C′ = 0) dan A·B = 0.',
      whyOthersWrong: [
        'Saat (0,0,0), C′ = 1 sehingga F = 0 + 1 = 1.',
        'Pada baris (1,1,1), C = 1 tetapi A·B = 1 sehingga F = 1 + 0 = 1.',
        '5 baris bernilai 1 dan 3 baris bernilai 0.'
      ]
    }
  },
  {
    id: 'mod8_q010',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana padanan ekspresi `F = A · B + C′` dalam notasi logika proposisional pada Slide 8 W11?',
    options: [
      '(p ∧ q) ∨ ¬r',
      '(p ∨ q) ∧ ¬r',
      '¬(p ∧ q) ∨ r',
      '(p ∧ q) → r'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W11 menulis: "Dalam logika: (p ∧ q) ∨ ¬r".',
      whyOthersWrong: [
        'Operator ∧ dan ∨ tertukar.',
        'Negasi seharusnya hanya pada variabel ketiga (r/C), bukan pada p ∧ q.',
        'F adalah disjungsi, bukan implikasi.'
      ]
    }
  },
  {
    id: 'mod8_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 2 Slide 10 W11, ekspresi `F = (A + B) · (A · B)′` disusun dari tiga gerbang (OR, NAND, dan AND). Hasil tabel kebenarannya (00→0, 01→1, 10→1, 11→0) identik dengan gerbang...',
    options: [
      'XOR (A ⊕ B)',
      'XNOR',
      'NOR',
      'AND'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 10 W11 menyimpulkan: "Sama dengan XOR. Jadi XOR dapat dibangun dari OR, NAND, dan AND."',
      whyOthersWrong: [
        'XNOR menghasilkan 1, 0, 0, 1.',
        'NOR menghasilkan 1, 0, 0, 0.',
        'AND menghasilkan 0, 0, 0, 1.'
      ]
    }
  },
  {
    id: 'mod8_q012',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada rangkaian Penjumlah Setengah (Half Adder) di Slide 11 W11, gerbang apa yang menghasilkan bit Sum (S) dan bit Carry (C)?',
    options: [
      'S menggunakan gerbang XOR (A ⊕ B); C menggunakan gerbang AND (A · B)',
      'S menggunakan gerbang OR (A + B); C menggunakan gerbang AND (A · B)',
      'S menggunakan gerbang AND; C menggunakan gerbang XOR',
      'S menggunakan gerbang XNOR; C menggunakan gerbang NOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W11 menunjukkan Half Adder memakai XOR untuk S = A ⊕ B dan AND untuk C = A · B, dan terdapat di ALU setiap prosesor.',
      whyOthersWrong: [
        'Jika S memakai OR, saat A=1 dan B=1 akan menghasilkan S=1, C=1 (11₂ = 3), padahal 1 + 1 = 10₂ (2).',
        'Terbalik antara S dan C.',
        'XNOR dan NOR tidak menghasilkan penjumlahan biner yang benar.'
      ]
    }
  },
  {
    id: 'mod8_q013',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Pada tabel kebenaran Half Adder (Slide 11 W11), berapakah nilai C (Carry) dan S (Sum) ketika A = 1 dan B = 1?',
    options: [
      'C = 1 dan S = 0 (melambangkan 10₂)',
      'C = 0 dan S = 1',
      'C = 1 dan S = 1',
      'C = 0 dan S = 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '1 + 1 dalam biner bernilai 2 (10₂), sehingga bit simpanan Carry C = 1 · 1 = 1 dan bit satuan Sum S = 1 ⊕ 1 = 0.',
      whyOthersWrong: [
        '01₂ bernilai 1, bukan 2.',
        '11₂ bernilai 3, bukan 2.',
        '00₂ bernilai 0.'
      ]
    }
  },
  {
    id: 'mod8_q014',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan no. 1 Slide 12 W11: `F = A′ + B · C`. Berapakah nilai F ketika A = 1, B = 1, dan C = 0?',
    options: [
      '0',
      '1',
      'A',
      'Tidak terdefinisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat A = 1, A′ = 0. Saat B = 1 dan C = 0, B · C = 0. Maka F = 0 + 0 = 0.',
      whyOthersWrong: [
        'Baik A′ maupun B·C bernilai 0, sehingga OR menghasilkan 0.',
        'Nilainya konstan 0 untuk input tersebut.',
        'Terdefinisi jelas.'
      ]
    }
  },
  {
    id: 'mod8_q015',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan no. 2 Slide 12 W11, masukan A dan B masuk ke gerbang NAND, lalu keluarannya digabung bersama C ke gerbang OR menghasilkan F. Apakah ekspresi F?',
    options: [
      'F = (A · B)′ + C',
      'F = (A + B)′ · C',
      'F = (A · B) + C′',
      'F = A · B · C'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Gerbang pertama adalah NAND dengan input A dan B → keluarannya (A · B)′. Gerbang kedua adalah OR dengan input (A · B)′ dan C → F = (A · B)′ + C.',
      whyOthersWrong: [
        'Gerbang pertama adalah NAND (AND + bubble), bukan NOR, dan gerbang akhir adalah OR, bukan AND.',
        'Bubble ada di gerbang pertama (NAND), bukan pada kabel C.',
        'Tidak sesuai dengan gerbang pada diagram.'
      ]
    }
  },
  {
    id: 'mod8_q016',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Masih dari Latihan no. 2 Slide 12 W11: `F = (A · B)′ + C`. Berapa banyak baris dari 8 kombinasi input (A, B, C) yang menghasilkan F = 1?',
    options: [
      '7 baris (F = 0 hanya saat A = 1, B = 1, C = 0)',
      '1 baris',
      '4 baris',
      '5 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(A · B)′ bernilai 0 hanya jika A = 1 dan B = 1. Agar OR dengan C bernilai 0, C juga harus 0. Jadi hanya 1 baris (1,1,0) menghasilkan 0, sedangkan 7 baris lainnya menghasilkan 1.',
      whyOthersWrong: [
        '1 baris adalah jumlah baris yang menghasilkan F = 0, bukan F = 1.',
        '4 baris salah hitung.',
        '5 baris adalah jawaban untuk F = A·B + C′ (Contoh Soal 1), bukan (A·B)′ + C.'
      ]
    }
  },
  {
    id: 'mod8_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Latihan no. 3 (Alarm rumah) Slide 12 W11: "Alarm (F) berbunyi jika pintu terbuka (P) dan sistem aktif (S), atau jika ada asap (D)." Bagaimana ekspresi Booleannya?',
    options: [
      'F = P · S + D',
      'F = P + S · D',
      'F = (P + S) · D',
      'F = (P · S)′ + D'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"Pintu terbuka (P) DAN sistem aktif (S)" adalah P · S; "ATAU ada asap (D)" digabungkan dengan + D menjadi F = (P · S) + D.',
      whyOthersWrong: [
        'Ini berarti alarm berbunyi setiap kali pintu terbuka meski sistem tidak aktif.',
        'Ini berarti asap saja tidak membunyikan alarm jika pintu tertutup.',
        'Tidak ada negasi pada P · S.'
      ]
    }
  },
  {
    id: 'mod8_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berdasarkan Tantangan Slide 12 W11, mengapa `A NAND A` sama dengan `A′` (gerbang NOT)?',
    options: [
      'Karena (0 · 0)′ = 0′ = 1 dan (1 · 1)′ = 1′ = 0, tepat membalik masukan A',
      'Karena (0 · 0)′ = 0 dan (1 · 1)′ = 1',
      'Karena A · A = 0 untuk semua A',
      'Karena gerbang NAND sama dengan gerbang OR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada gerbang NAND dengan kedua kaki masukan dihubungkan ke A: bila A = 0 → (0·0)′ = 1; bila A = 1 → (1·1)′ = 0. Ini identik dengan gerbang NOT.',
      whyOthersWrong: [
        'Kebalikannya: NAND membalik hasil AND.',
        '1 · 1 = 1, bukan 0.',
        'NAND adalah NOT-AND, bukan OR.'
      ]
    }
  },
  {
    id: 'mod8_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengikuti pola yang sama, apakah hasil dari menghubungkan kedua masukan gerbang NOR ke satu sinyal yang sama (`A NOR A`)?',
    options: [
      'A′ (gerbang NOT)',
      'A (buffer)',
      '0 selalu',
      '1 selalu'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(A + A)′ = A′, karena (0 + 0)′ = 0′ = 1 dan (1 + 1)′ = 1′ = 0. Jadi NOR juga dapat difungsikan sebagai inverter NOT.',
      whyOthersWrong: [
        'Keluarannya berlawanan dengan A, bukan sama dengan A.',
        'Saat A = 0 keluarannya 1.',
        'Saat A = 1 keluarannya 0.'
      ]
    }
  },
  {
    id: 'mod8_q020',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam diagram rangkaian Slide 10 W11, apa arti tanda "titik hitam" pada perpotongan kabel masukan A atau B?',
    options: [
      'Menunjukkan kabel dicabangkan (terhubung) karena masukan dipakai lebih dari satu gerbang',
      'Menunjukkan kabel terputus (short circuit)',
      'Menunjukkan gerbang NOT tambahan',
      'Menunjukkan tegangan nol (ground)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Langkah 3 pada Slide 10 W11 menyebut: "Masukan yang dipakai dua kali dicabangkan (titik hitam)".',
      whyOthersWrong: [
        'Titik hitam justru menandakan sambungan listrik/percabangan yang terhubung, bukan putus.',
        'Gerbang NOT ditandai bulatan kecil (hollow bubble) di ujung keluaran gerbang, bukan titik hitam pada kabel.',
        'Bukan simbol ground.'
      ]
    }
  },
  {
    id: 'mod8_q021',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Gerbang manakah yang keluarannya bernilai 1 untuk kombinasi masukan 00, 01, 10, dan hanya bernilai 0 pada kombinasi 11?',
    options: [
      'NAND',
      'NOR',
      'AND',
      'XOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kolom NAND pada Slide 7 W11 adalah 1, 1, 1, 0 (kebalikan kolom AND: 0, 0, 0, 1).',
      whyOthersWrong: [
        'NOR bernilai 1, 0, 0, 0.',
        'AND bernilai 0, 0, 0, 1.',
        'XOR bernilai 0, 1, 1, 0.'
      ]
    }
  },
  {
    id: 'mod8_q022',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Gerbang manakah yang keluarannya bernilai 1 hanya pada kombinasi 00, dan bernilai 0 pada kombinasi 01, 10, 11?',
    options: [
      'NOR',
      'NAND',
      'OR',
      'XNOR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kolom NOR pada Slide 7 W11 adalah 1, 0, 0, 0 (kebalikan kolom OR: 0, 1, 1, 1).',
      whyOthersWrong: [
        'NAND bernilai 1, 1, 1, 0.',
        'OR bernilai 0, 1, 1, 1.',
        'XNOR bernilai 1, 0, 0, 1.'
      ]
    }
  },
  {
    id: 'mod8_q023',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam logika gerbang, apakah padanan dari ekspresi Boolean `((A · B)′)′`?',
    options: [
      'A · B (gerbang AND)',
      'A + B (gerbang OR)',
      'A ⊕ B (gerbang XOR)',
      'A′ · B′'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Negasi ganda pada keluaran NAND membalik kembali nilai (A·B)′ menjadi A·B (AND). Itulah cara membuat gerbang AND hanya dari gerbang NAND.',
      whyOthersWrong: [
        'A + B adalah OR.',
        'A ⊕ B adalah XOR.',
        'A′ · B′ ekuivalen dengan (A + B)′ (NOR), bukan AND.'
      ]
    }
  },
  {
    id: 'mod8_q024',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Menurut Hukum De Morgan dalam Aljabar Boolean, ekspresi `(A + B)′` (gerbang NOR) ekuivalen dengan...',
    options: [
      'A′ · B′',
      'A′ + B′',
      'A · B',
      '(A · B)′'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hukum De Morgan membalik + (OR) menjadi · (AND) dan menegasi masing-masing input: (A + B)′ = A′ · B′.',
      whyOthersWrong: [
        'A′ + B′ ekuivalen dengan (A · B)′ (NAND), bukan NOR.',
        'A · B tanpa negasi berbeda jauh dengan NOR.',
        '(A · B)′ adalah NAND.'
      ]
    }
  },
  {
    id: 'mod8_q025',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Berapakah keluaran dari gerbang XOR 2-input jika salah satu masukannya selalu diikat ke nilai 1 (yaitu `A ⊕ 1`)?',
    options: [
      'A′ (membalik nilai A seperti gerbang NOT)',
      'A (sama dengan A)',
      'Selalu 1',
      'Selalu 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika A = 0 → 0 ⊕ 1 = 1; jika A = 1 → 1 ⊕ 1 = 0. Jadi A ⊕ 1 = A′ (controlled inverter!).',
      whyOthersWrong: [
        'A ⊕ 0 baru menghasilkan A.',
        'Saat A = 1, 1 ⊕ 1 = 0.',
        'Saat A = 0, 0 ⊕ 1 = 1.'
      ]
    }
  },
  {
    id: 'mod8_q026',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Berapakah keluaran dari gerbang XOR 2-input jika salah satu masukannya selalu diikat ke 0 (yaitu `A ⊕ 0`)?',
    options: [
      'A (meneruskan nilai A tanpa berubah)',
      'A′ (membalik A)',
      'Selalu 0',
      'Selalu 1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '0 ⊕ 0 = 0 dan 1 ⊕ 0 = 1, sehingga A ⊕ 0 = A.',
      whyOthersWrong: [
        'A ⊕ 1 yang membalik A menjadi A′.',
        'Saat A = 1, hasilnya 1.',
        'Saat A = 0, hasilnya 0.'
      ]
    }
  },
  {
    id: 'mod8_q027',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika A = 1, B = 0, dan C = 1, berapakah nilai keluaran dari `F = (A + B′) · C′`?',
    options: [
      '0',
      '1',
      '2',
      'Tidak terdefinisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'A = 1, B′ = 1 → (1 + 1) = 1. Namun C = 1 membuat C′ = 0. Maka F = 1 · 0 = 0.',
      whyOthersWrong: [
        'Karena ada pengali · C′ dengan C′ = 0, hasil akhirnya 0.',
        'Aljabar Boolean hanya mengenal nilai 0 dan 1.',
        'Terdefinisi jelas.'
      ]
    }
  },
  {
    id: 'mod8_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah ekspresi Boolean yang tepat untuk kalimat: "Lampu menyala (L = 1) jika dan hanya jika saklar A dan saklar B berada pada posisi yang SAMA (keduanya 0 atau keduanya 1)"?',
    options: [
      'L = (A ⊕ B)′  (gerbang XNOR)',
      'L = A ⊕ B  (gerbang XOR)',
      'L = A · B  (gerbang AND)',
      'L = A + B  (gerbang OR)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ini adalah prinsip saklar lorong/tangga tipe XNOR: bernilai 1 saat kedua masukan sama (00 dan 11).',
      whyOthersWrong: [
        'XOR bernilai 1 saat kedua masukan berbeda.',
        'AND bernilai 0 saat kedua masukan 00.',
        'OR bernilai 1 saat masukan 01 atau 10.'
      ]
    }
  },
  {
    id: 'mod8_q029',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam ALU (Arithmetic Logic Unit) prosesor, rangkaian yang menjumlahkan dua bit masukan dan menghasilkan bit Sum (S) serta Carry (C) disebut...',
    options: [
      'Penjumlah setengah (Half Adder)',
      'Gerbang Inverter',
      'Multiplexer',
      'Rangkaian Seri Murni'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 W11 berjudul "Penjumlah setengah: komputer menjumlah dengan gerbang" dan menyebut rangkaian ini ada di ALU setiap prosesor.',
      whyOthersWrong: [
        'Inverter hanya membalik 1 bit.',
        'Multiplexer berfungsi memilih satu dari beberapa jalur data.',
        'Bukan penjumlah setengah.'
      ]
    }
  },
  {
    id: 'mod8_q030',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika sebuah rangkaian memiliki 4 masukan biner (A, B, C, D), berapa baris yang terdapat pada tabel kebenarannya?',
    options: [
      '16 baris (2⁴)',
      '8 baris (2³)',
      '4 baris',
      '12 baris'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Seperti dijelaskan di Slide 9 W11 ("Tiga masukan memberi 2³ = 8 baris"), empat masukan memberi 2⁴ = 16 baris.',
      whyOthersWrong: [
        '8 baris untuk 3 masukan.',
        '4 baris untuk 2 masukan.',
        'Jumlah baris selalu pangkat dari 2, bukan kelipatan 4 sembarang.'
      ]
    }
  },
  {
    id: 'mod8_q031',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada Contoh Soal 1 Slide 8 W11 (`F = A·B + C′`), apabila keluaran gerbang AND (A·B) bernilai 1 dan masukan C bernilai 1, apakah nilai F?',
    options: [
      '1',
      '0',
      'Bergantung pada tegangan',
      'Error'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'A·B = 1 dan C′ = 0, sehingga F = 1 + 0 = 1 (baris terakhir pada tabel Slide 9).',
      whyOthersWrong: [
        'Operasi OR antara 1 dan 0 menghasilkan 1.',
        'Nilai biner sudah jelas 1.',
        'Rangkaian bekerja normal.'
      ]
    }
  },
  {
    id: 'mod8_q032',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa langkah pertama yang benar untuk membaca suatu rangkaian gerbang logika menjadi ekspresi Boolean menurut Slide 8 W11?',
    options: [
      'Mulai dari gerbang paling kiri (masukan), tulis keluaran tiap gerbang di kabelnya, lalu gabungkan hingga gerbang terakhir di kanan',
      'Mulai dari gerbang paling kanan lalu hapus semua kabel',
      'Jumlahkan semua gerbang terlebih dahulu',
      'Ubah semua gerbang menjadi NOT'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W11 menuliskan 3 langkah: (1) Mulai dari gerbang paling kiri, (2) Tulis keluaran tiap gerbang di kabelnya, (3) Gerbang terakhir menggabungkan semuanya.',
      whyOthersWrong: [
        'Kabel perantara tidak boleh dihapus sebelum dibaca keluarannya.',
        'Tidak relevan dengan pembacaan ekspresi.',
        'Setiap gerbang punya fungsi masing-masing.'
      ]
    }
  },
  {
    id: 'mod8_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika masukan sebuah gerbang NOT diberi sinyal `A′` (keluaran dari gerbang NOT pertama), apakah keluaran akhirnya?',
    options: [
      'A  ((A′)′ = A)',
      'A′',
      '0',
      '1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dua gerbang NOT seri melakukan negasi ganda sehingga sinyal kembali ke nilai asalnya A.',
      whyOthersWrong: [
        'NOT kedua membalik kembali A′ menjadi A.',
        'Saat A = 1, hasilnya 1.',
        'Saat A = 0, hasilnya 0.'
      ]
    }
  },
  {
    id: 'mod8_q034',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Sebuah gerbang AND 3-input memiliki masukan A, B, dan C (`F = A · B · C`). Kapankah keluaran F bernilai 1?',
    options: [
      'Hanya ketika A = 1, B = 1, dan C = 1 secara bersamaan (1 dari 8 baris)',
      'Ketika minimal satu dari A, B, C bernilai 1',
      'Ketika A = 0, B = 0, C = 0',
      'Ketika dua dari tiga masukan bernilai 1'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Gerbang AND hanya menghasilkan 1 bila SELURUH masukannya bernilai 1.',
      whyOthersWrong: [
        'Minimal satu masukan 1 adalah aturan gerbang OR.',
        'Jika semua 0, AND menghasilkan 0.',
        'Jika ada satu saja masukan 0, hasil AND menjadi 0.'
      ]
    }
  },
  {
    id: 'mod8_q035',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Sebuah gerbang OR 3-input memiliki masukan A, B, dan C (`F = A + B + C`). Kapankah keluaran F bernilai 0?',
    options: [
      'Hanya ketika A = 0, B = 0, dan C = 0 secara bersamaan (1 dari 8 baris)',
      'Ketika minimal satu masukan bernilai 0',
      'Ketika semua masukan bernilai 1',
      'Ketika A = 1 dan B = 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Gerbang OR hanya menghasilkan 0 apabila SEMUA masukannya bernilai 0.',
      whyOthersWrong: [
        'Asal ada satu saja masukan 1, gerbang OR tetap menghasilkan 1.',
        '1 + 1 + 1 = 1.',
        '1 + 0 + C = 1.'
      ]
    }
  },
  {
    id: 'mod8_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam Aljabar Boolean, berapakah nilai dari `A + A′` dan `A · A′`?',
    options: [
      'A + A′ = 1  dan  A · A′ = 0',
      'A + A′ = 0  dan  A · A′ = 1',
      'A + A′ = A  dan  A · A′ = A′',
      'Keduanya bernilai A'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Sama seperti Hukum Negasi di logika: salah satu dari A atau A′ pasti 1 (sehingga OR = 1) dan salah satunya pasti 0 (sehingga AND = 0).',
      whyOthersWrong: [
        'Terbalik antara hasil OR dan AND.',
        'Nilainya konstan 1 dan 0, tidak bergantung pada A.',
        'Bukan A.'
      ]
    }
  },
  {
    id: 'mod8_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada sistem Alarm Rumah di Latihan no. 3 Slide 12 W11 (`F = P · S + D`), manakah kondisi yang MEMBUAT alarm berbunyi (F = 1)?',
    options: [
      'Pintu tertutup (P = 0), sistem mati (S = 0), tetapi ada asap (D = 1)',
      'Pintu terbuka (P = 1), sistem mati (S = 0), tidak ada asap (D = 0)',
      'Pintu tertutup (P = 0), sistem aktif (S = 1), tidak ada asap (D = 0)',
      'Semua sensor bernilai 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Substitusi: F = (0 · 0) + 1 = 0 + 1 = 1. Sensor asap D langsung mengaktifkan alarm lewat gerbang OR.',
      whyOthersWrong: [
        'F = (1 · 0) + 0 = 0 (alarm diam karena sistem tidak aktif).',
        'F = (0 · 1) + 0 = 0 (alarm diam karena pintu tidak terbuka).',
        'F = (0 · 0) + 0 = 0.'
      ]
    }
  },
  {
    id: 'mod8_q038',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Bagaimana cara mengubah gerbang NAND menjadi gerbang AND hanya dengan menambah satu gerbang NAND lagi?',
    options: [
      'Hubungkan keluaran NAND pertama (A·B)′ ke kedua kaki masukan NAND kedua (yang berfungsi sebagai NOT)',
      'Hubungkan keluaran NAND pertama ke gerbang OR',
      'Tambahkan kabel dari A ke keluaran',
      'Tidak mungkin membentuk AND hanya dengan gerbang NAND'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Karena `X NAND X = X′` (Tantangan W11), memasukkan hasil `(A·B)′` ke `X NAND X` memberi `((A·B)′)′ = A · B` (AND)!',
      whyOthersWrong: [
        'OR tidak membalik keluaran NAND secara langsung menjadi AND.',
        'Menghubungkan kabel output langsung ke input menyebabkan korsleting logika.',
        'NAND adalah gerbang universal yang bisa membentuk semua gerbang lain.'
      ]
    }
  },
  {
    id: 'mod8_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah ekspresi Boolean yang ekuivalen dengan gerbang XNOR (`(A ⊕ B)′`) menggunakan hanya AND, OR, dan NOT?',
    options: [
      'A · B + A′ · B′',
      'A · B′ + A′ · B',
      'A · B + A′',
      '(A + B) · (A′ + B′)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'XNOR bernilai 1 saat kedua masukan sama: keduanya 1 (A·B) ATAU keduanya 0 (A′·B′), identik dengan Slide 9 W3 untuk biimplikasi.',
      whyOthersWrong: [
        'A·B′ + A′·B adalah bentuk untuk XOR, bukan XNOR.',
        'Saat A=0, B=1: (0·1) + 1 = 1 (salah untuk XNOR).',
        'Saat A=0, B=1: (0+1)·(1+0) = 1 (ini juga bentuk lain XOR, bukan XNOR).'
      ]
    }
  },
  {
    id: 'mod8_q040',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam menggambar rangkaian dari ekspresi logika (Slide 10 W11), berapa gerbang yang diperlukan untuk setiap satu operator pada ekspresi?',
    options: [
      'Satu gerbang untuk tiap operator (kecuali jika disederhanakan)',
      'Dua gerbang untuk tiap variabel',
      'Selalu maksimal 2 gerbang per rangkaian',
      'Satu gerbang untuk seluruh ekspresi sepanjang apa pun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Langkah 2 Slide 10 W11: "Satu gerbang untuk tiap operator".',
      whyOthersWrong: [
        'Jumlah gerbang ditentukan oleh banyaknya operator, bukan dua kali jumlah variabel.',
        'Rangkaian bisa memiliki 3, 4, atau lebih gerbang tergantung ekspresinya.',
        'Satu gerbang hanya menjalankan satu operasi logika.'
      ]
    }
  },
  {
    id: 'mod8_q041',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan rangkaian `F = (A + B) · (A · B)′` pada Slide 10 W11. Jika A = 1 dan B = 1, berapakah nilai di kabel keluaran gerbang OR, kabel keluaran gerbang NAND, dan nilai F akhir?',
    options: [
      'Keluaran OR = 1, Keluaran NAND = 0, sehingga F = 1 · 0 = 0',
      'Keluaran OR = 1, Keluaran NAND = 1, sehingga F = 1',
      'Keluaran OR = 0, Keluaran NAND = 1, sehingga F = 0',
      'Keluaran OR = 0, Keluaran NAND = 0, sehingga F = 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk A=1, B=1: A + B = 1 + 1 = 1; (A·B)′ = (1·1)′ = 0; gerbang AND terakhir menghitung 1 · 0 = 0.',
      whyOthersWrong: [
        'NAND(1, 1) bernilai 0, bukan 1.',
        'OR(1, 1) bernilai 1, bukan 0.',
        'OR(1, 1) bernilai 1.'
      ]
    }
  },
  {
    id: 'mod8_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apa beda utama antara gerbang OR dan gerbang XOR ketika kedua masukannya bernilai 1 (A = 1, B = 1)?',
    options: [
      'OR menghasilkan 1 (inklusif), sedangkan XOR menghasilkan 0 (eksklusif)',
      'OR menghasilkan 0, sedangkan XOR menghasilkan 1',
      'Keduanya menghasilkan 1',
      'Keduanya menghasilkan 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Satu-satunya perbedaan antara OR dan XOR ada di baris (1, 1): OR = 1, sedangkan XOR = 0 karena XOR hanya bernilai 1 jika masukan berbeda.',
      whyOthersWrong: [
        'Terbalik antara OR dan XOR.',
        'XOR bernilai 0 saat kedua masukan sama-sama 1.',
        'OR bernilai 1 saat kedua masukan 1.'
      ]
    }
  },
  {
    id: 'mod8_q043',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Jika sebuah gerbang NOT diberi masukan 0 (tegangan rendah), maka keluarannya adalah...',
    options: [
      '1 (tegangan tinggi)',
      '0 (tegangan rendah)',
      '−1',
      'Tidak ada keluaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Tabel kebenaran NOT Slide 5 W11: input 0 → output 1, input 1 → output 0.',
      whyOthersWrong: [
        'NOT membalik bit masukan.',
        'Gerbang digital hanya menghasilkan 0 atau 1.',
        'Gerbang NOT selalu menghasilkan keluaran terdefinisi.'
      ]
    }
  },
  {
    id: 'mod8_q044',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Untuk menguji apakah dua rangkaian gerbang logika ekuivalen secara fungsional, metode terbaik adalah...',
    options: [
      'Membandingkan tabel kebenaran keluaran kedua rangkaian atau menyederhanakan ekspresi Booleannya',
      'Menghitung panjang kabel di gambar diagram',
      'Mengukur berat fisik komponennya',
      'Mengecek satu kombinasi input saja (misal 00)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Seperti pada Slide 10 W11 (yang menunjukkan (A+B)·(A·B)′ sama dengan XOR melalui tabel 00→0, 01→1, 10→1, 11→0), dua rangkaian ekuivalen jika kolom hasil tabel kebenarannya identik di semua baris.',
      whyOthersWrong: [
        'Bentuk dan jumlah gerbang bisa berbeda (misal 3 gerbang vs 1 gerbang XOR) namun tetap ekuivalen.',
        'Tidak berhubungan dengan fungsi logika.',
        'Mengecek satu baris saja tidak menjamin baris lain sama.'
      ]
    }
  },
  {
    id: 'mod8_q045',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada penulisan ekspresi Boolean `F = A′ + B · C` (Latihan no. 1 Slide 12 W11), operator manakah yang dikerjakan sebelum penjumlahan OR (`+`)?',
    options: [
      'NOT pada A (`A′`) dan AND (`B · C`), baru kemudian OR (`+`)',
      'OR (`A′ + B`) terlebih dahulu, baru dikali C',
      'Seluruhnya dikerjakan dari kanan ke kiri tanpa prioritas',
      'AND tidak memiliki prioritas terhadap OR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Prioritas Aljabar Boolean sama dengan logika: NOT (′) tertinggi, lalu AND (·), baru OR (+). Jadi A′ + B·C bermakna (A′) + (B·C).',
      whyOthersWrong: [
        'Mengelompokkan (A′ + B)·C mengubah makna ekspresi.',
        'Prioritas operator tetap berlaku.',
        'AND (·) memiliki prioritas lebih tinggi daripada OR (+).'
      ]
    }
  },
  {
    id: 'mod8_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui rangkaian terdiri dari 2 gerbang: A dan B masuk ke gerbang NOR, lalu keluarannya dibalik oleh gerbang NOT. Gerbang tunggal apakah yang ekuivalen dengan rangkaian ini?',
    options: [
      'OR  (A + B)',
      'AND  (A · B)',
      'NAND  ((A · B)′)',
      'XOR  (A ⊕ B)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'NOR adalah (A + B)′. Jika dibalik lagi oleh NOT menjadi ((A + B)′)′ = A + B, yaitu gerbang OR.',
      whyOthersWrong: [
        'AND adalah ((A·B)′)′.',
        'NAND adalah (A·B)′.',
        'XOR tidak dihasilkan dari NOR + NOT.'
      ]
    }
  },
  {
    id: 'mod8_q047',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Jika A = 0, B = 1, C = 1, berapakah nilai keluaran `F = (A ⊕ B) · (B + C)′`?',
    options: [
      '0',
      '1',
      'A',
      'B'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'A ⊕ B = 0 ⊕ 1 = 1. Namun B + C = 1 + 1 = 1, sehingga (B + C)′ = 1′ = 0. Maka F = 1 · 0 = 0.',
      whyOthersWrong: [
        'Faktor (B + C)′ bernilai 0 sehingga perkalian AND menghasilkan 0.',
        'Wait: A kebetulan 0 juga, namun jawaban numerik eksplisit "0" adalah bentuk standar keluaran biner.',
        'B = 1 sedangkan hasil akhirnya 0.'
      ]
    }
  },
  {
    id: 'mod8_q048',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Berapa banyak masukan yang dimiliki oleh sebuah gerbang NOT standar?',
    options: [
      '1 masukan dan 1 keluaran',
      '2 masukan dan 1 keluaran',
      '1 masukan dan 2 keluaran',
      '3 masukan dan 1 keluaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4–5 W11 menunjukkan NOT adalah gerbang uner: 1 masukan biner menghasilkan 1 keluaran biner.',
      whyOthersWrong: [
        'AND, OR, NAND, NOR, XOR, XNOR minimal memiliki 2 masukan.',
        'Gerbang logika dasar menghasilkan satu keluaran biner.',
        'NOT hanya menerima satu masukan.'
      ]
    }
  },
  {
    id: 'mod8_q049',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada tabel gabungan 7 gerbang Slide 7 W11, berapakah nilai keluaran untuk input A = 1, B = 0 pada gerbang NAND, NOR, XOR, dan XNOR berturut-turut?',
    options: [
      'NAND = 1, NOR = 0, XOR = 1, XNOR = 0',
      'NAND = 0, NOR = 1, XOR = 1, XNOR = 0',
      'NAND = 1, NOR = 0, XOR = 0, XNOR = 1',
      'NAND = 1, NOR = 1, XOR = 1, XNOR = 0'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Untuk A=1, B=0: AND=0 → NAND=1; OR=1 → NOR=0; berbeda → XOR=1 → XNOR=0. Sesuai persis baris ketiga tabel Slide 7 W11.',
      whyOthersWrong: [
        'Untuk (1,0), AND=0 sehingga NAND=1 dan OR=1 sehingga NOR=0.',
        'Masukan 1 dan 0 berbeda sehingga XOR=1 dan XNOR=0.',
        'NOR(1,0) bernilai 0.'
      ]
    }
  },
  {
    id: 'mod8_q050',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Pada Half Adder, mengapa kita TIDAK bisa hanya memakai gerbang OR untuk bit Sum (S) dan AND untuk bit Carry (C)?',
    options: [
      'Karena saat A = 1 dan B = 1, 1 + 1 = 10₂ membutuhkan S = 0 dan C = 1, sedangkan gerbang OR akan memberi S = 1 (menghasilkan 11₂ = 3)',
      'Karena gerbang OR tidak memiliki simbol dalam rangkaian digital',
      'Karena gerbang OR selalu menghasilkan 0 saat A = 1',
      'Karena Half Adder tidak memerlukan bit Carry'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Lihat tabel Slide 11 W11: pada baris (1, 1), hasil penjumlahan biner adalah 10₂ sehingga C = 1 dan S = 0. Hanya XOR yang memberi 0 pada (1, 1), bukan OR.',
      whyOthersWrong: [
        'Gerbang OR memiliki simbol standar.',
        'OR menghasilkan 1 saat A = 1.',
        'Half Adder wajib menghasilkan Sum (S) dan Carry (C).'
      ]
    }
  }
];
