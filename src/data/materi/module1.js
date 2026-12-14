export const module1 = {
  id: 'mod1',
  code: 'W1',
  title: 'Pengantar Logika Informatika',
  sourceFile: 'W1.pptx',
  readMinutes: 10,
  subtitle: 'Fondasi berpikir formal, klasifikasi kalimat, kalimat terbuka vs. tertutup, dan proposisi faktual',
  summary:
    'Memahami bagaimana logika menjadi fondasi eksekusi instruksi komputer, membedakan kalimat deklaratif, imperatif, dan interogatif, serta mengidentifikasi proposisi beserta nilai kebenarannya.',
  learningObjectives: [
    'Menjelaskan pengertian logika dan logika informatika dalam desain algoritma.',
    'Membedakan kalimat deklaratif, imperatif, dan interogatif.',
    'Membedakan kalimat terbuka (fungsi proposisi) dan kalimat tertutup (proposisi).',
    'Menentukan nilai kebenaran suatu proposisi dan mengidentifikasi proposisi faktual.'
  ],
  diagramId: 'mod1',
  diagramTitle: 'Alur Keputusan Biner pada Sistem Login & Klasifikasi Kalimat',
  diagramCaption:
    'Komputer mengeksekusi percabangan program berdasarkan evaluasi kondisi logika yang bernilai pasti True atau False.',
  sections: [
    {
      id: 'mod1-pengertian',
      title: '1. Pengertian Logika dan Logika Informatika',
      paragraphs: [
        'Logika adalah ilmu tentang berpikir lurus, tepat, dan sah. Dalam dunia komputasi, Logika Informatika menerapkan penalaran formal tersebut untuk merancang algoritma, memverifikasi kebenaran program, dan melakukan debugging.',
        'Komputer tidak memiliki intuisi. Setiap instruksi dieksekusi secara mutlak berdasarkan kondisi yang bernilai pasti Benar (True) atau Salah (False).'
      ],
      keyPoints: [
        {
          label: 'Logika Umum',
          formula: 'Penalaran sah & tepat',
          description: 'Aturan baku untuk menarik kesimpulan yang valid tanpa ambigu.'
        },
        {
          label: 'Logika Informatika',
          formula: 'if (nilai >= 60) { status = "Lulus"; }',
          description: 'Penerapan kondisi bernilai True/False dalam struktur percabangan dan kontrol alur perangkat lunak.'
        }
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Validasi Sistem Login',
        scenario: 'Saat kamu memasukkan username dan password di aplikasi kampus atau media sosial, mengapa sistem tahu kapan harus membuka dashboard dan kapan menolak akses?',
        explanation:
          'Sistem mengevaluasi ekspresi logika: (usernameCocok DAN passwordCocok). Jika hasilnya True, akses diberikan; jika False, akses ditolak. Tidak ada kondisi "agak benar".'
      }
    },
    {
      id: 'mod1-jenis-kalimat',
      title: '2. Tiga Jenis Kalimat: Deklaratif, Imperatif, Interogatif',
      paragraphs: [
        'Tidak semua kalimat dalam bahasa sehari-hari dapat dinilai benar atau salahnya. Dalam logika informatika, hanya kalimat deklaratif yang menjadi kandidat proposisi.'
      ],
      table: {
        headers: ['Jenis Kalimat', 'Fungsi / Ciri Utama', 'Contoh Kalimat', 'Bisa Jadi Proposisi?'],
        rows: [
          ['Kalimat Deklaratif (Berita)', 'Menyampaikan informasi atau fakta tertentu.', 'Dilan dan Milea sekarang telah berusia 17 tahun.', 'Ya (kandidat proposisi / kalimat terbuka)'],
          ['Kalimat Imperatif (Perintah)', 'Meminta atau memerintah objek melakukan sesuatu.', 'Tolong ambilkan gelas di ruangan saya. / Jangan tidur saat kuliah.', 'Tidak (bukan pernyataan)'],
          ['Kalimat Interogatif (Tanya)', 'Menanyakan suatu hal, diakhiri tanda tanya (?).', 'Bagaimana kamu menjelaskannya kepada Milea?', 'Tidak (bukan pernyataan)']
        ]
      }
    },
    {
      id: 'mod1-terbuka-tertutup',
      title: '3. Kalimat Terbuka, Kalimat Tertutup (Proposisi), dan Proposisi Faktual',
      paragraphs: [
        'Di dalam kelompok kalimat deklaratif, terdapat pemisahan penting antara kalimat yang memuat variabel bebas (Kalimat Terbuka) dan kalimat yang sudah memiliki nilai kebenaran pasti (Kalimat Tertutup / Proposisi).',
        'Khusus untuk pernyataan faktual seperti "Hari ini hujan deras" atau "Kotak ini berisi cabe", kebenarannya tetap dapat ditentukan setelah dilakukan pengamatan atau penyelidikan nyata — sehingga termasuk proposisi faktual.'
      ],
      keyPoints: [
        {
          label: 'Kalimat Terbuka (Open Sentence / Fungsi Proposisi)',
          formula: 'y > 5  |  Kota M di Sulawesi  |  2 + suatu bilangan = 8',
          description: 'Kalimat deklaratif yang nilai kebenarannya belum bisa ditentukan karena memuat variabel yang nilainya belum dispesifikkan.'
        },
        {
          label: 'Kalimat Tertutup (Proposisi / Closed Sentence)',
          formula: '520 < 111 (Salah)  |  13 adalah bilangan ganjil (Benar)',
          description: 'Kalimat deklaratif yang dapat dipastikan bernilai Benar atau Salah (memiliki truth value tunggal).'
        },
        {
          label: 'Proposisi Faktual',
          formula: 'Saya lapar  |  Santi lebih tinggi dari Sinta',
          description: 'Kalimat tertutup yang nilai kebenarannya dapat ditentukan setelah diselidiki atau diamati pada kondisi nyatanya.'
        }
      ],
      realWorld: {
        title: 'Penerapan & Contoh Sehari-hari: Formulir Nilai & Kupon Diskon',
        scenario: 'Aturan tertulis "Nilai mahasiswa X lebih besar dari 80" dibandingkan dengan "Budi mendapat nilai 85".',
        explanation:
          'Kalimat pertama adalah kalimat terbuka karena X belum diketahui siapa. Kalimat kedua adalah proposisi tertutup yang bernilai Benar setelah dicek pada daftar nilai Budi.'
      }
    }
  ],
  exercises: [
    {
      prompt: 'Apakah "x adalah bilangan ganjil" merupakan proposisi?',
      answer: 'Bukan proposisi (Kalimat Terbuka)',
      reason: 'Memuat variabel x yang nilainya belum ditentukan, sehingga bisa benar (x=3) atau salah (x=4).'
    },
    {
      prompt: 'Apakah "COVID-19 adalah penyakit yang disebabkan oleh SARS-CoV-2" merupakan proposisi?',
      answer: 'Ya, Proposisi (Bernilai Benar)',
      reason: 'Kalimat deklaratif yang faktanya sudah pasti dan dapat diverifikasi secara medis.'
    },
    {
      prompt: 'Apakah "Tolong ambilkan gelas di ruangan saya" merupakan proposisi?',
      answer: 'Bukan proposisi',
      reason: 'Merupakan kalimat imperatif (permintaan/perintah), bukan kalimat berita yang bernilai benar atau salah.'
    },
    {
      prompt: 'Apakah "Untuk sembarang bilangan bulat n >= 0, maka 2n adalah bilangan genap" merupakan proposisi?',
      answer: 'Ya, Proposisi (Bernilai Benar)',
      reason: 'Variabel n sudah diikat dengan frasa "Untuk sembarang bilangan bulat n >= 0", dan setiap kelipatan 2 dari bilangan bulat selalu genap.'
    }
  ]
};
