export const module6 = {
  id: 'mod6',
  code: 'W9',
  title: 'Fungsi Proposisi dan Kuantor',
  sourceFile: 'W9.pptx',
  readMinutes: 15,
  subtitle: 'Predikat P(x), semesta pembicaraan D, kuantor universal (∀) & eksistensial (∃), dan pola terjemahan kalimat',
  summary:
    'Mempelajari cara mengubah kalimat terbuka P(x) menjadi proposisi bernilai pasti lewat substitusi maupun kuantifikasi (∀ dan ∃), memahami peran krusial semesta pembicaraan D, serta menerjemahkan kalimat berkuantor ke bentuk simbolik.',
  learningObjectives: [
    'Menjelaskan fungsi proposisi P(x) dan peran wajib semesta pembicaraan D.',
    'Menentukan nilai kebenaran ∀x P(x) dengan bukti umum/kontra-contoh dan ∃x P(x) dengan saksi.',
    'Menjelaskan hubungan ∀ sebagai konjungsi panjang dan ∃ sebagai disjungsi panjang pada semesta berhingga.',
    'Menerjemahkan kalimat sehari-hari ke bentuk simbolik menggunakan pola baku ∀(→) dan ∃(∧).'
  ],
  diagramId: 'mod6',
  diagramTitle: 'Transformasi Fungsi Proposisi P(x) & Mekanisme Saksi / Kontra-contoh',
  diagramCaption:
    'Kalimat terbuka P(x) berubah menjadi proposisi melalui substitusi nilai tunggal atau pengikatan variabel dengan kuantor ∀ dan ∃.',
  sections: [
    {
      id: 'mod6-fungsi-proposisi',
      title: '1. Fungsi Proposisi & Dua Cara Mengubahnya Menjadi Proposisi',
      paragraphs: [
        'Fungsi proposisi P(x) adalah kalimat terbuka yang memuat variabel x dan menjadi proposisi bernilai pasti apabila x diganti anggota dari semesta pembicaraan D (domain). Seperti fungsi aljabar f(x) yang baru menghasilkan angka saat x diisi, P(x) baru bernilai Benar/Salah setelah x diisi atau diikat kuantor.',
        'Semesta pembicaraan D wajib selalu disebutkan; tanpa D, nilai x yang boleh diuji menjadi tidak jelas.'
      ],
      keyPoints: [
        {
          label: 'Cara 1: Substitusi',
          formula: 'P(3): 3 + 3 > 5  →  Benar',
          description: 'Mengganti x dengan satu anggota tertentu dari D sehingga menghasilkan pernyataan tentang satu objek.'
        },
        {
          label: 'Cara 2: Kuantifikasi',
          formula: '∃x (x + 3 > 5)  →  Benar',
          description: 'Menambahkan kuantor ∀ atau ∃ di depan P(x) sehingga variabel x menjadi variabel terikat dan berbicara tentang seluruh semesta.'
        }
      ]
    },
    {
      id: 'mod6-kuantor-universal-eksistensial',
      title: '2. Kuantor Universal (∀), Eksistensial (∃), dan Semesta Berhingga',
      paragraphs: [
        'Kuantor universal ∀ ("untuk setiap", "semua", "setiap", "seluruh") menyatakan P(x) benar untuk seluruh anggota D. Untuk membuktikan ∀ salah, cukup mencari SATU kontra-contoh.',
        'Kuantor eksistensial ∃ ("terdapat", "ada", "beberapa", "sekurang-kurangnya satu") menyatakan minimal ada satu anggota D yang memenuhi P(x). Untuk membuktikan ∃ benar, cukup menemukan SATU saksi.',
        'Pada semesta berhingga D = {a₁, ..., aₙ}, kuantor ∀ ekuivalen dengan konjungsi panjang P(a₁) ∧ ... ∧ P(aₙ), sedangkan ∃ ekuivalen dengan disjungsi panjang P(a₁) ∨ ... ∨ P(aₙ).'
      ],
      table: {
        headers: ['Kalimat Berkuantor', 'D = Bilangan Asli', 'D = Bilangan Bulat', 'D = Bilangan Real'],
        rows: [
          ['∃x (x + 5 = 2)', 'Salah (x = −3 bukan asli)', 'Benar (saksi x = −3)', 'Benar (saksi x = −3)'],
          ['∀x (x² ≥ x)', 'Benar (semua x ≥ 1 memenuhi)', 'Benar (0 ≥ 0, negatif → positif)', 'Salah (kontra-contoh x = 0,5)'],
          ['∃x (x² = 2)', 'Salah', 'Salah (√2 bukan bulat)', 'Benar (saksi x = √2)']
        ]
      },
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Pengujian Perangkat Lunak (Unit Test)',
        scenario: 'Klaim: "Semua pengguna tidak bisa masuk jika password kosong (∀u (Kosong(u) → Ditolak(u)))."',
        explanation:
          'Untuk memverifikasi klaim ini salah (bug keamanan kritis), QA engineer hanya butuh menemukan SATU kontra-contoh (satu akun yang bisa login tanpa password). Sebaliknya, untuk klaim "Ada celah XSS di sistem (∃h Celah(h))", satu bukti eksploitasi (saksi) sudah cukup membuktikan klaim benar.'
      }
    },
    {
      id: 'mod6-terjemahan',
      title: '3. Pola Baku Menerjemahkan Kalimat Sehari-hari',
      paragraphs: [
        'Saat semesta diambil luas (misalnya himpunan seluruh manusia atau seluruh objek), predikat penyaring A(x) dipasang berbeda tergantung jenis kuantornya: ∀ selalu berpasangan dengan implikasi (→), sedangkan ∃ selalu berpasangan dengan konjungsi (∧).'
      ],
      table: {
        headers: ['Pola Kalimat', 'Bentuk Simbolik Baku', 'Contoh Kalimat & Terjemahan (M: mahasiswa, R: rajin, L: lulus)'],
        rows: [
          ['Semua A adalah B', '∀x (A(x) → B(x))', '"Semua mahasiswa rajin lulus ujian" → ∀x ((M(x) ∧ R(x)) → L(x))'],
          ['Ada A yang B', '∃x (A(x) ∧ B(x))', '"Ada mahasiswa rajin tetapi tidak lulus" → ∃x (M(x) ∧ R(x) ∧ ¬L(x))'],
          ['Tidak ada A yang B', '∀x (A(x) → ¬B(x))', '"Tidak ada mahasiswa malas yang lulus" → ∀x ((M(x) ∧ ¬R(x)) → ¬L(x))']
        ]
      },
      editorialNote:
        'Pada sumber W9.pptx terdapat beberapa spasi hilang pada Slide 1 dan Slide 16 serta ketidakurutan nomor footer (17 pada slide 12 dan 16 berulang pada slide 14–16). Seluruh teks latihan dan contoh soal telah dirapikan pada modul ini.'
    }
  ],
  exercises: [
    {
      prompt: 'Dengan D = {1, 2, 3, 4, 5}, tentukan nilai kebenaran ∀x (x prima) beserta alasannya.',
      answer: 'Salah (kontra-contoh: x = 1 atau x = 4)',
      reason: 'Bilangan prima harus memiliki tepat dua pembagi positif berbeda. Angka 1 hanya punya satu pembagi, dan 4 habis dibagi 2.'
    },
    {
      prompt: 'Dengan D = {−2, −1, 0, 1, 2}, tentukan nilai kebenaran ∃x (x³ = −8) dan ∀x (x + 1 > 0).',
      answer: 'Pertama Benar (saksi x = −2); Kedua Salah (kontra-contoh x = −2 atau x = −1)',
      reason: '(−2)³ = −8 sehingga ada saksi. Namun untuk ∀x (x + 1 > 0), x = −2 memberi −1 > 0 yang bernilai Salah.'
    },
    {
      prompt: 'Dengan D = bilangan real, tentukan nilai kebenaran ∀x (x² + 1 > 0) dan ∃x (x² + 1 = 0).',
      answer: 'Pertama Benar; Kedua Salah',
      reason: 'Kuadrat bilangan real selalu x² ≥ 0, sehingga x² + 1 ≥ 1 > 0 untuk semua x real. Akibatnya tidak ada bilangan real yang memenuhi x² + 1 = 0.'
    },
    {
      prompt: 'Terjemahkan: "Tidak ada mahasiswa yang tidak mengerjakan tugas mendapat nilai A" (M: mahasiswa, K: mengerjakan tugas, A: nilai A).',
      answer: '∀x ((M(x) ∧ ¬K(x)) → ¬A(x))  atau  ¬∃x (M(x) ∧ ¬K(x) ∧ A(x))',
      reason: 'Semua objek yang merupakan mahasiswa sekaligus tidak mengerjakan tugas pasti tidak mendapat nilai A.'
    }
  ]
};
