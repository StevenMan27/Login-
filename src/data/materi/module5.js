export const module5 = {
  id: 'mod5',
  code: 'W5',
  title: 'Inferensi Logika & Varian Proposisi Bersyarat',
  sourceFile: 'W5.pptx',
  readMinutes: 16,
  subtitle: 'Validitas argumen dengan baris kritis, 8 aturan inferensi logika, serta konvers, invers, dan kontraposisi',
  summary:
    'Mempelajari cara menguji kesahihan argumen menggunakan tabel kebenaran (metode baris kritis) maupun aturan inferensi baku (Modus Ponens, Modus Tollens, Silogisme, Dilema, dll.), serta memahami varian implikasi bersyarat.',
  learningObjectives: [
    'Membedakan premis (hipotesa) dan kesimpulan (konklusi) dalam sebuah argumen.',
    'Menentukan validitas argumen melalui identifikasi baris kritis pada tabel kebenaran.',
    'Menggunakan 8 aturan inferensi logika untuk menarik atau menguji kesimpulan.',
    'Menentukan konvers, invers, dan kontraposisi dari suatu implikasi p → q.'
  ],
  diagramId: 'mod5',
  diagramTitle: 'Uji Validitas Argumen (Baris Kritis) & Peta Varian Implikasi',
  diagramCaption:
    'Argumen dinyatakan valid apabila pada setiap baris di mana seluruh premis bernilai True (baris kritis), kesimpulan juga wajib bernilai True.',
  sections: [
    {
      id: 'mod5-validitas',
      title: '1. Argumen, Baris Kritis, dan Valid vs. Invalid',
      paragraphs: [
        'Inferensi adalah proses menarik kesimpulan logis dari sekumpulan premis/hipotesa (p₁, p₂, ..., pₙ) menuju kesimpulan (∴ q, dibaca "Jadi q").',
        'Untuk menguji validitas argumen dengan tabel kebenaran: (1) Buat kolom seluruh hipotesa dan kesimpulan; (2) Cari Baris Kritis, yaitu baris di mana SEMUA hipotesa sekaligus bernilai True; (3) Jika pada semua baris kritis kesimpulannya True, maka argumen Valid. Jika ada minimal satu baris kritis dengan kesimpulan False, maka argumen Invalid.'
      ],
      keyPoints: [
        {
          label: 'Contoh Valid',
          formula: 'p ∨ (q ∨ r), ~r  ∴  p ∨ q',
          description: 'Pada 8 baris tabel kebenaran, baris kritis (kedua premis T) adalah baris 2, 4, dan 6. Pada ketiga baris tersebut, p ∨ q selalu bernilai T.'
        },
        {
          label: 'Contoh Invalid',
          formula: 'p → q, q → p  ∴  p ∨ q',
          description: 'Saat p = F dan q = F (baris 4), p → q = T dan q → p = T (baris kritis), tetapi kesimpulan p ∨ q = F. Jadi argumen Invalid.'
        }
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Kesesatan Penegasan Konsekuen',
        scenario: 'Premis 1: "Jika Toni juara satu, maka ia mendapat hadiah (p → q)." Premis 2: "Toni mendapat hadiah (q)." Kesimpulan: "Jadi Toni juara satu (∴ p)."',
        explanation:
          'Argumen ini INVALID (sesat pikir). Toni bisa saja mendapat hadiah karena juara dua, hadiah hiburan, atau kuis (p = F, q = T membuat kedua premis benar tetapi kesimpulan salah). Aturan ini bukan Modus Ponens maupun Modus Tollens.'
      }
    },
    {
      id: 'mod5-delapan-aturan',
      title: '2. Delapan Aturan Inferensi Logika',
      paragraphs: [
        'Daripada selalu membuat tabel kebenaran yang panjang, kita dapat menguji kesimpulan dengan mencocokkan bentuk argumen terhadap 8 aturan inferensi valid berikut:'
      ],
      table: {
        headers: ['No', 'Nama Aturan', 'Bentuk Argumen Baku', 'Contoh Singkat'],
        rows: [
          ['1', 'Modus Ponens', 'p → q,  p  ∴  q', 'Jika hujan maka jalan basah; Hujan ∴ Jalan basah'],
          ['2', 'Modus Tollens', 'p → q,  ~q  ∴  ~p', 'Jika hujan maka jalan basah; Jalan tidak basah ∴ Tidak hujan'],
          ['3', 'Penambahan Disjungtif', 'p  ∴  p ∨ q  (atau q  ∴  p ∨ q)', 'Saya makan nasi ∴ Saya makan nasi atau roti'],
          ['4', 'Penyederhanaan Konjungtif', 'p ∧ q  ∴  p  (atau ∴ q)', 'Hujan dan dingin ∴ Hujan'],
          ['5', 'Silogisme Disjungtif', 'p ∨ q,  ~p  ∴  q', 'Pak Surya baca Kompas atau Jawa Pos; Tidak baca Kompas ∴ Baca Jawa Pos'],
          ['6', 'Silogisme Hipotesis', 'p → q,  q → r  ∴  p → r', 'Jika Lina main maka PR tak dikerjakan; Jika PR tak dikerjakan maka dimarahi ∴ Jika Lina main maka dimarahi'],
          ['7', 'Dilema', 'p ∨ q,  p → r,  q → r  ∴  r', 'Pilih jalur A atau B; Keduanya berujung ke kota C ∴ Sampai di kota C'],
          ['8', 'Konjungsi', 'p,  q  ∴  p ∧ q', 'p benar dan q benar ∴ p dan q benar bersamaan']
        ]
      }
    },
    {
      id: 'mod5-varian-bersyarat',
      title: '3. Varian Proposisi Bersyarat (Konvers, Invers, Kontraposisi)',
      paragraphs: [
        'Dari sebuah implikasi asal p → q, terdapat tiga bentuk varian penting. Dari tabel kebenarannya, implikasi p → q hanya ekuivalen secara logika dengan kontraposisinya (~q → ~p), sementara konvers dan invers saling ekuivalen satu sama lain tetapi tidak ekuivalen dengan implikasi asal.'
      ],
      table: {
        headers: ['Varian', 'Rumus', 'Contoh ("Jika Amir punya mobil, maka ia orang kaya")', 'Ekuivalen dengan p → q?'],
        rows: [
          ['Implikasi Asal', 'p → q', 'Jika Amir punya mobil, maka ia orang kaya.', 'Ya (asal)'],
          ['Konvers (Kebalikan)', 'q → p', 'Jika Amir orang kaya, maka ia punya mobil.', 'Tidak (ekuivalen dengan Invers)'],
          ['Invers', '~p → ~q', 'Jika Amir tidak punya mobil, maka ia bukan orang kaya.', 'Tidak (ekuivalen dengan Konvers)'],
          ['Kontraposisi', '~q → ~p', 'Jika Amir bukan orang kaya, maka ia tidak punya mobil.', 'Ya (p → q ≡ ~q → ~p)']
        ]
      },
      editorialNote:
        'Pada file asli W5.pptx, Slide 14–16 memuat materi Varian Proposisi Bersyarat dalam bentuk tangkapan layar penuh desktop. Pada modul ini seluruh materi dan latihan telah disalin dan dirapikan ke format teks terstruktur.'
    }
  ],
  exercises: [
    {
      prompt: 'Tentukan validitas: "Jika hari panas, Anton mimisan. Anton tidak mimisan. Oleh karena itu, hari tidak panas."',
      answer: 'Valid (Modus Tollens)',
      reason: 'Berbentuk p → q dan ~q, sehingga kesimpulan ∴ ~p sah menurut aturan Modus Tollens.'
    },
    {
      prompt: 'Tentukan validitas: "Jika hari panas, Anton mimisan. Hari tidak panas. Oleh karena itu, Anton tidak mimisan."',
      answer: 'Invalid (Fallacy of Denying the Antecedent)',
      reason: 'Berbentuk p → q dan ~p ∴ ~q. Anton bisa saja mimisan karena alasan lain meski hari tidak panas.'
    },
    {
      prompt: 'Tentukan kontraposisi dari: "Iwan lulus ujian hanya jika ia belajar."',
      answer: 'Jika Iwan tidak belajar, maka ia tidak lulus ujian.',
      reason: 'Kalimat "p hanya jika q" berarti p → q ("Jika Iwan lulus, maka ia belajar"). Kontraposisinya (~q → ~p) adalah "Jika Iwan tidak belajar, maka ia tidak lulus ujian."'
    },
    {
      prompt: 'Tentukan kontraposisi dari: "Perlu ada angin agar layang-layang bisa terbang."',
      answer: 'Jika tidak ada angin, maka layang-layang tidak bisa terbang.',
      reason: 'Syarat perlu menyatakan "Jika terbang (p), maka ada angin (q)". Kontraposisinya (~q → ~p): "Jika tidak ada angin, maka layang-layang tidak terbang."'
    }
  ]
};
