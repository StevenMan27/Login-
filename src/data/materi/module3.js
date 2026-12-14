export const module3 = {
  id: 'mod3',
  code: 'W3',
  title: 'Ekuivalensi Logika & Hukum Penyederhanaan',
  sourceFile: 'W3.pptx',
  readMinutes: 15,
  subtitle: 'Kesetaraan proposisi P ≡ Q, pembuktian via tabel kebenaran, 11 hukum ekuivalensi, dan manipulasi aljabar',
  summary:
    'Mempelajari bagaimana dua ekspresi logika yang berbeda bentuk tetap memiliki nilai kebenaran identik di semua baris (P ≡ Q), hubungannya dengan tautologi biimplikasi, serta daftar hukum ekuivalensi untuk menyederhanakan ekspresi kompleks.',
  learningObjectives: [
    'Mendefinisikan ekuivalensi logika (P ≡ Q) dan kaitannya dengan tautologi P ↔ Q.',
    'Membuktikan ekuivalensi dua formula menggunakan tabel kebenaran (seperti p → q ≡ ¬p ∨ q dan Hukum De Morgan).',
    'Menghafal dan menerapkan 11 kelompok hukum ekuivalensi logika.',
    'Menyederhanakan proposisi majemuk secara aljabar langkah demi langkah tanpa membuat tabel besar.'
  ],
  diagramId: 'mod3',
  diagramTitle: 'Alur Transformasi & Penyederhanaan Aljabar Proposisi',
  diagramCaption:
    'Penyederhanaan ekspresi logika mengurangi jumlah operasi dan gerbang logika sambil menjaga tabel kebenarannya tetap identik.',
  sections: [
    {
      id: 'mod3-definisi',
      title: '1. Definisi Ekuivalensi Logika & Hubungan Biimplikasi',
      paragraphs: [
        'Dua proposisi majemuk P dan Q dikatakan ekuivalen secara logika (ditulis P ≡ Q atau P ⇔ Q) jika keduanya memiliki nilai kebenaran yang persis sama pada setiap baris kemungkinan nilai variabelnya.',
        'Dengan kata lain, P ≡ Q berlaku jika dan hanya jika biimplikasi P ↔ Q merupakan sebuah tautologi (kolom akhirnya selalu T).'
      ],
      keyPoints: [
        {
          label: 'Ekuivalensi Fundamental Implikasi',
          formula: 'p → q ≡ ¬p ∨ q',
          description: 'Setiap implikasi dapat diubah menjadi disjungsi. Pada semua 4 baris kombinasi (p, q), kolom p → q dan ¬p ∨ q identik (T, F, T, T).'
        },
        {
          label: 'De Morgan Konjungsi',
          formula: '¬(p ∧ q) ≡ ¬p ∨ ¬q',
          description: 'Menegasikan operator "dan" akan menyebarkan negasi ke tiap komponen dan membalik "dan" menjadi "atau".'
        }
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Optimasi Kondisi If-Else di Kode',
        scenario: 'Dalam program, seorang developer menulis: if (!(isLoggedIn && isAdmin)) { blockAccess(); }.',
        explanation:
          'Dengan Hukum De Morgan, kondisi tersebut ekuivalen dengan: if (!isLoggedIn || !isAdmin) { blockAccess(); }. Pada banyak bahasa pemrograman, bentuk kedua lebih mudah dibaca dan memanfaatkan short-circuit evaluation secara efisien.'
      }
    },
    {
      id: 'mod3-hukum',
      title: '2. Daftar Lengkap Hukum Ekuivalensi Logika',
      paragraphs: [
        'Berikut adalah hukum-hukum aljabar proposisi yang digunakan untuk membuktikan ekuivalensi atau menyederhanakan ekspresi logika (dengan T = tautologi, F = kontradiksi):'
      ],
      table: {
        headers: ['Nama Hukum', 'Bentuk Konjungsi / Bentuk 1', 'Bentuk Disjungsi / Bentuk 2'],
        rows: [
          ['Identitas', 'p ∧ T ≡ p', 'p ∨ F ≡ p'],
          ['Dominasi', 'p ∧ F ≡ F', 'p ∨ T ≡ T'],
          ['Idempoten', 'p ∧ p ≡ p', 'p ∨ p ≡ p'],
          ['Negasi', 'p ∧ ¬p ≡ F', 'p ∨ ¬p ≡ T'],
          ['Negasi Ganda', '¬(¬p) ≡ p', '—'],
          ['Komutatif', 'p ∧ q ≡ q ∧ p', 'p ∨ q ≡ q ∨ p'],
          ['Asosiatif', '(p ∧ q) ∧ r ≡ p ∧ (q ∧ r)', '(p ∨ q) ∨ r ≡ p ∨ (q ∨ r)'],
          ['Distributif', 'p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)', 'p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)'],
          ['De Morgan', '¬(p ∧ q) ≡ ¬p ∨ ¬q', '¬(p ∨ q) ≡ ¬p ∧ ¬q'],
          ['Absorpsi', 'p ∧ (p ∨ q) ≡ p', 'p ∨ (p ∧ q) ≡ p'],
          ['Implikasi & Kontraposisi', 'p → q ≡ ¬p ∨ q', 'p → q ≡ ¬q → ¬p'],
          ['Biimplikasi', 'p ↔ q ≡ (p → q) ∧ (q → p)', 'p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q)']
        ]
      }
    },
    {
      id: 'mod3-penyederhanaan',
      title: '3. Contoh Penyederhanaan Aljabar Proposisi',
      paragraphs: [
        'Contoh 1: Sederhanakan ¬(p ∨ ¬q) ∨ (¬p ∧ q). Dengan De Morgan diperoleh (¬p ∧ ¬¬q) ∨ (¬p ∧ q), lalu Negasi Ganda menjadi (¬p ∧ q) ∨ (¬p ∧ q), dan Idempoten menghasilkan ¬p ∧ q.',
        'Contoh 2: Sederhanakan p → (q → p). Ubah implikasi menjadi ¬p ∨ (¬q ∨ p), tukar dengan Komutatif menjadi ¬p ∨ (p ∨ ¬q), kelompokkan dengan Asosiatif (¬p ∨ p) ∨ ¬q, terapkan Negasi menjadi T ∨ ¬q, dan Dominasi menghasilkan T (Tautologi).'
      ],
      editorialNote:
        'Koreksi penting pada latihan W3.pptx Slide 12 no. 5: di sumber tertulis "(p ∨ ~q) ∧ (r ∨ ¬q) ≡ (p ∧ r) ∨ ¬r". Bentuk ruas kanan keliru karena jika p=F, q=F, r=T, ruas kiri bernilai T sedangkan ruas kanan bernilai F. Berdasarkan hukum distributif, bentuk yang benar adalah (p ∧ r) ∨ ¬q.'
    }
  ],
  exercises: [
    {
      prompt: 'Sederhanakan ¬(p ∨ ¬q) ∨ (¬p ∧ q) menggunakan hukum ekuivalensi.',
      answer: '¬p ∧ q',
      reason: 'De Morgan menghasilkan (¬p ∧ ¬¬q) ∨ (¬p ∧ q), negasi ganda menjadi (¬p ∧ q) ∨ (¬p ∧ q), lalu hukum idempoten menghasilkan ¬p ∧ q.'
    },
    {
      prompt: 'Apakah (p ↔ q) ↔ r ekuivalen dengan p ↔ (q ↔ r)?',
      answer: 'Ya, Ekuivalen (Biimplikasi bersifat asosiatif)',
      reason: 'Kedua ekspresi bernilai T tepat ketika banyaknya variabel yang bernilai True adalah ganjil (1 atau 3 variabel bernilai T).'
    },
    {
      prompt: 'Bentuk sederhana dari p ∨ (p ∧ q) menurut hukum absorpsi adalah...',
      answer: 'p',
      reason: 'Hukum absorpsi menyatakan jika p bernilai T maka p ∨ (p ∧ q) pasti T; jika p bernilai F maka p ∧ q juga F sehingga hasilnya F.'
    }
  ]
};
