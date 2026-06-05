export interface ParticleItem {
  name: string;
  role: string;
  description: string;
}

export interface ParticleChallenge {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswer: string;
  options: string[];
  translation: string;
  explanation: string;
}

export const particleList: ParticleItem[] = [
  { name: 'は', role: 'Penanda Topik', description: 'Digunakan setelah subjek atau topik utama pembicaraan.' },
  { name: 'を', role: 'Penanda Objek', description: 'Digunakan setelah kata benda yang dikenai tindakan langsung oleh kata kerja.' },
  { name: 'に', role: 'Penanda Waktu/Tujuan', description: 'Digunakan untuk menunjukkan waktu terjadinya kegiatan atau stasiun tujuan perjalanan.' },
  { name: 'で', role: 'Penanda Tempat Aktivitas/Alat', description: 'Digunakan untuk menunjukkan tempat dilakukannya tindakan atau alat/kendaraan yang dipakai.' },
  { name: 'が', role: 'Penanda Subjek Spesifik', description: 'Digunakan untuk menekankan pelaku atau mengenalkan topik baru yang menarik perhatian.' }
];

export const particleChallenges: ParticleChallenge[] = [
  {
    id: 'g1',
    sentenceBefore: '私',
    sentenceAfter: '学生です。 (Watashi ... gakusei desu)',
    correctAnswer: 'は',
    options: ['は', 'を', 'が', 'に'],
    translation: 'Saya adalah seorang siswa.',
    explanation: 'Partikel "は" (wa) digunakan setelah kata ganti "私" (saya) untuk menjadikannya sebagai topik utama dari kalimat tersebut.'
  },
  {
    id: 'g2',
    sentenceBefore: '朝ごはん',
    sentenceAfter: '食べました。 (Asagohan ... tabemashita)',
    correctAnswer: 'を',
    options: ['は', 'を', 'に', 'で'],
    translation: 'Saya telah makan sarapan.',
    explanation: 'Partikel "を" (o) ditempatkan setelah "朝ごはん" (sarapan) karena sarapan adalah objek langsung yang dimakan (kata kerja "食べました").'
  },
  {
    id: 'g3',
    sentenceBefore: '図書館',
    sentenceAfter: '本を読みます。 (Toshokan ... hon o yomimasu)',
    correctAnswer: 'で',
    options: ['は', 'に', 'で', 'が'],
    translation: 'Saya membaca buku di perpustakaan.',
    explanation: 'Partikel "で" (de) menyatakan tempat terjadinya suatu tindakan aktif, yaitu membaca buku di perpustakaan.'
  },
  {
    id: 'g4',
    sentenceBefore: '七時',
    sentenceAfter: '起きます。 (Shichiji ... okimasu)',
    correctAnswer: 'に',
    options: ['は', 'を', 'に', 'で'],
    translation: 'Saya bangun jam tujuh.',
    explanation: 'Partikel "に" (ni) digunakan untuk menunjukkan waktu yang spesifik (jam tujuh) di mana suatu tindakan terjadi.'
  },
  {
    id: 'g5',
    sentenceBefore: '電車',
    sentenceAfter: '駅へ行きます。 (Densha ... eki e ikimasu)',
    correctAnswer: 'で',
    options: ['は', 'を', 'に', 'で'],
    translation: 'Saya pergi ke stasiun menggunakan kereta.',
    explanation: 'Partikel "で" (de) juga berfungsi untuk menunjukkan sarana, metode, atau kendaraan (kereta) yang digunakan untuk bepergian.'
  }
];
