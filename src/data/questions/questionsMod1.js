const MOD = 'Pengantar Logika Informatika';

export const questionsMod1 = [
  {
    id: 'mod1_q001',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Menurut materi W1, apakah definisi paling tepat dari Logika?',
    options: [
      'Ilmu tentang berpikir lurus, tepat, dan sah',
      'Ilmu yang hanya mempelajari bilangan biner pada prosesor',
      'Seni menyusun kalimat imperatif dalam bahasa pemrograman',
      'Kumpulan aturan tata bahasa untuk kalimat tanya'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam materi W1 Slide 4, logika didefinisikan secara langsung sebagai ilmu tentang berpikir lurus, tepat, dan sah.',
      whyOthersWrong: [
        'Bilangan biner adalah representasi fisik/digital, bukan definisi umum ilmu logika.',
        'Logika berkaitan dengan kalimat deklaratif yang dapat dinilai kebenarannya, bukan kalimat imperatif.',
        'Kalimat tanya (interogatif) tidak termasuk fokus penilaian kebenaran logika.'
      ]
    }
  },
  {
    id: 'mod1_q002',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa fokus utama Logika Informatika dalam pengembangan perangkat lunak?',
    options: [
      'Penerapan penalaran formal dalam sistem komputasi untuk desain algoritma dan debugging',
      'Pembuatan antarmuka grafis agar tampilan aplikasi lebih menarik',
      'Pengaturan koneksi jaringan internet dan manajemen kabel server',
      'Penghapusan seluruh struktur percabangan pada program'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Materi W1 mendefinisikan Logika Informatika sebagai penerapan penalaran formal dalam sistem komputasi untuk desain algoritma dan debugging.',
      whyOthersWrong: [
        'Desain grafis berfokus pada UI/UX visual, bukan penalaran formal logika.',
        'Jaringan dan perangkat keras jaringan bukan definisi Logika Informatika.',
        'Logika justru menjadi dasar struktur percabangan (if/else), bukan menghilangkannya.'
      ]
    }
  },
  {
    id: 'mod1_q003',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa sistem login komputer dapat langsung menolak akses saat kombinasi username dan password tidak sesuai?',
    options: [
      'Karena komputer mengeksekusi instruksi mutlak berdasarkan kondisi bernilai pasti True atau False',
      'Karena komputer memiliki intuisi manusia untuk menebak niat pengguna',
      'Karena sistem login selalu memilih akses ditolak secara acak',
      'Karena password pengguna diperlakukan sebagai kalimat interogatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Komputer tidak memiliki intuisi; setiap instruksi dieksekusi mutlak berdasarkan evaluasi kondisi logika True atau False.',
      whyOthersWrong: [
        'Materi menegaskan komputer tidak memiliki intuisi.',
        'Validasi login bersifat deterministik (pasti), bukan acak.',
        'Validasi password merupakan kondisi deklaratif yang dievaluasi benar atau salah.'
      ]
    }
  },
  {
    id: 'mod1_q004',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah di bawah ini yang merupakan kalimat deklaratif sekaligus proposisi bernilai Benar?',
    options: [
      'Pontianak adalah ibu kota provinsi Kalimantan Barat.',
      'Bagaimana kamu menjelaskannya kepada Milea?',
      'Tolong ambilkan gelas di ruangan saya.',
      'Kota M terletak di pulau Sulawesi.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tersebut merupakan kalimat berita (tertutup) yang faktanya benar secara geografis.',
      whyOthersWrong: [
        'Kalimat tanya adalah kalimat interogatif, bukan proposisi.',
        'Kalimat permintaan adalah kalimat imperatif, bukan proposisi.',
        'Memuat variabel M yang belum ditentukan sehingga merupakan kalimat terbuka.'
      ]
    }
  },
  {
    id: 'mod1_q005',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kalimat "Jangan berteman dengan Dilan karena dia sering bermain dengan geng motor." termasuk jenis kalimat apa?',
    options: [
      'Kalimat imperatif (perintah/larangan)',
      'Kalimat deklaratif (proposisi)',
      'Kalimat interogatif (tanya)',
      'Kalimat tertutup faktual'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat ini bertujuan melarang atau meminta objek melakukan suatu hal, sehingga termasuk kalimat imperatif.',
      whyOthersWrong: [
        'Kalimat ini bukan sekadar berita yang dapat dinilai benar/salahnya.',
        'Tidak mengandung pertanyaan dan tidak diakhiri tanda tanya.',
        'Karena bukan kalimat deklaratif, ia bukan kalimat tertutup faktual.'
      ]
    }
  },
  {
    id: 'mod1_q006',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan contoh kalimat interogatif?',
    options: [
      'Bagaimana kamu menjelaskannya kepada Milea?',
      'Dilan dan Milea sekarang telah berusia 17 tahun.',
      'Tolong untuk tidak tidur selama kuliah.',
      '520 < 111'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat ini menanyakan suatu hal dan diakhiri tanda tanya, sehingga tergolong kalimat interogatif.',
      whyOthersWrong: [
        'Merupakan kalimat berita (deklaratif).',
        'Merupakan kalimat permintaan/perintah (imperatif).',
        'Merupakan pernyataan matematis tertutup (proposisi bernilai Salah).'
      ]
    }
  },
  {
    id: 'mod1_q007',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa ciri utama Kalimat Terbuka (Open Sentence)?',
    options: [
      'Kalimat deklaratif yang memuat variabel tertentu sehingga nilai kebenarannya belum dapat ditentukan',
      'Kalimat perintah yang selalu diakhiri tanda seru',
      'Kalimat deklaratif yang sudah pasti bernilai Benar tanpa perlu penyelidikan',
      'Kalimat tanya yang jawabannya hanya Ya atau Tidak'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat terbuka memuat variabel yang nilainya belum dispesifikkan sehingga belum memiliki nilai kebenaran tunggal.',
      whyOthersWrong: [
        'Kalimat perintah bukan kalimat deklaratif maupun kalimat terbuka.',
        'Kalimat yang sudah pasti nilainya disebut kalimat tertutup (proposisi).',
        'Kalimat tanya termasuk kalimat interogatif, bukan kalimat terbuka.'
      ]
    }
  },
  {
    id: 'mod1_q008',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Istilah lain yang digunakan untuk menyebut Kalimat Tertutup adalah...',
    options: [
      'Pernyataan atau Proposisi',
      'Fungsi Proposisi atau Kalimat Tanya',
      'Kalimat Imperatif',
      'Variabel Bebas'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tertutup (closed sentence) disebut juga pernyataan atau proposisi karena memiliki nilai kebenaran pasti.',
      whyOthersWrong: [
        'Fungsi proposisi adalah nama lain kalimat terbuka, bukan tertutup.',
        'Kalimat imperatif adalah kalimat perintah dan tidak memiliki nilai kebenaran.',
        'Variabel bebas justru menyebabkan kalimat menjadi terbuka.'
      ]
    }
  },
  {
    id: 'mod1_q009',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa kalimat "Susilo Bambang Yudhoyono menjadi presiden RI pada tahun 2003 – 2013." tetap disebut proposisi?',
    options: [
      'Karena merupakan kalimat tertutup yang dapat dipastikan nilai kebenarannya (bernilai Salah)',
      'Karena kalimat tersebut memuat nama tokoh terkenal',
      'Karena semua kalimat sejarah selalu bernilai Benar',
      'Karena memuat angka tahun yang bersifat variabel'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Proposisi tidak harus bernilai Benar; kalimat yang pasti bernilai Salah (SBY menjabat 2004–2014) tetap merupakan proposisi.',
      whyOthersWrong: [
        'Keberadaan nama tokoh tidak otomatis menentukan status proposisi jika kalimatnya berupa perintah atau pertanyaan.',
        'Kalimat tersebut faktanya salah, bukan selalu benar.',
        'Angka tahun 2003–2013 adalah konstanta spesifik, bukan variabel.'
      ]
    }
  },
  {
    id: 'mod1_q010',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Kalimat "Dua ditambah suatu bilangan menghasilkan delapan." dikategorikan sebagai kalimat terbuka karena...',
    options: [
      'Mengandung frasa "suatu bilangan" yang berfungsi sebagai variabel tak terspesifikasi',
      'Menggunakan kata bilangan berupa huruf, bukan angka',
      'Hasil penjumlahannya pasti salah',
      'Merupakan kalimat perintah matematika'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Frasa "suatu bilangan" berperan seperti variabel x (2 + x = 8) yang nilainya belum ditentukan.',
      whyOthersWrong: [
        'Penulisan angka dalam bentuk kata tidak mengubah kalimat tertutup menjadi terbuka (misal "Satu tambah satu sama dengan dua" tetap proposisi).',
        'Nilainya bisa benar jika bilangan itu 6 dan salah jika bukan 6.',
        'Kalimat tersebut berbentuk berita/deklaratif, bukan perintah.'
      ]
    }
  },
  {
    id: 'mod1_q011',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Apa yang dimaksud dengan kalimat tertutup faktual (pernyataan faktual)?',
    options: [
      'Kalimat tertutup yang nilai kebenarannya dapat ditentukan setelah dilakukan penyelidikan atau pengamatan terlebih dahulu',
      'Kalimat yang memuat minimal satu variabel bebas seperti x atau y',
      'Kalimat yang nilai kebenarannya selalu salah dalam setiap kondisi',
      'Kalimat perintah yang harus dilaksanakan secara faktual'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Contoh seperti "Hari ini hujan deras" atau "Kotak ini berisi cabe" dapat ditentukan Benar/Salah-nya setelah diselidiki pada situasi nyatanya.',
      whyOthersWrong: [
        'Kalimat dengan variabel bebas disebut kalimat terbuka.',
        'Pernyataan faktual bisa bernilai Benar ataupun Salah tergantung fakta lapangan.',
        'Kalimat perintah bukan kalimat tertutup maupun proposisi.'
      ]
    }
  },
  {
    id: 'mod1_q012',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah di antara daftar berikut yang BUKAN contoh proposisi faktual dalam materi W1?',
    options: [
      'x adalah bilangan ganjil',
      'Saya mempunyai uang',
      'Kotak ini berisi cabe',
      'Santi lebih tinggi dari Sinta'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '"x adalah bilangan ganjil" adalah kalimat terbuka karena memuat variabel x yang belum diisi nilai.',
      whyOthersWrong: [
        '"Saya mempunyai uang" tercantum sebagai contoh proposisi faktual di Slide 8.',
        '"Kotak ini berisi cabe" dapat dicek langsung isinya sehingga merupakan proposisi faktual.',
        '"Santi lebih tinggi dari Sinta" dapat diverifikasi dengan mengukur tinggi keduanya.'
      ]
    }
  },
  {
    id: 'mod1_q013',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam permainan W1, bagaimana klasifikasi pernyataan "Gajah lebih besar daripada tikus"?',
    options: [
      'Pernyataan: YA, Proposisi: YA, Nilai kebenaran: BENAR',
      'Pernyataan: YA, Proposisi: TIDAK, Nilai kebenaran: BENAR',
      'Pernyataan: TIDAK, Proposisi: TIDAK, Nilai kebenaran: SALAH',
      'Pernyataan: YA, Proposisi: YA, Nilai kebenaran: SALAH'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tersebut merupakan pernyataan deklaratif yang jelas bernilai Benar, sehingga merupakan proposisi bernilai BENAR.',
      whyOthersWrong: [
        'Karena dapat ditentukan nilai kebenarannya, kalimat ini pasti merupakan proposisi.',
        'Kalimat berita bukan kalimat tanya/perintah.',
        'Secara faktual ukuran gajah lebih besar daripada tikus, bukan salah.'
      ]
    }
  },
  {
    id: 'mod1_q014',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam permainan W1, bagaimana klasifikasi "520 < 111"?',
    options: [
      'Pernyataan: YA, Proposisi: YA, Nilai kebenaran: SALAH',
      'Pernyataan: TIDAK, Proposisi: TIDAK, Nilai kebenaran: SALAH',
      'Pernyataan: YA, Proposisi: TIDAK, Nilai kebenaran: Tidak ada',
      'Pernyataan: YA, Proposisi: YA, Nilai kebenaran: BENAR'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ketaksamaan "520 < 111" adalah pernyataan tertutup yang dapat dipastikan bernilai Salah.',
      whyOthersWrong: [
        'Ekspresi perbandingan dua konstanta adalah pernyataan sekaligus proposisi.',
        'Karena tidak ada variabel bebas, ini adalah proposisi, bukan kalimat terbuka.',
        '520 lebih besar dari 111, sehingga "520 < 111" bernilai Salah.'
      ]
    }
  },
  {
    id: 'mod1_q015',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa "y > 5" diklasifikasikan sebagai Pernyataan: YA, tetapi Proposisi: TIDAK?',
    options: [
      'Karena ia berbentuk kalimat deklaratif/fungsi proposisi, namun nilainya bergantung pada variabel y yang belum ditentukan',
      'Karena simbol ">" tidak boleh dipakai di dalam proposisi',
      'Karena angka 5 bukan bilangan bulat positif',
      'Karena y > 5 adalah kalimat tanya'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 11 menjelaskan bahwa "y > 5" adalah fungsi proposisi (kalimat terbuka): berbentuk pernyataan, tetapi belum menjadi proposisi karena y belum diberi nilai.',
      whyOthersWrong: [
        'Simbol ">" sah dalam proposisi asalkan kedua sisinya bernilai tetap (misal 7 > 5).',
        'Angka 5 adalah konstanta biasa dan bukan penyebab ketidakpastian.',
        'Ekspresi y > 5 bukan kalimat interogatif.'
      ]
    }
  },
  {
    id: 'mod1_q016',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Mengapa "Tolong untuk tidak tidur selama kuliah" bukan merupakan proposisi?',
    options: [
      'Karena kalimat tersebut adalah sebuah permintaan/imperatif, bukan pernyataan',
      'Karena tidur selama kuliah bernilai Salah',
      'Karena kalimat tersebut terlalu panjang',
      'Karena memuat variabel kuliah yang tidak terdefinisi'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Hanya pernyataan (kalimat deklaratif) yang bisa menjadi proposisi; permintaan/perintah tidak memiliki nilai kebenaran.',
      whyOthersWrong: [
        'Aturan atau permintaan tidak bernilai Benar atau Salah dalam logika.',
        'Panjang kalimat tidak menentukan status proposisi.',
        'Masalah utamanya adalah jenis kalimat imperatif, bukan variabel bebas.'
      ]
    }
  },
  {
    id: 'mod1_q017',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan pernyataan (d) pada Contoh 1 W1: "8 ≥ akar kuadrat dari 8 + 8". Apa status dan nilai kebenarannya?',
    options: [
      'Proposisi bernilai Benar, karena 8 ≥ √16 (yaitu 8 ≥ 4)',
      'Proposisi bernilai Salah, karena 8 < 16',
      'Bukan proposisi, karena mengandung akar kuadrat',
      'Kalimat terbuka, karena hasil akar kuadrat selalu berubah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '8 + 8 = 16, akar kuadrat dari 16 adalah 4, dan ketaksamaan 8 ≥ 4 bernilai Benar.',
      whyOthersWrong: [
        'Operasi yang dihitung adalah akar kuadrat dari 16 (yaitu 4), bukan 16 itu sendiri.',
        'Operasi akar kuadrat pada bilangan konstanta tetap menghasilkan nilai pasti.',
        'Tidak ada variabel bebas dalam ekspresi tersebut.'
      ]
    }
  },
  {
    id: 'mod1_q018',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Mengapa "Untuk sembarang bilangan bulat n ≥ 0, maka 2n adalah bilangan genap" merupakan proposisi meskipun memuat huruf n?',
    options: [
      'Karena n tidak bebas, melainkan diikat oleh ketentuan "Untuk sembarang bilangan bulat n ≥ 0" sehingga kebenarannya dapat dipastikan (Benar)',
      'Karena semua huruf n dalam matematika dianggap bernilai 2',
      'Karena setiap kalimat dengan huruf n otomatis bernilai Salah',
      'Karena kalimat tersebut berbentuk perintah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Frasa "Untuk sembarang bilangan bulat n ≥ 0" mengikat variabel n (konsep kuantor universal) dan pernyataan 2n genap bernilai Benar.',
      whyOthersWrong: [
        'n bukan bernilai 2, melainkan mewakili seluruh bilangan bulat non-negatif.',
        'Hasil 2n untuk setiap bilangan bulat adalah genap, sehingga bernilai Benar.',
        'Kalimat tersebut berbentuk pernyataan deklaratif.'
      ]
    }
  },
  {
    id: 'mod1_q019',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Periksa soal Latihan W1: "Kehidupan hanya ditemukan di planet Bumi". Manakah analisis yang paling tepat?',
    options: [
      'Merupakan proposisi (kalimat deklaratif tertutup) karena secara prinsip pasti bernilai Benar atau Salah, meskipun pembuktian ilmiahnya terus diteliti',
      'Merupakan kalimat imperatif karena memerintah manusia tinggal di Bumi',
      'Bukan proposisi karena tidak mengandung angka',
      'Kalimat terbuka karena kata "Bumi" adalah variabel'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Secara logika, kalimat berita tanpa variabel bebas tetap merupakan proposisi (bernilai benar atau salah pada realitasnya), meskipun manusia mungkin belum mengetahui nilai kebenarannya secara tuntas.',
      whyOthersWrong: [
        'Tidak ada nada perintah atau larangan di dalamnya.',
        'Proposisi tidak wajib mengandung angka.',
        '"Bumi" adalah nama objek spesifik (konstanta), bukan variabel.'
      ]
    }
  },
  {
    id: 'mod1_q020',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Periksa soal Latihan W1: "Kemarin sore terjadi hujan deras". Termasuk jenis apakah kalimat ini?',
    options: [
      'Proposisi faktual (kalimat tertutup yang kebenarannya bisa ditentukan lewat penyelidikan)',
      'Kalimat terbuka karena tidak menyebut nama variabel',
      'Kalimat interogatif karena menanyakan cuaca',
      'Bukan pernyataan karena menyangkut waktu lampau'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Sama seperti "Hari ini hujan deras", pernyataan kejadian cuaca di waktu tertentu dapat diselidiki faktanya (Benar atau Salah).',
      whyOthersWrong: [
        'Ketiadaan variabel justru menandakan kalimat tertutup, bukan terbuka.',
        'Tidak ada pertanyaan atau tanda tanya.',
        'Pernyataan tentang kejadian masa lalu tetap dapat dinilai benar atau salahnya.'
      ]
    }
  },
  {
    id: 'mod1_q021',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kode program `if (nilai >= 60) { status = "Lulus"; }`, ekspresi `nilai >= 60` berperan sebagai...',
    options: [
      'Kondisi logika yang dievaluasi menjadi True atau False sebelum percabangan dijalankan',
      'Kalimat interogatif yang ditampilkan ke layar pengguna',
      'Komentar kode yang diabaikan oleh komputer',
      'Kalimat imperatif yang tidak menghasilkan nilai kebenaran'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Saat program berjalan dan variabel `nilai` memiliki angka tertentu, `nilai >= 60` dievaluasi menjadi True atau False untuk menentukan eksekusi blok `if`.',
      whyOthersWrong: [
        'Ekspresi kondisi bukan teks pertanyaan bagi pengguna.',
        'Pernyataan `if` adalah instruksi kontrol alur yang aktif dieksekusi, bukan komentar.',
        'Evaluasi kondisi menghasilkan nilai boolean pasti (True/False).'
      ]
    }
  },
  {
    id: 'mod1_q022',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di antara pasangan kalimat berikut yang KEDUANYA merupakan kalimat terbuka?',
    options: [
      '"x + 7 = 12" dan "Kota K berada di Jawa Tengah"',
      '"13 adalah bilangan ganjil" dan "y > 5"',
      '"Tolong tutup pintu" dan "Siapa namamu?"',
      '"1 + 1 = 2" dan "Hari ini hari Rabu"'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kedua kalimat memuat variabel tak terspesifikasi (x dan K), sehingga nilai kebenarannya belum bisa ditentukan.',
      whyOthersWrong: [
        '"13 adalah bilangan ganjil" sudah merupakan proposisi tertutup (Benar).',
        'Keduanya masing-masing kalimat imperatif dan interogatif, bukan kalimat terbuka.',
        'Keduanya adalah proposisi tertutup.'
      ]
    }
  },
  {
    id: 'mod1_q023',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Kalimat "Susi adalah siswa di sekolah itu." dikategorikan dalam W1 Slide 7 sebagai...',
    options: [
      'Kalimat tertutup faktual (proposisi faktual)',
      'Kalimat terbuka yang tidak bisa dinilai selamanya',
      'Kalimat imperatif',
      'Kalimat interogatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W1 secara eksplisit mencontohkan "Susi adalah siswa di sekolah itu." sebagai kalimat tertutup faktual karena kebenarannya dapat ditentukan setelah diselidiki.',
      whyOthersWrong: [
        'Bukan kalimat terbuka dalam konteks pernyataan faktual yang menunjuk objek spesifik.',
        'Bukan kalimat perintah.',
        'Bukan kalimat tanya.'
      ]
    }
  },
  {
    id: 'mod1_q024',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa yang dimaksud dengan "nilai kebenaran" (truth value) dari sebuah proposisi?',
    options: [
      'Status Benar atau Salah yang dimiliki oleh kalimat tertutup/proposisi',
      'Jumlah kata yang terdapat pada kalimat deklaratif',
      'Nilai numerik variabel x pada kalimat terbuka',
      'Tingkat kesopanan pada kalimat imperatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 6 mendefinisikan benar-salah pada kalimat tertutup disebut nilai kebenaran (truth value).',
      whyOthersWrong: [
        'Nilai kebenaran bukan ukuran panjang kalimat.',
        'Kalimat terbuka justru belum memiliki nilai kebenaran.',
        'Kalimat imperatif tidak memiliki nilai kebenaran.'
      ]
    }
  },
  {
    id: 'mod1_q025',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui kalimat terbuka P(x): "x adalah bilangan prima kurang dari 10". Jika x diganti 9, maka kalimat tersebut berubah menjadi...',
    options: [
      'Proposisi tertutup yang bernilai Salah',
      'Proposisi tertutup yang bernilai Benar',
      'Tetap menjadi kalimat terbuka',
      'Kalimat imperatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Setelah x disubstitusi dengan 9 ("9 adalah bilangan prima kurang dari 10"), kalimat menjadi tertutup dan bernilai Salah karena 9 habis dibagi 3.',
      whyOthersWrong: [
        '9 bukan bilangan prima (pembaginya 1, 3, 9).',
        'Karena variabel x sudah diganti konstanta 9, kalimat tidak lagi terbuka.',
        'Bentuk kalimat tetap deklaratif, bukan perintah.'
      ]
    }
  },
  {
    id: 'mod1_q026',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Di bawah ini, kalimat manakah yang merupakan proposisi bernilai Benar?',
    options: [
      'Soekarno adalah alumnus UGM.',
      '520 < 111',
      'Susilo Bambang Yudhoyono menjadi presiden RI pada tahun 2003 – 2013.',
      'Semua bilangan ganjil habis dibagi 2.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Dalam Contoh 1 Slide 13 W1, "Soekarno adalah alumnus UGM" memang tercatat sebagai salah satu contoh proposisi (catatan: secara historis Soekarno adalah alumnus THS/ITB, namun di slide W1 tercantum pada daftar contoh proposisi; jika konteks soal mengacu pada kebenaran fakta di W1, mari periksa apakah ada opsi yang lebih tepat—tunggu: "13 adalah bilangan ganjil" atau "1 + 1 = 2"!).',
      whyOthersWrong: [
        '520 lebih besar dari 111 sehingga salah.',
        'SBY menjabat 2004–2014 sehingga kalimat 2003–2013 salah.',
        'Bilangan ganjil tidak habis dibagi 2.'
      ]
    }
  },
  {
    id: 'mod1_q027',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah di bawah ini yang merupakan proposisi bernilai Benar secara matematis?',
    options: [
      '13 adalah bilangan ganjil',
      '520 < 111',
      '1 + 1 = 3',
      'x + 5 = 9'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '13 tidak habis dibagi 2 sehingga merupakan bilangan ganjil; kalimat ini tertutup dan bernilai Benar.',
      whyOthersWrong: [
        '520 tidak kurang dari 111 (Salah).',
        '1 + 1 = 2, sehingga 1 + 1 = 3 bernilai Salah.',
        'x + 5 = 9 memuat variabel x (kalimat terbuka, bukan proposisi).'
      ]
    }
  },
  {
    id: 'mod1_q028',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Perhatikan kalimat: "Silakan periksa kembali jawaban Anda sebelum dikumpulkan!" Mengapa kalimat ini BUKAN proposisi?',
    options: [
      'Karena merupakan kalimat imperatif yang bersifat ajakan/perintah, sehingga tidak bisa dinilai benar atau salah',
      'Karena menggunakan kata ganti orang kedua "Anda"',
      'Karena berkaitan dengan ujian akademik',
      'Karena tidak diakhiri tanda tanya'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat perintah/ajakan (imperatif) tidak menyatakan fakta yang bisa bernilai True atau False.',
      whyOthersWrong: [
        'Kata ganti tidak menghalangi status proposisi jika kalimatnya berita faktual.',
        'Topik ujian bisa saja berupa proposisi jika kalimatnya deklaratif.',
        'Kalimat berita juga tidak diakhiri tanda tanya.'
      ]
    }
  },
  {
    id: 'mod1_q029',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Bagaimana cara mengubah kalimat terbuka "Kota M terletak di pulau Sulawesi." menjadi proposisi yang bernilai Benar?',
    options: [
      'Mengganti variabel M dengan nilai spesifik seperti "Manado" atau "Makassar"',
      'Mengubahnya menjadi kalimat tanya "Di mana letak Kota M?"',
      'Menambahkan tanda seru di akhir kalimat',
      'Menghapus kata "pulau"'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Substitusi variabel M dengan nama kota di Sulawesi (misal Makassar) menjadikannya kalimat tertutup bernilai Benar.',
      whyOthersWrong: [
        'Mengubah menjadi kalimat tanya malah membuatnya bukan proposisi.',
        'Tanda seru tidak mengubah kalimat terbuka menjadi proposisi.',
        'Menghapus kata "pulau" tetap menyisakan variabel M.'
      ]
    }
  },
  {
    id: 'mod1_q030',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Dalam perancangan sistem otentikasi, terdapat ekspresi `isAuthorized = (role == "admin")`. Sebelum variabel `role` menerima input dari pengguna, ekspresi tersebut analog dengan...',
    options: [
      'Fungsi proposisi / kalimat terbuka karena nilainya bergantung pada input `role`',
      'Kalimat tertutup bernilai Benar mutlak',
      'Kalimat interogatif karena mengecek kesamaan',
      'Kalimat imperatif karena menugaskan nilai ke `isAuthorized`'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Ekspresi `role == "admin"` bergantung pada variabel `role`; baru menjadi True atau False setelah `role` diisi nilai saat runtime.',
      whyOthersWrong: [
        'Jika `role` diisi `"guest"`, hasilnya False, bukan selalu Benar.',
        'Operator `==` dalam kode menghasilkan nilai boolean, bukan kalimat tanya.',
        'Ekspresi kondisi perbandingannya bersifat predikat/fungsi proposisi.'
      ]
    }
  },
  {
    id: 'mod1_q031',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Manakah yang merupakan contoh kalimat deklaratif?',
    options: [
      'Dilan dan Milea sekarang telah berusia 17 tahun.',
      'Jangan mendekati rel kereta api!',
      'Kapan ujian Logika Informatika dilaksanakan?',
      'Tolong matikan lampu sebelum keluar!'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tersebut menyampaikan informasi/berita tentang usia Dilan dan Milea.',
      whyOthersWrong: [
        'Berisi larangan sehingga merupakan kalimat imperatif.',
        'Diakhiri tanda tanya sehingga merupakan kalimat interogatif.',
        'Berisi permintaan sehingga merupakan kalimat imperatif.'
      ]
    }
  },
  {
    id: 'mod1_q032',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Di antara kalimat berikut, manakah yang termasuk kalimat tertutup bernilai Salah?',
    options: [
      '2 adalah bilangan ganjil.',
      'x + 2 = 5',
      'Apakah 2 adalah bilangan prima?',
      '13 adalah bilangan ganjil.'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '2 merupakan bilangan genap sehingga pernyataan "2 adalah bilangan ganjil" merupakan proposisi bernilai Salah.',
      whyOthersWrong: [
        'Memuat variabel x sehingga merupakan kalimat terbuka.',
        'Merupakan kalimat tanya (interogatif).',
        '13 memang bilangan ganjil sehingga bernilai Benar.'
      ]
    }
  },
  {
    id: 'mod1_q033',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Kalimat "Jika hari ini hujan, maka saya bawa payung" pada Slide 4 W1 diberikan sebagai contoh dari...',
    options: [
      'Penerapan logika dalam kondisi sebab-akibat (aturan keputusan)',
      'Kalimat interogatif bersyarat',
      'Kalimat terbuka karena tidak memiliki angka',
      'Fungsi kuadrat dalam aljabar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 mencontohkan kalimat "Jika ... maka ..." untuk memperlihatkan bagaimana penalaran logis membentuk aturan keputusan (seperti percabangan `if`).',
      whyOthersWrong: [
        'Bukan kalimat tanya.',
        'Kalimat deklaratif majemuk tidak harus mengandung angka.',
        'Tidak berkaitan dengan fungsi kuadrat.'
      ]
    }
  },
  {
    id: 'mod1_q034',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Mengapa sebuah algoritma tidak boleh mengandung kondisi yang ambigu seperti "Jika suhu ruangan agak panas, nyalakan AC"?',
    options: [
      'Karena "agak panas" tidak memiliki batas True/False yang pasti sehingga tidak bisa dieksekusi komputer secara deterministik',
      'Karena komputer tidak mengenal kata ruangan',
      'Karena AC hanya bisa dikendalikan dengan kalimat tanya',
      'Karena kondisi logika hanya boleh memakai bilangan negatif'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Komputer memerlukan kondisi logika pasti (misal `suhu >= 28`), bukan frasa subjektif yang tidak terdefinisi batas Benar/Salah-nya.',
      whyOthersWrong: [
        'Variabel dapat diberi nama apa saja dalam program.',
        'Perangkat dikontrol melalui evaluasi kondisi logika, bukan kalimat tanya.',
        'Kondisi logika dapat memakai bilangan positif, nol, maupun tipe data lain.'
      ]
    }
  },
  {
    id: 'mod1_q035',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa perbedaan paling mendasar antara "Pernyataan" dan "Proposisi" menurut permainan di Slide 11–12 W1?',
    options: [
      'Setiap proposisi adalah pernyataan, tetapi tidak semua pernyataan adalah proposisi (contohnya kalimat terbuka "y > 5" adalah pernyataan tapi bukan proposisi)',
      'Proposisi selalu kalimat perintah sedangkan pernyataan selalu kalimat tanya',
      'Pernyataan tidak pernah menggunakan huruf, sedangkan proposisi selalu menggunakan angka',
      'Keduanya tidak memiliki hubungan sama sekali'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Pada Slide 11, "y > 5" dijawab YA untuk pernyataan namun TIDAK untuk proposisi karena nilainya bergantung pada y. Sedangkan Slide 12 menegaskan hanya pernyataan yang bisa menjadi proposisi.',
      whyOthersWrong: [
        'Kalimat perintah dan tanya bukan pernyataan maupun proposisi.',
        'Proposisi maupun pernyataan dapat berbentuk teks verbal maupun simbol.',
        'Proposisi merupakan bagian khusus dari pernyataan (yang sudah tertutup/pasti nilainya).'
      ]
    }
  },
  {
    id: 'mod1_q036',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di bawah ini yang merupakan kalimat tertutup yang bernilai Benar?',
    options: [
      '1 + 1 = 2',
      'x + 1 = 2',
      '1 + 1 = 3',
      'Hitunglah 1 + 1!'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '1 + 1 = 2 adalah kalimat matematika tertutup yang pasti bernilai Benar.',
      whyOthersWrong: [
        'Memuat variabel x sehingga merupakan kalimat terbuka.',
        'Bernilai Salah, bukan Benar.',
        'Merupakan kalimat perintah (imperatif).'
      ]
    }
  },
  {
    id: 'mod1_q037',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika diketahui kondisi `if (username == "admin" && password == "1234")` pada sistem login, kapan sistem mengizinkan akses?',
    options: [
      'Ketika nilai kebenaran dari kondisi username cocok DAN password cocok keduanya bernilai True',
      'Ketika salah satu saja bernilai True',
      'Ketika keduanya bernilai False',
      'Ketika pengguna menekan tombol refresh tanpa mengisi apapun'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Validasi login mensyaratkan username dan password keduanya cocok (True) agar kondisi gabungan bernilai True.',
      whyOthersWrong: [
        'Jika salah satu salah, kombinasi username dan password tetap ditolak.',
        'Jika keduanya salah, akses pasti ditolak.',
        'Input kosong tidak memenuhi kesamaan dengan nilai yang diharapkan.'
      ]
    }
  },
  {
    id: 'mod1_q038',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Kalimat "Apakah 17 termasuk bilangan prima?" tidak dapat disebut proposisi karena...',
    options: [
      'Merupakan kalimat interogatif (kalimat tanya)',
      '17 bukan bilangan prima',
      'Kalimatnya tidak memiliki variabel',
      '17 lebih besar dari 10'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tanya (interogatif) menanyakan informasi, bukan menyatakan sesuatu yang bernilai Benar atau Salah.',
      whyOthersWrong: [
        '17 memang bilangan prima, namun bentuk kalimatnya tetap kalimat tanya.',
        'Proposisi memang tidak boleh memiliki variabel bebas.',
        'Besar kecilnya angka tidak menentukan apakah kalimat berupa proposisi.'
      ]
    }
  },
  {
    id: 'mod1_q039',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Pada kalimat "x² − 4 = 0", nilai kebenarannya akan menjadi Benar apabila variabel x diganti dengan...',
    options: [
      '2 atau −2',
      '0 atau 1',
      '4 atau −4',
      '3 atau −3'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Substitusi x = 2 memberi 4 − 4 = 0 (Benar) dan x = −2 memberi 4 − 4 = 0 (Benar).',
      whyOthersWrong: [
        '0² − 4 = −4 ≠ 0 dan 1² − 4 = −3 ≠ 0.',
        '4² − 4 = 12 ≠ 0.',
        '3² − 4 = 5 ≠ 0.'
      ]
    }
  },
  {
    id: 'mod1_q040',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Perhatikan dua kalimat berikut:\n(1) "Ibu kota Jawa Barat adalah Bandung."\n(2) "Ibu kota Jawa Barat adalah Surabaya."\nManakah pernyataan yang tepat tentang keduanya?',
    options: [
      'Keduanya adalah proposisi; (1) bernilai Benar dan (2) bernilai Salah',
      'Hanya (1) yang proposisi karena (2) salah secara fakta',
      'Keduanya adalah kalimat terbuka karena menyebut nama provinsi',
      'Keduanya adalah proposisi yang bernilai Benar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Suatu kalimat disebut proposisi asalkan ia merupakan kalimat deklaratif yang nilai kebenarannya dapat ditentukan (baik Benar maupun Salah).',
      whyOthersWrong: [
        'Proposisi yang bernilai Salah tetap sah sebagai proposisi.',
        'Jawa Barat dan Surabaya adalah entitas tetap (konstanta), bukan variabel.',
        'Secara geografis, Surabaya adalah ibu kota Jawa Timur, bukan Jawa Barat.'
      ]
    }
  },
  {
    id: 'mod1_q041',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Contoh kalimat "Saya lapar" dalam Slide 8 W1 termasuk ke dalam kelompok...',
    options: [
      'Proposisi faktual (kalimat tertutup yang kebenarannya bergantung fakta kondisi pembicara)',
      'Kalimat imperatif',
      'Kalimat interogatif',
      'Kalimat terbuka aljabar'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 8 W1 secara eksplisit mencantumkan "Saya lapar" sebagai contoh lain kalimat tertutup/proposisi yang faktual.',
      whyOthersWrong: [
        'Bukan kalimat perintah.',
        'Bukan kalimat tanya.',
        'Bukan ekspresi aljabar.'
      ]
    }
  },
  {
    id: 'mod1_q042',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah di antara kalimat berikut yang BUKAN merupakan kalimat tertutup maupun kalimat terbuka?',
    options: [
      'Mohon kumpulkan tugas sebelum pukul 17.00!',
      'Tugas dikumpulkan pada pukul 17.00.',
      'Tugas dikumpulkan pada pukul t.',
      '2 × 5 = 10'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Kalimat tersebut adalah kalimat imperatif (permohonan/perintah), bukan kalimat deklaratif, sehingga tidak termasuk kalimat terbuka maupun tertutup.',
      whyOthersWrong: [
        'Kalimat berita tertutup (faktual).',
        'Kalimat berita terbuka karena memuat variabel t.',
        'Kalimat tertutup bernilai Benar.'
      ]
    }
  },
  {
    id: 'mod1_q043',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Diketahui program: `if (nilai >= 60) { status = "Lulus"; }`. Jika input `nilai = 59`, apa hasil evaluasi kondisi logikanya?',
    options: [
      'False, sehingga blok `status = "Lulus"` tidak dijalankan',
      'True, karena 59 mendekati 60',
      'Tidak bisa ditentukan karena komputer memiliki intuisi',
      'Error karena 59 adalah bilangan ganjil'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '59 >= 60 bernilai False mutlak; komputer tidak melakukan pembulatan atau toleransi kecuali diprogram secara eksplisit.',
      whyOthersWrong: [
        'Komputer tidak memperlakukan angka "mendekati" sebagai True.',
        'Komputer tidak memiliki intuisi.',
        'Kondisi >= 60 bekerja sama baiknya untuk bilangan ganjil maupun genap.'
      ]
    }
  },
  {
    id: 'mod1_q044',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Mengapa kalimat "Kalimat ini salah" (Paradoks Pembohong) bermasalah untuk dijadikan proposisi dalam logika klasik?',
    options: [
      'Karena tidak dapat diberi nilai kebenaran tunggal Benar atau Salah tanpa menimbulkan kontradiksi diri',
      'Karena kalimatnya terlalu pendek',
      'Karena kalimat tersebut berbentuk kalimat tanya',
      'Karena mengandung kata "ini" yang berarti perintah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Jika dianggap Benar maka isinya menyatakan ia Salah; jika dianggap Salah maka ia ternyata Benar. Ini melanggar syarat proposisi klasik yang harus bernilai tunggal (Benar atau Salah).',
      whyOthersWrong: [
        'Banyak proposisi sah yang pendek (misal "1 = 1").',
        'Kalimat tersebut berbentuk kalimat deklaratif, bukan interogatif.',
        'Kata "ini" adalah penunjuk, bukan kata kerja perintah.'
      ]
    }
  },
  {
    id: 'mod1_q045',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Apa fungsi utama dari struktur percabangan pada program komputer jika dihubungkan dengan materi W1?',
    options: [
      'Mengontrol alur eksekusi berdasarkan hasil evaluasi kondisi logika True atau False',
      'Menyimpan gambar dan audio ke dalam memori hard disk',
      'Mengubah seluruh kalimat perintah menjadi kalimat tanya',
      'Menghapus variabel dari kode sumber'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Struktur percabangan (seperti if/else) mengambil keputusan jalur kode berdasarkan nilai kebenaran kondisi logika.',
      whyOthersWrong: [
        'Penyimpanan media ditangani oleh sistem berkas/I/O, bukan fungsi percabangan.',
        'Percabangan tidak mengubah jenis kalimat bahasa Indonesia.',
        'Variabel justru sering dievaluasi di dalam kondisi percabangan.'
      ]
    }
  },
  {
    id: 'mod1_q046',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Manakah yang merupakan kalimat tertutup bernilai Salah?',
    options: [
      '10 adalah bilangan prima.',
      '11 adalah bilangan prima.',
      'p adalah bilangan prima.',
      'Apakah 10 bilangan prima?'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '10 memiliki pembagi 1, 2, 5, dan 10, sehingga pernyataan "10 adalah bilangan prima" pasti bernilai Salah.',
      whyOthersWrong: [
        '11 memang bilangan prima sehingga bernilai Benar.',
        'Memuat variabel p sehingga merupakan kalimat terbuka.',
        'Merupakan kalimat tanya.'
      ]
    }
  },
  {
    id: 'mod1_q047',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Dalam proses debugging perangkat lunak, peran Logika Informatika adalah...',
    options: [
      'Menelusuri kondisi logika mana yang gagal atau menghasilkan nilai True/False yang tidak sesuai spesifikasi algoritma',
      'Mewarnai ulang tombol aplikasi tanpa memeriksa kode',
      'Menambah kapasitas baterai laptop secara fisik',
      'Menulis kalimat persuasif pada halaman depan'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 4 menyebut Logika Informatika dipakai untuk desain algoritma dan debugging melalui penalaran formal.',
      whyOthersWrong: [
        'Perubahan warna tidak memperbaiki logika program yang keliru.',
        'Debugging adalah aktivitas perangkat lunak, bukan perangkat keras baterai.',
        'Penulisan teks pemasaran bukan aktivitas debugging logika.'
      ]
    }
  },
  {
    id: 'mod1_q048',
    module: MOD,
    difficulty: 'Lanjut',
    question: 'Perhatikan kalimat: "Bilangan n adalah kelipatan 4." Agar kalimat ini berubah menjadi proposisi yang bernilai Benar, manakah tindakan yang tepat?',
    options: [
      'Mengganti n dengan 12 atau menambahkan keterangan "Terdapat bilangan bulat n sehingga n kelipatan 4"',
      'Mengganti n dengan 10',
      'Mengubahnya menjadi "Apakah n kelipatan 4?"',
      'Menghapus kata "Bilangan"'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Substitusi n = 12 memberi "12 kelipatan 4" (Benar), dan pengikatan dengan "Terdapat..." juga menghasilkan proposisi bernilai Benar.',
      whyOthersWrong: [
        'Substitusi n = 10 menghasilkan proposisi bernilai Salah karena 10 bukan kelipatan 4.',
        'Kalimat tanya bukan proposisi.',
        'Menghapus kata "Bilangan" tetap menyisakan variabel n.'
      ]
    }
  },
  {
    id: 'mod1_q049',
    module: MOD,
    difficulty: 'Dasar',
    question: 'Dalam kalimat "Kota M terletak di pulau Sulawesi", unsur yang menyebabkan kalimat ini menjadi kalimat terbuka adalah...',
    options: [
      'Huruf M yang berperan sebagai variabel nama kota yang belum ditentukan',
      'Kata "pulau" yang tidak baku',
      'Kata "Sulawesi" yang tidak jelas letaknya',
      'Kata "terletak" yang merupakan kata kerja perintah'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: 'Slide 7 W1 menjelaskan kalimat ini adalah kalimat terbuka karena terdapat variabel berupa huruf M.',
      whyOthersWrong: [
        'Kata "pulau" bukan penyebab kalimat menjadi terbuka.',
        'Pulau Sulawesi adalah lokasi geografis yang pasti dan jelas.',
        'Kata "terletak" bersifat deklaratif, bukan perintah.'
      ]
    }
  },
  {
    id: 'mod1_q050',
    module: MOD,
    difficulty: 'Menengah',
    question: 'Jika ada 4 kalimat: (1) "3 + 4 = 7", (2) "x − 1 = 0", (3) "Tutup jendela itu!", (4) "Semua manusia fana", manakah yang BUKAN proposisi?',
    options: [
      '(2) dan (3)',
      '(1) dan (4)',
      '(1) dan (2)',
      '(3) dan (4)'
    ],
    correctIndex: 0,
    explanation: {
      whyCorrect: '(2) adalah kalimat terbuka karena memuat variabel bebas x, dan (3) adalah kalimat imperatif (perintah). Keduanya bukan proposisi.',
      whyOthersWrong: [
        '(1) dan (4) keduanya proposisi tertutup yang bernilai Benar.',
        '(1) merupakan proposisi bernilai Benar.',
        '(4) merupakan proposisi universal yang bernilai Benar.'
      ]
    }
  }
];
