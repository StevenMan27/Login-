export const module2 = {
  id: 'mod2',
  code: 'W2',
  title: 'Proposisi dan Nilai Kebenaran',
  sourceFile: 'W2.pptx',
  readMinutes: 14,
  subtitle: 'Hukum dasar nilai kebenaran, proposisi majemuk, 5 operator logika, dan konstruksi tabel kebenaran',
  summary:
    'Mempelajari simbolisasi proposisi (p, q, r), prinsip Hukum Non-Kontradiksi dan Eksklusi Tertium, lima penghubung logika (Negasi, Konjungsi, Disjungsi, Implikasi, Biimplikasi), serta cara menyusun tabel kebenaran.',
  learningObjectives: [
    'Menjelaskan Hukum Non-Kontradiksi dan Hukum Eksklusi Tertium.',
    'Mengenal notasi simbolik 5 operator logika untuk menghindari ambiguitas bahasa alami.',
    'Menentukan nilai kebenaran negasi, konjungsi, disjungsi inklusif, implikasi, dan biimplikasi.',
    'Menyusun tabel kebenaran untuk proposisi majemuk dengan 2 hingga 3 variabel (4 sampai 8 baris).'
  ],
  diagramId: 'mod2',
  diagramTitle: 'Matriks Evaluasi 5 Operator Logika Proposisional',
  diagramCaption:
    'Setiap operator memetakan kombinasi nilai input (T/F) menjadi tepat satu nilai output kebenaran.',
  sections: [
    {
      id: 'mod2-hukum-dasar',
      title: '1. Notasi Proposisi & Dua Prinsip Dasar Kebenaran',
      paragraphs: [
        'Proposisi tunggal dilambangkan dengan huruf kecil seperti p, q, r, s. Setiap proposisi hanya memiliki satu nilai kebenaran: T (True / 1) atau F (False / 0).',
        'Nilai kebenaran logika klasik bertumpu pada dua hukum fundamental yang mencegah ambiguitas.'
      ],
      keyPoints: [
        {
          label: 'Hukum Non-Kontradiksi',
          formula: 'Tidak mungkin p = T dan p = F bersamaan',
          description: 'Suatu proposisi tidak dapat bernilai benar dan salah sekaligus pada konteks dan waktu yang sama.'
        },
        {
          label: 'Hukum Eksklusi Tertium (Excluded Middle)',
          formula: 'p ∈ {T, F}',
          description: 'Setiap proposisi harus bernilai Benar atau Salah; tidak ada nilai tengah atau "setengah benar".'
        }
      ]
    },
    {
      id: 'mod2-lima-operator',
      title: '2. Lima Operator Logika (Konektif)',
      paragraphs: [
        'Proposisi majemuk dibentuk dari dua atau lebih proposisi tunggal yang dihubungkan oleh operator logika. Nilai kebenarannya bergantung sepenuhnya pada nilai proposisi penyusun dan aturan operatornya.'
      ],
      table: {
        headers: ['Operator', 'Simbol', 'Kata Kunci', 'Aturan Bernilai Benar / Salah', 'Contoh Kalimat'],
        rows: [
          ['Negasi', '¬p', 'Tidak, Bukan', 'Membalik nilai: jika p = T maka ¬p = F, dan sebaliknya.', 'Hari ini tidak hujan'],
          ['Konjungsi', 'p ∧ q', 'Dan, Tetapi', 'Hanya bernilai T jika p dan q keduanya T.', 'Hari ini hujan dan mendung'],
          ['Disjungsi (Inklusif)', 'p ∨ q', 'Atau', 'Hanya bernilai F jika p dan q keduanya F (jika salah satu atau keduanya T, hasilnya T).', 'Saya makan nasi atau roti'],
          ['Implikasi', 'p → q', 'Jika ... maka ...', 'Hanya bernilai F jika anteseden (p) = T dan konsekuen (q) = F.', 'Jika hujan, maka saya bawa payung'],
          ['Biimplikasi', 'p ↔ q', 'Jika dan hanya jika', 'Bernilai T jika p dan q memiliki nilai kebenaran yang sama (T↔T atau F↔F).', 'Saya lulus jika dan hanya jika saya belajar']
        ]
      },
      editorialNote:
        'Catatan perbaikan dari sumber W2.pptx: pada materi asli slide 6 tertulis "Bimplikasi" dan slide penjelasan khusus Biimplikasi terlewat sebelum contoh slide 12. Pada modul ini, definisi dan aturan lengkap Biimplikasi (↔) telah dilengkapi.',
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Janji Orang Tua (Implikasi p → q)',
        scenario: 'Ayah berjanji: "Jika nilai ujianmu >= 85 (p), maka ayah belikan laptop baru (q)." Kapan ayah dianggap mengingkari janji?',
        explanation:
          'Ayah hanya dianggap berbohong/mengingkari janji (False) jika kamu mendapat nilai >= 85 (p = True), tetapi tidak dibelikan laptop (q = False). Jika nilaimu di bawah 85 (p = False), ayah tidak mengingkari janji baik ia tetap membelikan maupun tidak — sehingga p → q tetap bernilai True.'
      }
    },
    {
      id: 'mod2-tabel-kebenaran',
      title: '3. Menyusun Tabel Kebenaran Proposisi Majemuk',
      paragraphs: [
        'Jumlah baris pada tabel kebenaran ditentukan oleh rumus 2^n dengan n adalah jumlah variabel proposisi berbeda (2 variabel = 4 baris, 3 variabel = 8 baris).',
        'Evaluasi dilakukan bertahap dari operator dalam kurung dan negasi terlebih dahulu, lalu ke operator utama.'
      ],
      table: {
        headers: ['p', 'q', '¬p', 'p ∨ q', '¬p → (p ∨ q)'],
        rows: [
          ['T', 'T', 'F', 'T', 'T'],
          ['T', 'F', 'F', 'T', 'T'],
          ['F', 'T', 'T', 'T', 'T'],
          ['F', 'F', 'T', 'F', 'F']
        ]
      }
    }
  ],
  exercises: [
    {
      prompt: 'Tentukan nilai kebenaran dari ¬p → (p ∨ q) saat p = F dan q = F.',
      answer: 'False (F)',
      reason: 'Saat p = F dan q = F, ¬p = T dan (p ∨ q) = F. Implikasi T → F bernilai F.'
    },
    {
      prompt: 'Pada formula (¬p → q) ↔ r, berapa banyak baris tabel kebenaran yang harus dibuat?',
      answer: '8 baris',
      reason: 'Terdapat 3 variabel berbeda (p, q, r), sehingga jumlah kombinasi adalah 2^3 = 8 baris.'
    },
    {
      prompt: 'Apakah (A ∧ B) ∨ (B ∧ A) memiliki nilai yang berbeda dengan A ∧ B?',
      answer: 'Tidak, hasilnya identik dengan A ∧ B',
      reason: 'Karena konjungsi bersifat komutatif (B ∧ A ≡ A ∧ B) dan disjungsi idempoten, ekspresi itu selalu bernilai T hanya saat A=T dan B=T.'
    },
    {
      prompt: 'Koreksi soal latihan no. 5 pada W2: "(p ∧ (q → r)) ↔ ((r → q) ∧ p)". Jika p=T, q=F, r=T, apa nilainya?',
      answer: 'False (F)',
      reason: 'Ruas kiri: q→r adalah F→T = T, sehingga T ∧ T = T. Ruas kanan: r→q adalah T→F = F, sehingga F ∧ T = F. Maka T ↔ F bernilai F. (Catatan: pada slide sumber terdapat kurung tutup berlebih di akhir formula).'
    }
  ]
};
