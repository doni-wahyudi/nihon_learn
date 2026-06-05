export interface VocabularyItem {
  id: string;
  japanese: string;
  romaji: string;
  meaning: string;
  category: 'salam' | 'makanan' | 'arah' | 'angka' | 'benda';
  example: string;
  exampleMeaning: string;
}

export const vocabularyData: VocabularyItem[] = [
  // Greetings (Salam)
  {
    id: 'v1',
    japanese: 'こんにちは',
    romaji: 'konnichiwa',
    meaning: 'Halo / Selamat Siang',
    category: 'salam',
    example: 'こんにちは、お元気ですか。',
    exampleMeaning: 'Halo, apa kabar?'
  },
  {
    id: 'v2',
    japanese: 'ありがとうございます',
    romaji: 'arigatou gozaimasu',
    meaning: 'Terima kasih banyak',
    category: 'salam',
    example: '手伝ってくれて、ありがとうございます。',
    exampleMeaning: 'Terima kasih banyak telah membantu saya.'
  },
  {
    id: 'v3',
    japanese: 'はじめまして',
    romaji: 'hajimemashite',
    meaning: 'Senang bertemu denganmu (pertama kali)',
    category: 'salam',
    example: 'はじめまして、ケンと申します。',
    exampleMeaning: 'Senang bertemu denganmu, nama saya Ken.'
  },
  
  // Foods (Makanan)
  {
    id: 'v4',
    japanese: 'ラーメン',
    romaji: 'raamen',
    meaning: 'Ramen',
    category: 'makanan',
    example: 'このラーメンはとても美味しいです！',
    exampleMeaning: 'Ramen ini sangat lezat!'
  },
  {
    id: 'v5',
    japanese: 'お水',
    romaji: 'omizu',
    meaning: 'Air minum',
    category: 'makanan',
    example: 'お水を一杯ください。',
    exampleMeaning: 'Tolong berikan segelas air minum.'
  },
  {
    id: 'v6',
    japanese: '寿司',
    romaji: 'sushi',
    meaning: 'Sushi',
    category: 'makanan',
    example: '私は寿司を食べることが大好きです。',
    exampleMeaning: 'Saya sangat suka makan sushi.'
  },

  // Directions (Arah)
  {
    id: 'v7',
    japanese: '駅',
    romaji: 'eki',
    meaning: 'Stasiun',
    category: 'arah',
    example: '渋谷駅はどこですか。',
    exampleMeaning: 'Stasiun Shibuya ada di mana?'
  },
  {
    id: 'v8',
    japanese: '切符',
    romaji: 'kippu',
    meaning: 'Tiket kereta',
    category: 'arah',
    example: '駅で切符を買いました。',
    exampleMeaning: 'Saya membeli tiket kereta di stasiun.'
  },
  {
    id: 'v9',
    japanese: '交番',
    romaji: 'kouban',
    meaning: 'Pos polisi',
    category: 'arah',
    example: '道に迷ったので交番へ行きます。',
    exampleMeaning: 'Saya pergi ke pos polisi karena tersesat.'
  },

  // Objects (Benda)
  {
    id: 'v10',
    japanese: '携帯電話',
    romaji: 'keitaidenwa',
    meaning: 'Ponsel / HP',
    category: 'benda',
    example: '新しい携帯電話を買いました。',
    exampleMeaning: 'Saya membeli ponsel baru.'
  },
  {
    id: 'v11',
    japanese: '本',
    romaji: 'hon',
    meaning: 'Buku',
    category: 'benda',
    example: '日本語の本を読んでいます。',
    exampleMeaning: 'Saya sedang membaca buku bahasa Jepang.'
  }
];
