export const module9 = {
  id: 'mod9',
  code: 'W12',
  title: 'Istilah Fundamental dalam Logika Informatika',
  sourceFile: 'W12.pptx',
  readMinutes: 13,
  subtitle: 'Aksioma/postulat, definisi, teorema/dalil, lema, korolari, konjektur, tautologi, kontradiksi, ekuivalensi, dan asumsi',
  summary:
    'Merangkum 10 istilah kunci yang menjadi bahasa baku dalam penalaran matematika, pembuktian formal, serta spesifikasi asumsi pada perancangan algoritma dan pemrograman.',
  learningObjectives: [
    'Membedakan aksioma/postulat, definisi (serta konsep tak terdefinisi), dan asumsi.',
    'Memahami hierarki pembuktian: Lema, Teorema/Dalil, Korolari, dan status Konjektur.',
    'Meninjau kembali pembuktian tabel kebenaran untuk tautologi, kontradiksi, dan ekuivalensi.',
    'Mengidentifikasi pentingnya asumsi eksplisit dalam model matematika dan kode program.'
  ],
  diagramId: 'mod9',
  diagramTitle: 'Hierarki Struktur Penalaran & Pembuktian Formal',
  diagramCaption:
    'Aksioma dan definisi menjadi fondasi untuk membuktikan lema dan teorema, yang kemudian menurunkan korolari sebagai akibat langsung.',
  sections: [
    {
      id: 'mod9-fondasi-bukti',
      title: '1. Fondasi Formal: Aksioma, Definisi, Teorema, Lema, Korolari, Konjektur',
      paragraphs: [
        'Dalam matematika dan ilmu komputer teoretis, setiap pernyataan memiliki status epistemologis yang jelas — mulai dari yang diterima tanpa bukti hingga yang menunggu pembuktian terbuka.'
      ],
      table: {
        headers: ['Istilah', 'Pengertian Inti', 'Contoh dari Materi'],
        rows: [
          ['1. Aksioma / Postulat', 'Pernyataan dasar yang diasumsikan/dianggap benar secara universal tanpa perlu dibuktikan; menjadi titik awal pembuktian lain.', 'Hukum komutatif x + y = y + x pada ℝ; dua titik berbeda membentuk tepat satu garis lurus.'],
          ['2. Definisi', 'Kesepakatan bersama untuk memberi nama/batasan pada suatu konsep (ada pula konsep tak terdefinisi seperti titik, garis, bidang, atau 1 ÷ 0).', '0! = 1; n | m jika m = kn; bilangan prima p > 1 hanya punya pembagi positif 1 dan p.'],
          ['3. Teorema / Dalil', 'Pernyataan (terdiri dari hipotesis & konklusi) yang kebenarannya ditunjukkan melalui pembuktian formal dari aksioma/definisi.', 'Rumus akar persamaan kuadrat; Teorema Pythagoras c² = a² + b²; Dalil L’Hospital.'],
          ['4. Lema', 'Teorema sederhana/kecil yang dibuktikan terlebih dahulu sebagai batu loncatan untuk membuktikan teorema yang lebih besar.', 'Handshaking Lemma (jumlah derajat semua simpul graf = 2 × jumlah sisi); jika n bulat positif maka n − 1 ≥ 0.'],
          ['5. Korolari', 'Akibat atau konsekuensi langsung yang diturunkan dengan mudah dari suatu teorema yang sudah terbukti.', 'Akibat teorema segitiga sama kaki: pada segitiga sama sisi, ketiga sudutnya sama besar.'],
          ['6. Konjektur', 'Dugaan atau pernyataan yang nilai kebenarannya belum terbukti secara umum (jika terbukti benar akan naik status menjadi teorema).', 'Konjektur Goldbach: setiap bilangan bulat genap > 2 adalah jumlah dua bilangan prima (dicek s.d. 4 × 10¹⁸, belum terbukti umum).']
        ]
      }
    },
    {
      id: 'mod9-sifat-proposisi-asumsi',
      title: '2. Tautologi, Kontradiksi, Ekuivalensi, dan Asumsi',
      paragraphs: [
        'Bagian akhir file merangkum kembali tiga sifat pernyataan majemuk beserta contoh pembuktian tabel kebenaran, lalu menutup dengan konsep Asumsi.',
        '7. Tautologi: selalu benar untuk semua kombinasi input; dipakai menguji validitas argumen (premis → kesimpulan harus tautologi). Contoh pada materi: (p → ¬q) ↔ (q → ¬p) terbukti benar di semua 4 baris.',
        '8. Kontradiksi: selalu salah (lawan tautologi). Negasi dari kontradiksi adalah tautologi: ¬(p ∧ ¬p) ≡ p ∨ ¬p.',
        '9. Ekuivalensi (P ≡ Q): dua pernyataan memiliki kolom nilai kebenaran identik di setiap baris. Contoh pada materi: pembuktian ¬(p → q) ≡ p ∧ ¬q.',
        '10. Asumsi: dugaan sementara yang diterima sebagai landasan berpikir/model dan memengaruhi keakuratan prediksi; jika asumsi dilanggar, model atau program harus menanganinya.'
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Guard Clause Asumsi di Pemrograman',
        scenario: 'Sebuah fungsi menghitung rasio `a / b` dalam aplikasi keuangan atau kalkulator.',
        explanation:
          'Operasi pembagian mengasumsikan `b ≠ 0` (karena 1 ÷ 0 tidak terdefinisi — bukan 0 dan bukan ∞). Jika asumsi ini dilanggar saat runtime, program harus menanganinya secara eksplisit (misalnya melempar exception atau menampilkan pesan error) alih-alih membiarkan aplikasi crash.'
      }
    }
  ],
  exercises: [
    {
      prompt: 'Mengapa 1 ÷ 0 tidak bernilai 0 maupun ∞ menurut materi Definisi?',
      answer: 'Nilainya tidak didefinisikan (undefined).',
      reason: 'Tidak ada bilangan real x yang memenuhi 0 · x = 1, sehingga pembagian dengan nol secara kesepakatan matematika tidak didefinisikan.'
    },
    {
      prompt: 'Apa perbedaan utama antara Konjektur dan Teorema?',
      answer: 'Teorema sudah memiliki bukti formal yang sah; konjektur belum terbukti secara umum.',
      reason: 'Meskipun konjektur (seperti Goldbach) sudah diverifikasi hingga angka sangat besar (4 × 10¹⁸), selama belum ada bukti matematis untuk seluruh semesta, statusnya tetap konjektur.'
    },
    {
      prompt: 'Buktikan status formula (p → ¬q) ↔ (q → ¬p) berdasarkan Slide 12 W12.',
      answer: 'Tautologi',
      reason: 'q → ¬p adalah bentuk kontraposisi dari p → ¬q (mengingat ¬(¬p) ≡ p), sehingga kedua ruas selalu memiliki nilai kebenaran yang sama di seluruh 4 baris.'
    }
  ]
};
