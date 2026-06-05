export interface KanjiItem {
  id: string;
  char: string;
  onyomi: string;
  kunyomi: string;
  meaning: string;
  question: string;
  correctAnswer: string;
  options: string[];
  bossName: string;
  bossHp: number;
}

export const kanjiBossData: KanjiItem[] = [
  {
    id: 'k1',
    char: '水',
    onyomi: 'スイ (sui)',
    kunyomi: 'みず (mizu)',
    meaning: 'Air',
    question: 'Apa makna utama dari Kanji "水"?',
    correctAnswer: 'Air',
    options: ['Api', 'Air', 'Tanah', 'Kayu'],
    bossName: 'Aqua Kraken of Yokohama',
    bossHp: 80
  },
  {
    id: 'k2',
    char: '火',
    onyomi: 'カ (ka)',
    kunyomi: 'ひ (hi)',
    meaning: 'Api',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "火"?',
    correctAnswer: 'ひ (hi)',
    options: ['みず (mizu)', 'ひ (hi)', 'やま (yama)', 'つち (tsuchi)'],
    bossName: 'Volcanic Flame Drake',
    bossHp: 100
  },
  {
    id: 'k3',
    char: '山',
    onyomi: 'サン (san)',
    kunyomi: 'やま (yama)',
    meaning: 'Gunung',
    question: 'Apa makna utama dari Kanji "山"?',
    correctAnswer: 'Gunung',
    options: ['Sungai', 'Sawah', 'Hutan', 'Gunung'],
    bossName: 'Mount Fuji Golem',
    bossHp: 120
  },
  {
    id: 'k4',
    char: '日',
    onyomi: 'ニチ (nichi) / ジツ (jitsu)',
    kunyomi: 'ひ (hi) / び (bi)',
    meaning: 'Hari / Matahari',
    question: 'Kanji "日" digunakan untuk merepresentasikan apa?',
    correctAnswer: 'Hari / Matahari',
    options: ['Hari / Matahari', 'Bulan / Cahaya', 'Bintang / Malam', 'Dunia / Bumi'],
    bossName: 'Solar Shogun Guardian',
    bossHp: 150
  },
  {
    id: 'k5',
    char: '木',
    onyomi: 'モク (moku) / ボク (boku)',
    kunyomi: 'き (ki)',
    meaning: 'Pohon / Kayu',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "木"?',
    correctAnswer: 'き (ki)',
    options: ['き (ki)', 'かわ (kawa)', 'ひ (hi)', 'みず (mizu)'],
    bossName: 'Ancient Kodama Spirit',
    bossHp: 90
  },
  {
    id: 'k6',
    char: '月',
    onyomi: 'ゲツ (getsu) / ガツ (gatsu)',
    kunyomi: 'つき (tsuki)',
    meaning: 'Bulan',
    question: 'Apa cara baca kunyomi dari Kanji "月"?',
    correctAnswer: 'つき (tsuki)',
    options: ['ひ (hi)', 'つき (tsuki)', 'みず (mizu)', 'やま (yama)'],
    bossName: 'Lunar Kitsune Princess',
    bossHp: 110
  },
  {
    id: 'k7',
    char: '金',
    onyomi: 'キン (kin) / コン (kon)',
    kunyomi: 'かね (kane) / かな (kana)',
    meaning: 'Emas / Uang',
    question: 'Apakah makna dari Kanji "金"?',
    correctAnswer: 'Emas / Uang',
    options: ['Batu / Kerikil', 'Tembaga / Perunggu', 'Emas / Uang', 'Perak / Perhiasan'],
    bossName: 'Cyber Cybernetic Banker',
    bossHp: 140
  },
  {
    id: 'k8',
    char: '土',
    onyomi: 'ド (do) / ト (to)',
    kunyomi: 'つち (tsuchi)',
    meaning: 'Tanah / Bumi',
    question: 'Apa makna utama dari Kanji "土"?',
    correctAnswer: 'Tanah / Bumi',
    options: ['Batu', 'Tanah / Bumi', 'Kayu', 'Air'],
    bossName: 'Terra Golem Titan',
    bossHp: 95
  },
  {
    id: 'k9',
    char: '人',
    onyomi: 'ジン (jin) / ニン (nin)',
    kunyomi: 'ひと (hito)',
    meaning: 'Orang / Manusia',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "人"?',
    correctAnswer: 'ひと (hito)',
    options: ['ひと (hito)', 'ちち (chichi)', 'おとこ (otoko)', 'とも (tomo)'],
    bossName: 'Neon Doppelganger',
    bossHp: 105
  },
  {
    id: 'k10',
    char: '手',
    onyomi: 'シュ (shu)',
    kunyomi: 'て (te)',
    meaning: 'Tangan',
    question: 'Kanji "手" merujuk pada anggota tubuh mana?',
    correctAnswer: 'Tangan',
    options: ['Kaki', 'Mata', 'Telinga', 'Tangan'],
    bossName: 'Mechanical Hand Hydra',
    bossHp: 130
  },
  {
    id: 'k11',
    char: '目',
    onyomi: 'モク (moku) / ボク (boku)',
    kunyomi: 'め (me)',
    meaning: 'Mata',
    question: 'Apa arti dari Kanji "目"?',
    correctAnswer: 'Mata',
    options: ['Mata', 'Mulut', 'Hidung', 'Telinga'],
    bossName: 'All-Seeing Cyber Eye',
    bossHp: 125
  },
  {
    id: 'k12',
    char: '口',
    onyomi: 'コウ (kou) / ク (ku)',
    kunyomi: 'くち (kuchi) / ぐち (guchi)',
    meaning: 'Mulut',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "口"?',
    correctAnswer: 'くち (kuchi)',
    options: ['め (me)', 'みみ (mimi)', 'くち (kuchi)', 'て (te)'],
    bossName: 'Sonic Abyss Mouth',
    bossHp: 100
  },
  {
    id: 'k13',
    char: '耳',
    onyomi: 'ジ (ji)',
    kunyomi: 'みみ (mimi)',
    meaning: 'Telinga',
    question: 'Apa makna utama dari Kanji "耳"?',
    correctAnswer: 'Telinga',
    options: ['Mata', 'Telinga', 'Tangan', 'Kaki'],
    bossName: 'Echo Banshee Wraith',
    bossHp: 90
  },
  {
    id: 'k14',
    char: '川',
    onyomi: 'セン (sen)',
    kunyomi: 'かわ (kawa) / がわ (gawa)',
    meaning: 'Sungai',
    question: 'Kanji "川" digunakan untuk menuliskan kata apa?',
    correctAnswer: 'Sungai',
    options: ['Laut', 'Danau', 'Gunung', 'Sungai'],
    bossName: 'River Naga Leviathan',
    bossHp: 115
  },
  {
    id: 'k15',
    char: '雨',
    onyomi: 'ウ (u)',
    kunyomi: 'あめ (ame) / あま (ama)',
    meaning: 'Hujan',
    question: 'Apa arti utama dari Kanji "雨"?',
    correctAnswer: 'Hujan',
    options: ['Salju', 'Hujan', 'Awan', 'Petir'],
    bossName: 'Acid Storm Cloud',
    bossHp: 110
  },
  {
    id: 'k16',
    char: '男',
    onyomi: 'ダン (dan) / ナン (nan)',
    kunyomi: 'おとこ (otoko)',
    meaning: 'Laki-laki / Pria',
    question: 'Apakah arti dari Kanji "男"?',
    correctAnswer: 'Laki-laki / Pria',
    options: ['Perempuan / Wanita', 'Laki-laki / Pria', 'Anak-anak', 'Orang Tua'],
    bossName: 'Iron Macho Cyborg',
    bossHp: 140
  },
  {
    id: 'k17',
    char: '女',
    onyomi: 'ジョ (jo) / ニョ (nyo)',
    kunyomi: 'おんな (onna) / め (me)',
    meaning: 'Perempuan / Wanita',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "女"?',
    correctAnswer: 'おんな (onna)',
    options: ['おとこ (otoko)', 'おんな (onna)', 'こども (kodomo)', 'ひと (hito)'],
    bossName: 'Siren Synth Queen',
    bossHp: 120
  },
  {
    id: 'k18',
    char: '子',
    onyomi: 'シ (shi) / ス (su)',
    kunyomi: 'こ (ko)',
    meaning: 'Anak',
    question: 'Apa arti utama dari Kanji "子"?',
    correctAnswer: 'Anak',
    options: ['Ayah', 'Ibu', 'Guru', 'Anak'],
    bossName: 'Rogue Doll Automaton',
    bossHp: 85
  },
  {
    id: 'k19',
    char: '学',
    onyomi: 'ガク (gaku)',
    kunyomi: 'まな-ぶ (mana-bu)',
    meaning: 'Belajar / Ilmu',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "学" (belajar)?',
    correctAnswer: 'まな-ぶ (mana-bu)',
    options: ['まな-ぶ (mana-bu)', 'よ-む (yo-mu)', 'か-く (ka-ku)', 'はな-す (hana-sui)'],
    bossName: 'Brainwashed Neo-Academic',
    bossHp: 150
  },
  {
    id: 'k20',
    char: '校',
    onyomi: 'コウ (kou)',
    kunyomi: 'N/A',
    meaning: 'Sekolah',
    question: 'Kanji "校" umumnya digabung membentuk kata apa?',
    correctAnswer: 'Sekolah',
    options: ['Stasiun', 'Sekolah', 'Rumah Sakit', 'Kantor Pos'],
    bossName: 'Gothic Clocktower Gargoyle',
    bossHp: 160
  },
  {
    id: 'k21',
    char: '先',
    onyomi: 'セン (sen)',
    kunyomi: 'さき (saki) / まず (mazu)',
    meaning: 'Dahulu / Ujung',
    question: 'Apa makna utama dari Kanji "先" (seperti pada Sensei)?',
    correctAnswer: 'Dahulu / Ujung',
    options: ['Baru / Sekarang', 'Dahulu / Ujung', 'Besok / Depan', 'Kemarin / Lampau'],
    bossName: 'Chrono Rift Warden',
    bossHp: 135
  },
  {
    id: 'k22',
    char: '生',
    onyomi: 'セイ (sei) / ショウ (shou)',
    kunyomi: 'い-きる (i-kiru) / う-まれる (u-mareru)',
    meaning: 'Hidup / Lahir',
    question: 'Apakah arti utama dari Kanji "生"?',
    correctAnswer: 'Hidup / Lahir',
    options: ['Mati / Gugur', 'Hidup / Lahir', 'Tidur / Rehat', 'Makan / Minum'],
    bossName: 'Bio-hazard Chimera',
    bossHp: 170
  },
  {
    id: 'k23',
    char: '上',
    onyomi: 'ジョウ (jou) / ショウ (shou)',
    kunyomi: 'うえ (ue) / かみ (kami) / あ-げる (a-geru)',
    meaning: 'Atas / Naik',
    question: 'Bagaimanakah cara baca kunyomi dasar dari Kanji "上"?',
    correctAnswer: 'うえ (ue)',
    options: ['うえ (ue)', 'した (shita)', 'なか (naka)', 'そと (soto)'],
    bossName: 'Sky-High Harrier Drone',
    bossHp: 110
  },
  {
    id: 'k24',
    char: '下',
    onyomi: 'カ (ka) / ゲ (ge)',
    kunyomi: 'した (shita) / しも (shimo) / さ-げる (sa-geru)',
    meaning: 'Bawah / Turun',
    question: 'Apa makna dari Kanji "下"?',
    correctAnswer: 'Bawah / Turun',
    options: ['Atas / Naik', 'Tengah / Pusat', 'Bawah / Turun', 'Luar / Samping'],
    bossName: 'Subterranean Drill Mole',
    bossHp: 115
  },
  {
    id: 'k25',
    char: '左',
    onyomi: 'サ (sa)',
    kunyomi: 'ひだり (hidari)',
    meaning: 'Kiri',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "左"?',
    correctAnswer: 'ひだり (hidari)',
    options: ['みぎ (migi)', 'ひだり (hidari)', 'きた (kita)', 'みなみ (minami)'],
    bossName: 'Left-Wing Mecha Eagle',
    bossHp: 100
  },
  {
    id: 'k26',
    char: '右',
    onyomi: 'ウ (u) / ユウ (yuu)',
    kunyomi: 'みぎ (migi)',
    meaning: 'Kanan',
    question: 'Apa arti utama dari Kanji "右"?',
    correctAnswer: 'Kanan',
    options: ['Kiri', 'Utara', 'Selatan', 'Kanan'],
    bossName: 'Right-Shield Iron Bulwark',
    bossHp: 145
  },
  {
    id: 'k27',
    char: '中',
    onyomi: 'チュウ (chuu)',
    kunyomi: 'なか (naka)',
    meaning: 'Tengah / Dalam',
    question: 'Apakah cara baca kunyomi dari Kanji "中"?',
    correctAnswer: 'なか (naka)',
    options: ['そと (soto)', 'なか (naka)', 'した (shita)', 'うえ (ue)'],
    bossName: 'Core Matrix Sentinel',
    bossHp: 130
  },
  {
    id: 'k28',
    char: '外',
    onyomi: 'ガイ (gai) / ゲ (ge)',
    kunyomi: 'そと (soto) / ほか (hoka)',
    meaning: 'Luar',
    question: 'Apakah arti dari Kanji "外"?',
    correctAnswer: 'Luar',
    options: ['Dalam', 'Tengah', 'Luar', 'Samping'],
    bossName: 'Outlaw Rogue Ranger',
    bossHp: 120
  },
  {
    id: 'k29',
    char: '大',
    onyomi: 'ダイ (dai) / タイ (tai)',
    kunyomi: 'おお-きい (oo-kii)',
    meaning: 'Besar',
    question: 'Bagaimanakah cara baca kunyomi dari Kanji "大"?',
    correctAnswer: 'おお-きい (oo-kii)',
    options: ['ちい-さい (chii-sai)', 'おお-きい (oo-kii)', 'たか-い (taka-i)', 'やす-い (yasu-i)'],
    bossName: 'Behemoth Goliath Juggernaut',
    bossHp: 200
  },
  {
    id: 'k30',
    char: '小',
    onyomi: 'ショウ (shou)',
    kunyomi: 'ちい-さい (chii-sai) / こ (ko)',
    meaning: 'Kecil',
    question: 'Apa arti utama dari Kanji "小"?',
    correctAnswer: 'Kecil',
    options: ['Besar', 'Kecil', 'Banyak', 'Sedikit'],
    bossName: 'Quantum Pixel Swarm',
    bossHp: 95
  }
];
