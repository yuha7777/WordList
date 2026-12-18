// 代名詞の単語データ
/*
Format
{
  "word": "〇〇",   (単語)
  "pronoun-types": "〇〇"  (代名詞の種類[人称代名詞、指示代名詞、不定代名詞、疑問代名詞、関係代名詞])
  "conjugation": "\n〇〇：〇〇",  (活用[othersを参照])
  "pronunciation": "〇〇",  (発音)
  "PoS": "名詞",  (品詞)
  "Japanese": "\n・〇〇",  (意味)
  "eg": "\n〇〇\n〇〇"  (例文2個)
}
Example
  {
    "word": "I",
    "pronoun-types": "人称代名詞",
    "conjugation": "\n所有格：my\n目的格：me\n所有代名詞：mine\n再帰代名詞：myself",
    "pronunciation": "aɪ",
    "PoS": "代名詞",
    "Japanese": "\n・I：私は、\n・my：私の、\n・me：私に(を)、\n・mine：私のもの\n・myself：私自身",
    "eg": "\nI am Takashi.\nIt's mine."
  }
Others
・人称代名詞は所有格、目的格、所有代名詞、再帰代名詞
・指示代名詞は複数形を用意する
・不定代名詞も活用することがある
・疑問代名詞はwhoのみ活用する
・関係代名詞も活用するものがある
*/
window.wordDataPronoun = [
  {
    "word": "I",
    "pronoun-types": "人称代名詞",
    "conjugation": "\n所有格：my\n目的格：me\n所有代名詞：mine\n再帰代名詞：myself",
    "pronunciation": "aɪ",
    "PoS": "代名詞",
    "Japanese": "\n・I：私は、私が\n・my：私の、\n・me：私に(を)、\n・mine：私のもの\n・myself：私自身、自分自身",
    "eg": "\nI am Takashi.\nIt's mine."
  },
  {
    "word": "you",
    "pronoun-types": "人称代名詞",
    "conjugation": "\n所有格：your\n目的格：you\n所有代名詞：yours\n再帰代名詞：yourself",
    "pronunciation": "juː",
    "PoS": "代名詞",
    "Japanese": "\n・you：あなたは、あなたが\n・your：あなたの、\n・you：あなたに(を)、\n・yours：あなたのもの\n・yourself：あなた自身",
    "eg": "\nYou are kind.\nDo it yourself."
  }
];
