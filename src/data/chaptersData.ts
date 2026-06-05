export interface Slide {
  title: string;
  content: string;
  japaneseText?: string;
  romajiText?: string;
}

export interface Chapter {
  id: number;
  title: string;
  badge: string;
  description: string;
  slides: Slide[];
}

export const chaptersData: Chapter[] = [
  {
    id: 1,
    title: 'Dasar Aksara Kana',
    badge: 'Bab 1',
    description: 'Pelajari dasar-dasar aksara Hiragana & Katakana beserta penggunaannya.',
    slides: [
      {
        title: 'Mengenal Aksara Jepang',
        content: 'Bahasa Jepang menggunakan 3 jenis aksara utama dalam kehidupan sehari-hari: Hiragana (ひらがな), Katakana (カタカナ), dan Kanji (漢字). Sebagai pemula, langkah awal mutlak adalah menguasai Hiragana dan Katakana!'
      },
      {
        title: 'Hiragana (ひらがな)',
        content: 'Hiragana terdiri dari 46 karakter dasar. Digunakan untuk menulis kata asli Jepang yang tidak memiliki kanji, atau untuk partikel tata bahasa.',
        japaneseText: 'ひらがな: あいうえお (a-i-u-e-o)',
        romajiText: 'Contoh: ありがとう (arigatou - terima kasih)'
      },
      {
        title: 'Katakana (カタカナ)',
        content: 'Katakana juga terdiri dari 46 karakter dasar dengan bunyi yang sama dengan Hiragana. Aksara ini khusus digunakan untuk kata serapan asing (loan words), nama orang asing, dan onomatope.',
        japaneseText: 'カタカナ: アイウエオ (a-i-u-e-o)',
        romajiText: 'Contoh: ラーメン (raamen - ramen), テレビ (terebi - TV)'
      },
      {
        title: 'Rangkuman Bab 1',
        content: 'Luar biasa! Kamu telah mempelajari konsep dasar aksara Jepang. Langkah terbaik selanjutnya adalah melatih hafalanmu lewat mini-game Kana Neon Runner!'
      }
    ]
  },
  {
    id: 2,
    title: 'Salam & Perkenalan',
    badge: 'Bab 2',
    description: 'Pelajari Aisatsu (sapaan) dasar sehari-hari dan bagaimana memperkenalkan diri (Jikoshoukai).',
    slides: [
      {
        title: 'Aisatsu (Sapaan Harian)',
        content: 'Sopan santun adalah hal krusial di Jepang. Menyapa orang lain dengan Aisatsu yang tepat akan membangun hubungan yang baik secara instan.',
        japaneseText: 'こんにちは (Konnichiwa) / おはようございます (Ohayou gozaimasu)',
        romajiText: 'Artinya: Halo / Selamat Pagi (Sopan)'
      },
      {
        title: 'Jikoshoukai (Perkenalan Diri)',
        content: 'Saat pertama kali bertemu, kita mengucapkan "Hajimemashite" (Senang bertemu denganmu), diikuti nama diri, lalu diakhiri "Yoroshiku onegaishimasu" (Mohon bantuannya).',
        japaneseText: '「はじめまして、私はケンです。よろしくお願いします！」',
        romajiText: 'Hajimemashite, watashi wa Ken desu. Yoroshiku onegaishimasu!'
      },
      {
        title: 'Rangkuman Bab 2',
        content: 'Hebat! Sekarang kamu siap menyapa dan mengenalkan dirimu pada orang Jepang asli secara percaya diri.'
      }
    ]
  },
  {
    id: 3,
    title: 'Angka, Hari & Waktu',
    badge: 'Bab 3',
    description: 'Cara membaca angka dasar, nama hari, serta menyatakan jam dan menit dalam Bahasa Jepang.',
    slides: [
      {
        title: 'Angka Dasar N5',
        content: 'Angka sangat penting untuk belanja dan menanyakan waktu. Berikut 10 angka pertama:',
        japaneseText: '一 (ichi), 二 (ni), 三 (san), 四 (shi/yon), 五 (go), 六 (roku), 七 (shichi/nana), 八 (hachi), 九 (kyuu), 十 (juu)',
        romajiText: 'Contoh: 15 adalah 十五 (juu-go)'
      },
      {
        title: 'Menyatakan Jam (~ji)',
        content: 'Untuk menyatakan jam, cukup tambahkan akhiran "時" (~ji) setelah angka. Catatan khusus: jam 4 dibaca "yoji", jam 7 dibaca "shichiji", dan jam 9 dibaca "kuji".',
        japaneseText: '今、なんじですか。 (Ima, nanji desu ka?)',
        romajiText: 'Jawaban: 三時です。 (Sanji desu - Sekarang jam tiga.)'
      },
      {
        title: 'Rangkuman Bab 3',
        content: 'Kini Anda sudah bisa membaca harga barang, jam kereta, dan menyatakan tanggal atau waktu janji temu!'
      }
    ]
  },
  {
    id: 4,
    title: 'Partikel Hubung N5',
    badge: 'Bab 4',
    description: 'Pelajari pondasi utama tata bahasa Jepang: cara kerja partikel kalimat.',
    slides: [
      {
        title: 'Apa itu Partikel Kalimat?',
        content: 'Partikel adalah huruf kana pendek yang diletakkan setelah kata benda untuk menunjukkan hubungannya dengan kata kerja dalam kalimat tersebut.'
      },
      {
        title: 'Partikel は (wa) & を (o)',
        content: '* は (wa) menandai topik pembicaraan utama.\n* を (o) menandai objek langsung dari tindakan kata kerja.',
        japaneseText: '私は寿司を食べます。 (Watashi wa sushi o tabemasu)',
        romajiText: 'Arti: Saya (Topik) makan sushi (Objek).'
      },
      {
        title: 'Partikel で (de) & に (ni)',
        content: '* で (de) menandai lokasi tempat aktivitas terjadi atau alat yang dipakai.\n* に (ni) menandai waktu spesifik atau arah tujuan.',
        japaneseText: '駅で切符を買いました。 (Eki de kippu o kaimashita)',
        romajiText: 'Arti: Membeli tiket (Aktivitas) di stasiun (Tempat).'
      },
      {
        title: 'Rangkuman Bab 4',
        content: 'Selamat! Partikel tata bahasa adalah kunci merangkai kalimat. Anda bisa memperkuat teori ini di mini-game Particle Connector!'
      }
    ]
  },
  {
    id: 5,
    title: 'Kata Tunjuk Benda (Ko-So-A-Do)',
    badge: 'Bab 5',
    description: 'Kuasai kata tunjuk penunjuk barang atau lokasi: Kore, Sore, Are, dan Dore.',
    slides: [
      {
        title: 'Konsep Ko-So-A-Do',
        content: 'Sistem penunjuk dalam Bahasa Jepang dibagi berdasarkan kedekatan barang dengan pembicara dan lawan bicara:\n* Ko- (Kore): Dekat pembicara.\n* So- (Sore): Dekat lawan bicara.\n* A- (Are): Jauh dari keduanya.\n* Do- (Dore): Kata tanya (yang mana).'
      },
      {
        title: 'Menggunakan Kore, Sore, Are',
        content: 'Kata-kata ini berdiri sendiri sebagai kata ganti benda langsung.',
        japaneseText: 'これは本です。それは何ですか。 (Kore wa hon desu. Sore wa nan desu ka?)',
        romajiText: 'Arti: Ini adalah buku. Itu (dekat kamu) apa?'
      },
      {
        title: 'Menggunakan Kono, Sono, Ano',
        content: 'Kono/Sono/Ano diletakkan sebelum kata benda untuk merujuk benda yang spesifik ("buku ini", "mobil itu").',
        japaneseText: 'この傘は私のです。 (Kono kasa wa watashi no desu)',
        romajiText: 'Arti: Payung ini adalah milik saya.'
      },
      {
        title: 'Rangkuman Bab 5',
        content: 'Bagus! Menunjuk benda dengan benar akan mempermudah komunikasi saat membeli barang atau memesan di kedai!'
      }
    ]
  },
  {
    id: 6,
    title: 'Kata Kerja & Waktu (Conjugation)',
    badge: 'Bab 6',
    description: 'Pelajari kata kerja dasar N5 serta konjugasi bentuk waktu masa kini (present) dan lampau (past).',
    slides: [
      {
        title: 'Golongan Kata Kerja',
        content: 'Kata kerja Jepang berakhiran bentuk sopan "~masu". Bentuk ini diubah untuk menunjukkan waktu lampau (past) atau negatif.'
      },
      {
        title: 'Bentuk Waktu Masa Kini & Depan',
        content: '* ~masu (Positif Present/Future)\n* ~masen (Negatif Present/Future)',
        japaneseText: '毎日、日本語を勉強します。 (Mainichi, nihongo o benkyou shimasu)',
        romajiText: 'Arti: Setiap hari, saya belajar Bahasa Jepang.'
      },
      {
        title: 'Bentuk Waktu Lampau (Past)',
        content: '* ~mashita (Positif Lampau)\n* ~masendeshita (Negatif Lampau)',
        japaneseText: '昨日、テレビを見ませんでした。 (Kinou, terebi o mimasendeshita)',
        romajiText: 'Arti: Kemarin, saya tidak menonton TV.'
      },
      {
        title: 'Rangkuman Bab 6',
        content: 'Luar biasa! Sekarang Anda dapat menceritakan rutinitas harian Anda maupun kejadian yang telah lewat.'
      }
    ]
  },
  {
    id: 7,
    title: 'Keberadaan Benda (Arimasu & Imasu)',
    badge: 'Bab 7',
    description: 'Nyatakan keberadaan benda mati dan makhluk hidup menggunakan struktur posisi penunjuk.',
    slides: [
      {
        title: 'Arimasu vs Imasu',
        content: '* あります (arimasu): Untuk benda mati, tumbuhan, dan objek abstrak.\n* います (imasu): Untuk manusia dan hewan (makhluk hidup).'
      },
      {
        title: 'Menyatakan Posisi Letak',
        content: 'Gunakan struktur: [Tempat] に [Benda] が あります/います.',
        japaneseText: '机の上に本があります。 (Tsukue no ue ni hon ga arimasu)',
        romajiText: 'Arti: Di atas meja ada buku.'
      },
      {
        title: 'Keberadaan Orang / Hewan',
        content: 'Gunakan kata kerja います (imasu) setelah nama orang atau hewan.',
        japaneseText: '庭に猫がいます。 (Niwa ni neko ga imasu)',
        romajiText: 'Arti: Di halaman ada kucing.'
      },
      {
        title: 'Rangkuman Bab 7',
        content: 'Hebat! Anda sekarang bisa menjelaskan posisi barang atau mencari seseorang di lokasi tertentu.'
      }
    ]
  },
  {
    id: 8,
    title: 'Kata Sifat (Adjective i & na)',
    badge: 'Bab 8',
    description: 'Gunakan kata sifat jenis -i dan -na untuk mendeskripsikan benda atau tempat.',
    slides: [
      {
        title: 'Dua Jenis Kata Sifat',
        content: '* Kata Sifat-i: Berakhiran huruf "i" (contoh: oishii, samui, takai).\n* Kata Sifat-na: Berakhiran selain "i" atau butuh tambahan "na" sebelum kata benda (contoh: kirei, shizuka, benri).'
      },
      {
        title: 'Menempelkan pada Kata Benda',
        content: '* Sifat-i langsung ditempelkan: [Oishii] ringo.\n* Sifat-na butuh tambahan "na": [Kirei] na hana.'
      },
      {
        title: 'Konjugasi Negatif Kata Sifat',
        content: '* Sifat-i: Ubah akhiran "i" menjadi "kunai" (Oishii -> Oishikunai).\n* Sifat-na: Tambahkan "ja arimasen" (Kirei -> Kirei ja arimasen).'
      },
      {
        title: 'Rangkuman Bab 8',
        content: 'Sekarang Anda bisa memberikan penilaian! "Makanan ini lezat" atau "Kota ini sangat ramai dan indah".'
      }
    ]
  },
  {
    id: 9,
    title: 'Kata Tanya Penting (5W + 1H)',
    badge: 'Bab 9',
    description: 'Kuasai berbagai kata tanya esensial untuk wawancara, percakapan dasar, dan belanja.',
    slides: [
      {
        title: 'Daftar Kata Tanya N5',
        content: '* 何 (nani/nan) = Apa\n* だれ (dare) = Siapa\n* どこ (doko) = Di mana\n* いつ (itsu) = Kapan\n* どうして (doushite) = Mengapa'
      },
      {
        title: 'Menanyakan Harga (Ikura)',
        content: 'Gunakan いくら (ikura) untuk menanyakan harga saat berbelanja.',
        japaneseText: 'これはいくらですか。 (Kore wa ikura desu ka?)',
        romajiText: 'Arti: Ini harganya berapa?'
      },
      {
        title: 'Menanyakan Pilihan (Dore)',
        content: 'Gunakan どれ (dore) untuk menanyakan benda pilihan yang mana dari beberapa opsi.',
        japaneseText: 'あなたのペンはどれですか。 (Anata no pen wa dore desu ka?)',
        romajiText: 'Arti: Pen milikmu yang mana?'
      },
      {
        title: 'Rangkuman Bab 9',
        content: 'Kunci dari rasa ingin tahu adalah kata tanya. Mulailah menguji pemahaman bertanyamu pada NPC di Neo-Tokyo!'
      }
    ]
  },
  {
    id: 10,
    title: 'Perjalanan & Transportasi',
    badge: 'Bab 10',
    description: 'Jelaskan tujuan bepergian dan moda transportasi yang digunakan.',
    slides: [
      {
        title: 'Pergi, Datang, Kembali',
        content: '* 行きます (ikimasu) = Pergi\n* 来ます (kimasu) = Datang\n* 帰ります (kaerimasu) = Pulang/Kembali'
      },
      {
        title: 'Moda Transportasi (Partikel で)',
        content: 'Gunakan partikel で (de) setelah nama moda transportasi untuk menunjukkan alat transit.',
        japaneseText: '電車で東京へ行きます。 (Densha de Toukyou e ikimasu)',
        romajiText: 'Arti: Pergi ke Tokyo menggunakan kereta listrik.'
      },
      {
        title: 'Berpergian Bersama Seseorang',
        content: 'Gunakan partikel と (to) untuk menyatakan teman berpergian.',
        japaneseText: '友達と日本へ来ました。 (Tomodachi to Nihon e kimashita)',
        romajiText: 'Arti: Datang ke Jepang bersama teman.'
      },
      {
        title: 'Rangkuman Bab 10',
        content: 'Keren! Anda kini siap untuk memesan tiket shinkansen dan menjelajahi wilayah baru di Jepang!'
      }
    ]
  },
  {
    id: 11,
    title: 'Pemberian & Penerimaan (Gifts)',
    badge: 'Bab 11',
    description: 'Nyatakan pemberian barang menggunakan kata kerja Ageru, Morau, dan Kureru.',
    slides: [
      {
        title: 'Ageru & Morau',
        content: '* あげます (agemasu): Memberi (dari saya ke orang lain).\n* もらいます (moraimasu): Menerima (dari orang lain ke saya).'
      },
      {
        title: 'Kata Kerja Khusus: Kureru',
        content: '* くれます (kuremasu): Memberi (dari orang lain langsung kepada saya atau keluarga dekat saya). Memiliki konotasi rasa terima kasih.'
      },
      {
        title: 'Contoh Kalimat Pemberian',
        content: 'Gunakan partikel に (ni) untuk menandai orang yang menerima atau memberikan barang.',
        japaneseText: '花子は私にプレゼントをくれました。 (Hanako wa watashi ni purezento o kuremashita)',
        romajiText: 'Arti: Hanako telah memberikan kado kepada saya.'
      },
      {
        title: 'Rangkuman Bab 11',
        content: 'Mantap! Memahami rasa saling memberi (Omiyage) adalah bagian penting dari budaya sopan santun Jepang.'
      }
    ]
  },
  {
    id: 12,
    title: 'Bentuk Kata Kerja ~Te (Bentuk Sambung)',
    badge: 'Bab 12',
    description: 'Langkah awal tata bahasa tingkat menengah: ubah kata kerja ke Bentuk ~Te (Te-Form).',
    slides: [
      {
        title: 'Fungsi Bentuk ~Te',
        content: 'Bentuk ~Te digunakan untuk menyambung kalimat, memohon bantuan, meminta izin, atau menunjukkan aksi yang sedang berlangsung.'
      },
      {
        title: 'Aturan Golongan 1 (U, Tsu, Ru)',
        content: 'Kata kerja berakhiran U, Tsu, Ru diubah menjadi "-tte" (contoh: Kau -> Katte, Matsu -> Matte, Kaeru -> Kaette).'
      },
      {
        title: 'Aturan Golongan 1 (Mu, Bu, Nu)',
        content: 'Ubah akhiran Mu, Bu, Nu menjadi "-nde" (contoh: Nomu -> Nonde, Asobu -> Asonde, Shinu -> Shinde).'
      },
      {
        title: 'Meminta Tolong (~Te Kudasai)',
        content: 'Gunakan [Te-Form] + ください (kudasai) untuk meminta tolong secara sopan.',
        japaneseText: 'ここに名前を書いてください。 (Koko ni namae o kaite kudasai)',
        romajiText: 'Arti: Tolong tuliskan nama Anda di sini.'
      },
      {
        title: 'Rangkuman Bab 12',
        content: 'Selamat! Menguasai perubahan bentuk ~Te adalah salah satu pencapaian terbesar bagi pembelajar pemula!'
      }
    ]
  },
  {
    id: 13,
    title: 'Keinginan & Ajakan',
    badge: 'Bab 13',
    description: 'Ekspresikan keinginan pribadi Anda serta ajaklah teman untuk melakukan aktivitas bersama.',
    slides: [
      {
        title: 'Keinginan Melakukan Sesuatu (~Tai)',
        content: 'Ubah akhiran "~masu" kata kerja menjadi "~tai desu" untuk menyatakan "Ingin melakukan [Aktivitas]".',
        japaneseText: '日本に行きたいです。 (Nihon ni ikitai desu)',
        romajiText: 'Arti: Saya ingin pergi ke Jepang.'
      },
      {
        title: 'Mengajak Secara Halus (~Masen ka)',
        content: 'Gunakan kata kerja negatif bentuk tanya "~masen ka" untuk menawarkan ajakan sopan ("Maukah kamu...").',
        japaneseText: '一緒にコーヒーを飲みませんか。 (Issho ni koohii o nomimasen ka?)',
        romajiText: 'Arti: Maukah kamu minum kopi bersama-sama?'
      },
      {
        title: 'Mengajak Langsung (~Mashou)',
        content: 'Gunakan bentuk "~mashou" untuk menyatakan "Ayo lakukan [Aktivitas]".',
        japaneseText: 'デパートへ行きましょう。 (Depaatoへikimashou)',
        romajiText: 'Arti: Ayo kita pergi ke department store!'
      },
      {
        title: 'Rangkuman Bab 13',
        content: 'Hebat! Anda sekarang bisa merencanakan janji kencan atau bepergian seru bersama teman-teman Jepang Anda.'
      }
    ]
  },
  {
    id: 14,
    title: 'Sedang Berlangsung (~Te Imasu)',
    badge: 'Bab 14',
    description: 'Nyatakan aktivitas yang sedang terjadi saat ini atau kondisi status menetap.',
    slides: [
      {
        title: 'Pola ~Te Imasu',
        content: 'Gunakan [Te-Form] + います (imasu) untuk menyatakan aksi yang sedang berjalan (seperti verb-ING dalam Bahasa Inggris).'
      },
      {
        title: 'Contoh Aktivitas Sedang Terjadi',
        content: 'Menunjukkan aktivitas aktif saat ini.',
        japaneseText: 'ケンさんは今、手紙を書いています。 (Ken-san wa ima, tegami o kaite imasu)',
        romajiText: 'Arti: Ken saat ini sedang menulis surat.'
      },
      {
        title: 'Menyatakan Status Tinggal / Kerja',
        content: 'Menunjukkan status menetap (bukan aksi sementara).',
        japaneseText: '私は東京に住んでいます。 (Watashi wa Toukyou ni sunde imasu)',
        romajiText: 'Arti: Saya tinggal di Tokyo.'
      },
      {
        title: 'Rangkuman Bab 14',
        content: 'Bagus sekali! Pola ini akan sering Anda gunakan untuk menjelaskan apa yang sedang Anda lakukan di pesan obrolan.'
      }
    ]
  },
  {
    id: 15,
    title: 'Izin & Larangan',
    badge: 'Bab 15',
    description: 'Mintalah izin melakukan sesuatu, serta ketahui rambu larangan keras di Jepang.',
    slides: [
      {
        title: 'Meminta Izin (~Te mo ii)',
        content: 'Gunakan [Te-Form] + もいいです (mo ii desu) untuk menyatakan boleh dilakukan, atau tambahkan "ka" untuk bertanya.',
        japaneseText: '写真を撮ってもいいですか。 (Shashin o totte mo ii desu ka?)',
        romajiText: 'Arti: Bolehkah saya mengambil foto?'
      },
      {
        title: 'Melarang Keras (~Te wa ikemasen)',
        content: 'Gunakan [Te-Form] + はいけません (wa ikemasen) untuk melarang tindakan secara tegas.',
        japaneseText: 'ここでタバコを吸ってはいけません。 (Koko de tabako o sutte wa ikemasen)',
        romajiText: 'Arti: Dilarang merokok di sini.'
      },
      {
        title: 'Rangkuman Bab 15',
        content: 'Sangat penting! Rambu larangan di tempat suci kuil Buddha atau stasiun kereta wajib dipatuhi demi ketertiban sosial.'
      }
    ]
  },
  {
    id: 16,
    title: 'Bentuk Kamus (Dictionary Form)',
    badge: 'Bab 16',
    description: 'Pelajari kata kerja dasar bentuk kamus (casual/informal) dan menyatakan kemampuan.',
    slides: [
      {
        title: 'Mengenal Jisho-Kei (Bentuk Kamus)',
        content: 'Bentuk Kamus adalah bentuk dasar kata kerja sebelum diubah ke bentuk sopan (~masu). Bentuk ini digunakan dalam percakapan kasual bersama teman akrab.'
      },
      {
        title: 'Cara Mengubah Golongan 1',
        content: 'Ubah vokal bunyi akhiran "~i" di depan "~masu" menjadi baris vokal "~u" (contoh: Kikimasu -> Kiku, Nomimasu -> Nomu, Ikimasu -> Iku).'
      },
      {
        title: 'Menyatakan Kemampuan (Dekirasu)',
        content: 'Gunakan pola: [Bentuk Kamus] + ことが できます (koto ga dekimasu) untuk menyatakan kebisaan/kemampuan.',
        japaneseText: '私は日本語を話すことができます。 (Watashi wa nihongo o hanasu koto ga dekimasu)',
        romajiText: 'Arti: Saya bisa berbicara Bahasa Jepang.'
      },
      {
        title: 'Rangkuman Bab 16',
        content: 'Menguasai bentuk kamus akan membuka jalan Anda untuk memahami tontonan anime atau drama Jepang secara orisinal!'
      }
    ]
  },
  {
    id: 17,
    title: 'Bentuk Negatif Kasual (~Nai Form)',
    badge: 'Bab 17',
    description: 'Gunakan kata kerja bentuk ~Nai untuk ungkapan santai atau perintah larangan halus.',
    slides: [
      {
        title: 'Pola Kata Kerja ~Nai',
        content: 'Bentuk ~Nai adalah lawan dari bentuk kamus (bermakna "tidak" secara kasual).'
      },
      {
        title: 'Cara Mengubah Golongan 1',
        content: 'Ubah vokal akhiran bunyi "~i" menjadi vokal "~a", lalu tambahkan "~nai" (contoh: Kakimasu -> Kakanai, Nomimasu -> Nomanai). Catatan: Imasu -> Awanai.'
      },
      {
        title: 'Larangan Halus (~Nai de kudasai)',
        content: 'Gunakan [Nai-Form] + でください (de kudasai) untuk memohon agar jangan melakukan sesuatu.',
        japaneseText: '心配しないでください。 (Shinpai shinai de kudasai)',
        romajiText: 'Arti: Tolong jangan khawatir.'
      },
      {
        title: 'Rangkuman Bab 17',
        content: 'Luar biasa! Sekarang Anda sudah bisa meminta seseorang untuk tidak merusak sirkuit panel di Particle Connector!'
      }
    ]
  },
  {
    id: 18,
    title: 'Bentuk Lampau Kasual (~Ta Form)',
    badge: 'Bab 18',
    description: 'Nyatakan pengalaman masa lalu Anda menggunakan kata kerja bentuk ~Ta.',
    slides: [
      {
        title: 'Pola Kata Kerja ~Ta',
        content: 'Bentuk ~Ta adalah bentuk lampau kasual. Cara pembentukannya persis sama dengan Bentuk ~Te, tinggal mengganti akhiran "te" dengan "ta" (atau "de" dengan "da").'
      },
      {
        title: 'Menyatakan Pengalaman (~Ta koto ga aru)',
        content: 'Gunakan pola: [Ta-Form] + ことが あります (koto ga arimasu) untuk menceritakan pengalaman hidup yang pernah Anda lakukan.',
        japaneseText: '富士山に登ったことがあります。 (Fujisan ni nobotta koto ga arimasu)',
        romajiText: 'Arti: Saya pernah mendaki Gunung Fuji.'
      },
      {
        title: 'Rangkuman Bab 18',
        content: 'Bagus! Anda sekarang bisa bertukar cerita seru mengenai tempat-tempat bersejarah yang pernah Anda kunjungi di Jepang.'
      }
    ]
  },
  {
    id: 19,
    title: 'Menyatakan Alasan (Kara & Node)',
    badge: 'Bab 19',
    description: 'Hubungkan kalimat sebab-akibat untuk memberikan argumen dan alasan yang logis.',
    slides: [
      {
        title: 'Sebab Akibat dengan ~Kara',
        content: 'Gunakan から (kara) setelah klausa alasan. Bermakna "karena...". Kara bersifat sedikit subjektif.',
        japaneseText: '寒いから、窓を閉めました。 (Samui kara, mado o shimemashita)',
        romajiText: 'Arti: Karena dingin, saya menutup jendela.'
      },
      {
        title: 'Sebab Akibat sopan dengan ~Node',
        content: 'Gunakan ので (node) untuk alasan yang lebih objektif dan terdengar lebih santun.',
        japaneseText: '雨が降っているので、タクシーで行きます。 (Ame ga futte iru node, takushii de ikimasu)',
        romajiText: 'Arti: Karena hujan turun, saya pergi dengan taksi.'
      },
      {
        title: 'Rangkuman Bab 19',
        content: 'Hebat! Memberikan alasan di balik keputusan Anda akan membuat obrolan berjalan jauh lebih alami.'
      }
    ]
  },
  {
    id: 20,
    title: 'Saran & Pilihan (~Hou ga ii)',
    badge: 'Bab 20',
    description: 'Bab Terakhir! Berikan nasihat atau saran terbaik, serta tentukan keputusan pribadi Anda.',
    slides: [
      {
        title: 'Memberikan Saran (~Hou ga ii)',
        content: 'Gunakan [Ta-Form] + ほうがいいです (hou ga ii desu) untuk menyarankan "lebih baik melakukan [A]". Sebaliknya, gunakan [Nai-Form] + ほうがいいです untuk menyarankan agar jangan.',
        japaneseText: '毎日、果物を食べたほうがいいです。 (Mainichi, kudamono o tabeta hou ga ii desu)',
        romajiText: 'Arti: Lebih baik makan buah-buahan setiap hari.'
      },
      {
        title: 'Menentukan Keputusan (Koto ni suru)',
        content: 'Gunakan [Bentuk Kamus] + ことにします (koto ni shimasu) untuk menyatakan keputusan personal ("Saya memutuskan untuk...").',
        japaneseText: '今日からタバコをやめることにします。 (Kyou kara tabako o yameru koto ni shimasu)',
        romajiText: 'Arti: Mulai hari ini saya memutuskan untuk berhenti merokok.'
      },
      {
        title: 'Selamat Belajar N5!',
        content: 'Luar biasa! Kamu telah menguasai seluruh 20 Bab materi dasar tata bahasa Jepang tingkat JLPT N5. Gunakan bekal ilmu ini untuk bertarung di Kanji Boss Fight dan bersenang-senang di Neo-Tokyo. Selamat berpetualang!'
      }
    ]
  }
];
