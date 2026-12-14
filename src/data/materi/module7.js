export const module7 = {
  id: 'mod7',
  code: 'W10',
  title: 'Negasi Kuantor dan Kuantor Bersusun',
  sourceFile: 'W10.pdf',
  readMinutes: 15,
  subtitle: 'Hukum De Morgan untuk kuantor, negasi kalimat sehari-hari & pola baku, serta urutan kuantor bersusun',
  summary:
    'Menguasai cara menegasikan pernyataan berkuantor tunggal maupun bersusun tanpa jebakan bahasa sehari-hari, memahami mengapa urutan ∀x ∃y tidak boleh ditukar menjadi ∃y ∀x, dan menguji nilai kebenaran hasil negasi.',
  learningObjectives: [
    'Menuliskan negasi ∀x P(x) dan ∃x P(x) menggunakan Hukum De Morgan kuantor.',
    'Menegasikan kalimat sehari-hari berkuantor tanpa sekadar menyisipkan kata "tidak".',
    'Membaca kuantor bersusun dua variabel dan menjelaskan pengaruh urutan kuantor.',
    'Menegasikan kuantor bersusun dan memverifikasi bahwa tepat satu dari kalimat asal atau negasinya bernilai benar.'
  ],
  diagramId: 'mod7',
  diagramTitle: 'Mekanisme Negasi Kuantor Bersusun & Perbedaan Urutan ∀x ∃y vs. ∃y ∀x',
  diagramCaption:
    'Operator negasi ¬ didorong melewati setiap kuantor dari kiri ke kanan sambil membalik ∀ ↔ ∃ tanpa mengubah posisi variabel.',
  sections: [
    {
      id: 'mod7-demorgan-kuantor',
      title: '1. Hukum De Morgan untuk Kuantor & Semesta Berhingga',
      paragraphs: [
        'Negasi yang benar harus selalu bernilai salah tepat ketika kalimat asal bernilai benar, dan sebaliknya. Cara kerjanya: pindahkan tanda ¬ melewati kuantor, balik kuantornya (∀ menjadi ∃, ∃ menjadi ∀), lalu negasikan fungsi proposisinya.',
        'Pada semesta berhingga D = {a₁, ..., aₙ}, aturan ini merupakan penerapan langsung Hukum De Morgan proposisional: ¬(P(a₁) ∧ ... ∧ P(aₙ)) ≡ ¬P(a₁) ∨ ... ∨ ¬P(aₙ) ≡ ∃x ¬P(x).'
      ],
      keyPoints: [
        {
          label: 'Negasi Kuantor Universal',
          formula: '¬∀x P(x) ≡ ∃x ¬P(x)',
          description: '"Tidak semua x memenuhi P" ekuivalen dengan "Ada minimal satu x yang tidak memenuhi P".'
        },
        {
          label: 'Negasi Kuantor Eksistensial',
          formula: '¬∃x P(x) ≡ ∀x ¬P(x)',
          description: '"Tidak ada x yang memenuhi P" ekuivalen dengan "Semua x tidak memenuhi P".'
        }
      ]
    },
    {
      id: 'mod7-kalimat-dan-pola',
      title: '2. Menegasikan Kalimat Sehari-hari & Pola Baku',
      paragraphs: [
        'Kesalahan paling sering adalah sekadar menambahkan kata "tidak" pada kalimat asli. Misalnya negasi dari "Semua mahasiswa lulus ujian" BUKAN "Semua mahasiswa tidak lulus ujian", melainkan "Ada mahasiswa yang tidak lulus ujian".',
        'Dengan menggabungkan De Morgan kuantor dan ¬(p → q) ≡ p ∧ ¬q, kita memperoleh rumus negasi pola baku:'
      ],
      table: {
        headers: ['Bentuk Kalimat / Pola Asal', 'Bentuk Simbolik Negasi', 'Bacaan Bahasa Sehari-hari'],
        rows: [
          ['Semua A adalah B: ∀x (A(x) → B(x))', '∃x (A(x) ∧ ¬B(x))', 'Ada A yang tidak B.'],
          ['Ada A yang B: ∃x (A(x) ∧ B(x))', '∀x (A(x) → ¬B(x))', 'Semua A tidak B / Tidak ada A yang B.'],
          ['∀x ((M(x) ∧ R(x)) → L(x))', '∃x (M(x) ∧ R(x) ∧ ¬L(x))', 'Ada mahasiswa rajin yang tidak lulus.'],
          ['∃x (M(x) ∧ ¬R(x) ∧ L(x))', '∀x ((M(x) ∧ ¬R(x)) → ¬L(x))', 'Semua mahasiswa yang tidak rajin tidak lulus.']
        ]
      },
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Klaim Audit Keamanan & Uji Hipotesis',
        scenario: 'Seorang admin mengklaim: "Semua server di cluster sudah di-patch (∀s Patch(s))." Bagaimana tim keamanan membantah klaim tersebut?',
        explanation:
          'Tim keamanan tidak perlu membuktikan semua server belum di-patch (∀s ¬Patch(s) — klaim yang terlalu berat). Cukup membuktikan negasi logisnya: ∃s ¬Patch(s), yakni menemukan SATU server saja yang belum di-patch.'
      }
    },
    {
      id: 'mod7-kuantor-bersusun',
      title: '3. Kuantor Bersusun & Negasinya',
      paragraphs: [
        'Fungsi proposisi dua variabel seperti P(x, y): x + y = 0 memerlukan dua kuantor agar seluruh variabelnya terikat. Kuantor sejenis boleh ditukar urutannya (∀x ∀y ≡ ∀y ∀x dan ∃x ∃y ≡ ∃y ∃x), tetapi kuantor berbeda jenis TIDAK boleh ditukar (∀x ∃y ≢ ∃y ∀x).',
        'Pada ∀x ∃y (x + y = 0) dengan D = bilangan bulat, pilihan y boleh bergantung pada x (pilih y = −x) sehingga bernilai Benar. Sebaliknya pada ∃y ∀x (x + y = 0), harus ada SATU nilai y tetap yang cocok untuk seluruh x sekaligus, sehingga bernilai Salah.',
        'Untuk menegasikan kuantor bersusun, dorong ¬ ke kanan melewati setiap kuantor dan balik masing-masing kuantor tanpa memindahkan urutan variabel: ¬∀x ∃y P(x, y) ≡ ∃x ∀y ¬P(x, y).'
      ],
      table: {
        headers: ['Pernyataan Asal (D = Bilangan Bulat)', 'Nilai Asal', 'Negasi', 'Nilai Negasi'],
        rows: [
          ['∀x ∀y (x < y)', 'Salah (x=y=0 gagal)', '∃x ∃y (x ≥ y)', 'Benar (x=0, y=0)'],
          ['∀x ∃y (x < y)', 'Benar (pilih y = x + 1)', '∃x ∀y (x ≥ y)', 'Salah (tak ada bulat terbesar)'],
          ['∃y ∀x (x < y)', 'Salah', '∀y ∃x (x ≥ y)', 'Benar (pilih x = y)'],
          ['∀x ∃y (x + y = 0)', 'Benar (y = −x)', '∃x ∀y (x + y ≠ 0)', 'Salah']
        ]
      }
    }
  ],
  exercises: [
    {
      prompt: 'Tentukan negasi dari ∀x (M(x) → (R(x) ∨ L(x))) dalam simbol dan kalimat (Contoh Soal 1c W10).',
      answer: '∃x (M(x) ∧ ¬R(x) ∧ ¬L(x)) — "Ada mahasiswa yang tidak rajin dan tidak lulus ujian."',
      reason: 'Balik ∀ menjadi ∃, lalu negasikan implikasi ¬(M → (R ∨ L)) ≡ M ∧ ¬(R ∨ L) ≡ M ∧ ¬R ∧ ¬L (De Morgan).'
    },
    {
      prompt: 'Negasikan ∃x ∀y (xy = 0) pada D = bilangan real, lalu tentukan nilai asal dan negasinya (Contoh Soal 2c W10).',
      answer: 'Negasi: ∀x ∃y (xy ≠ 0). Nilai asal: Benar (saksi x = 0); Negasi: Salah.',
      reason: 'Dengan memilih x = 0, untuk setiap y real berlaku 0·y = 0, sehingga pernyataan asal bernilai Benar dan negasinya pasti Salah.'
    },
    {
      prompt: 'Pada Latihan 2 W10: ∃x ∀y (x ≤ y). Apakah nilainya berubah jika D = bilangan bulat diganti menjadi D = bilangan asli?',
      answer: 'Ya, berubah dari Salah (pada bulat) menjadi Benar (pada asli).',
      reason: 'Bilangan bulat tidak punya elemen terkecil. Pada bilangan asli {1, 2, 3, ...}, terdapat x = 1 sehingga 1 ≤ y untuk semua bilangan asli y (jika D = {0, 1, 2, ...}, saksinya x = 0).'
    }
  ]
};
