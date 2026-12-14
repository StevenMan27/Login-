export const module8 = {
  id: 'mod8',
  code: 'W11',
  title: 'Gerbang Logika & Rangkaian Digital',
  sourceFile: 'W11.pdf',
  readMinutes: 14,
  subtitle: 'Transisi proposisi ke Aljabar Boolean (1/0), 7 gerbang logika, analisis rangkaian, dan penjumlah setengah (Half Adder)',
  summary:
    'Menghubungkan operator logika proposisional dengan komponen elektronik digital (gerbang logika), membaca serta menggambar rangkaian dari ekspresi Boolean, dan melihat penerapannya dalam ALU prosesor.',
  learningObjectives: [
    'Menghubungkan operator ¬, ∧, ∨ dengan aljabar Boolean (′, ·, +) dan gerbang NOT, AND, OR.',
    'Mengenali simbol standar, ekspresi, dan tabel kebenaran tujuh gerbang logika (NOT, AND, OR, NAND, NOR, XOR, XNOR).',
    'Menuliskan ekspresi keluaran dan tabel kebenaran dari suatu rangkaian logika.',
    'Menggambar rangkaian logika dari ekspresi Boolean serta memahami rangkaian Half Adder.'
  ],
  diagramId: 'mod8',
  diagramTitle: '7 Gerbang Logika Standar & Rangkaian Penjumlah Setengah (Half Adder)',
  diagramCaption:
    'Gerbang XOR menghasilkan bit jumlah S = A ⊕ B dan gerbang AND menghasilkan bit simpanan C = A · B di dalam ALU prosesor.',
  sections: [
    {
      id: 'mod8-saklar-boolean',
      title: '1. Dari Saklar Listrik & Logika ke Aljabar Boolean (1 dan 0)',
      paragraphs: [
        'Gerbang logika adalah komponen elektronik yang menerima satu atau lebih masukan biner (tegangan tinggi = 1 / Benar, tegangan rendah = 0 / Salah) dan menghasilkan tepat satu keluaran biner.',
        'Rangkaian seri dua saklar A dan B menyalakan lampu jika A dan B keduanya tertutup (A ∧ B). Rangkaian paralel menyalakan lampu jika A atau B tertutup (A ∨ B).'
      ],
      table: {
        headers: ['Logika Proposisional', 'Aljabar Boolean', 'Gerbang Logika', 'Catatan Penting'],
        rows: [
          ['Benar (B) / Salah (S)', '1 / 0', 'Tegangan tinggi / rendah', 'Representasi fisik sinyal biner'],
          ['¬p', 'p′', 'NOT (Inverter)', 'Satu masukan, membalik bit'],
          ['p ∧ q', 'p · q', 'AND', 'Bernilai 1 hanya jika semua masukan 1'],
          ['p ∨ q', 'p + q', 'OR', 'Tanda + berarti OR, bukan penjumlahan aritmetika (1 + 1 = 1)']
        ]
      }
    },
    {
      id: 'mod8-tujuh-gerbang',
      title: '2. Tujuh Gerbang Logika: 3 Dasar & 4 Turunan',
      paragraphs: [
        'Tiga gerbang dasar adalah NOT, AND, dan OR. Empat gerbang turunan dibangun dengan menggabungkannya: NAND = (A·B)′, NOR = (A+B)′, XOR = A ⊕ B, dan XNOR = (A ⊕ B)′.',
        'Cara membaca simbol cepat: bulatan kecil (bubble) di ujung keluaran menandakan NOT, sedangkan garis lengkung tambahan di sisi masukan menandakan XOR (eksklusif).'
      ],
      table: {
        headers: ['A', 'B', 'NOT A', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR (p ↔ q)'],
        rows: [
          ['0', '0', '1', '0', '0', '1', '1', '0', '1'],
          ['0', '1', '1', '0', '1', '1', '0', '1', '0'],
          ['1', '0', '0', '0', '1', '1', '0', '1', '0'],
          ['1', '1', '0', '1', '1', '0', '0', '0', '1']
        ]
      }
    },
    {
      id: 'mod8-rangkaian-terapan',
      title: '3. Menelusuri Rangkaian & Aplikasi Half Adder pada Prosesor',
      paragraphs: [
        'Untuk membaca rangkaian: mulai dari gerbang paling kiri, tulis keluaran tiap gerbang di kabelnya, lalu gabungkan pada gerbang terakhir (misalnya F = A·B + C′ yang menghasilkan F = 0 hanya pada 3 dari 8 baris saat C = 1 dan A, B tidak keduanya 1).',
        'Sebaliknya, ekspresi F = (A + B) · (A·B)′ jika dicabangkan ke gerbang OR, NAND, dan AND menghasilkan tabel kebenaran 00→0, 01→1, 10→1, 11→0 yang identik dengan gerbang XOR.',
        'Pada dunia nyata, rangkaian Penjumlah Setengah (Half Adder) di setiap ALU prosesor menjumlahkan 2 bit biner menggunakan hanya 2 gerbang: S (Sum) = A ⊕ B dan C (Carry) = A · B. Ketika A = 1 dan B = 1, hasilnya 10₂ (C = 1, S = 0).'
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Sistem Alarm Keamanan Rumah',
        scenario: 'Alarm rumah (F) dirancang berbunyi jika pintu terbuka (P) DAN sistem aktif (S), ATAU jika sensor mendeteksi asap (D).',
        explanation:
          'Ekspresi Booleannya adalah F = (P · S) + D. Rangkaiannya cukup menghubungkan P dan S ke gerbang AND, lalu keluarannya digabung bersama D ke gerbang OR. Dengan demikian, meski sistem keamanan dimatikan (S = 0), alarm kebakaran tetap aktif bila ada asap (D = 1).'
      }
    }
  ],
  exercises: [
    {
      prompt: 'Pada rangkaian F = (A · B)′ + C (Latihan no. 2 W11), kapan keluaran F bernilai 0?',
      answer: 'Hanya saat A = 1, B = 1, dan C = 0 (1 baris dari 8 kombinasi).',
      reason: 'Gerbang NAND (A·B)′ bernilai 0 hanya saat A=1 dan B=1. Agar gerbang OR terakhir menghasilkan 0, masukan C juga harus 0.'
    },
    {
      prompt: 'Tantangan W11: Tunjukkan bahwa gerbang NAND dengan kedua masukan digabung (A NAND A) ekuivalen dengan gerbang NOT (A′).',
      answer: 'Jika A = 0 → (0·0)′ = 0′ = 1; jika A = 1 → (1·1)′ = 1′ = 0.',
      reason: 'Karena keluaran tepat berlawanan dengan masukan A untuk semua nilai biner {0, 1}, maka A NAND A ≡ A′. Sifat inilah yang menjadikan NAND sebagai universal gate.'
    },
    {
      prompt: 'Pada Half Adder, berapa nilai S (Sum) dan C (Carry) ketika masukan A = 1 dan B = 1?',
      answer: 'S = 0, C = 1 (merepresentasikan bilangan biner 10₂ = 2)',
      reason: 'S = 1 ⊕ 1 = 0, dan C = 1 · 1 = 1.'
    }
  ]
};
