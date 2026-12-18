// 接続詞の単語データ
/*
Format
{
  "word": "〇〇",   (単語)
  "conjunction-types",   (接続詞のシュルい)
  "pronunciation": "〇〇",  (発音)
  "PoS": "接続詞",  (品詞)
  "Japanese": "\n・〇〇",  (意味)
  "eg": "\n〇〇\n〇〇"  (例文2個)
}
Example
{
  "word": "and",
  "conjunction-types": "等位接続詞",
  "pronunciation": "ænd",
  "PoS": "接続詞",
  "Japanese": "\n・〜と、そして",
  "eg": "\nAnna and I went to the gym.\nI want a snack and coffee."
}
Others
・接続詞の種類を書きましょう(等位接続詞、従属接続詞、相関接続詞)
*/
window.wordDataConjunction = [
  {
    "word": "and",
    "conjunction-types": "等位接続詞",
    "pronunciation": "ænd",
    "PoS": "接続詞",
    "Japanese": "\n・〜と、そして",
    "eg": "\nAnna and I went to the gym.\nI want a snack and coffee."
  }
];
