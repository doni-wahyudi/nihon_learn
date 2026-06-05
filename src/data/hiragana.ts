export interface KanaItem {
  char: string;
  romaji: string;
  type: 'basic' | 'dakuon' | 'handakuon' | 'yoon';
}

export const hiraganaData: KanaItem[] = [
  // Basic (Gojuon)
  { char: 'あ', romaji: 'a', type: 'basic' },
  { char: 'い', romaji: 'i', type: 'basic' },
  { char: 'う', romaji: 'u', type: 'basic' },
  { char: 'え', romaji: 'e', type: 'basic' },
  { char: 'お', romaji: 'o', type: 'basic' },
  
  { char: 'か', romaji: 'ka', type: 'basic' },
  { char: 'き', romaji: 'ki', type: 'basic' },
  { char: 'く', romaji: 'ku', type: 'basic' },
  { char: 'け', romaji: 'ke', type: 'basic' },
  { char: 'こ', romaji: 'ko', type: 'basic' },
  
  { char: 'さ', romaji: 'sa', type: 'basic' },
  { char: 'し', romaji: 'shi', type: 'basic' },
  { char: 'す', romaji: 'su', type: 'basic' },
  { char: 'せ', romaji: 'se', type: 'basic' },
  { char: 'そ', romaji: 'so', type: 'basic' },
  
  { char: 'た', romaji: 'ta', type: 'basic' },
  { char: 'ち', romaji: 'chi', type: 'basic' },
  { char: 'つ', romaji: 'tsu', type: 'basic' },
  { char: 'て', romaji: 'te', type: 'basic' },
  { char: 'と', romaji: 'to', type: 'basic' },
  
  { char: 'な', romaji: 'na', type: 'basic' },
  { char: 'に', romaji: 'ni', type: 'basic' },
  { char: 'ぬ', romaji: 'nu', type: 'basic' },
  { char: 'ね', romaji: 'ne', type: 'basic' },
  { char: 'の', romaji: 'no', type: 'basic' },
  
  { char: 'は', romaji: 'ha', type: 'basic' },
  { char: 'ひ', romaji: 'hi', type: 'basic' },
  { char: 'ふ', romaji: 'fu', type: 'basic' },
  { char: 'へ', romaji: 'he', type: 'basic' },
  { char: 'ほ', romaji: 'ho', type: 'basic' },
  
  { char: 'ま', romaji: 'ma', type: 'basic' },
  { char: 'み', romaji: 'mi', type: 'basic' },
  { char: 'む', romaji: 'mu', type: 'basic' },
  { char: 'め', romaji: 'me', type: 'basic' },
  { char: 'も', romaji: 'mo', type: 'basic' },
  
  { char: 'や', romaji: 'ya', type: 'basic' },
  { char: 'ゆ', romaji: 'yu', type: 'basic' },
  { char: 'よ', romaji: 'yo', type: 'basic' },
  
  { char: 'ら', romaji: 'ra', type: 'basic' },
  { char: 'り', romaji: 'ri', type: 'basic' },
  { char: 'る', romaji: 'ru', type: 'basic' },
  { char: 'れ', romaji: 're', type: 'basic' },
  { char: 'ろ', romaji: 'ro', type: 'basic' },
  
  { char: 'わ', romaji: 'wa', type: 'basic' },
  { char: 'を', romaji: 'wo', type: 'basic' },
  { char: 'ん', romaji: 'n', type: 'basic' },

  // Dakuon
  { char: 'が', romaji: 'ga', type: 'dakuon' },
  { char: 'ぎ', romaji: 'gi', type: 'dakuon' },
  { char: 'ぐ', romaji: 'gu', type: 'dakuon' },
  { char: 'げ', romaji: 'ge', type: 'dakuon' },
  { char: 'ご', romaji: 'go', type: 'dakuon' },
  
  { char: 'ざ', romaji: 'za', type: 'dakuon' },
  { char: 'じ', romaji: 'ji', type: 'dakuon' },
  { char: 'ず', romaji: 'zu', type: 'dakuon' },
  { char: 'ぜ', romaji: 'ze', type: 'dakuon' },
  { char: 'ぞ', romaji: 'zo', type: 'dakuon' },
  
  { char: 'だ', romaji: 'da', type: 'dakuon' },
  { char: 'ぢ', romaji: 'ji', type: 'dakuon' },
  { char: 'づ', romaji: 'zu', type: 'dakuon' },
  { char: 'で', romaji: 'de', type: 'dakuon' },
  { char: 'ど', romaji: 'do', type: 'dakuon' },
  
  { char: 'ば', romaji: 'ba', type: 'dakuon' },
  { char: 'び', romaji: 'bi', type: 'dakuon' },
  { char: 'ぶ', romaji: 'bu', type: 'dakuon' },
  { char: 'べ', romaji: 'be', type: 'dakuon' },
  { char: 'ぼ', romaji: 'bo', type: 'dakuon' },

  // Handakuon
  { char: 'ぱ', romaji: 'pa', type: 'handakuon' },
  { char: 'ぴ', romaji: 'pi', type: 'handakuon' },
  { char: 'ぷ', romaji: 'pu', type: 'handakuon' },
  { char: 'ぺ', romaji: 'pe', type: 'handakuon' },
  { char: 'ぽ', romaji: 'po', type: 'handakuon' }
];
