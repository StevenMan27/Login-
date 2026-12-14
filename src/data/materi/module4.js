export const module4 = {
  id: 'mod4',
  code: 'W4',
  title: 'Tautologi, Kontradiksi, dan Kontingensi',
  sourceFile: 'W4.pptx',
  readMinutes: 12,
  subtitle: 'Klasifikasi proposisi majemuk berdasarkan hasil kolom akhir tabel kebenaran dan sifat satisfiability',
  summary:
    'Membedakan tiga kategori hasil proposisi majemuk — Tautologi (valid/selalu benar), Kontradiksi (unsatisfiable/selalu salah), dan Kontingensi (bergantung nilai variabel) — serta hubungan negasi di antara ketiganya.',
  learningObjectives: [
    'Mengidentifikasi tautologi beserta ciri kolom akhirnya yang seluruhnya T (valid).',
    'Mengidentifikasi kontradiksi sebagai proposisi yang tidak pernah dapat dipenuhi (unsatisfiable).',
    'Membedakan kontingensi dengan tautologi dan kontradiksi.',
    'Menjelaskan efek negasi terhadap tautologi dan kontradiksi serta hubungannya dengan ekuivalensi.'
  ],
  diagramId: 'mod4',
  diagramTitle: 'Spektrum Klasifikasi Nilai Kebenaran Proposisi',
  diagramCaption:
    'Setiap proposisi majemuk jatuh ke tepat satu dari tiga kategori: seluruhnya T (Tautologi), campuran T/F (Kontingensi), atau seluruhnya F (Kontradiksi).',
  sections: [
    {
      id: 'mod4-tiga-jenis',
      title: '1. Tiga Kategori Proposisi Majemuk',
      paragraphs: [
        'Setelah menyusun tabel kebenaran suatu formula majemuk, kita dapat mengklasifikasikan sifat logisnya hanya dengan melihat kolom hasil akhir.'
      ],
      table: {
        headers: ['Jenis Proposisi', 'Ciri Kolom Hasil', 'Sifat Logis', 'Contoh Klasik'],
        rows: [
          ['Tautologi', 'Seluruh baris bernilai T', 'Valid (selalu benar)', 'p ∨ ¬p, ((p → q) ∧ ¬q) → ¬p'],
          ['Kontradiksi', 'Seluruh baris bernilai F', 'Unsatisfiable (tidak pernah terpenuhi)', 'p ∧ ¬p, p ↔ ¬p, (p → q) ∧ p ∧ ¬q'],
          ['Kontingensi', 'Campuran T dan F', 'Satisfiable, tetapi tidak valid', 'p → q, (p ∨ q) → p']
        ]
      },
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Bug Kondisi "Dead Code" pada Program',
        scenario: 'Seorang programmer menulis: if (umur < 10 && umur > 20) { berikanDiskon(); }.',
        explanation:
          'Kondisi umur < 10 DAN umur > 20 adalah kontradiksi logis (tidak ada angka yang bisa sekaligus kurang dari 10 dan lebih dari 20). Blok kode di dalamnya menjadi dead code yang tidak akan pernah dieksekusi.'
      }
    },
    {
      id: 'mod4-pola-kontradiksi',
      title: '2. Contoh-Contoh Kontradiksi & Kontingensi',
      paragraphs: [
        'Kontradiksi sering muncul saat sebuah pernyataan menggabungkan klaim dengan negasinya secara bersamaan, atau melanggar aturan penarikan kesimpulan seperti Modus Ponens: (p → q) ∧ p ∧ ¬q.',
        'Sementara itu, kontingensi merupakan kasus yang paling umum di pemrograman dan logika sehari-hari karena hasilnya bergantung pada input variabel (misalnya (p ∨ q) → p bernilai F saat p = F dan q = T, dan bernilai T pada 3 baris lainnya).'
      ],
      table: {
        headers: ['p', 'q', '¬q', 'p → q', 'p ∧ (p → q)', '(p ∧ (p → q)) ∧ ¬q'],
        rows: [
          ['T', 'T', 'F', 'T', 'T', 'F'],
          ['T', 'F', 'T', 'F', 'F', 'F'],
          ['F', 'T', 'F', 'T', 'F', 'F'],
          ['F', 'F', 'T', 'T', 'F', 'F']
        ]
      },
      editorialNote:
        'Catatan perbaikan dari W4.pptx: pada Slide 5 file sumber, kolom ¬q keliru tertulis T, F, T, F (identik dengan q). Tabel di atas telah diperbaiki menjadi F, T, F, T sehingga nilai akhir (p ∧ (p → q)) ∧ ¬q tetap terbukti F pada seluruh baris (Kontradiksi).'
    },
    {
      id: 'mod4-hubungan',
      title: '3. Hubungan Negasi, Tautologi, Kontradiksi, dan Ekuivalensi',
      paragraphs: [
        'Negasi membalik kategori secara simetris: negasi dari sebuah tautologi selalu menghasilkan kontradiksi (misalnya ¬(p ∨ ¬p) adalah kontradiksi), dan negasi dari sebuah kontradiksi selalu menghasilkan tautologi (¬(p ∧ ¬p) ≡ p ∨ ¬p).',
        'Selain itu, dua proposisi P dan Q ekuivalen (P ≡ Q) jika dan hanya jika P ↔ Q adalah sebuah tautologi.'
      ]
    }
  ],
  exercises: [
    {
      prompt: 'Klasifikasikan proposisi (p ∧ q) → (p ∨ q) menjadi tautologi, kontradiksi, atau kontingensi.',
      answer: 'Tautologi',
      reason: 'Jika p ∧ q benar, maka p dan q keduanya benar sehingga p ∨ q pasti benar (tidak pernah terjadi T → F).'
    },
    {
      prompt: 'Klasifikasikan proposisi (p ∨ q) ∧ ¬p ∧ ¬q.',
      answer: 'Kontradiksi',
      reason: 'Menurut hukum De Morgan, ¬p ∧ ¬q ≡ ¬(p ∨ q). Mengkonjungsikan (p ∨ q) dengan negasinya sendiri selalu menghasilkan F.'
    },
    {
      prompt: 'Klasifikasikan proposisi p → ¬p.',
      answer: 'Kontingensi',
      reason: 'Jika p = T hasilnya T → F = F, sedangkan jika p = F hasilnya F → T = T. Karena memuat T dan F, ia adalah kontingensi.'
    },
    {
      prompt: 'Klasifikasikan proposisi (p → q) → (q → p).',
      answer: 'Kontingensi',
      reason: 'Saat p = F dan q = T, p → q bernilai T sedangkan konversnya q → p bernilai F, sehingga implikasinya T → F = F. Pada baris lain bernilai T.'
    }
  ]
};
