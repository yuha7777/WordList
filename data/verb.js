// 動詞の単語データ
/*
Format
{
  "word": "〇〇",   (単語)
  "conjugation": "\n過去形:〇〇\n三単現のs:〇〇\n現在分詞:〇〇\n過去分詞:〇〇,  (活用)
  "pronunciation": "〇〇",  (発音)
  "PoS": "動詞",  (品詞)
  "Japanese": "\n・〇〇",  (意味)
  "eg": "\n〇〇\n〇〇"  (例文2個)
}
Example
{
  "word": "play",
  "conjugation": "\n過去形:played\n三単現のs:plays\n現在分詞:playing\n過去分詞:played",
  "pronunciation": "pleɪ",
  "PoS": "動詞",
  "Japanese": "\n・遊ぶ\n・する、行う\n・演奏する、弾く、奏でる\n・演じる\n・再生する",
  "eg": "\nI play soccer.\nI played the piano."
}
Others
・動詞の活用は過去形、三単現のs、現在分詞、過去分詞
*/
window.wordDataVerb = [
  {
    "word": "play",
    "conjugation": "\n過去形:played\n三単現のs:plays\n現在分詞:playing\n過去分詞:played",
    "pronunciation": "pleɪ",
    "PoS": "動詞",
    "Japanese": "\n・遊ぶ\n・する、行う\n・演奏する、弾く、奏でる\n・演じる\n・再生する",
    "eg": "\nI play soccer.\nI played the piano."
  },
  {
    "word": "eat",
    "conjugation": "\n過去形:ate\n三単現のs:eats\n現在分詞:eating\n過去分詞:eaten",
    "pronunciation": "iːt",
    "PoS": "動詞",
    "Japanese": "\n・食べる\n・食事をする",
    "eg": "\nI eat apples.\nDo you eat steak?"
  },
  {
    "word": "like",
    "conjugation": "\n過去形:liked\n三単現のs:likes\n現在分詞:liking\n過去分詞:liked",
    "pronunciation": "laɪk",
    "PoS": "動詞",
    "Japanese": "\n・好む\n・好きである",
    "eg": "\nHe likes cooking.\nI don't like doing my homework."
  },
  {
    "word": "watch",
    "conjugation": "\n過去形:watched\n三単現のs:watches\n現在分詞:watching\n過去分詞:watched",
    "pronunciation": "wɑːtʃ",
    "PoS": "動詞",
    "Japanese": "\n・見る、観る\n・注意してみる、見守る",
    "eg": "\nI watched a movie on TV.\nWhat did you watch last night?"
  },
  {
    "word": "run",
    "conjugation": "\n過去形:ran\n三単現のs:runs\n現在分詞:running\n過去分詞:run",
    "pronunciation": "rʌn",
    "PoS": "動詞",
    "Japanese": "\n・走る\n・経営する、運営する\n・(機械などが)動く、作動する\n・(液体などが)流れる、出る\n・(選挙などに)立候補する、出馬する",
    "eg": "\nHe runs in the park.\nYou ran last night."
  },
  {
    "word": "read",
    "conjugation": "\n過去形:read\n三単現のs:reads\n現在分詞:reading\n過去分詞:read",
    "pronunciation": "riːd",
    "PoS": "動詞",
    "Japanese": "\n・読む、読書する\n・読み取る、理解する、見抜く\n・(看板、手紙などに)と書いてある",
    "eg": "\nI read it.\nDid you read English books last night?"
  },
  {
    "word": "study",
    "PoS": "動詞",
    "pronunciation": "ˈstʌdi",
    "conjugation": "\n過去形:studied\n三単現のs:studies\n現在分詞:studying\n過去分詞:studied",
    "Japanese": "\n・勉強する、学ぶ\n・研究する、詳しく調べる\n・じっくり見る、観察する、検討する",
    "eg": "\nWe study English.\nDid you study math yesterday?"
  },
  {
    "word": "go",
    "PoS": "動詞",
    "pronunciation": "ɡoʊ",
    "conjugation": "\n過去形:went\n三単現のs:goes\n現在分詞:going\n過去分詞:gone",
    "Japanese": "\n・行く\n・進む、進行する\n・(時間などが)経つ",
    "eg": "\nI go to school every day.\nHe's going to the store."
  },
  {
    "word": "have",
    "PoS": "動詞",
    "pronunciation": "hæv",
    "conjugation": "\n過去形:had\n三単現のs:has\n現在分詞:having\n過去分詞:had",
    "Japanese": "\n・持つ、所有する\n・経験する、感じる\n・食べる、飲む\n・(病気などに)かかる、患う\n・(人を)雇う、雇用する",
    "eg": "\nI have a dog.\nDoes she have a car?"
  },
  {
    "word": "take",
    "PoS": "動詞",
    "pronunciation": "teɪk",
    "conjugation": "\n過去形:took\n三単現のs:takes\n現在分詞:taking\n過去分詞:taken",
    "Japanese": "\n・取る、持つ\n・(薬などを)飲む、食べる\n・(時間などを)使う\n・(乗り物などに)乗る、利用する\n・(写真などを)撮る",
    "eg": "\nI take a picture of animals.\nI took a taxi to the station."
  },
  {
    "word": "get",
    "PoS": "動詞",
    "pronunciation": "ɡet",
    "conjugation": "\n過去形:got\n三単現のs:gets\n現在分詞:getting\n過去分詞:gotten/got",
    "Japanese": "\n・得る、入手する\n・(病気などに)かかる、患う\n・(人を)迎えに行く、連れてくる\n・(人を)理解する、納得する\n・(人を)説得する、納得させる",
    "eg": "\nI get a letter from my friend.\nShe got a gift."
  },
  {
    "word": "speak",
    "PoS": "動詞",
    "pronunciation": "spiːk",
    "conjugation": "\n過去形:spoke\n三単現のs:speaks\n現在分詞:speaking\n過去分詞:spoken",
    "Japanese": "\n・話す、語る\n・説明する、述べる\n・(言葉を使って)伝える",
    "eg": "\nI speak English.\nHe spoke to me yesterday."
  },
  {
    "word": "come",
    "PoS": "動詞",
    "pronunciation": "kʌm",
    "conjugation": "\n過去形:came\n三単現のs:comes\n現在分詞:coming\n過去分詞:come",
    "Japanese": "\n・来る、向かう、届く\n・現れる、浮かぶ、起こる\n・ある状態になる、到達する",
    "eg": "\nHe is coming here.\nCome here, please."
  },
  {
    "word": "make",
    "PoS": "動詞",
    "pronunciation": "meɪk",
    "conjugation": "\n過去形:made\n三単現のs:makes\n現在分詞:making\n過去分詞:made",
    "Japanese": "\n・作る、用意する\n・〜にする(状態、使役)\n・行動や約束をする\n・稼ぐ、得る",
    "eg": "\nI make toys.\nMade in Japan"
  },
  {
    "word": "write",
    "PoS": "動詞",
    "pronunciation": "raɪt",
    "conjugation": "\n過去形:wrote\n三単現のs:writes\n現在分詞:writing\n過去分詞:written",
    "Japanese": "\n・書く、記す\n・手紙を書く、連絡する\n・執筆する、作る",
    "eg": "\nWrite your name.\nI wrote this sentence yesterday."
  },
  {
    "word": "know",
    "PoS": "動詞",
    "pronunciation": "noʊ",
    "conjugation": "\n過去形:knew\n三単現のs:knows\n現在分詞:knowing\n過去分詞:known",
    "Japanese": "\n・知っている、わかっている\n・知り合いである\n・見分ける、納得する",
    "eg": "\nI know.\nDid you know I can skateboard?"
  },
  {
    "word": "think",
    "PoS": "動詞",
    "pronunciation": "θɪŋk",
    "conjugation": "\n過去形:thought\n三単現のs:thinks\n現在分詞:thinking\n過去分詞:thought",
    "Japanese": "\n・考える、思う\n・(意見や判断を)持つ、述べる\n・(人や物を)思い浮かべる、想像する",
    "eg": "\nI think it's a good idea.\nI thought you were busy."
  },
  {
    "word": "see",
    "PoS": "動詞",
    "pronunciation": "siː",
    "conjugation": "\n過去形:saw\n三単現のs:sees\n現在分詞:seeing\n過去分詞:seen",
    "Japanese": "\n・見る、目にする\n・理解する、わかる\n・会う、訪れる",
    "eg": "\nI see a bird.\nI saw a movie yesterday."
  },
  {
    "word": "listen",
    "PoS": "動詞",
    "pronunciation": "ˈlɪsən",
    "conjugation": "\n過去形:listened\n三単現のs:listens\n現在分詞:listening\n過去分詞:listened",
    "Japanese": "\n・聞く、耳を傾ける\n・(音楽などを)聴く、鑑賞する\n・(人の話などを)聞き入れる、理解する",
    "eg": "\nI listen to music.\nDid you listen to the teacher?"
  },
  {
    "word": "learn",
    "PoS": "動詞",
    "pronunciation": "lɜːrn",
    "conjugation": "\n過去形:learned/learnt\n三単現のs:learns\n現在分詞:learning\n過去分詞:learned/learnt",
    "Japanese": "\n・学ぶ、習う\n・知る、理解する\n・(技術や知識を)身につける、習得する",
    "eg": "\nI learn English.\nI learned how to swim."
  },
  {
    "word": "help",
    "PoS": "動詞",
    "pronunciation": "hɛlp",
    "conjugation": "\n過去形:helped\n三単現のs:helps\n現在分詞:helping\n過去分詞:helped",
    "Japanese": "\n・助ける、手伝う\n・(問題や困難を)解決する、改善する\n・(人のために)役立つ、貢献する",
    "eg": "\nI help my friend.\nCan you help me with this?"
  },
  {
    "word": "travel",
    "PoS": "動詞",
    "pronunciation": "ˈtrævəl",
    "conjugation": "\n過去形:traveled/travelled\n三単現のs:travels\n現在分詞:traveling/travelling\n過去分詞:traveled/travelled",
    "Japanese": "\n・旅行する、旅をする\n・移動する、進む\n・(時間や距離を)経る、かかる",
    "eg": "\nI travel to Japan.\nWe traveled to Europe last summer."
  },
  {
    "word": "swim",
    "PoS": "動詞",
    "pronunciation": "swɪm",
    "conjugation": "\n過去形:swam\n三単現のs:swims\n現在分詞:swimming\n過去分詞:swum",
    "Japanese": "\n・泳ぐ、水泳する\n・(魚や水生生物が)泳ぐ、漂う\n・(液体の中で)浮かぶ、漂う",
    "eg": "\nI swim in the pool.\nHe swam across the river."
  },
  {
    "word": "dance",
    "PoS": "動詞",
    "pronunciation": "dæns",
    "conjugation": "\n過去形:danced\n三単現のs:dances\n現在分詞:dancing\n過去分詞:danced",
    "Japanese": "\n・踊る、舞う\n・(音楽に合わせて)体を動かす、リズムに乗る\n・(人や動物が)跳ねる、舞い上がる",
    "eg": "\nI dance at the party.\nShe danced beautifully."
  },
  {
    "word": "sing",
    "PoS": "動詞",
    "pronunciation": "sɪŋ",
    "conjugation": "\n過去形:sang\n三単現のs:sings\n現在分詞:singing\n過去分詞:sung",
    "Japanese": "\n・歌う、歌唱する\n・(鳥や虫が)鳴く、さえずる\n・(音楽やメロディを)奏でる、演奏する",
    "eg": "\nI sing in the choir.\nShe sang a beautiful song."
  },
  {
    "word": "wear",
    "PoS": "動詞",
    "pronunciation": "wɛər",
    "conjugation": "\n過去形:wore\n三単現のs:wears\n現在分詞:wearing\n過去分詞:worn",
    "Japanese": "\n・身につける、着用する\n・髪型、ひげを整える\n・表情、雰囲気を浮かべている\n・すり減る、擦り切れる、長持ちする\n・疲れさせる、時間が経つ",
    "eg": "\nHe wants to wear blue clothes.\nYou wore these clothes, right?"
  },
  {
    "word": "skateboard",
    "PoS": "動詞",
    "pronunciation": "ˈskeɪtˌbɔːrd",
    "conjugation": "\n過去形:skateboarded\n三単現のs:skateboards\n現在分詞:skateboarding\n過去分詞:skateboarded",
    "Japanese": "\n・スケートボードに乗る\n・スケートボードをする、滑る\n・表情、雰囲気を浮かべている\n・スケートボードで遊ぶ",
    "eg": "\nI can skateboard\nDo you like skateboarding?"
  },
  {
    "word": "work",
    "PoS": "動詞",
    "pronunciation": "wɝːk",
    "conjugation": "\n過去形:worked\n三単現のs:works\n現在分詞:working\n過去分詞:worked",
    "Japanese": "\n・働く、作業する、勤める\n・(機械、システムなどが)動く、機能する\n・(薬、方法などが)聞く、うまくいく\n・(予定・条件が)都合がいい\n・(機械、人などを)動かす、働かせる",
    "eg": "\nI'm working now!\nThis machine isn't working!"
  }
];
