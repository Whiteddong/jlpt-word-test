// JLPT 단어 데이터
const vocabulary = [
  {
    "kanji": "ああ",
    "hiragana": "ああ",
    "korean": "저렇게",
    "level": "N5_N4"
  },
  {
    "kanji": "あいさつ",
    "hiragana": "あいさつ",
    "korean": "인사",
    "level": "N5_N4"
  },
  {
    "kanji": "間",
    "hiragana": "あいだ",
    "korean": "사이. 동안",
    "level": "N5_N4"
  },
  {
    "kanji": "アイロン",
    "hiragana": "アイロン",
    "korean": "다리미",
    "level": "N5_N4"
  },
  {
    "kanji": "会う",
    "hiragana": "あう",
    "korean": "(-に+) 만나다",
    "level": "N5_N4"
  },
  {
    "kanji": "合う",
    "hiragana": "あう",
    "korean": "딱 맞다. 서로 …하다",
    "level": "N5_N4"
  },
  {
    "kanji": "青い",
    "hiragana": "あおい",
    "korean": "푸르다. 파랗다",
    "level": "N5_N4"
  },
  {
    "kanji": "赤い",
    "hiragana": "あかい",
    "korean": "붉다. 빨갛다",
    "level": "N5_N4"
  },
  {
    "kanji": "赤ちゃん",
    "hiragana": "あかちゃん",
    "korean": "아기",
    "level": "N5_N4"
  },
  {
    "kanji": "明るい",
    "hiragana": "あかるい",
    "korean": "밝다. 환하다. 명랑하다",
    "level": "N5_N4"
  },
  {
    "kanji": "秋",
    "hiragana": "あき",
    "korean": "가을",
    "level": "N5_N4"
  },
  {
    "kanji": "開く",
    "hiragana": "あく",
    "korean": "열리다",
    "level": "N5_N4"
  },
  {
    "kanji": "空く",
    "hiragana": "あく",
    "korean": "비다",
    "level": "N5_N4"
  },
  {
    "kanji": "アクセサリー",
    "hiragana": "アクセサリー",
    "korean": "액세서리",
    "level": "N5_N4"
  },
  {
    "kanji": "あげる",
    "hiragana": "あげる",
    "korean": "주다",
    "level": "N5_N4"
  },
  {
    "kanji": "開ける",
    "hiragana": "あける",
    "korean": "열다",
    "level": "N5_N4"
  },
  {
    "kanji": "あご",
    "hiragana": "あご",
    "korean": "턱",
    "level": "N5_N4"
  },
  {
    "kanji": "朝",
    "hiragana": "あさ",
    "korean": "아침",
    "level": "N5_N4"
  },
  {
    "kanji": "浅い",
    "hiragana": "あさい",
    "korean": "얕다",
    "level": "N5_N4"
  },
  {
    "kanji": "朝御飯",
    "hiragana": "あさごはん",
    "korean": "아침 식사",
    "level": "N5_N4"
  },
  {
    "kanji": "あさって",
    "hiragana": "あさって",
    "korean": "모레",
    "level": "N5_N4"
  },
  {
    "kanji": "足/脚",
    "hiragana": "あし",
    "korean": "발. 다리",
    "level": "N5_N4"
  },
  {
    "kanji": "味",
    "hiragana": "あじ",
    "korean": "맛",
    "level": "N5_N4"
  },
  {
    "kanji": "アジア",
    "hiragana": "アジア",
    "korean": "아시아",
    "level": "N5_N4"
  },
  {
    "kanji": "明日",
    "hiragana": "あした",
    "korean": "내일",
    "level": "N5_N4"
  },
  {
    "kanji": "明日",
    "hiragana": "あす",
    "korean": "내일(방송용어) ＝あした",
    "level": "N5_N4"
  },
  {
    "kanji": "汗",
    "hiragana": "あせ",
    "korean": "땀",
    "level": "N5_N4"
  },
  {
    "kanji": "あそこ",
    "hiragana": "あそこ",
    "korean": "저기",
    "level": "N5_N4"
  },
  {
    "kanji": "遊び",
    "hiragana": "あそび",
    "korean": "노는 일. 놀이",
    "level": "N5_N4"
  },
  {
    "kanji": "遊ぶ",
    "hiragana": "あそぶ",
    "korean": "놀다",
    "level": "N5_N4"
  },
  {
    "kanji": "暖かい/温かい",
    "hiragana": "あたたかい",
    "korean": "따뜻하다",
    "level": "N5_N4"
  },
  {
    "kanji": "頭",
    "hiragana": "あたま",
    "korean": "머리",
    "level": "N5_N4"
  },
  {
    "kanji": "新しい",
    "hiragana": "あたらしい",
    "korean": "새롭다",
    "level": "N5_N4"
  },
  {
    "kanji": "あちら",
    "hiragana": "あちら",
    "korean": "저쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "厚い",
    "hiragana": "あつい",
    "korean": "두껍다. 두텁다",
    "level": "N5_N4"
  },
  {
    "kanji": "暑い",
    "hiragana": "あつい",
    "korean": "덥다",
    "level": "N5_N4"
  },
  {
    "kanji": "熱い",
    "hiragana": "あつい",
    "korean": "뜨겁다",
    "level": "N5_N4"
  },
  {
    "kanji": "あっち",
    "hiragana": "あっち",
    "korean": "저쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "集まる",
    "hiragana": "あつまる",
    "korean": "모이다",
    "level": "N5_N4"
  },
  {
    "kanji": "集める",
    "hiragana": "あつめる",
    "korean": "모으다",
    "level": "N5_N4"
  },
  {
    "kanji": "後",
    "hiragana": "あと",
    "korean": "(시간적으로)후. 나중",
    "level": "N5_N4"
  },
  {
    "kanji": "アナウンサー",
    "hiragana": "アナウンサー",
    "korean": "아나운서",
    "level": "N5_N4"
  },
  {
    "kanji": "あなた",
    "hiragana": "あなた",
    "korean": "당신",
    "level": "N5_N4"
  },
  {
    "kanji": "兄",
    "hiragana": "あに",
    "korean": "(나의)형. 오빠",
    "level": "N5_N4"
  },
  {
    "kanji": "姉",
    "hiragana": "あね",
    "korean": "(나의)누나. 언니",
    "level": "N5_N4"
  },
  {
    "kanji": "あの",
    "hiragana": "あの",
    "korean": "저",
    "level": "N5_N4"
  },
  {
    "kanji": "アパート",
    "hiragana": "アパート",
    "korean": "아파트",
    "level": "N5_N4"
  },
  {
    "kanji": "浴びる",
    "hiragana": "あびる",
    "korean": "뒤집어쓰다. (샤워를) 하다",
    "level": "N5_N4"
  },
  {
    "kanji": "危ない",
    "hiragana": "あぶない",
    "korean": "위험하다",
    "level": "N5_N4"
  },
  {
    "kanji": "アフリカ",
    "hiragana": "アフリカ",
    "korean": "아프리카",
    "level": "N5_N4"
  },
  {
    "kanji": "甘い",
    "hiragana": "あまい",
    "korean": "달다. 달콤하다",
    "level": "N5_N4"
  },
  {
    "kanji": "あまり",
    "hiragana": "あまり",
    "korean": "별로. 그다지(+부정문)",
    "level": "N5_N4"
  },
  {
    "kanji": "飴",
    "hiragana": "あめ",
    "korean": "엿. 캔디",
    "level": "N5_N4"
  },
  {
    "kanji": "雨",
    "hiragana": "あめ",
    "korean": "비",
    "level": "N5_N4"
  },
  {
    "kanji": "アメリカ",
    "hiragana": "アメリカ",
    "korean": "미국",
    "level": "N5_N4"
  },
  {
    "kanji": "謝る",
    "hiragana": "あやまる",
    "korean": "사과하다",
    "level": "N5_N4"
  },
  {
    "kanji": "洗う",
    "hiragana": "あらう",
    "korean": "씻다",
    "level": "N5_N4"
  },
  {
    "kanji": "ありがとうございます",
    "hiragana": "ありがとうございます",
    "korean": "감사합니다",
    "level": "N5_N4"
  },
  {
    "kanji": "ある",
    "hiragana": "ある",
    "korean": "있다",
    "level": "N5_N4"
  },
  {
    "kanji": "歩く",
    "hiragana": "あるく",
    "korean": "걷다",
    "level": "N5_N4"
  },
  {
    "kanji": "アルコール",
    "hiragana": "アルコール",
    "korean": "알코올",
    "level": "N5_N4"
  },
  {
    "kanji": "アルバイト",
    "hiragana": "アルバイト",
    "korean": "아르바이트",
    "level": "N5_N4"
  },
  {
    "kanji": "あれ",
    "hiragana": "あれ",
    "korean": "저것",
    "level": "N5_N4"
  },
  {
    "kanji": "安心",
    "hiragana": "あんしん",
    "korean": "안심",
    "level": "N5_N4"
  },
  {
    "kanji": "安全な",
    "hiragana": "あんぜんな",
    "korean": "안전한",
    "level": "N5_N4"
  },
  {
    "kanji": "あんな",
    "hiragana": "あんな",
    "korean": "저런",
    "level": "N5_N4"
  },
  {
    "kanji": "案内",
    "hiragana": "あんない",
    "korean": "안내",
    "level": "N5_N4"
  },
  {
    "kanji": "あんなに",
    "hiragana": "あんなに",
    "korean": "저렇게(도). 저렇게(까지)",
    "level": "N5_N4"
  },
  {
    "kanji": "いい",
    "hiragana": "いい",
    "korean": "좋다",
    "level": "N5_N4"
  },
  {
    "kanji": "いいえ",
    "hiragana": "いいえ",
    "korean": "아니오",
    "level": "N5_N4"
  },
  {
    "kanji": "言う",
    "hiragana": "いう/ゆう",
    "korean": "말하다",
    "level": "N5_N4"
  },
  {
    "kanji": "家",
    "hiragana": "いえ",
    "korean": "집",
    "level": "N5_N4"
  },
  {
    "kanji": "以下",
    "hiragana": "いか",
    "korean": "이하",
    "level": "N5_N4"
  },
  {
    "kanji": "以外",
    "hiragana": "いがい",
    "korean": "이외. 그 밖",
    "level": "N5_N4"
  },
  {
    "kanji": "いかがですか",
    "hiragana": "いかがですか",
    "korean": "どうですか보다 공손한 말. 어떻습니까",
    "level": "N5_N4"
  },
  {
    "kanji": "医学",
    "hiragana": "いがく",
    "korean": "의학",
    "level": "N5_N4"
  },
  {
    "kanji": "生きる",
    "hiragana": "いきる",
    "korean": "삶을 살아가다. 생존하다",
    "level": "N5_N4"
  },
  {
    "kanji": "行く",
    "hiragana": "いく",
    "korean": "가다",
    "level": "N5_N4"
  },
  {
    "kanji": "いくつ",
    "hiragana": "いくつ",
    "korean": "몇. 몇개. 몇살",
    "level": "N5_N4"
  },
  {
    "kanji": "いくら",
    "hiragana": "いくら",
    "korean": "얼마",
    "level": "N5_N4"
  },
  {
    "kanji": "池",
    "hiragana": "いけ",
    "korean": "연못",
    "level": "N5_N4"
  },
  {
    "kanji": "意見",
    "hiragana": "いけん",
    "korean": "의견",
    "level": "N5_N4"
  },
  {
    "kanji": "石",
    "hiragana": "いし",
    "korean": "돌",
    "level": "N5_N4"
  },
  {
    "kanji": "いじめる",
    "hiragana": "いじめる",
    "korean": "괴롭히다",
    "level": "N5_N4"
  },
  {
    "kanji": "医者",
    "hiragana": "いしゃ",
    "korean": "의사",
    "level": "N5_N4"
  },
  {
    "kanji": "以上",
    "hiragana": "いじょう",
    "korean": "이상",
    "level": "N5_N4"
  },
  {
    "kanji": "椅子",
    "hiragana": "いす",
    "korean": "의자",
    "level": "N5_N4"
  },
  {
    "kanji": "忙しい",
    "hiragana": "いそがしい",
    "korean": "바쁘다",
    "level": "N5_N4"
  },
  {
    "kanji": "急ぐ",
    "hiragana": "いそぐ",
    "korean": "서두르다",
    "level": "N5_N4"
  },
  {
    "kanji": "痛い",
    "hiragana": "いたい",
    "korean": "아프다",
    "level": "N5_N4"
  },
  {
    "kanji": "致す",
    "hiragana": "いたす",
    "korean": "する의 낮춤말. 해드리다",
    "level": "N5_N4"
  },
  {
    "kanji": "いただきます",
    "hiragana": "いただきます",
    "korean": "잘 먹겠습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "頂く",
    "hiragana": "いただく",
    "korean": "食べる・飲む・もらう의 낮춤말. 먹다. 마시다. 받다",
    "level": "N5_N4"
  },
  {
    "kanji": "一",
    "hiragana": "いち",
    "korean": "일. 하나",
    "level": "N5_N4"
  },
  {
    "kanji": "一々",
    "hiragana": "いちいち",
    "korean": "일일이. 하나하나",
    "level": "N5_N4"
  },
  {
    "kanji": "一度",
    "hiragana": "いちど",
    "korean": "한번",
    "level": "N5_N4"
  },
  {
    "kanji": "一日",
    "hiragana": "いちにち",
    "korean": "하루 (기간)",
    "level": "N5_N4"
  },
  {
    "kanji": "一番",
    "hiragana": "いちばん",
    "korean": "일번. 첫째. 가장. 제일",
    "level": "N5_N4"
  },
  {
    "kanji": "いつ",
    "hiragana": "いつ",
    "korean": "언제",
    "level": "N5_N4"
  },
  {
    "kanji": "いつか",
    "hiragana": "いつか",
    "korean": "언젠가",
    "level": "N5_N4"
  },
  {
    "kanji": "五日",
    "hiragana": "いつか",
    "korean": "5일",
    "level": "N5_N4"
  },
  {
    "kanji": "一週間",
    "hiragana": "いっしゅうかん",
    "korean": "일주일",
    "level": "N5_N4"
  },
  {
    "kanji": "一生懸命",
    "hiragana": "いっしょうけんめい",
    "korean": "열심히",
    "level": "N5_N4"
  },
  {
    "kanji": "いっしょに",
    "hiragana": "いっしょに",
    "korean": "같이. 함께",
    "level": "N5_N4"
  },
  {
    "kanji": "一体",
    "hiragana": "いったい",
    "korean": "도대체",
    "level": "N5_N4"
  },
  {
    "kanji": "五つ",
    "hiragana": "いつつ",
    "korean": "다섯 개",
    "level": "N5_N4"
  },
  {
    "kanji": "いってきます",
    "hiragana": "いってきます",
    "korean": "다녀오겠습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "いってらっしゃい",
    "hiragana": "いってらっしゃい",
    "korean": "다녀오세요",
    "level": "N5_N4"
  },
  {
    "kanji": "一杯",
    "hiragana": "いっぱい",
    "korean": "가득. 한잔",
    "level": "N5_N4"
  },
  {
    "kanji": "いつも",
    "hiragana": "いつも",
    "korean": "언제나.늘",
    "level": "N5_N4"
  },
  {
    "kanji": "糸",
    "hiragana": "いと",
    "korean": "실",
    "level": "N5_N4"
  },
  {
    "kanji": "以内",
    "hiragana": "いない",
    "korean": "이내",
    "level": "N5_N4"
  },
  {
    "kanji": "田舎",
    "hiragana": "いなか",
    "korean": "시골",
    "level": "N5_N4"
  },
  {
    "kanji": "犬",
    "hiragana": "いぬ",
    "korean": "개",
    "level": "N5_N4"
  },
  {
    "kanji": "命",
    "hiragana": "いのち",
    "korean": "목숨. 생명",
    "level": "N5_N4"
  },
  {
    "kanji": "祈る",
    "hiragana": "いのる",
    "korean": "빌다. 기도하다",
    "level": "N5_N4"
  },
  {
    "kanji": "居間",
    "hiragana": "いま",
    "korean": "거실",
    "level": "N5_N4"
  },
  {
    "kanji": "今",
    "hiragana": "いま",
    "korean": "지금",
    "level": "N5_N4"
  },
  {
    "kanji": "意味",
    "hiragana": "いみ",
    "korean": "의미. 뜻",
    "level": "N5_N4"
  },
  {
    "kanji": "妹",
    "hiragana": "いもうと",
    "korean": "여동생",
    "level": "N5_N4"
  },
  {
    "kanji": "嫌な",
    "hiragana": "いやな",
    "korean": "싫은",
    "level": "N5_N4"
  },
  {
    "kanji": "いらっしゃいませ",
    "hiragana": "いらっしゃいませ",
    "korean": "어서 오십시오",
    "level": "N5_N4"
  },
  {
    "kanji": "いらっしゃる",
    "hiragana": "いらっしゃる",
    "korean": "行く・来る・いる의 높임말. 가시다. 오시다. 계시다",
    "level": "N5_N4"
  },
  {
    "kanji": "入口",
    "hiragana": "いりぐち",
    "korean": "입구",
    "level": "N5_N4"
  },
  {
    "kanji": "いる",
    "hiragana": "いる",
    "korean": "(사람이나 동물이) 있다",
    "level": "N5_N4"
  },
  {
    "kanji": "要る",
    "hiragana": "いる",
    "korean": "(1G) 필요하다",
    "level": "N5_N4"
  },
  {
    "kanji": "入れる",
    "hiragana": "いれる",
    "korean": "넣다",
    "level": "N5_N4"
  },
  {
    "kanji": "色",
    "hiragana": "いろ",
    "korean": "색",
    "level": "N5_N4"
  },
  {
    "kanji": "色々",
    "hiragana": "いろいろ",
    "korean": "여러 가지로",
    "level": "N5_N4"
  },
  {
    "kanji": "色々な",
    "hiragana": "いろいろな",
    "korean": "여러가지의",
    "level": "N5_N4"
  },
  {
    "kanji": "祝う",
    "hiragana": "いわう",
    "korean": "축하하다. 축복하다",
    "level": "N5_N4"
  },
  {
    "kanji": "上",
    "hiragana": "うえ",
    "korean": "위",
    "level": "N5_N4"
  },
  {
    "kanji": "植える",
    "hiragana": "うえる",
    "korean": "심다",
    "level": "N5_N4"
  },
  {
    "kanji": "伺う",
    "hiragana": "うかがう",
    "korean": "聞く・訪ねる의 낮춤말. 여쭙다. 찾아뵙다",
    "level": "N5_N4"
  },
  {
    "kanji": "受付",
    "hiragana": "うけつけ",
    "korean": "접수. 접수처",
    "level": "N5_N4"
  },
  {
    "kanji": "受ける",
    "hiragana": "うける",
    "korean": "(추상적인 것을) 받다",
    "level": "N5_N4"
  },
  {
    "kanji": "動かす",
    "hiragana": "うごかす",
    "korean": "-를 움직이다",
    "level": "N5_N4"
  },
  {
    "kanji": "動く",
    "hiragana": "うごく",
    "korean": "-가 움직이다",
    "level": "N5_N4"
  },
  {
    "kanji": "後ろ",
    "hiragana": "うしろ",
    "korean": "뒤. 뒤쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "薄い",
    "hiragana": "うすい",
    "korean": "얇다. 엷다. 싱겁다",
    "level": "N5_N4"
  },
  {
    "kanji": "嘘",
    "hiragana": "うそ",
    "korean": "거짓말",
    "level": "N5_N4"
  },
  {
    "kanji": "歌",
    "hiragana": "うた",
    "korean": "노래",
    "level": "N5_N4"
  },
  {
    "kanji": "歌う",
    "hiragana": "うたう",
    "korean": "노래 부르다",
    "level": "N5_N4"
  },
  {
    "kanji": "うち",
    "hiragana": "うち",
    "korean": "저희(집). 우리(집)",
    "level": "N5_N4"
  },
  {
    "kanji": "打つ",
    "hiragana": "うつ",
    "korean": "치다. 때리다. 두드리다",
    "level": "N5_N4"
  },
  {
    "kanji": "美しい",
    "hiragana": "うつくしい",
    "korean": "아름답다",
    "level": "N5_N4"
  },
  {
    "kanji": "写す",
    "hiragana": "うつす",
    "korean": "베끼다. 묘사하다. (사진을) 찍다",
    "level": "N5_N4"
  },
  {
    "kanji": "写る",
    "hiragana": "うつる",
    "korean": "찍히다 →うつす[写す] (N4)",
    "level": "N5_N4"
  },
  {
    "kanji": "腕",
    "hiragana": "うで",
    "korean": "팔",
    "level": "N5_N4"
  },
  {
    "kanji": "うどん",
    "hiragana": "うどん",
    "korean": "우동",
    "level": "N5_N4"
  },
  {
    "kanji": "うまい",
    "hiragana": "うまい",
    "korean": "맛있다. 잘하다",
    "level": "N5_N4"
  },
  {
    "kanji": "生まれる",
    "hiragana": "うまれる",
    "korean": "태어나다",
    "level": "N5_N4"
  },
  {
    "kanji": "海",
    "hiragana": "うみ",
    "korean": "바다",
    "level": "N5_N4"
  },
  {
    "kanji": "裏",
    "hiragana": "うら",
    "korean": "뒷면",
    "level": "N5_N4"
  },
  {
    "kanji": "売(り)場",
    "hiragana": "うりば",
    "korean": "파는 곳. 매장",
    "level": "N5_N4"
  },
  {
    "kanji": "売る",
    "hiragana": "うる",
    "korean": "팔다",
    "level": "N5_N4"
  },
  {
    "kanji": "うるさい",
    "hiragana": "うるさい",
    "korean": "시끄럽다",
    "level": "N5_N4"
  },
  {
    "kanji": "うれしい",
    "hiragana": "うれしい",
    "korean": "기쁘다",
    "level": "N5_N4"
  },
  {
    "kanji": "上着",
    "hiragana": "うわぎ",
    "korean": "겉옷. 내복 위에 입는 옷",
    "level": "N5_N4"
  },
  {
    "kanji": "運",
    "hiragana": "うん",
    "korean": "운. 운수",
    "level": "N5_N4"
  },
  {
    "kanji": "運転",
    "hiragana": "うんてん",
    "korean": "운전",
    "level": "N5_N4"
  },
  {
    "kanji": "運転手",
    "hiragana": "うんてんしゅ",
    "korean": "운전 기사",
    "level": "N5_N4"
  },
  {
    "kanji": "運動",
    "hiragana": "うんどう",
    "korean": "운동",
    "level": "N5_N4"
  },
  {
    "kanji": "絵",
    "hiragana": "え",
    "korean": "그림",
    "level": "N5_N4"
  },
  {
    "kanji": "映画",
    "hiragana": "えいが",
    "korean": "영화",
    "level": "N5_N4"
  },
  {
    "kanji": "営業",
    "hiragana": "えいぎょう",
    "korean": "영업",
    "level": "N5_N4"
  },
  {
    "kanji": "英語",
    "hiragana": "えいご",
    "korean": "영어",
    "level": "N5_N4"
  },
  {
    "kanji": "ええ",
    "hiragana": "ええ",
    "korean": "네. 예",
    "level": "N5_N4"
  },
  {
    "kanji": "駅",
    "hiragana": "えき",
    "korean": "역",
    "level": "N5_N4"
  },
  {
    "kanji": "エスカレーター",
    "hiragana": "エスカレーター",
    "korean": "에스컬레이터",
    "level": "N5_N4"
  },
  {
    "kanji": "枝",
    "hiragana": "えだ",
    "korean": "가지",
    "level": "N5_N4"
  },
  {
    "kanji": "選ぶ",
    "hiragana": "えらぶ",
    "korean": "고르다. 뽑다. 선택하다",
    "level": "N5_N4"
  },
  {
    "kanji": "エレベーター",
    "hiragana": "エレベーター",
    "korean": "엘리베이터. 승강기",
    "level": "N5_N4"
  },
  {
    "kanji": "-円",
    "hiragana": "えん",
    "korean": "엔(일본 화폐 단위)",
    "level": "N5_N4"
  },
  {
    "kanji": "鉛筆",
    "hiragana": "えんぴつ",
    "korean": "연필",
    "level": "N5_N4"
  },
  {
    "kanji": "遠慮",
    "hiragana": "えんりょ",
    "korean": "사양. 겸손",
    "level": "N5_N4"
  },
  {
    "kanji": "御-",
    "hiragana": "お-",
    "korean": "경어 접두사. 주로 고유어 앞에 붙음",
    "level": "N5_N4"
  },
  {
    "kanji": "おいしい",
    "hiragana": "おいしい",
    "korean": "맛있다",
    "level": "N5_N4"
  },
  {
    "kanji": "多い",
    "hiragana": "おおい",
    "korean": "많다",
    "level": "N5_N4"
  },
  {
    "kanji": "大きい",
    "hiragana": "おおきい",
    "korean": "크다",
    "level": "N5_N4"
  },
  {
    "kanji": "オートバイ",
    "hiragana": "オートバイ",
    "korean": "오토바이",
    "level": "N5_N4"
  },
  {
    "kanji": "お母さん",
    "hiragana": "おかあさん",
    "korean": "어머니",
    "level": "N5_N4"
  },
  {
    "kanji": "おかえりなさい",
    "hiragana": "おかえりなさい",
    "korean": "가족이 집에 돌아왔을 때 하는 말. 어서 와요",
    "level": "N5_N4"
  },
  {
    "kanji": "おかげ",
    "hiragana": "おかげ",
    "korean": "덕분",
    "level": "N5_N4"
  },
  {
    "kanji": "お菓子",
    "hiragana": "おかし",
    "korean": "과자",
    "level": "N5_N4"
  },
  {
    "kanji": "おかしい",
    "hiragana": "おかしい",
    "korean": "웃기다. 이상하다",
    "level": "N5_N4"
  },
  {
    "kanji": "お金",
    "hiragana": "おかね",
    "korean": "돈",
    "level": "N5_N4"
  },
  {
    "kanji": "起きる",
    "hiragana": "おきる",
    "korean": "일어나다",
    "level": "N5_N4"
  },
  {
    "kanji": "億",
    "hiragana": "おく",
    "korean": "억",
    "level": "N5_N4"
  },
  {
    "kanji": "置く",
    "hiragana": "おく",
    "korean": "두다. 놓다",
    "level": "N5_N4"
  },
  {
    "kanji": "奥さん",
    "hiragana": "おくさん",
    "korean": "부인. 아주머니",
    "level": "N5_N4"
  },
  {
    "kanji": "屋上",
    "hiragana": "おくじょう",
    "korean": "옥상",
    "level": "N5_N4"
  },
  {
    "kanji": "贈(り)物",
    "hiragana": "おくりもの",
    "korean": "선물",
    "level": "N5_N4"
  },
  {
    "kanji": "送る",
    "hiragana": "おくる",
    "korean": "보내다. 부치다. 바래다주다",
    "level": "N5_N4"
  },
  {
    "kanji": "遅れる",
    "hiragana": "おくれる",
    "korean": "늦다. 늦어지다",
    "level": "N5_N4"
  },
  {
    "kanji": "起こす",
    "hiragana": "おこす",
    "korean": "일으키다",
    "level": "N5_N4"
  },
  {
    "kanji": "怒る",
    "hiragana": "おこる",
    "korean": "화내다",
    "level": "N5_N4"
  },
  {
    "kanji": "お酒",
    "hiragana": "おさけ",
    "korean": "술",
    "level": "N5_N4"
  },
  {
    "kanji": "おじ",
    "hiragana": "おじ",
    "korean": "아저씨. 삼촌",
    "level": "N5_N4"
  },
  {
    "kanji": "おじいさん",
    "hiragana": "おじいさん",
    "korean": "할아버지",
    "level": "N5_N4"
  },
  {
    "kanji": "押し入れ",
    "hiragana": "おしいれ",
    "korean": "벽장",
    "level": "N5_N4"
  },
  {
    "kanji": "教える",
    "hiragana": "おしえる",
    "korean": "가르치다",
    "level": "N5_N4"
  },
  {
    "kanji": "おじさん",
    "hiragana": "おじさん",
    "korean": "아저씨",
    "level": "N5_N4"
  },
  {
    "kanji": "お邪魔します",
    "hiragana": "おじゃまします",
    "korean": "남의 집에 들어갈 때 하는 말. 실례합니다",
    "level": "N5_N4"
  },
  {
    "kanji": "押す",
    "hiragana": "おす",
    "korean": "밀다. 누르다",
    "level": "N5_N4"
  },
  {
    "kanji": "遅い",
    "hiragana": "おそい",
    "korean": "늦다. 느리다",
    "level": "N5_N4"
  },
  {
    "kanji": "お宅",
    "hiragana": "おたく",
    "korean": "상대방 집의 높임말. 댁",
    "level": "N5_N4"
  },
  {
    "kanji": "お茶",
    "hiragana": "おちゃ",
    "korean": "차",
    "level": "N5_N4"
  },
  {
    "kanji": "落ちる",
    "hiragana": "おちる",
    "korean": "떨어지다",
    "level": "N5_N4"
  },
  {
    "kanji": "おっしゃる",
    "hiragana": "おっしゃる",
    "korean": "言う의 높임말. 말씀하시다",
    "level": "N5_N4"
  },
  {
    "kanji": "夫",
    "hiragana": "おっと",
    "korean": "남편",
    "level": "N5_N4"
  },
  {
    "kanji": "音",
    "hiragana": "おと",
    "korean": "소리",
    "level": "N5_N4"
  },
  {
    "kanji": "お父さん",
    "hiragana": "おとうさん",
    "korean": "아버지",
    "level": "N5_N4"
  },
  {
    "kanji": "弟",
    "hiragana": "おとうと",
    "korean": "남동생",
    "level": "N5_N4"
  },
  {
    "kanji": "男",
    "hiragana": "おとこ",
    "korean": "남자",
    "level": "N5_N4"
  },
  {
    "kanji": "男の子",
    "hiragana": "おとこのこ",
    "korean": "남자 아이",
    "level": "N5_N4"
  },
  {
    "kanji": "落とし物",
    "hiragana": "おとしもの",
    "korean": "빠뜨린 물건. 분실물. 유실물",
    "level": "N5_N4"
  },
  {
    "kanji": "落とす",
    "hiragana": "おとす",
    "korean": "떨어뜨리다",
    "level": "N5_N4"
  },
  {
    "kanji": "おととい",
    "hiragana": "おととい",
    "korean": "그저께",
    "level": "N5_N4"
  },
  {
    "kanji": "おととし",
    "hiragana": "おととし",
    "korean": "재작년",
    "level": "N5_N4"
  },
  {
    "kanji": "大人",
    "hiragana": "おとな",
    "korean": "어른",
    "level": "N5_N4"
  },
  {
    "kanji": "おとなしい",
    "hiragana": "おとなしい",
    "korean": "떠들거나 장난하지 않고 조용하다. 얌전하다",
    "level": "N5_N4"
  },
  {
    "kanji": "踊り",
    "hiragana": "おどり",
    "korean": "춤. 무용",
    "level": "N5_N4"
  },
  {
    "kanji": "踊る",
    "hiragana": "おどる",
    "korean": "춤추다",
    "level": "N5_N4"
  },
  {
    "kanji": "驚く",
    "hiragana": "おどろく",
    "korean": "놀라다",
    "level": "N5_N4"
  },
  {
    "kanji": "お腹",
    "hiragana": "おなか",
    "korean": "배",
    "level": "N5_N4"
  },
  {
    "kanji": "同じ",
    "hiragana": "おなじ",
    "korean": "같은. 동일한",
    "level": "N5_N4"
  },
  {
    "kanji": "お兄さん",
    "hiragana": "おにいさん",
    "korean": "형. 오빠",
    "level": "N5_N4"
  },
  {
    "kanji": "お姉さん",
    "hiragana": "おねえさん",
    "korean": "누나. 언니",
    "level": "N5_N4"
  },
  {
    "kanji": "おねがいします",
    "hiragana": "おねがいします",
    "korean": "부탁합니다",
    "level": "N5_N4"
  },
  {
    "kanji": "おば",
    "hiragana": "おば",
    "korean": "아주머니",
    "level": "N5_N4"
  },
  {
    "kanji": "おばあさん",
    "hiragana": "おばあさん",
    "korean": "할머니",
    "level": "N5_N4"
  },
  {
    "kanji": "おばさん",
    "hiragana": "おばさん",
    "korean": "아주머니",
    "level": "N5_N4"
  },
  {
    "kanji": "おはようございます",
    "hiragana": "おはようございます",
    "korean": "안녕하세요(아침인사)",
    "level": "N5_N4"
  },
  {
    "kanji": "お久しぶりです",
    "hiragana": "おひさしぶりです",
    "korean": "오래간만입니다",
    "level": "N5_N4"
  },
  {
    "kanji": "お風呂",
    "hiragana": "おふろ",
    "korean": "목욕. 목욕탕",
    "level": "N5_N4"
  },
  {
    "kanji": "覚える",
    "hiragana": "おぼえる",
    "korean": "외우다. 기억하다",
    "level": "N5_N4"
  },
  {
    "kanji": "お前",
    "hiragana": "おまえ",
    "korean": "너",
    "level": "N5_N4"
  },
  {
    "kanji": "お祭(り)",
    "hiragana": "おまつり",
    "korean": "축제 ＝まつり",
    "level": "N5_N4"
  },
  {
    "kanji": "おめでとうございます",
    "hiragana": "おめでとうございます",
    "korean": "축하합니다",
    "level": "N5_N4"
  },
  {
    "kanji": "お目にかかる",
    "hiragana": "おめにかかる",
    "korean": "会う의 낮춤말. 만나뵙다",
    "level": "N5_N4"
  },
  {
    "kanji": "重い",
    "hiragana": "おもい",
    "korean": "무겁다",
    "level": "N5_N4"
  },
  {
    "kanji": "思い出す",
    "hiragana": "おもいだす",
    "korean": "-를 생각해 내다. 상기하다. 떠올리다",
    "level": "N5_N4"
  },
  {
    "kanji": "思う",
    "hiragana": "おもう",
    "korean": "생각하다. 헤아리다. 느끼다",
    "level": "N5_N4"
  },
  {
    "kanji": "おもしろい",
    "hiragana": "おもしろい",
    "korean": "재미있다. 우습다",
    "level": "N5_N4"
  },
  {
    "kanji": "おもちゃ",
    "hiragana": "おもちゃ",
    "korean": "장난감. 완구",
    "level": "N5_N4"
  },
  {
    "kanji": "表",
    "hiragana": "おもて",
    "korean": "표면. 겉",
    "level": "N5_N4"
  },
  {
    "kanji": "おやすみなさい",
    "hiragana": "おやすみなさい",
    "korean": "안녕히 주무세요",
    "level": "N5_N4"
  },
  {
    "kanji": "お休みになる",
    "hiragana": "おやすみになる",
    "korean": "寝る・休む의 높임말. 주무시다. 쉬시다",
    "level": "N5_N4"
  },
  {
    "kanji": "お湯",
    "hiragana": "おゆ",
    "korean": "뜨거운 물. 끓인 물",
    "level": "N5_N4"
  },
  {
    "kanji": "泳ぐ",
    "hiragana": "およぐ",
    "korean": "헤엄치다. 수영을 하다",
    "level": "N5_N4"
  },
  {
    "kanji": "降りる",
    "hiragana": "おりる",
    "korean": "(차에서) 내리다",
    "level": "N5_N4"
  },
  {
    "kanji": "おる",
    "hiragana": "おる",
    "korean": "いる의 낮춤말. 있다",
    "level": "N5_N4"
  },
  {
    "kanji": "折る",
    "hiragana": "おる",
    "korean": "접다. 꺾다. 부러뜨리다",
    "level": "N5_N4"
  },
  {
    "kanji": "俺",
    "hiragana": "おれ",
    "korean": "남자의 자칭. 나",
    "level": "N5_N4"
  },
  {
    "kanji": "折れる",
    "hiragana": "おれる",
    "korean": "접히다. 꺾어지다. 부러지다",
    "level": "N5_N4"
  },
  {
    "kanji": "終わり",
    "hiragana": "おわり",
    "korean": "끝. 마지막",
    "level": "N5_N4"
  },
  {
    "kanji": "終わる",
    "hiragana": "おわる",
    "korean": "끝나다. 마치다",
    "level": "N5_N4"
  },
  {
    "kanji": "音楽",
    "hiragana": "おんがく",
    "korean": "음악",
    "level": "N5_N4"
  },
  {
    "kanji": "女",
    "hiragana": "おんな",
    "korean": "여자",
    "level": "N5_N4"
  },
  {
    "kanji": "女の子",
    "hiragana": "おんなのこ",
    "korean": "여자 아이",
    "level": "N5_N4"
  },
  {
    "kanji": "カーテン",
    "hiragana": "カーテン",
    "korean": "커튼",
    "level": "N5_N4"
  },
  {
    "kanji": "会",
    "hiragana": "かい",
    "korean": "모임. 단체. -회",
    "level": "N5_N4"
  },
  {
    "kanji": "-回",
    "hiragana": "かい",
    "korean": "-회. -번 (횟수)",
    "level": "N5_N4"
  },
  {
    "kanji": "-階",
    "hiragana": "かい",
    "korean": "-층",
    "level": "N5_N4"
  },
  {
    "kanji": "海岸",
    "hiragana": "かいがん",
    "korean": "해안. 바닷가",
    "level": "N5_N4"
  },
  {
    "kanji": "会議",
    "hiragana": "かいぎ",
    "korean": "회의",
    "level": "N5_N4"
  },
  {
    "kanji": "外国",
    "hiragana": "がいこく",
    "korean": "외국",
    "level": "N5_N4"
  },
  {
    "kanji": "会社",
    "hiragana": "かいしゃ",
    "korean": "회사",
    "level": "N5_N4"
  },
  {
    "kanji": "会場",
    "hiragana": "かいじょう",
    "korean": "회장. 모임 장소",
    "level": "N5_N4"
  },
  {
    "kanji": "階段",
    "hiragana": "かいだん",
    "korean": "계단",
    "level": "N5_N4"
  },
  {
    "kanji": "外部",
    "hiragana": "がいぶ",
    "korean": "외부",
    "level": "N5_N4"
  },
  {
    "kanji": "買い物",
    "hiragana": "かいもの",
    "korean": "물건을 삼. 쇼핑. 장보기",
    "level": "N5_N4"
  },
  {
    "kanji": "会話",
    "hiragana": "かいわ",
    "korean": "회화",
    "level": "N5_N4"
  },
  {
    "kanji": "飼う",
    "hiragana": "かう",
    "korean": "(동물을) 기르다. 키우다",
    "level": "N5_N4"
  },
  {
    "kanji": "買う",
    "hiragana": "かう",
    "korean": "사다. 구입하다",
    "level": "N5_N4"
  },
  {
    "kanji": "返す",
    "hiragana": "かえす",
    "korean": "돌려주다",
    "level": "N5_N4"
  },
  {
    "kanji": "帰り",
    "hiragana": "かえり",
    "korean": "돌아가는 길. 귀가",
    "level": "N5_N4"
  },
  {
    "kanji": "帰る",
    "hiragana": "かえる",
    "korean": "(1G) 돌아가다. 돌아오다",
    "level": "N5_N4"
  },
  {
    "kanji": "変える",
    "hiragana": "かえる",
    "korean": "바꾸다",
    "level": "N5_N4"
  },
  {
    "kanji": "顔",
    "hiragana": "かお",
    "korean": "얼굴",
    "level": "N5_N4"
  },
  {
    "kanji": "科学",
    "hiragana": "かがく",
    "korean": "과학",
    "level": "N5_N4"
  },
  {
    "kanji": "鏡",
    "hiragana": "かがみ",
    "korean": "거울",
    "level": "N5_N4"
  },
  {
    "kanji": "かかる",
    "hiragana": "かかる",
    "korean": "(시간이) 걸리다. (돈이) 들다",
    "level": "N5_N4"
  },
  {
    "kanji": "鍵",
    "hiragana": "かぎ",
    "korean": "열쇠",
    "level": "N5_N4"
  },
  {
    "kanji": "書く",
    "hiragana": "かく",
    "korean": "쓰다. 적다",
    "level": "N5_N4"
  },
  {
    "kanji": "学生",
    "hiragana": "がくせい",
    "korean": "학생. (특히 대학생)",
    "level": "N5_N4"
  },
  {
    "kanji": "-か月",
    "hiragana": "かげつ",
    "korean": "-개월",
    "level": "N5_N4"
  },
  {
    "kanji": "かける",
    "hiragana": "かける",
    "korean": "(안경을) 쓰다. 끼다",
    "level": "N5_N4"
  },
  {
    "kanji": "掛ける/懸ける",
    "hiragana": "かける",
    "korean": "걸다. 늘어뜨리다. 달다. 잠그다",
    "level": "N5_N4"
  },
  {
    "kanji": "傘",
    "hiragana": "かさ",
    "korean": "우산",
    "level": "N5_N4"
  },
  {
    "kanji": "飾り",
    "hiragana": "かざり",
    "korean": "꾸밈. 장식",
    "level": "N5_N4"
  },
  {
    "kanji": "飾る",
    "hiragana": "かざる",
    "korean": "장식하다. 꾸미다",
    "level": "N5_N4"
  },
  {
    "kanji": "火事",
    "hiragana": "かじ",
    "korean": "화재. 불",
    "level": "N5_N4"
  },
  {
    "kanji": "かしこまりました",
    "hiragana": "かしこまりました",
    "korean": "잘 알겠습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "歌手",
    "hiragana": "かしゅ",
    "korean": "가수",
    "level": "N5_N4"
  },
  {
    "kanji": "ガス",
    "hiragana": "ガス",
    "korean": "가스",
    "level": "N5_N4"
  },
  {
    "kanji": "貸す",
    "hiragana": "かす",
    "korean": "빌려주다",
    "level": "N5_N4"
  },
  {
    "kanji": "風",
    "hiragana": "かぜ",
    "korean": "바람",
    "level": "N5_N4"
  },
  {
    "kanji": "風邪",
    "hiragana": "かぜ",
    "korean": "감기",
    "level": "N5_N4"
  },
  {
    "kanji": "家族",
    "hiragana": "かぞく",
    "korean": "가족",
    "level": "N5_N4"
  },
  {
    "kanji": "ガソリン",
    "hiragana": "ガソリン",
    "korean": "휘발유",
    "level": "N5_N4"
  },
  {
    "kanji": "ガソリンスタンド",
    "hiragana": "ガソリンスタンド",
    "korean": "주유소",
    "level": "N5_N4"
  },
  {
    "kanji": "肩",
    "hiragana": "かた",
    "korean": "어깨",
    "level": "N5_N4"
  },
  {
    "kanji": "-方",
    "hiragana": "かた",
    "korean": "(-하는)방법",
    "level": "N5_N4"
  },
  {
    "kanji": "方",
    "hiragana": "かた",
    "korean": "분(ひと의 높임말)",
    "level": "N5_N4"
  },
  {
    "kanji": "堅い/固い/硬い",
    "hiragana": "かたい",
    "korean": "딱딱하다. 굳다. 단단하다",
    "level": "N5_N4"
  },
  {
    "kanji": "形",
    "hiragana": "かたち",
    "korean": "모양. 꼴",
    "level": "N5_N4"
  },
  {
    "kanji": "片付ける",
    "hiragana": "かたづける",
    "korean": "치우다. 정돈하다",
    "level": "N5_N4"
  },
  {
    "kanji": "-月",
    "hiragana": "がつ",
    "korean": "-월",
    "level": "N5_N4"
  },
  {
    "kanji": "勝つ",
    "hiragana": "かつ",
    "korean": "이기다. 승리하다",
    "level": "N5_N4"
  },
  {
    "kanji": "かっこいい",
    "hiragana": "かっこいい",
    "korean": "멋있다",
    "level": "N5_N4"
  },
  {
    "kanji": "格好",
    "hiragana": "かっこう",
    "korean": "모습. 꼴",
    "level": "N5_N4"
  },
  {
    "kanji": "学校",
    "hiragana": "がっこう",
    "korean": "학교",
    "level": "N5_N4"
  },
  {
    "kanji": "家庭",
    "hiragana": "かてい",
    "korean": "가정",
    "level": "N5_N4"
  },
  {
    "kanji": "角",
    "hiragana": "かど",
    "korean": "모난 귀퉁이. 구석. 길모퉁이",
    "level": "N5_N4"
  },
  {
    "kanji": "家内",
    "hiragana": "かない",
    "korean": "아내. 집사람 ＝つま",
    "level": "N5_N4"
  },
  {
    "kanji": "悲しい",
    "hiragana": "かなしい",
    "korean": "슬프다",
    "level": "N5_N4"
  },
  {
    "kanji": "必ず",
    "hiragana": "かならず",
    "korean": "반드시. 꼭",
    "level": "N5_N4"
  },
  {
    "kanji": "かなり",
    "hiragana": "かなり",
    "korean": "꽤. 제법. 어지간히. 상당히",
    "level": "N5_N4"
  },
  {
    "kanji": "金持ち",
    "hiragana": "かねもち",
    "korean": "부자. 재산가",
    "level": "N5_N4"
  },
  {
    "kanji": "彼女",
    "hiragana": "かのじょ",
    "korean": "그녀. 여자친구",
    "level": "N5_N4"
  },
  {
    "kanji": "鞄",
    "hiragana": "かばん",
    "korean": "가방",
    "level": "N5_N4"
  },
  {
    "kanji": "花瓶",
    "hiragana": "かびん",
    "korean": "화병. 꽃병",
    "level": "N5_N4"
  },
  {
    "kanji": "かぶる",
    "hiragana": "かぶる",
    "korean": "(모자를) 쓰다",
    "level": "N5_N4"
  },
  {
    "kanji": "壁",
    "hiragana": "かべ",
    "korean": "벽",
    "level": "N5_N4"
  },
  {
    "kanji": "紙",
    "hiragana": "かみ",
    "korean": "종이",
    "level": "N5_N4"
  },
  {
    "kanji": "髪",
    "hiragana": "かみ",
    "korean": "머리카락",
    "level": "N5_N4"
  },
  {
    "kanji": "カメラ",
    "hiragana": "カメラ",
    "korean": "카메라",
    "level": "N5_N4"
  },
  {
    "kanji": "通う",
    "hiragana": "かよう",
    "korean": "다니다",
    "level": "N5_N4"
  },
  {
    "kanji": "火曜日",
    "hiragana": "かようび",
    "korean": "화요일",
    "level": "N5_N4"
  },
  {
    "kanji": "辛い",
    "hiragana": "からい",
    "korean": "맵다",
    "level": "N5_N4"
  },
  {
    "kanji": "ガラス",
    "hiragana": "ガラス",
    "korean": "유리",
    "level": "N5_N4"
  },
  {
    "kanji": "体",
    "hiragana": "からだ",
    "korean": "몸",
    "level": "N5_N4"
  },
  {
    "kanji": "借りる",
    "hiragana": "かりる",
    "korean": "빌리다. 꾸다",
    "level": "N5_N4"
  },
  {
    "kanji": "がる",
    "hiragana": "がる",
    "korean": "형용사를 동사로 바꾸는 접사. …어하다",
    "level": "N5_N4"
  },
  {
    "kanji": "軽い",
    "hiragana": "かるい",
    "korean": "가볍다",
    "level": "N5_N4"
  },
  {
    "kanji": "彼",
    "hiragana": "かれ",
    "korean": "그이. 그 남자",
    "level": "N5_N4"
  },
  {
    "kanji": "カレー",
    "hiragana": "カレー",
    "korean": "카레",
    "level": "N5_N4"
  },
  {
    "kanji": "彼氏",
    "hiragana": "かれし",
    "korean": "남자친구",
    "level": "N5_N4"
  },
  {
    "kanji": "彼ら",
    "hiragana": "かれら",
    "korean": "그들. 그 사람들",
    "level": "N5_N4"
  },
  {
    "kanji": "カレンダー",
    "hiragana": "カレンダー",
    "korean": "달력",
    "level": "N5_N4"
  },
  {
    "kanji": "川",
    "hiragana": "かわ",
    "korean": "강",
    "level": "N5_N4"
  },
  {
    "kanji": "-側",
    "hiragana": "がわ",
    "korean": "-쪽. -측",
    "level": "N5_N4"
  },
  {
    "kanji": "かわいい",
    "hiragana": "かわいい",
    "korean": "귀엽다",
    "level": "N5_N4"
  },
  {
    "kanji": "乾く",
    "hiragana": "かわく",
    "korean": "마르다. 건조해지다",
    "level": "N5_N4"
  },
  {
    "kanji": "代わり",
    "hiragana": "かわり",
    "korean": "(누구+)대신",
    "level": "N5_N4"
  },
  {
    "kanji": "変わる",
    "hiragana": "かわる",
    "korean": "바뀌다",
    "level": "N5_N4"
  },
  {
    "kanji": "-間",
    "hiragana": "かん",
    "korean": "-간",
    "level": "N5_N4"
  },
  {
    "kanji": "考える",
    "hiragana": "かんがえる",
    "korean": "생각하다. 고안하다",
    "level": "N5_N4"
  },
  {
    "kanji": "関係",
    "hiragana": "かんけい",
    "korean": "관계",
    "level": "N5_N4"
  },
  {
    "kanji": "観光",
    "hiragana": "かんこう",
    "korean": "관광",
    "level": "N5_N4"
  },
  {
    "kanji": "漢字",
    "hiragana": "かんじ",
    "korean": "한자",
    "level": "N5_N4"
  },
  {
    "kanji": "簡単な",
    "hiragana": "かんたんな",
    "korean": "간단한",
    "level": "N5_N4"
  },
  {
    "kanji": "頑張る",
    "hiragana": "がんばる",
    "korean": "열심히 하다. 노력하다",
    "level": "N5_N4"
  },
  {
    "kanji": "気",
    "hiragana": "き",
    "korean": "기. 기력. 기운. 느낌",
    "level": "N5_N4"
  },
  {
    "kanji": "木",
    "hiragana": "き",
    "korean": "나무",
    "level": "N5_N4"
  },
  {
    "kanji": "黄色い",
    "hiragana": "きいろい",
    "korean": "노랗다",
    "level": "N5_N4"
  },
  {
    "kanji": "消える",
    "hiragana": "きえる",
    "korean": "꺼지다. 사라지다. 지워지다",
    "level": "N5_N4"
  },
  {
    "kanji": "機会",
    "hiragana": "きかい",
    "korean": "기회",
    "level": "N5_N4"
  },
  {
    "kanji": "機械",
    "hiragana": "きかい",
    "korean": "기계",
    "level": "N5_N4"
  },
  {
    "kanji": "期間",
    "hiragana": "きかん",
    "korean": "기간",
    "level": "N5_N4"
  },
  {
    "kanji": "聞き取り",
    "hiragana": "ききとり",
    "korean": "듣기. 청취",
    "level": "N5_N4"
  },
  {
    "kanji": "聞く",
    "hiragana": "きく",
    "korean": "듣다. 물어보다",
    "level": "N5_N4"
  },
  {
    "kanji": "危険な",
    "hiragana": "きけんな",
    "korean": "위험한",
    "level": "N5_N4"
  },
  {
    "kanji": "聞こえる",
    "hiragana": "きこえる",
    "korean": "들리다",
    "level": "N5_N4"
  },
  {
    "kanji": "汽車",
    "hiragana": "きしゃ",
    "korean": "기차",
    "level": "N5_N4"
  },
  {
    "kanji": "記者",
    "hiragana": "きしゃ",
    "korean": "기자",
    "level": "N5_N4"
  },
  {
    "kanji": "技術",
    "hiragana": "ぎじゅつ",
    "korean": "기술",
    "level": "N5_N4"
  },
  {
    "kanji": "季節",
    "hiragana": "きせつ",
    "korean": "계절",
    "level": "N5_N4"
  },
  {
    "kanji": "規則",
    "hiragana": "きそく",
    "korean": "규칙",
    "level": "N5_N4"
  },
  {
    "kanji": "北",
    "hiragana": "きた",
    "korean": "북쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "ギター",
    "hiragana": "ギター",
    "korean": "기타",
    "level": "N5_N4"
  },
  {
    "kanji": "汚い",
    "hiragana": "きたない",
    "korean": "더럽다",
    "level": "N5_N4"
  },
  {
    "kanji": "喫茶店",
    "hiragana": "きっさてん",
    "korean": "찻집. 다방",
    "level": "N5_N4"
  },
  {
    "kanji": "切手",
    "hiragana": "きって",
    "korean": "우표",
    "level": "N5_N4"
  },
  {
    "kanji": "きっと",
    "hiragana": "きっと",
    "korean": "(미래에) 꼭 (+…할 것이다)",
    "level": "N5_N4"
  },
  {
    "kanji": "切符",
    "hiragana": "きっぷ",
    "korean": "표",
    "level": "N5_N4"
  },
  {
    "kanji": "気に入る",
    "hiragana": "きにいる",
    "korean": "(1G) 마음에 들다",
    "level": "N5_N4"
  },
  {
    "kanji": "昨日",
    "hiragana": "きのう",
    "korean": "어제",
    "level": "N5_N4"
  },
  {
    "kanji": "厳しい",
    "hiragana": "きびしい",
    "korean": "엄하다. 엄격하다",
    "level": "N5_N4"
  },
  {
    "kanji": "気分",
    "hiragana": "きぶん",
    "korean": "기분",
    "level": "N5_N4"
  },
  {
    "kanji": "決まる",
    "hiragana": "きまる",
    "korean": "정해지다. 결정되다",
    "level": "N5_N4"
  },
  {
    "kanji": "君",
    "hiragana": "きみ",
    "korean": "자네. 너",
    "level": "N5_N4"
  },
  {
    "kanji": "決める",
    "hiragana": "きめる",
    "korean": "정하다. 결정하다",
    "level": "N5_N4"
  },
  {
    "kanji": "気持ち",
    "hiragana": "きもち",
    "korean": "마음. 기분",
    "level": "N5_N4"
  },
  {
    "kanji": "着物",
    "hiragana": "きもの",
    "korean": "일본 전통옷",
    "level": "N5_N4"
  },
  {
    "kanji": "客",
    "hiragana": "きゃく",
    "korean": "손님",
    "level": "N5_N4"
  },
  {
    "kanji": "九",
    "hiragana": "きゅう",
    "korean": "구. 아홉",
    "level": "N5_N4"
  },
  {
    "kanji": "急行",
    "hiragana": "きゅうこう",
    "korean": "급행(열차)",
    "level": "N5_N4"
  },
  {
    "kanji": "牛肉",
    "hiragana": "ぎゅうにく",
    "korean": "쇠고기",
    "level": "N5_N4"
  },
  {
    "kanji": "牛乳",
    "hiragana": "ぎゅうにゅう",
    "korean": "우유",
    "level": "N5_N4"
  },
  {
    "kanji": "今日",
    "hiragana": "きょう",
    "korean": "오늘",
    "level": "N5_N4"
  },
  {
    "kanji": "教育",
    "hiragana": "きょういく",
    "korean": "교육",
    "level": "N5_N4"
  },
  {
    "kanji": "教会",
    "hiragana": "きょうかい",
    "korean": "교회",
    "level": "N5_N4"
  },
  {
    "kanji": "教室",
    "hiragana": "きょうしつ",
    "korean": "교실",
    "level": "N5_N4"
  },
  {
    "kanji": "兄弟",
    "hiragana": "きょうだい",
    "korean": "형제",
    "level": "N5_N4"
  },
  {
    "kanji": "興味",
    "hiragana": "きょうみ",
    "korean": "흥미. 관심",
    "level": "N5_N4"
  },
  {
    "kanji": "去年",
    "hiragana": "きょねん",
    "korean": "작년",
    "level": "N5_N4"
  },
  {
    "kanji": "嫌いな",
    "hiragana": "きらいな",
    "korean": "싫어하는",
    "level": "N5_N4"
  },
  {
    "kanji": "切る",
    "hiragana": "きる",
    "korean": "(1G) 자르다. 베다. 끊다",
    "level": "N5_N4"
  },
  {
    "kanji": "着る",
    "hiragana": "きる",
    "korean": "입다",
    "level": "N5_N4"
  },
  {
    "kanji": "きれいな",
    "hiragana": "きれいな",
    "korean": "예쁜. 깨끗한",
    "level": "N5_N4"
  },
  {
    "kanji": "キロ",
    "hiragana": "キロ",
    "korean": "킬로",
    "level": "N5_N4"
  },
  {
    "kanji": "銀行",
    "hiragana": "ぎんこう",
    "korean": "은행",
    "level": "N5_N4"
  },
  {
    "kanji": "近所",
    "hiragana": "きんじょ",
    "korean": "근처. 이웃집",
    "level": "N5_N4"
  },
  {
    "kanji": "金曜日",
    "hiragana": "きんようび",
    "korean": "화요일",
    "level": "N5_N4"
  },
  {
    "kanji": "具合",
    "hiragana": "ぐあい",
    "korean": "(몸)상태. 형편",
    "level": "N5_N4"
  },
  {
    "kanji": "空気",
    "hiragana": "くうき",
    "korean": "공기",
    "level": "N5_N4"
  },
  {
    "kanji": "空港",
    "hiragana": "くうこう",
    "korean": "공항",
    "level": "N5_N4"
  },
  {
    "kanji": "草",
    "hiragana": "くさ",
    "korean": "풀",
    "level": "N5_N4"
  },
  {
    "kanji": "薬",
    "hiragana": "くすり",
    "korean": "약",
    "level": "N5_N4"
  },
  {
    "kanji": "下さい",
    "hiragana": "ください",
    "korean": "주세요",
    "level": "N5_N4"
  },
  {
    "kanji": "下さる",
    "hiragana": "くださる",
    "korean": "くれる의 높임말. (나에게) 주시다",
    "level": "N5_N4"
  },
  {
    "kanji": "果物",
    "hiragana": "くだもの",
    "korean": "과일",
    "level": "N5_N4"
  },
  {
    "kanji": "口",
    "hiragana": "くち",
    "korean": "입",
    "level": "N5_N4"
  },
  {
    "kanji": "靴",
    "hiragana": "くつ",
    "korean": "신발. 구두",
    "level": "N5_N4"
  },
  {
    "kanji": "靴下",
    "hiragana": "くつした",
    "korean": "양말",
    "level": "N5_N4"
  },
  {
    "kanji": "国",
    "hiragana": "くに",
    "korean": "나라",
    "level": "N5_N4"
  },
  {
    "kanji": "首",
    "hiragana": "くび",
    "korean": "목",
    "level": "N5_N4"
  },
  {
    "kanji": "雲",
    "hiragana": "くも",
    "korean": "구름",
    "level": "N5_N4"
  },
  {
    "kanji": "曇(り)",
    "hiragana": "くもり",
    "korean": "흐림",
    "level": "N5_N4"
  },
  {
    "kanji": "曇る",
    "hiragana": "くもる",
    "korean": "흐리다. 흐려지다",
    "level": "N5_N4"
  },
  {
    "kanji": "くらい/ぐらい",
    "hiragana": "くらい/ぐらい",
    "korean": "-정도. -만큼",
    "level": "N5_N4"
  },
  {
    "kanji": "暗い",
    "hiragana": "くらい",
    "korean": "어둡다",
    "level": "N5_N4"
  },
  {
    "kanji": "クラス",
    "hiragana": "クラス",
    "korean": "클래스. 반. 학급",
    "level": "N5_N4"
  },
  {
    "kanji": "比べる",
    "hiragana": "くらべる",
    "korean": "비교하다",
    "level": "N5_N4"
  },
  {
    "kanji": "グラム",
    "hiragana": "グラム",
    "korean": "그램",
    "level": "N5_N4"
  },
  {
    "kanji": "来る",
    "hiragana": "くる",
    "korean": "오다",
    "level": "N5_N4"
  },
  {
    "kanji": "苦しい",
    "hiragana": "くるしい",
    "korean": "괴롭다. 고통스럽다",
    "level": "N5_N4"
  },
  {
    "kanji": "車",
    "hiragana": "くるま",
    "korean": "수레의 총칭. 차",
    "level": "N5_N4"
  },
  {
    "kanji": "くれる",
    "hiragana": "くれる",
    "korean": "(나에게) 주다",
    "level": "N5_N4"
  },
  {
    "kanji": "暮れる",
    "hiragana": "くれる",
    "korean": "(날이) 저물다. (해가) 지다",
    "level": "N5_N4"
  },
  {
    "kanji": "黒い",
    "hiragana": "くろい",
    "korean": "검다. 까맣다",
    "level": "N5_N4"
  },
  {
    "kanji": "-君",
    "hiragana": "くん",
    "korean": "-군 (호칭)",
    "level": "N5_N4"
  },
  {
    "kanji": "毛",
    "hiragana": "け",
    "korean": "털",
    "level": "N5_N4"
  },
  {
    "kanji": "計画",
    "hiragana": "けいかく",
    "korean": "계획",
    "level": "N5_N4"
  },
  {
    "kanji": "経験",
    "hiragana": "けいけん",
    "korean": "경험",
    "level": "N5_N4"
  },
  {
    "kanji": "経済",
    "hiragana": "けいざい",
    "korean": "경제",
    "level": "N5_N4"
  },
  {
    "kanji": "警察",
    "hiragana": "けいさつ",
    "korean": "경찰",
    "level": "N5_N4"
  },
  {
    "kanji": "ケーキ",
    "hiragana": "ケーキ",
    "korean": "케이크",
    "level": "N5_N4"
  },
  {
    "kanji": "ゲーム",
    "hiragana": "ゲーム",
    "korean": "게임",
    "level": "N5_N4"
  },
  {
    "kanji": "怪我",
    "hiragana": "けが",
    "korean": "상처. 부상",
    "level": "N5_N4"
  },
  {
    "kanji": "今朝",
    "hiragana": "けさ",
    "korean": "오늘 아침",
    "level": "N5_N4"
  },
  {
    "kanji": "景色",
    "hiragana": "けしき",
    "korean": "경치. 풍경",
    "level": "N5_N4"
  },
  {
    "kanji": "消しゴム",
    "hiragana": "けしゴム",
    "korean": "지우개",
    "level": "N5_N4"
  },
  {
    "kanji": "下宿",
    "hiragana": "げしゅく",
    "korean": "하숙. 자취",
    "level": "N5_N4"
  },
  {
    "kanji": "消す",
    "hiragana": "けす",
    "korean": "끄다. 지우다",
    "level": "N5_N4"
  },
  {
    "kanji": "結構です",
    "hiragana": "けっこうです",
    "korean": "거절할 때 쓰는 말. 됐습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "結婚",
    "hiragana": "けっこん",
    "korean": "결혼",
    "level": "N5_N4"
  },
  {
    "kanji": "決して",
    "hiragana": "けっして",
    "korean": "결코. 절대로",
    "level": "N5_N4"
  },
  {
    "kanji": "欠席",
    "hiragana": "けっせき",
    "korean": "결석",
    "level": "N5_N4"
  },
  {
    "kanji": "月曜日",
    "hiragana": "げつようび",
    "korean": "화요일",
    "level": "N5_N4"
  },
  {
    "kanji": "けれども",
    "hiragana": "けれども",
    "korean": "하지만. 그렇지만",
    "level": "N5_N4"
  },
  {
    "kanji": "-軒",
    "hiragana": "けん",
    "korean": "-채 (집을 세는 단위)",
    "level": "N5_N4"
  },
  {
    "kanji": "原因",
    "hiragana": "げんいん",
    "korean": "원인",
    "level": "N5_N4"
  },
  {
    "kanji": "喧嘩",
    "hiragana": "けんか",
    "korean": "싸움",
    "level": "N5_N4"
  },
  {
    "kanji": "玄関",
    "hiragana": "げんかん",
    "korean": "현관",
    "level": "N5_N4"
  },
  {
    "kanji": "元気な",
    "hiragana": "げんきな",
    "korean": "건강한. 잘 있는",
    "level": "N5_N4"
  },
  {
    "kanji": "研究",
    "hiragana": "けんきゅう",
    "korean": "연구",
    "level": "N5_N4"
  },
  {
    "kanji": "見物",
    "hiragana": "けんぶつ",
    "korean": "구경",
    "level": "N5_N4"
  },
  {
    "kanji": "-個",
    "hiragana": "こ",
    "korean": "-개",
    "level": "N5_N4"
  },
  {
    "kanji": "五",
    "hiragana": "ご",
    "korean": "오. 다섯",
    "level": "N5_N4"
  },
  {
    "kanji": "御-",
    "hiragana": "ご-",
    "korean": "경어 접두사. 주로 한자어 앞에 붙음",
    "level": "N5_N4"
  },
  {
    "kanji": "-語",
    "hiragana": "ご",
    "korean": "-어(언어)",
    "level": "N5_N4"
  },
  {
    "kanji": "子",
    "hiragana": "こ",
    "korean": "아이",
    "level": "N5_N4"
  },
  {
    "kanji": "こう",
    "hiragana": "こう",
    "korean": "이렇게",
    "level": "N5_N4"
  },
  {
    "kanji": "公園",
    "hiragana": "こうえん",
    "korean": "공원",
    "level": "N5_N4"
  },
  {
    "kanji": "郊外",
    "hiragana": "こうがい",
    "korean": "교외",
    "level": "N5_N4"
  },
  {
    "kanji": "講義",
    "hiragana": "こうぎ",
    "korean": "강의",
    "level": "N5_N4"
  },
  {
    "kanji": "工業",
    "hiragana": "こうぎょう",
    "korean": "공업",
    "level": "N5_N4"
  },
  {
    "kanji": "高校",
    "hiragana": "こうこう",
    "korean": "고등학교",
    "level": "N5_N4"
  },
  {
    "kanji": "交差点",
    "hiragana": "こうさてん",
    "korean": "교차로. 네거리",
    "level": "N5_N4"
  },
  {
    "kanji": "工事",
    "hiragana": "こうじ",
    "korean": "공사",
    "level": "N5_N4"
  },
  {
    "kanji": "工場",
    "hiragana": "こうじょう",
    "korean": "공장",
    "level": "N5_N4"
  },
  {
    "kanji": "紅茶",
    "hiragana": "こうちゃ",
    "korean": "홍차",
    "level": "N5_N4"
  },
  {
    "kanji": "校長",
    "hiragana": "こうちょう",
    "korean": "교장",
    "level": "N5_N4"
  },
  {
    "kanji": "交通",
    "hiragana": "こうつう",
    "korean": "교통",
    "level": "N5_N4"
  },
  {
    "kanji": "講堂",
    "hiragana": "こうどう",
    "korean": "강당",
    "level": "N5_N4"
  },
  {
    "kanji": "交番",
    "hiragana": "こうばん",
    "korean": "파출소",
    "level": "N5_N4"
  },
  {
    "kanji": "公務員",
    "hiragana": "こうむいん",
    "korean": "공무원",
    "level": "N5_N4"
  },
  {
    "kanji": "声",
    "hiragana": "こえ",
    "korean": "소리",
    "level": "N5_N4"
  },
  {
    "kanji": "コート",
    "hiragana": "コート",
    "korean": "코트",
    "level": "N5_N4"
  },
  {
    "kanji": "コーヒー",
    "hiragana": "コーヒー",
    "korean": "커피",
    "level": "N5_N4"
  },
  {
    "kanji": "氷",
    "hiragana": "こおり",
    "korean": "얼음",
    "level": "N5_N4"
  },
  {
    "kanji": "国際",
    "hiragana": "こくさい",
    "korean": "국제",
    "level": "N5_N4"
  },
  {
    "kanji": "国産",
    "hiragana": "こくさん",
    "korean": "국산",
    "level": "N5_N4"
  },
  {
    "kanji": "国民",
    "hiragana": "こくみん",
    "korean": "국민",
    "level": "N5_N4"
  },
  {
    "kanji": "国立",
    "hiragana": "こくりつ",
    "korean": "국립",
    "level": "N5_N4"
  },
  {
    "kanji": "ここ",
    "hiragana": "ここ",
    "korean": "여기",
    "level": "N5_N4"
  },
  {
    "kanji": "午後",
    "hiragana": "ごご",
    "korean": "오후",
    "level": "N5_N4"
  },
  {
    "kanji": "九日",
    "hiragana": "ここのか",
    "korean": "9일",
    "level": "N5_N4"
  },
  {
    "kanji": "九つ",
    "hiragana": "ここのつ",
    "korean": "아홉 개",
    "level": "N5_N4"
  },
  {
    "kanji": "心",
    "hiragana": "こころ",
    "korean": "마음",
    "level": "N5_N4"
  },
  {
    "kanji": "故障",
    "hiragana": "こしょう",
    "korean": "고장",
    "level": "N5_N4"
  },
  {
    "kanji": "個人",
    "hiragana": "こじん",
    "korean": "개인",
    "level": "N5_N4"
  },
  {
    "kanji": "午前",
    "hiragana": "ごぜん",
    "korean": "오전",
    "level": "N5_N4"
  },
  {
    "kanji": "ご存知だ",
    "hiragana": "ごぞんじだ",
    "korean": "知っている의 높임말. 알고 계시다",
    "level": "N5_N4"
  },
  {
    "kanji": "答(え)",
    "hiragana": "こたえ",
    "korean": "대답. 정답. 답안",
    "level": "N5_N4"
  },
  {
    "kanji": "答える",
    "hiragana": "こたえる",
    "korean": "대답하다",
    "level": "N5_N4"
  },
  {
    "kanji": "御馳走",
    "hiragana": "ごちそう",
    "korean": "손님을 대접함. 진수성찬",
    "level": "N5_N4"
  },
  {
    "kanji": "ごちそうさまでした",
    "hiragana": "ごちそうさまでした",
    "korean": "잘 먹었습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "こちら",
    "hiragana": "こちら",
    "korean": "이쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "こっち",
    "hiragana": "こっち",
    "korean": "이쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "コップ",
    "hiragana": "コップ",
    "korean": "컵",
    "level": "N5_N4"
  },
  {
    "kanji": "事",
    "hiragana": "こと",
    "korean": "일. 것. 사항. 사실",
    "level": "N5_N4"
  },
  {
    "kanji": "今年",
    "hiragana": "ことし",
    "korean": "올해",
    "level": "N5_N4"
  },
  {
    "kanji": "言葉",
    "hiragana": "ことば",
    "korean": "말. 언어",
    "level": "N5_N4"
  },
  {
    "kanji": "子供",
    "hiragana": "こども",
    "korean": "아이. 자식",
    "level": "N5_N4"
  },
  {
    "kanji": "小鳥",
    "hiragana": "ことり",
    "korean": "작은 새",
    "level": "N5_N4"
  },
  {
    "kanji": "この",
    "hiragana": "この",
    "korean": "이",
    "level": "N5_N4"
  },
  {
    "kanji": "この間",
    "hiragana": "このあいだ",
    "korean": "그 전에. 예전에",
    "level": "N5_N4"
  },
  {
    "kanji": "この頃",
    "hiragana": "このごろ",
    "korean": "요즘",
    "level": "N5_N4"
  },
  {
    "kanji": "御飯",
    "hiragana": "ごはん",
    "korean": "밥",
    "level": "N5_N4"
  },
  {
    "kanji": "コピー",
    "hiragana": "コピー",
    "korean": "복사",
    "level": "N5_N4"
  },
  {
    "kanji": "細かい",
    "hiragana": "こまかい",
    "korean": "잘다. 작다. 미세하다",
    "level": "N5_N4"
  },
  {
    "kanji": "困る",
    "hiragana": "こまる",
    "korean": "곤란하다",
    "level": "N5_N4"
  },
  {
    "kanji": "ごみ",
    "hiragana": "ごみ",
    "korean": "쓰레기. 티끌. 먼지",
    "level": "N5_N4"
  },
  {
    "kanji": "込む",
    "hiragana": "こむ",
    "korean": "혼잡하다. 붐비다",
    "level": "N5_N4"
  },
  {
    "kanji": "米",
    "hiragana": "こめ",
    "korean": "쌀",
    "level": "N5_N4"
  },
  {
    "kanji": "ご覧になる",
    "hiragana": "ごらんになる",
    "korean": "見る의 높임말. 보시다",
    "level": "N5_N4"
  },
  {
    "kanji": "これ",
    "hiragana": "これ",
    "korean": "이것",
    "level": "N5_N4"
  },
  {
    "kanji": "これから",
    "hiragana": "これから",
    "korean": "이제부터. 앞으로",
    "level": "N5_N4"
  },
  {
    "kanji": "-頃",
    "hiragana": "ごろ",
    "korean": "-경. -쯤",
    "level": "N5_N4"
  },
  {
    "kanji": "転ぶ",
    "hiragana": "ころぶ",
    "korean": "넘어지다",
    "level": "N5_N4"
  },
  {
    "kanji": "怖い",
    "hiragana": "こわい",
    "korean": "무섭다. 두렵다",
    "level": "N5_N4"
  },
  {
    "kanji": "壊す",
    "hiragana": "こわす",
    "korean": "망가뜨리다. 부수다. 무너뜨리다",
    "level": "N5_N4"
  },
  {
    "kanji": "壊れる",
    "hiragana": "こわれる",
    "korean": "망가지다. 부서지다. 무너지다",
    "level": "N5_N4"
  },
  {
    "kanji": "今回",
    "hiragana": "こんかい",
    "korean": "이번",
    "level": "N5_N4"
  },
  {
    "kanji": "今月",
    "hiragana": "こんげつ",
    "korean": "이번달",
    "level": "N5_N4"
  },
  {
    "kanji": "コンサート",
    "hiragana": "コンサート",
    "korean": "콘서트",
    "level": "N5_N4"
  },
  {
    "kanji": "今週",
    "hiragana": "こんしゅう",
    "korean": "이번주",
    "level": "N5_N4"
  },
  {
    "kanji": "今度",
    "hiragana": "こんど",
    "korean": "이번. 이 다음",
    "level": "N5_N4"
  },
  {
    "kanji": "こんな",
    "hiragana": "こんな",
    "korean": "이런",
    "level": "N5_N4"
  },
  {
    "kanji": "こんなに",
    "hiragana": "こんなに",
    "korean": "이렇게(도). 이렇게(까지)",
    "level": "N5_N4"
  },
  {
    "kanji": "こんにちは",
    "hiragana": "こんにちは",
    "korean": "안녕하세요(낮인사)",
    "level": "N5_N4"
  },
  {
    "kanji": "今晩",
    "hiragana": "こんばん",
    "korean": "오늘 밤",
    "level": "N5_N4"
  },
  {
    "kanji": "こんばんは",
    "hiragana": "こんばんは",
    "korean": "안녕하세요(저녁인사)",
    "level": "N5_N4"
  },
  {
    "kanji": "コンピューター",
    "hiragana": "コンピューター",
    "korean": "컴퓨터",
    "level": "N5_N4"
  },
  {
    "kanji": "今夜",
    "hiragana": "こんや",
    "korean": "오늘 밤",
    "level": "N5_N4"
  },
  {
    "kanji": "-歳",
    "hiragana": "さい",
    "korean": "-살. -세",
    "level": "N5_N4"
  },
  {
    "kanji": "最近",
    "hiragana": "さいきん",
    "korean": "최근. 요즘",
    "level": "N5_N4"
  },
  {
    "kanji": "最後",
    "hiragana": "さいご",
    "korean": "최후. 마지막. 맨 뒤",
    "level": "N5_N4"
  },
  {
    "kanji": "最初",
    "hiragana": "さいしょ",
    "korean": "최초. 처음",
    "level": "N5_N4"
  },
  {
    "kanji": "財布",
    "hiragana": "さいふ",
    "korean": "지갑",
    "level": "N5_N4"
  },
  {
    "kanji": "サイン",
    "hiragana": "サイン",
    "korean": "사인",
    "level": "N5_N4"
  },
  {
    "kanji": "坂",
    "hiragana": "さか",
    "korean": "비탈길. 고개",
    "level": "N5_N4"
  },
  {
    "kanji": "探す/捜す",
    "hiragana": "さがす",
    "korean": "찾다",
    "level": "N5_N4"
  },
  {
    "kanji": "魚",
    "hiragana": "さかな",
    "korean": "물고기. 생선",
    "level": "N5_N4"
  },
  {
    "kanji": "盛んな",
    "hiragana": "さかんな",
    "korean": "성행한",
    "level": "N5_N4"
  },
  {
    "kanji": "先",
    "hiragana": "さき",
    "korean": "앞부분. 선두. 먼저",
    "level": "N5_N4"
  },
  {
    "kanji": "咲く",
    "hiragana": "さく",
    "korean": "(꽃이) 피다",
    "level": "N5_N4"
  },
  {
    "kanji": "作品",
    "hiragana": "さくひん",
    "korean": "작품",
    "level": "N5_N4"
  },
  {
    "kanji": "作文",
    "hiragana": "さくぶん",
    "korean": "작문",
    "level": "N5_N4"
  },
  {
    "kanji": "桜",
    "hiragana": "さくら",
    "korean": "벚나무. 벚꽃",
    "level": "N5_N4"
  },
  {
    "kanji": "差し上げる",
    "hiragana": "さしあげる",
    "korean": "あげる의 낮춤말. 드리다",
    "level": "N5_N4"
  },
  {
    "kanji": "差す",
    "hiragana": "さす",
    "korean": "(우산을) 쓰다. (햇볕이) 비치다",
    "level": "N5_N4"
  },
  {
    "kanji": "させる",
    "hiragana": "させる",
    "korean": "시키다. 하게 만들다",
    "level": "N5_N4"
  },
  {
    "kanji": "さっき",
    "hiragana": "さっき",
    "korean": "아까. 조금 전에",
    "level": "N5_N4"
  },
  {
    "kanji": "雑誌",
    "hiragana": "ざっし",
    "korean": "잡지",
    "level": "N5_N4"
  },
  {
    "kanji": "砂糖",
    "hiragana": "さとう",
    "korean": "설탕",
    "level": "N5_N4"
  },
  {
    "kanji": "寂しい",
    "hiragana": "さびしい",
    "korean": "외롭다. 쓸쓸하다",
    "level": "N5_N4"
  },
  {
    "kanji": "-様",
    "hiragana": "さま",
    "korean": "-님",
    "level": "N5_N4"
  },
  {
    "kanji": "寒い",
    "hiragana": "さむい",
    "korean": "춥다",
    "level": "N5_N4"
  },
  {
    "kanji": "さようなら",
    "hiragana": "さようなら",
    "korean": "안녕히 가세요. 안녕히 계세요",
    "level": "N5_N4"
  },
  {
    "kanji": "サラダ",
    "hiragana": "サラダ",
    "korean": "샐러드",
    "level": "N5_N4"
  },
  {
    "kanji": "される",
    "hiragana": "される",
    "korean": "する의 수동형. 당하다. 받다. 되다",
    "level": "N5_N4"
  },
  {
    "kanji": "騒ぐ",
    "hiragana": "さわぐ",
    "korean": "떠들다",
    "level": "N5_N4"
  },
  {
    "kanji": "触る",
    "hiragana": "さわる",
    "korean": "만지다. 손을 대다",
    "level": "N5_N4"
  },
  {
    "kanji": "さん",
    "hiragana": "さん",
    "korean": "-씨",
    "level": "N5_N4"
  },
  {
    "kanji": "三",
    "hiragana": "さん",
    "korean": "삼. 셋",
    "level": "N5_N4"
  },
  {
    "kanji": "産業",
    "hiragana": "さんぎょう",
    "korean": "산업",
    "level": "N5_N4"
  },
  {
    "kanji": "算数",
    "hiragana": "さんすう",
    "korean": "산수. 초등 수학",
    "level": "N5_N4"
  },
  {
    "kanji": "賛成",
    "hiragana": "さんせい",
    "korean": "찬성",
    "level": "N5_N4"
  },
  {
    "kanji": "サンダル",
    "hiragana": "サンダル",
    "korean": "샌들",
    "level": "N5_N4"
  },
  {
    "kanji": "サンドイッチ",
    "hiragana": "サンドイッチ",
    "korean": "샌드위치",
    "level": "N5_N4"
  },
  {
    "kanji": "残念な",
    "hiragana": "ざんねんな",
    "korean": "유감스러운. 아쉬운",
    "level": "N5_N4"
  },
  {
    "kanji": "散歩",
    "hiragana": "さんぽ",
    "korean": "산책",
    "level": "N5_N4"
  },
  {
    "kanji": "四",
    "hiragana": "し",
    "korean": "사. 넷",
    "level": "N5_N4"
  },
  {
    "kanji": "市",
    "hiragana": "し",
    "korean": "시. 도시",
    "level": "N5_N4"
  },
  {
    "kanji": "字",
    "hiragana": "じ",
    "korean": "글자. 글씨",
    "level": "N5_N4"
  },
  {
    "kanji": "-時",
    "hiragana": "じ",
    "korean": "-시",
    "level": "N5_N4"
  },
  {
    "kanji": "試合",
    "hiragana": "しあい",
    "korean": "경기. 시합",
    "level": "N5_N4"
  },
  {
    "kanji": "塩",
    "hiragana": "しお",
    "korean": "소금",
    "level": "N5_N4"
  },
  {
    "kanji": "しか",
    "hiragana": "しか",
    "korean": "-밖에(+부정문)",
    "level": "N5_N4"
  },
  {
    "kanji": "しかし",
    "hiragana": "しかし",
    "korean": "그러나",
    "level": "N5_N4"
  },
  {
    "kanji": "仕方",
    "hiragana": "しかた",
    "korean": "하는 방법. 수단",
    "level": "N5_N4"
  },
  {
    "kanji": "仕方ない",
    "hiragana": "しかたない",
    "korean": "어쩔 수 없다. 할 수 없다",
    "level": "N5_N4"
  },
  {
    "kanji": "叱る",
    "hiragana": "しかる",
    "korean": "야단치다. 꾸짖다",
    "level": "N5_N4"
  },
  {
    "kanji": "時間",
    "hiragana": "じかん",
    "korean": "시간",
    "level": "N5_N4"
  },
  {
    "kanji": "試験",
    "hiragana": "しけん",
    "korean": "시험",
    "level": "N5_N4"
  },
  {
    "kanji": "事故",
    "hiragana": "じこ",
    "korean": "사고",
    "level": "N5_N4"
  },
  {
    "kanji": "仕事",
    "hiragana": "しごと",
    "korean": "일. 업무",
    "level": "N5_N4"
  },
  {
    "kanji": "辞書",
    "hiragana": "じしょ",
    "korean": "사전",
    "level": "N5_N4"
  },
  {
    "kanji": "地震",
    "hiragana": "じしん",
    "korean": "지진",
    "level": "N5_N4"
  },
  {
    "kanji": "静かな",
    "hiragana": "しずかな",
    "korean": "조용한",
    "level": "N5_N4"
  },
  {
    "kanji": "下",
    "hiragana": "した",
    "korean": "아래. 밑",
    "level": "N5_N4"
  },
  {
    "kanji": "舌",
    "hiragana": "した",
    "korean": "혀",
    "level": "N5_N4"
  },
  {
    "kanji": "時代",
    "hiragana": "じだい",
    "korean": "시대",
    "level": "N5_N4"
  },
  {
    "kanji": "したがる",
    "hiragana": "したがる",
    "korean": "하고 싶어하다",
    "level": "N5_N4"
  },
  {
    "kanji": "下着",
    "hiragana": "したぎ",
    "korean": "속옷. 내의",
    "level": "N5_N4"
  },
  {
    "kanji": "支度/仕度",
    "hiragana": "したく",
    "korean": "채비. 준비",
    "level": "N5_N4"
  },
  {
    "kanji": "親しい",
    "hiragana": "したしい",
    "korean": "친하다. 사이가 좋다",
    "level": "N5_N4"
  },
  {
    "kanji": "七",
    "hiragana": "しち",
    "korean": "칠. 일곱",
    "level": "N5_N4"
  },
  {
    "kanji": "しっかり",
    "hiragana": "しっかり",
    "korean": "단단히. 꼭. 똑똑히. 정신 차려서. 확",
    "level": "N5_N4"
  },
  {
    "kanji": "失敗",
    "hiragana": "しっぱい",
    "korean": "실패",
    "level": "N5_N4"
  },
  {
    "kanji": "質問",
    "hiragana": "しつもん",
    "korean": "질문",
    "level": "N5_N4"
  },
  {
    "kanji": "失礼",
    "hiragana": "しつれい",
    "korean": "실례",
    "level": "N5_N4"
  },
  {
    "kanji": "辞典",
    "hiragana": "じてん",
    "korean": "사전",
    "level": "N5_N4"
  },
  {
    "kanji": "自転車",
    "hiragana": "じてんしゃ",
    "korean": "자전거",
    "level": "N5_N4"
  },
  {
    "kanji": "自動",
    "hiragana": "じどう",
    "korean": "자동",
    "level": "N5_N4"
  },
  {
    "kanji": "自動車",
    "hiragana": "じどうしゃ",
    "korean": "자동차",
    "level": "N5_N4"
  },
  {
    "kanji": "品物",
    "hiragana": "しなもの",
    "korean": "물품. 상품",
    "level": "N5_N4"
  },
  {
    "kanji": "死ぬ",
    "hiragana": "しぬ",
    "korean": "죽다",
    "level": "N5_N4"
  },
  {
    "kanji": "支払(い)",
    "hiragana": "しはらい",
    "korean": "지불. 지급",
    "level": "N5_N4"
  },
  {
    "kanji": "自分",
    "hiragana": "じぶん",
    "korean": "자기. 자신",
    "level": "N5_N4"
  },
  {
    "kanji": "島",
    "hiragana": "しま",
    "korean": "섬",
    "level": "N5_N4"
  },
  {
    "kanji": "姉妹",
    "hiragana": "しまい",
    "korean": "자매",
    "level": "N5_N4"
  },
  {
    "kanji": "しまう",
    "hiragana": "しまう",
    "korean": "끝마치다. 치우다. 안에 넣다. …해 버리다",
    "level": "N5_N4"
  },
  {
    "kanji": "閉まる",
    "hiragana": "しまる",
    "korean": "닫히다",
    "level": "N5_N4"
  },
  {
    "kanji": "市民",
    "hiragana": "しみん",
    "korean": "시민",
    "level": "N5_N4"
  },
  {
    "kanji": "事務所",
    "hiragana": "じむしょ",
    "korean": "사무소",
    "level": "N5_N4"
  },
  {
    "kanji": "締める",
    "hiragana": "しめる",
    "korean": "(넥타이를) 매다. 조이다. 조르다",
    "level": "N5_N4"
  },
  {
    "kanji": "閉める",
    "hiragana": "しめる",
    "korean": "닫다",
    "level": "N5_N4"
  },
  {
    "kanji": "じゃ(あ)",
    "hiragana": "じゃ(あ)",
    "korean": "그럼 ＝では",
    "level": "N5_N4"
  },
  {
    "kanji": "社会",
    "hiragana": "しゃかい",
    "korean": "사회",
    "level": "N5_N4"
  },
  {
    "kanji": "写真",
    "hiragana": "しゃしん",
    "korean": "사진",
    "level": "N5_N4"
  },
  {
    "kanji": "社長",
    "hiragana": "しゃちょう",
    "korean": "사장",
    "level": "N5_N4"
  },
  {
    "kanji": "シャツ",
    "hiragana": "シャツ",
    "korean": "셔츠",
    "level": "N5_N4"
  },
  {
    "kanji": "邪魔",
    "hiragana": "じゃま",
    "korean": "방해. 장애",
    "level": "N5_N4"
  },
  {
    "kanji": "邪魔な",
    "hiragana": "じゃまな",
    "korean": "방해가 되는. 귀찮은",
    "level": "N5_N4"
  },
  {
    "kanji": "ジャム",
    "hiragana": "ジャム",
    "korean": "잼",
    "level": "N5_N4"
  },
  {
    "kanji": "シャワー",
    "hiragana": "シャワー",
    "korean": "샤워",
    "level": "N5_N4"
  },
  {
    "kanji": "自由",
    "hiragana": "じゆう",
    "korean": "자유",
    "level": "N5_N4"
  },
  {
    "kanji": "十",
    "hiragana": "じゅう",
    "korean": "십. 열",
    "level": "N5_N4"
  },
  {
    "kanji": "-中",
    "hiragana": "じゅう",
    "korean": "온-. -내내 (장소 기간 전체에)",
    "level": "N5_N4"
  },
  {
    "kanji": "習慣",
    "hiragana": "しゅうかん",
    "korean": "습관",
    "level": "N5_N4"
  },
  {
    "kanji": "週間",
    "hiragana": "しゅうかん",
    "korean": "주간",
    "level": "N5_N4"
  },
  {
    "kanji": "-週間",
    "hiragana": "しゅうかん",
    "korean": "-주일. -주간",
    "level": "N5_N4"
  },
  {
    "kanji": "住所",
    "hiragana": "じゅうしょ",
    "korean": "주소",
    "level": "N5_N4"
  },
  {
    "kanji": "ジュース",
    "hiragana": "ジュース",
    "korean": "주스",
    "level": "N5_N4"
  },
  {
    "kanji": "柔道",
    "hiragana": "じゅうどう",
    "korean": "유도",
    "level": "N5_N4"
  },
  {
    "kanji": "自由な",
    "hiragana": "じゆうな",
    "korean": "자유로운",
    "level": "N5_N4"
  },
  {
    "kanji": "十分/充分",
    "hiragana": "じゅうぶん",
    "korean": "충분히",
    "level": "N5_N4"
  },
  {
    "kanji": "十分な/充分な",
    "hiragana": "じゅうぶんな",
    "korean": "충분한",
    "level": "N5_N4"
  },
  {
    "kanji": "授業",
    "hiragana": "じゅぎょう",
    "korean": "수업",
    "level": "N5_N4"
  },
  {
    "kanji": "宿題",
    "hiragana": "しゅくだい",
    "korean": "숙제",
    "level": "N5_N4"
  },
  {
    "kanji": "主人",
    "hiragana": "しゅじん",
    "korean": "주인. 남편",
    "level": "N5_N4"
  },
  {
    "kanji": "出席",
    "hiragana": "しゅっせき",
    "korean": "출석",
    "level": "N5_N4"
  },
  {
    "kanji": "出発",
    "hiragana": "しゅっぱつ",
    "korean": "출발",
    "level": "N5_N4"
  },
  {
    "kanji": "趣味",
    "hiragana": "しゅみ",
    "korean": "취미",
    "level": "N5_N4"
  },
  {
    "kanji": "準備",
    "hiragana": "じゅんび",
    "korean": "준비",
    "level": "N5_N4"
  },
  {
    "kanji": "-場",
    "hiragana": "じょう/-ば",
    "korean": "-장 (장소)",
    "level": "N5_N4"
  },
  {
    "kanji": "紹介",
    "hiragana": "しょうかい",
    "korean": "소개",
    "level": "N5_N4"
  },
  {
    "kanji": "正月",
    "hiragana": "しょうがつ",
    "korean": "정월. 설날",
    "level": "N5_N4"
  },
  {
    "kanji": "小学校",
    "hiragana": "しょうがっこう",
    "korean": "소학교. 초등학교",
    "level": "N5_N4"
  },
  {
    "kanji": "上手な",
    "hiragana": "じょうずな",
    "korean": "잘하는. 능숙한",
    "level": "N5_N4"
  },
  {
    "kanji": "小説",
    "hiragana": "しょうせつ",
    "korean": "소설",
    "level": "N5_N4"
  },
  {
    "kanji": "招待",
    "hiragana": "しょうたい",
    "korean": "초대. 초청",
    "level": "N5_N4"
  },
  {
    "kanji": "丈夫な",
    "hiragana": "じょうぶな",
    "korean": "튼튼한",
    "level": "N5_N4"
  },
  {
    "kanji": "醬油",
    "hiragana": "しょうゆ",
    "korean": "간장",
    "level": "N5_N4"
  },
  {
    "kanji": "将来",
    "hiragana": "しょうらい",
    "korean": "장래. 미래",
    "level": "N5_N4"
  },
  {
    "kanji": "食事",
    "hiragana": "しょくじ",
    "korean": "식사",
    "level": "N5_N4"
  },
  {
    "kanji": "食堂",
    "hiragana": "しょくどう",
    "korean": "식당",
    "level": "N5_N4"
  },
  {
    "kanji": "食料品",
    "hiragana": "しょくりょうひん",
    "korean": "식료품",
    "level": "N5_N4"
  },
  {
    "kanji": "女性",
    "hiragana": "じょせい",
    "korean": "여성",
    "level": "N5_N4"
  },
  {
    "kanji": "知らせる",
    "hiragana": "しらせる",
    "korean": "알리다",
    "level": "N5_N4"
  },
  {
    "kanji": "調べる",
    "hiragana": "しらべる",
    "korean": "알아보다. 조사하다",
    "level": "N5_N4"
  },
  {
    "kanji": "知る",
    "hiragana": "しる",
    "korean": "(1G) (지식으로) 알다",
    "level": "N5_N4"
  },
  {
    "kanji": "白い",
    "hiragana": "しろい",
    "korean": "희다. 하얗다",
    "level": "N5_N4"
  },
  {
    "kanji": "-人",
    "hiragana": "じん",
    "korean": "-인. -사람",
    "level": "N5_N4"
  },
  {
    "kanji": "人口",
    "hiragana": "じんこう",
    "korean": "인구",
    "level": "N5_N4"
  },
  {
    "kanji": "神社",
    "hiragana": "じんじゃ",
    "korean": "신사",
    "level": "N5_N4"
  },
  {
    "kanji": "心配",
    "hiragana": "しんぱい",
    "korean": "걱정. 근심",
    "level": "N5_N4"
  },
  {
    "kanji": "心配な",
    "hiragana": "しんぱいな",
    "korean": "걱정스러운",
    "level": "N5_N4"
  },
  {
    "kanji": "新聞",
    "hiragana": "しんぶん",
    "korean": "신문",
    "level": "N5_N4"
  },
  {
    "kanji": "水泳",
    "hiragana": "すいえい",
    "korean": "수영",
    "level": "N5_N4"
  },
  {
    "kanji": "水道",
    "hiragana": "すいどう",
    "korean": "수도",
    "level": "N5_N4"
  },
  {
    "kanji": "ずいぶん",
    "hiragana": "ずいぶん",
    "korean": "몹시. 상당히. 충분히. 너무",
    "level": "N5_N4"
  },
  {
    "kanji": "水曜日",
    "hiragana": "すいようび",
    "korean": "화요일",
    "level": "N5_N4"
  },
  {
    "kanji": "吸う",
    "hiragana": "すう",
    "korean": "(담배를) 피우다. 들이마시다. 빨아들이다",
    "level": "N5_N4"
  },
  {
    "kanji": "数学",
    "hiragana": "すうがく",
    "korean": "수학",
    "level": "N5_N4"
  },
  {
    "kanji": "スーツ",
    "hiragana": "スーツ",
    "korean": "슈트. 정장",
    "level": "N5_N4"
  },
  {
    "kanji": "スーツケース",
    "hiragana": "スーツケース",
    "korean": "여행용 가방",
    "level": "N5_N4"
  },
  {
    "kanji": "スーパー",
    "hiragana": "スーパー",
    "korean": "슈퍼",
    "level": "N5_N4"
  },
  {
    "kanji": "スカート",
    "hiragana": "スカート",
    "korean": "치마",
    "level": "N5_N4"
  },
  {
    "kanji": "好きな",
    "hiragana": "すきな",
    "korean": "좋아하는",
    "level": "N5_N4"
  },
  {
    "kanji": "すぎる",
    "hiragana": "すぎる",
    "korean": "(ます형+) 너무 …하다. 지나치게 …하다",
    "level": "N5_N4"
  },
  {
    "kanji": "過ぎる",
    "hiragana": "すぎる",
    "korean": "지나다. 통과하다",
    "level": "N5_N4"
  },
  {
    "kanji": "すぐ",
    "hiragana": "すぐ",
    "korean": "곧. 바로",
    "level": "N5_N4"
  },
  {
    "kanji": "空く",
    "hiragana": "すく",
    "korean": "틈이 나다. 짬이 나다. 속이 비다",
    "level": "N5_N4"
  },
  {
    "kanji": "少ない",
    "hiragana": "すくない",
    "korean": "적다",
    "level": "N5_N4"
  },
  {
    "kanji": "すぐに",
    "hiragana": "すぐに",
    "korean": "곧. 즉시. 곧바로",
    "level": "N5_N4"
  },
  {
    "kanji": "すごい",
    "hiragana": "すごい",
    "korean": "굉장하다. 대단하다",
    "level": "N5_N4"
  },
  {
    "kanji": "少し",
    "hiragana": "すこし",
    "korean": "조금. 약간. 좀",
    "level": "N5_N4"
  },
  {
    "kanji": "涼しい",
    "hiragana": "すずしい",
    "korean": "시원하다",
    "level": "N5_N4"
  },
  {
    "kanji": "進む",
    "hiragana": "すすむ",
    "korean": "앞으로 가다. 나아가다",
    "level": "N5_N4"
  },
  {
    "kanji": "すっかり",
    "hiragana": "すっかり",
    "korean": "죄다. 모두. 완전히",
    "level": "N5_N4"
  },
  {
    "kanji": "ずっと",
    "hiragana": "ずっと",
    "korean": "훨씬. 매우. 쭉. 계속",
    "level": "N5_N4"
  },
  {
    "kanji": "捨てる",
    "hiragana": "すてる",
    "korean": "버리다",
    "level": "N5_N4"
  },
  {
    "kanji": "ステレオ",
    "hiragana": "ステレオ",
    "korean": "스테레오",
    "level": "N5_N4"
  },
  {
    "kanji": "ストーブ",
    "hiragana": "ストーブ",
    "korean": "스토브. 난로",
    "level": "N5_N4"
  },
  {
    "kanji": "砂",
    "hiragana": "すな",
    "korean": "모래",
    "level": "N5_N4"
  },
  {
    "kanji": "素晴らしい",
    "hiragana": "すばらしい",
    "korean": "훌륭하다. 근사하다. 굉장하다",
    "level": "N5_N4"
  },
  {
    "kanji": "スピーカー",
    "hiragana": "スピーカー",
    "korean": "스피커",
    "level": "N5_N4"
  },
  {
    "kanji": "スピーチ",
    "hiragana": "スピーチ",
    "korean": "스피치",
    "level": "N5_N4"
  },
  {
    "kanji": "スプーン",
    "hiragana": "スプーン",
    "korean": "스푼. 숟가락",
    "level": "N5_N4"
  },
  {
    "kanji": "滑る",
    "hiragana": "すべる",
    "korean": "미끄러지다",
    "level": "N5_N4"
  },
  {
    "kanji": "スポーツ",
    "hiragana": "スポーツ",
    "korean": "스포츠",
    "level": "N5_N4"
  },
  {
    "kanji": "ズボン",
    "hiragana": "ズボン",
    "korean": "바지",
    "level": "N5_N4"
  },
  {
    "kanji": "すみません",
    "hiragana": "すみません",
    "korean": "죄송합니다",
    "level": "N5_N4"
  },
  {
    "kanji": "住む",
    "hiragana": "すむ",
    "korean": "살다",
    "level": "N5_N4"
  },
  {
    "kanji": "すり",
    "hiragana": "すり",
    "korean": "소매치기",
    "level": "N5_N4"
  },
  {
    "kanji": "スリッパ",
    "hiragana": "スリッパ",
    "korean": "슬리퍼",
    "level": "N5_N4"
  },
  {
    "kanji": "する",
    "hiragana": "する",
    "korean": "하다",
    "level": "N5_N4"
  },
  {
    "kanji": "すると",
    "hiragana": "すると",
    "korean": "그러자. 그렇다면",
    "level": "N5_N4"
  },
  {
    "kanji": "座る",
    "hiragana": "すわる",
    "korean": "앉다",
    "level": "N5_N4"
  },
  {
    "kanji": "背",
    "hiragana": "せ",
    "korean": "키",
    "level": "N5_N4"
  },
  {
    "kanji": "-製",
    "hiragana": "せい",
    "korean": "-제 (만든 재료 회사명 국명을 나타내는 말)",
    "level": "N5_N4"
  },
  {
    "kanji": "生活",
    "hiragana": "せいかつ",
    "korean": "생활",
    "level": "N5_N4"
  },
  {
    "kanji": "生産",
    "hiragana": "せいさん",
    "korean": "생산",
    "level": "N5_N4"
  },
  {
    "kanji": "政治",
    "hiragana": "せいじ",
    "korean": "정치",
    "level": "N5_N4"
  },
  {
    "kanji": "生徒",
    "hiragana": "せいと",
    "korean": "(초중고등)학생",
    "level": "N5_N4"
  },
  {
    "kanji": "セーター",
    "hiragana": "セーター",
    "korean": "스웨터",
    "level": "N5_N4"
  },
  {
    "kanji": "世界",
    "hiragana": "せかい",
    "korean": "세계",
    "level": "N5_N4"
  },
  {
    "kanji": "席",
    "hiragana": "せき",
    "korean": "자리. 좌석",
    "level": "N5_N4"
  },
  {
    "kanji": "セット",
    "hiragana": "セット",
    "korean": "세트",
    "level": "N5_N4"
  },
  {
    "kanji": "説明",
    "hiragana": "せつめい",
    "korean": "설명",
    "level": "N5_N4"
  },
  {
    "kanji": "背中",
    "hiragana": "せなか",
    "korean": "등",
    "level": "N5_N4"
  },
  {
    "kanji": "是非",
    "hiragana": "ぜひ",
    "korean": "꼭 (+…하고 싶다 +…해주세요)",
    "level": "N5_N4"
  },
  {
    "kanji": "背広",
    "hiragana": "せびろ",
    "korean": "신사복",
    "level": "N5_N4"
  },
  {
    "kanji": "狭い",
    "hiragana": "せまい",
    "korean": "좁다",
    "level": "N5_N4"
  },
  {
    "kanji": "ゼロ",
    "hiragana": "ゼロ",
    "korean": "제로. 영",
    "level": "N5_N4"
  },
  {
    "kanji": "世話",
    "hiragana": "せわ",
    "korean": "도와줌. 보살핌. 소개함. 폐. 신세",
    "level": "N5_N4"
  },
  {
    "kanji": "千",
    "hiragana": "せん",
    "korean": "천",
    "level": "N5_N4"
  },
  {
    "kanji": "線",
    "hiragana": "せん",
    "korean": "선",
    "level": "N5_N4"
  },
  {
    "kanji": "先月",
    "hiragana": "せんげつ",
    "korean": "지난달",
    "level": "N5_N4"
  },
  {
    "kanji": "全国",
    "hiragana": "ぜんこく",
    "korean": "전국",
    "level": "N5_N4"
  },
  {
    "kanji": "選手",
    "hiragana": "せんしゅ",
    "korean": "선수",
    "level": "N5_N4"
  },
  {
    "kanji": "先週",
    "hiragana": "せんしゅう",
    "korean": "지난주",
    "level": "N5_N4"
  },
  {
    "kanji": "先生",
    "hiragana": "せんせい",
    "korean": "선생. 스승",
    "level": "N5_N4"
  },
  {
    "kanji": "全然",
    "hiragana": "ぜんぜん",
    "korean": "전혀",
    "level": "N5_N4"
  },
  {
    "kanji": "戦争",
    "hiragana": "せんそう",
    "korean": "전쟁",
    "level": "N5_N4"
  },
  {
    "kanji": "全体",
    "hiragana": "ぜんたい",
    "korean": "전체",
    "level": "N5_N4"
  },
  {
    "kanji": "洗濯",
    "hiragana": "せんたく",
    "korean": "세탁. 빨래",
    "level": "N5_N4"
  },
  {
    "kanji": "全部",
    "hiragana": "ぜんぶ",
    "korean": "전부. 모두",
    "level": "N5_N4"
  },
  {
    "kanji": "専門",
    "hiragana": "せんもん",
    "korean": "전문. 전공",
    "level": "N5_N4"
  },
  {
    "kanji": "そう",
    "hiragana": "そう",
    "korean": "그렇게",
    "level": "N5_N4"
  },
  {
    "kanji": "掃除",
    "hiragana": "そうじ",
    "korean": "청소",
    "level": "N5_N4"
  },
  {
    "kanji": "そうして",
    "hiragana": "そうして",
    "korean": "그리하여. 그리고나서",
    "level": "N5_N4"
  },
  {
    "kanji": "相談",
    "hiragana": "そうだん",
    "korean": "상담. 상의. 의논",
    "level": "N5_N4"
  },
  {
    "kanji": "そこ",
    "hiragana": "そこ",
    "korean": "거기",
    "level": "N5_N4"
  },
  {
    "kanji": "そして",
    "hiragana": "そして",
    "korean": "그리고",
    "level": "N5_N4"
  },
  {
    "kanji": "育つ",
    "hiragana": "そだつ",
    "korean": "자라다. 성장하다. →そだてる[育つ] (N4)",
    "level": "N5_N4"
  },
  {
    "kanji": "育てる",
    "hiragana": "そだてる",
    "korean": "키우다. 기르다. 양육하다",
    "level": "N5_N4"
  },
  {
    "kanji": "そちら",
    "hiragana": "そちら",
    "korean": "그쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "卒業",
    "hiragana": "そつぎょう",
    "korean": "졸업",
    "level": "N5_N4"
  },
  {
    "kanji": "そっち",
    "hiragana": "そっち",
    "korean": "그쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "外",
    "hiragana": "そと",
    "korean": "밖. 바깥. 겉",
    "level": "N5_N4"
  },
  {
    "kanji": "その",
    "hiragana": "その",
    "korean": "그",
    "level": "N5_N4"
  },
  {
    "kanji": "そば",
    "hiragana": "そば",
    "korean": "곁. 옆",
    "level": "N5_N4"
  },
  {
    "kanji": "そば",
    "hiragana": "そば",
    "korean": "메밀 국수",
    "level": "N5_N4"
  },
  {
    "kanji": "祖父",
    "hiragana": "そふ",
    "korean": "(나의)할아버지",
    "level": "N5_N4"
  },
  {
    "kanji": "ソフト",
    "hiragana": "ソフト",
    "korean": "소프트",
    "level": "N5_N4"
  },
  {
    "kanji": "祖母",
    "hiragana": "そぼ",
    "korean": "(나의)할머니",
    "level": "N5_N4"
  },
  {
    "kanji": "空",
    "hiragana": "そら",
    "korean": "하늘",
    "level": "N5_N4"
  },
  {
    "kanji": "それ",
    "hiragana": "それ",
    "korean": "그것",
    "level": "N5_N4"
  },
  {
    "kanji": "それから",
    "hiragana": "それから",
    "korean": "그 다음에. 그리고. 그리고 나서",
    "level": "N5_N4"
  },
  {
    "kanji": "それで",
    "hiragana": "それで",
    "korean": "그래서",
    "level": "N5_N4"
  },
  {
    "kanji": "それでは",
    "hiragana": "それでは",
    "korean": "그러면. 그렇다면",
    "level": "N5_N4"
  },
  {
    "kanji": "それに",
    "hiragana": "それに",
    "korean": "게다가",
    "level": "N5_N4"
  },
  {
    "kanji": "それ程",
    "hiragana": "それほど",
    "korean": "그다지. 그만큼",
    "level": "N5_N4"
  },
  {
    "kanji": "そろそろ",
    "hiragana": "そろそろ",
    "korean": "시간이 다 되어가는 모양. 슬슬. 이제",
    "level": "N5_N4"
  },
  {
    "kanji": "存じる",
    "hiragana": "ぞんじる",
    "korean": "知っている의 낮춤말. 알다. 알고 있다",
    "level": "N5_N4"
  },
  {
    "kanji": "そんな",
    "hiragana": "そんな",
    "korean": "그런",
    "level": "N5_N4"
  },
  {
    "kanji": "そんなに",
    "hiragana": "そんなに",
    "korean": "그렇게(도). 그렇게(까지)",
    "level": "N5_N4"
  },
  {
    "kanji": "-台",
    "hiragana": "だい",
    "korean": "-대",
    "level": "N5_N4"
  },
  {
    "kanji": "退院",
    "hiragana": "たいいん",
    "korean": "퇴원",
    "level": "N5_N4"
  },
  {
    "kanji": "大学",
    "hiragana": "だいがく",
    "korean": "대학",
    "level": "N5_N4"
  },
  {
    "kanji": "大使館",
    "hiragana": "たいしかん",
    "korean": "대사관",
    "level": "N5_N4"
  },
  {
    "kanji": "大事な",
    "hiragana": "だいじな",
    "korean": "중요한",
    "level": "N5_N4"
  },
  {
    "kanji": "大丈夫な",
    "hiragana": "だいじょうぶな",
    "korean": "괜찮은",
    "level": "N5_N4"
  },
  {
    "kanji": "大好きな",
    "hiragana": "だいすきな",
    "korean": "매우 좋아하는",
    "level": "N5_N4"
  },
  {
    "kanji": "大切な",
    "hiragana": "たいせつな",
    "korean": "중요한. 소중한",
    "level": "N5_N4"
  },
  {
    "kanji": "大体",
    "hiragana": "だいたい",
    "korean": "대체적으로. 대개. 대충",
    "level": "N5_N4"
  },
  {
    "kanji": "大抵",
    "hiragana": "たいてい",
    "korean": "대개. 대부분",
    "level": "N5_N4"
  },
  {
    "kanji": "台所",
    "hiragana": "だいどころ",
    "korean": "부엌",
    "level": "N5_N4"
  },
  {
    "kanji": "タイプ",
    "hiragana": "タイプ",
    "korean": "타입. 타이프",
    "level": "N5_N4"
  },
  {
    "kanji": "大分",
    "hiragana": "だいぶ",
    "korean": "어지간히. 상당히. 꽤",
    "level": "N5_N4"
  },
  {
    "kanji": "台風",
    "hiragana": "たいふう",
    "korean": "태풍",
    "level": "N5_N4"
  },
  {
    "kanji": "大変",
    "hiragana": "たいへん",
    "korean": "매우. 대단히",
    "level": "N5_N4"
  },
  {
    "kanji": "大変な",
    "hiragana": "たいへんな",
    "korean": "힘든. 큰일의",
    "level": "N5_N4"
  },
  {
    "kanji": "倒す",
    "hiragana": "たおす",
    "korean": "쓰러뜨리다",
    "level": "N5_N4"
  },
  {
    "kanji": "倒れる",
    "hiragana": "たおれる",
    "korean": "쓰러지다. 자빠지다",
    "level": "N5_N4"
  },
  {
    "kanji": "高い",
    "hiragana": "たかい",
    "korean": "높다. 비싸다",
    "level": "N5_N4"
  },
  {
    "kanji": "だから",
    "hiragana": "だから",
    "korean": "그렇기 때문에. 그래서. 그러니까",
    "level": "N5_N4"
  },
  {
    "kanji": "たくさん",
    "hiragana": "たくさん",
    "korean": "많이",
    "level": "N5_N4"
  },
  {
    "kanji": "タクシー",
    "hiragana": "タクシー",
    "korean": "택시",
    "level": "N5_N4"
  },
  {
    "kanji": "だけ",
    "hiragana": "だけ",
    "korean": "-만. -만큼",
    "level": "N5_N4"
  },
  {
    "kanji": "竹",
    "hiragana": "たけ",
    "korean": "대나무",
    "level": "N5_N4"
  },
  {
    "kanji": "確かな",
    "hiragana": "たしかな",
    "korean": "확실한. 틀림없는",
    "level": "N5_N4"
  },
  {
    "kanji": "出す",
    "hiragana": "だす",
    "korean": "내다. 꺼내다. 내놓다",
    "level": "N5_N4"
  },
  {
    "kanji": "足す",
    "hiragana": "たす",
    "korean": "더하다. 보태다. 추가하다",
    "level": "N5_N4"
  },
  {
    "kanji": "訪ねる",
    "hiragana": "たずねる",
    "korean": "찾아가다. 방문하다",
    "level": "N5_N4"
  },
  {
    "kanji": "ただいま",
    "hiragana": "ただいま",
    "korean": "다녀왔습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "只今",
    "hiragana": "ただいま",
    "korean": "지금. 현재 (격식을 차린 말)",
    "level": "N5_N4"
  },
  {
    "kanji": "正しい",
    "hiragana": "ただしい",
    "korean": "옳다. 바르다. 맞다",
    "level": "N5_N4"
  },
  {
    "kanji": "畳",
    "hiragana": "たたみ",
    "korean": "다다미",
    "level": "N5_N4"
  },
  {
    "kanji": "-達",
    "hiragana": "たち",
    "korean": "-들",
    "level": "N5_N4"
  },
  {
    "kanji": "建つ",
    "hiragana": "たつ",
    "korean": "(건물이) 세워지다",
    "level": "N5_N4"
  },
  {
    "kanji": "立つ",
    "hiragana": "たつ",
    "korean": "서다",
    "level": "N5_N4"
  },
  {
    "kanji": "縦",
    "hiragana": "たて",
    "korean": "세로",
    "level": "N5_N4"
  },
  {
    "kanji": "建物",
    "hiragana": "たてもの",
    "korean": "건물",
    "level": "N5_N4"
  },
  {
    "kanji": "建てる",
    "hiragana": "たてる",
    "korean": "(건물을) 세우다. 짓다. 건축하다",
    "level": "N5_N4"
  },
  {
    "kanji": "立てる",
    "hiragana": "たてる",
    "korean": "누운 것을 곧추 서게 하다. 세우다 →たてる[建てる] (N4)",
    "level": "N5_N4"
  },
  {
    "kanji": "例えば",
    "hiragana": "たとえば",
    "korean": "예를 들면. 예컨대",
    "level": "N5_N4"
  },
  {
    "kanji": "棚",
    "hiragana": "たな",
    "korean": "선반",
    "level": "N5_N4"
  },
  {
    "kanji": "楽しい",
    "hiragana": "たのしい",
    "korean": "즐겁다",
    "level": "N5_N4"
  },
  {
    "kanji": "楽しみ",
    "hiragana": "たのしみ",
    "korean": "즐거움. 낙. 기대",
    "level": "N5_N4"
  },
  {
    "kanji": "頼む",
    "hiragana": "たのむ",
    "korean": "부탁하다",
    "level": "N5_N4"
  },
  {
    "kanji": "多分",
    "hiragana": "たぶん",
    "korean": "아마",
    "level": "N5_N4"
  },
  {
    "kanji": "食べ物",
    "hiragana": "たべもの",
    "korean": "음식물. 먹을 것",
    "level": "N5_N4"
  },
  {
    "kanji": "食べる",
    "hiragana": "たべる",
    "korean": "먹다",
    "level": "N5_N4"
  },
  {
    "kanji": "卵",
    "hiragana": "たまご",
    "korean": "알. 달걀. 계란",
    "level": "N5_N4"
  },
  {
    "kanji": "たまに",
    "hiragana": "たまに",
    "korean": "드물게. 어쩌다가. 때로는",
    "level": "N5_N4"
  },
  {
    "kanji": "ため(に)",
    "hiragana": "ため(に)",
    "korean": "(목적)-를 위하여. (이유)-때문에",
    "level": "N5_N4"
  },
  {
    "kanji": "だめな",
    "hiragana": "だめな",
    "korean": "안되는",
    "level": "N5_N4"
  },
  {
    "kanji": "足りない",
    "hiragana": "たりない",
    "korean": "모자라다. 부족하다",
    "level": "N5_N4"
  },
  {
    "kanji": "足りる",
    "hiragana": "たりる",
    "korean": "족하다. 충분하다",
    "level": "N5_N4"
  },
  {
    "kanji": "誰",
    "hiragana": "だれ",
    "korean": "누구",
    "level": "N5_N4"
  },
  {
    "kanji": "誰か",
    "hiragana": "だれか",
    "korean": "누군가",
    "level": "N5_N4"
  },
  {
    "kanji": "誰も",
    "hiragana": "だれも",
    "korean": "아무도 (+부정문)",
    "level": "N5_N4"
  },
  {
    "kanji": "誕生日",
    "hiragana": "たんじょうび",
    "korean": "생일",
    "level": "N5_N4"
  },
  {
    "kanji": "ダンス",
    "hiragana": "ダンス",
    "korean": "댄스",
    "level": "N5_N4"
  },
  {
    "kanji": "男性",
    "hiragana": "だんせい",
    "korean": "남성",
    "level": "N5_N4"
  },
  {
    "kanji": "段々",
    "hiragana": "だんだん",
    "korean": "점점. 차차",
    "level": "N5_N4"
  },
  {
    "kanji": "血",
    "hiragana": "ち",
    "korean": "피",
    "level": "N5_N4"
  },
  {
    "kanji": "小さい",
    "hiragana": "ちいさい",
    "korean": "작다",
    "level": "N5_N4"
  },
  {
    "kanji": "近い",
    "hiragana": "ちかい",
    "korean": "가깝다",
    "level": "N5_N4"
  },
  {
    "kanji": "違う",
    "hiragana": "ちがう",
    "korean": "다르다. 틀리다. 잘못되다",
    "level": "N5_N4"
  },
  {
    "kanji": "近く",
    "hiragana": "ちかく",
    "korean": "가까운 곳. 근처",
    "level": "N5_N4"
  },
  {
    "kanji": "地下鉄",
    "hiragana": "ちかてつ",
    "korean": "지하철",
    "level": "N5_N4"
  },
  {
    "kanji": "力",
    "hiragana": "ちから",
    "korean": "힘",
    "level": "N5_N4"
  },
  {
    "kanji": "地図",
    "hiragana": "ちず",
    "korean": "지도",
    "level": "N5_N4"
  },
  {
    "kanji": "父",
    "hiragana": "ちち",
    "korean": "(나의)아버지",
    "level": "N5_N4"
  },
  {
    "kanji": "父親",
    "hiragana": "ちちおや",
    "korean": "부친",
    "level": "N5_N4"
  },
  {
    "kanji": "ちっとも",
    "hiragana": "ちっとも",
    "korean": "조금도. 전혀",
    "level": "N5_N4"
  },
  {
    "kanji": "茶色",
    "hiragana": "ちゃいろ",
    "korean": "갈색",
    "level": "N5_N4"
  },
  {
    "kanji": "茶わん",
    "hiragana": "ちゃわん",
    "korean": "찻종. 밥공기",
    "level": "N5_N4"
  },
  {
    "kanji": "ちゃん",
    "hiragana": "ちゃん",
    "korean": "친근감을 주는 호칭",
    "level": "N5_N4"
  },
  {
    "kanji": "-中",
    "hiragana": "ちゅう",
    "korean": "-중 (장소 내에. 기간 중에. 진행중)",
    "level": "N5_N4"
  },
  {
    "kanji": "注意",
    "hiragana": "ちゅうい",
    "korean": "주의. 조심",
    "level": "N5_N4"
  },
  {
    "kanji": "中学校",
    "hiragana": "ちゅうがっこう",
    "korean": "중학교",
    "level": "N5_N4"
  },
  {
    "kanji": "中止",
    "hiragana": "ちゅうし",
    "korean": "중지. 취소",
    "level": "N5_N4"
  },
  {
    "kanji": "駐車",
    "hiragana": "ちゅうしゃ",
    "korean": "주차",
    "level": "N5_N4"
  },
  {
    "kanji": "ちょうど",
    "hiragana": "ちょうど",
    "korean": "꼭. 정확히. 딱. 마치. 마침. 알맞게",
    "level": "N5_N4"
  },
  {
    "kanji": "ちょっと",
    "hiragana": "ちょっと",
    "korean": "조금. 좀. 잠깐",
    "level": "N5_N4"
  },
  {
    "kanji": "地理",
    "hiragana": "ちり",
    "korean": "지리",
    "level": "N5_N4"
  },
  {
    "kanji": "一日",
    "hiragana": "ついたち",
    "korean": "1일 (날짜)",
    "level": "N5_N4"
  },
  {
    "kanji": "使う",
    "hiragana": "つかう",
    "korean": "쓰다. 사용하다",
    "level": "N5_N4"
  },
  {
    "kanji": "捕まえる",
    "hiragana": "つかまえる",
    "korean": "붙잡다. 붙들다",
    "level": "N5_N4"
  },
  {
    "kanji": "疲れる",
    "hiragana": "つかれる",
    "korean": "지치다. 피로해지다",
    "level": "N5_N4"
  },
  {
    "kanji": "月",
    "hiragana": "つき",
    "korean": "달",
    "level": "N5_N4"
  },
  {
    "kanji": "次",
    "hiragana": "つぎ",
    "korean": "다음",
    "level": "N5_N4"
  },
  {
    "kanji": "着く",
    "hiragana": "つく",
    "korean": "닿다. 도착하다",
    "level": "N5_N4"
  },
  {
    "kanji": "付く",
    "hiragana": "つく",
    "korean": "붙다. 묻다. (전깃불이) 켜지다",
    "level": "N5_N4"
  },
  {
    "kanji": "机",
    "hiragana": "つくえ",
    "korean": "책상",
    "level": "N5_N4"
  },
  {
    "kanji": "作る",
    "hiragana": "つくる",
    "korean": "만들다",
    "level": "N5_N4"
  },
  {
    "kanji": "付ける",
    "hiragana": "つける",
    "korean": "붙이다. (전깃불을) 켜다",
    "level": "N5_N4"
  },
  {
    "kanji": "都合",
    "hiragana": "つごう",
    "korean": "형편",
    "level": "N5_N4"
  },
  {
    "kanji": "伝える",
    "hiragana": "つたえる",
    "korean": "전하다",
    "level": "N5_N4"
  },
  {
    "kanji": "続く",
    "hiragana": "つづく",
    "korean": "계속되다",
    "level": "N5_N4"
  },
  {
    "kanji": "続ける",
    "hiragana": "つづける",
    "korean": "계속하다",
    "level": "N5_N4"
  },
  {
    "kanji": "包む",
    "hiragana": "つつむ",
    "korean": "싸다. 포장하다",
    "level": "N5_N4"
  },
  {
    "kanji": "勤める",
    "hiragana": "つとめる",
    "korean": "근무하다. 종사하다",
    "level": "N5_N4"
  },
  {
    "kanji": "妻",
    "hiragana": "つま",
    "korean": "아내",
    "level": "N5_N4"
  },
  {
    "kanji": "つまらない",
    "hiragana": "つまらない",
    "korean": "재미없다. 하찮다. 시시하다",
    "level": "N5_N4"
  },
  {
    "kanji": "爪",
    "hiragana": "つめ",
    "korean": "손톱. 발톱",
    "level": "N5_N4"
  },
  {
    "kanji": "冷たい",
    "hiragana": "つめたい",
    "korean": "차갑다. 차다. 냉정하다",
    "level": "N5_N4"
  },
  {
    "kanji": "つもり",
    "hiragana": "つもり",
    "korean": "(-할)생각",
    "level": "N5_N4"
  },
  {
    "kanji": "積もる",
    "hiragana": "つもる",
    "korean": "쌓이다",
    "level": "N5_N4"
  },
  {
    "kanji": "梅雨",
    "hiragana": "つゆ",
    "korean": "장마",
    "level": "N5_N4"
  },
  {
    "kanji": "強い",
    "hiragana": "つよい",
    "korean": "강하다. 세다",
    "level": "N5_N4"
  },
  {
    "kanji": "釣る",
    "hiragana": "つる",
    "korean": "낚다",
    "level": "N5_N4"
  },
  {
    "kanji": "連れて行く",
    "hiragana": "つれていく",
    "korean": "데리고 가다",
    "level": "N5_N4"
  },
  {
    "kanji": "連れて来る",
    "hiragana": "つれてくる",
    "korean": "데리고 오다",
    "level": "N5_N4"
  },
  {
    "kanji": "手",
    "hiragana": "て",
    "korean": "손",
    "level": "N5_N4"
  },
  {
    "kanji": "丁寧な",
    "hiragana": "ていねいな",
    "korean": "정중한",
    "level": "N5_N4"
  },
  {
    "kanji": "テープ",
    "hiragana": "テープ",
    "korean": "테이프",
    "level": "N5_N4"
  },
  {
    "kanji": "テーブル",
    "hiragana": "テーブル",
    "korean": "테이블",
    "level": "N5_N4"
  },
  {
    "kanji": "テープレコーダー",
    "hiragana": "テープレコーダー",
    "korean": "테이프 레코더. 녹음기",
    "level": "N5_N4"
  },
  {
    "kanji": "出掛ける",
    "hiragana": "でかける",
    "korean": "외출하다. 집밖으로 나가다",
    "level": "N5_N4"
  },
  {
    "kanji": "手紙",
    "hiragana": "てがみ",
    "korean": "편지",
    "level": "N5_N4"
  },
  {
    "kanji": "テキスト",
    "hiragana": "テキスト",
    "korean": "텍스트",
    "level": "N5_N4"
  },
  {
    "kanji": "できる",
    "hiragana": "できる",
    "korean": "생기다",
    "level": "N5_N4"
  },
  {
    "kanji": "できる",
    "hiragana": "できる",
    "korean": "할 수 있다. 할 줄 알다. 가능하다",
    "level": "N5_N4"
  },
  {
    "kanji": "できるだけ",
    "hiragana": "できるだけ",
    "korean": "가능한 한. 되도록",
    "level": "N5_N4"
  },
  {
    "kanji": "出口",
    "hiragana": "でぐち",
    "korean": "출구",
    "level": "N5_N4"
  },
  {
    "kanji": "テスト",
    "hiragana": "テスト",
    "korean": "테스트. 검사. 시험",
    "level": "N5_N4"
  },
  {
    "kanji": "手伝う",
    "hiragana": "てつだう",
    "korean": "도와주다",
    "level": "N5_N4"
  },
  {
    "kanji": "テニス",
    "hiragana": "テニス",
    "korean": "테니스",
    "level": "N5_N4"
  },
  {
    "kanji": "では",
    "hiragana": "では",
    "korean": "그러면. 그럼",
    "level": "N5_N4"
  },
  {
    "kanji": "デパート",
    "hiragana": "デパート",
    "korean": "백화점",
    "level": "N5_N4"
  },
  {
    "kanji": "手袋",
    "hiragana": "てぶくろ",
    "korean": "장갑",
    "level": "N5_N4"
  },
  {
    "kanji": "でも",
    "hiragana": "でも",
    "korean": "하지만. 그래도",
    "level": "N5_N4"
  },
  {
    "kanji": "でも",
    "hiragana": "でも",
    "korean": "-라도",
    "level": "N5_N4"
  },
  {
    "kanji": "手元",
    "hiragana": "てもと",
    "korean": "손이 미치는 범위. 자기 주위",
    "level": "N5_N4"
  },
  {
    "kanji": "寺",
    "hiragana": "てら",
    "korean": "절",
    "level": "N5_N4"
  },
  {
    "kanji": "出る",
    "hiragana": "でる",
    "korean": "나가다. 나오다",
    "level": "N5_N4"
  },
  {
    "kanji": "テレビ",
    "hiragana": "テレビ",
    "korean": "텔레비전",
    "level": "N5_N4"
  },
  {
    "kanji": "点",
    "hiragana": "てん",
    "korean": "점 (point)",
    "level": "N5_N4"
  },
  {
    "kanji": "店員",
    "hiragana": "てんいん",
    "korean": "점원",
    "level": "N5_N4"
  },
  {
    "kanji": "天気",
    "hiragana": "てんき",
    "korean": "날씨",
    "level": "N5_N4"
  },
  {
    "kanji": "電気",
    "hiragana": "でんき",
    "korean": "전기. 전깃불",
    "level": "N5_N4"
  },
  {
    "kanji": "天気予報",
    "hiragana": "てんきよほう",
    "korean": "일기 예보",
    "level": "N5_N4"
  },
  {
    "kanji": "電車",
    "hiragana": "でんしゃ",
    "korean": "전철",
    "level": "N5_N4"
  },
  {
    "kanji": "展覧会",
    "hiragana": "てんらんかい",
    "korean": "전람회",
    "level": "N5_N4"
  },
  {
    "kanji": "電話",
    "hiragana": "でんわ",
    "korean": "전화",
    "level": "N5_N4"
  },
  {
    "kanji": "戸",
    "hiragana": "と",
    "korean": "문짝. 문. 도어",
    "level": "N5_N4"
  },
  {
    "kanji": "-度",
    "hiragana": "ど",
    "korean": "-도. -번 (온도 각도 횟수 등)",
    "level": "N5_N4"
  },
  {
    "kanji": "ドア",
    "hiragana": "ドア",
    "korean": "도어. 문",
    "level": "N5_N4"
  },
  {
    "kanji": "トイレ",
    "hiragana": "トイレ",
    "korean": "화장실",
    "level": "N5_N4"
  },
  {
    "kanji": "どう",
    "hiragana": "どう",
    "korean": "어떻게",
    "level": "N5_N4"
  },
  {
    "kanji": "どういたしまして",
    "hiragana": "どういたしまして",
    "korean": "천만의 말씀입니다. 별 말씀을 다 하십니다",
    "level": "N5_N4"
  },
  {
    "kanji": "道具",
    "hiragana": "どうぐ",
    "korean": "도구",
    "level": "N5_N4"
  },
  {
    "kanji": "どうして",
    "hiragana": "どうして",
    "korean": "어째서. 왜",
    "level": "N5_N4"
  },
  {
    "kanji": "どうぞ",
    "hiragana": "どうぞ",
    "korean": "아무쪼록. 부디. 어서 (+…하세요)",
    "level": "N5_N4"
  },
  {
    "kanji": "とうとう",
    "hiragana": "とうとう",
    "korean": "드디어. 결국. 마침내",
    "level": "N5_N4"
  },
  {
    "kanji": "動物",
    "hiragana": "どうぶつ",
    "korean": "동물",
    "level": "N5_N4"
  },
  {
    "kanji": "動物園",
    "hiragana": "どうぶつえん",
    "korean": "동물원",
    "level": "N5_N4"
  },
  {
    "kanji": "どうも",
    "hiragana": "どうも",
    "korean": "정말. 참. 매우 (+고마워요)",
    "level": "N5_N4"
  },
  {
    "kanji": "十",
    "hiragana": "とお",
    "korean": "열 개",
    "level": "N5_N4"
  },
  {
    "kanji": "遠い",
    "hiragana": "とおい",
    "korean": "멀다",
    "level": "N5_N4"
  },
  {
    "kanji": "十日",
    "hiragana": "とおか",
    "korean": "10일",
    "level": "N5_N4"
  },
  {
    "kanji": "遠く",
    "hiragana": "とおく",
    "korean": "먼 곳. 멀리",
    "level": "N5_N4"
  },
  {
    "kanji": "通り",
    "hiragana": "とおり",
    "korean": "큰길. 도로",
    "level": "N5_N4"
  },
  {
    "kanji": "通る",
    "hiragana": "とおる",
    "korean": "통과하다. 지나가다",
    "level": "N5_N4"
  },
  {
    "kanji": "時",
    "hiragana": "とき",
    "korean": "때",
    "level": "N5_N4"
  },
  {
    "kanji": "時々",
    "hiragana": "ときどき",
    "korean": "가끔. 때때로",
    "level": "N5_N4"
  },
  {
    "kanji": "特に",
    "hiragana": "とくに",
    "korean": "특히. 특별히",
    "level": "N5_N4"
  },
  {
    "kanji": "特別な",
    "hiragana": "とくべつな",
    "korean": "특별한",
    "level": "N5_N4"
  },
  {
    "kanji": "時計",
    "hiragana": "とけい",
    "korean": "시계",
    "level": "N5_N4"
  },
  {
    "kanji": "どこ",
    "hiragana": "どこ",
    "korean": "어디",
    "level": "N5_N4"
  },
  {
    "kanji": "どこか",
    "hiragana": "どこか",
    "korean": "어딘가",
    "level": "N5_N4"
  },
  {
    "kanji": "どこにも",
    "hiragana": "どこにも",
    "korean": "아무데도 (+부정문)",
    "level": "N5_N4"
  },
  {
    "kanji": "床屋",
    "hiragana": "とこや",
    "korean": "이발소 또는 이발사",
    "level": "N5_N4"
  },
  {
    "kanji": "所",
    "hiragana": "ところ",
    "korean": "곳. 장소",
    "level": "N5_N4"
  },
  {
    "kanji": "都市",
    "hiragana": "とし",
    "korean": "도시",
    "level": "N5_N4"
  },
  {
    "kanji": "年",
    "hiragana": "とし",
    "korean": "해. 나이",
    "level": "N5_N4"
  },
  {
    "kanji": "図書館",
    "hiragana": "としょかん",
    "korean": "도서관",
    "level": "N5_N4"
  },
  {
    "kanji": "途中",
    "hiragana": "とちゅう",
    "korean": "도중",
    "level": "N5_N4"
  },
  {
    "kanji": "どちら",
    "hiragana": "どちら",
    "korean": "어느 쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "特急",
    "hiragana": "とっきゅう",
    "korean": "특급",
    "level": "N5_N4"
  },
  {
    "kanji": "どっち",
    "hiragana": "どっち",
    "korean": "어느쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "とても",
    "hiragana": "とても",
    "korean": "아주. 매우",
    "level": "N5_N4"
  },
  {
    "kanji": "届く",
    "hiragana": "とどく",
    "korean": "닿다. 달하다. 배달되다",
    "level": "N5_N4"
  },
  {
    "kanji": "届ける",
    "hiragana": "とどける",
    "korean": "닿게 하다. 보내주다. 배달하다. 신고하다",
    "level": "N5_N4"
  },
  {
    "kanji": "どなた",
    "hiragana": "どなた",
    "korean": "어느 분. 누구(경어)",
    "level": "N5_N4"
  },
  {
    "kanji": "隣",
    "hiragana": "となり",
    "korean": "이웃. 옆",
    "level": "N5_N4"
  },
  {
    "kanji": "どの",
    "hiragana": "どの",
    "korean": "어느",
    "level": "N5_N4"
  },
  {
    "kanji": "飛ぶ",
    "hiragana": "とぶ",
    "korean": "날다",
    "level": "N5_N4"
  },
  {
    "kanji": "止まる",
    "hiragana": "とまる",
    "korean": "멈추다. 정지하다. 서다",
    "level": "N5_N4"
  },
  {
    "kanji": "泊まる",
    "hiragana": "とまる",
    "korean": "묵다. 숙박하다",
    "level": "N5_N4"
  },
  {
    "kanji": "止める",
    "hiragana": "とめる",
    "korean": "멈추게 하다. 정지시키다. 세우다",
    "level": "N5_N4"
  },
  {
    "kanji": "泊める",
    "hiragana": "とめる",
    "korean": "숙박시키다. 재우다",
    "level": "N5_N4"
  },
  {
    "kanji": "友達",
    "hiragana": "ともだち",
    "korean": "친구",
    "level": "N5_N4"
  },
  {
    "kanji": "土曜日",
    "hiragana": "どようび",
    "korean": "토요일",
    "level": "N5_N4"
  },
  {
    "kanji": "トラック",
    "hiragana": "トラック",
    "korean": "트럭",
    "level": "N5_N4"
  },
  {
    "kanji": "ドラマ",
    "hiragana": "ドラマ",
    "korean": "드라마",
    "level": "N5_N4"
  },
  {
    "kanji": "鳥",
    "hiragana": "とり",
    "korean": "새",
    "level": "N5_N4"
  },
  {
    "kanji": "取り替える/取り換える",
    "hiragana": "とりかえる",
    "korean": "바꾸다. 교환하다. 갈다",
    "level": "N5_N4"
  },
  {
    "kanji": "鳥肉",
    "hiragana": "とりにく",
    "korean": "닭고기",
    "level": "N5_N4"
  },
  {
    "kanji": "撮る",
    "hiragana": "とる",
    "korean": "(사진을) 찍다",
    "level": "N5_N4"
  },
  {
    "kanji": "取る",
    "hiragana": "とる",
    "korean": "(손에) 잡다. 들다. 쥐다",
    "level": "N5_N4"
  },
  {
    "kanji": "どれ",
    "hiragana": "どれ",
    "korean": "어느 것",
    "level": "N5_N4"
  },
  {
    "kanji": "ドレス",
    "hiragana": "ドレス",
    "korean": "드레스",
    "level": "N5_N4"
  },
  {
    "kanji": "泥棒",
    "hiragana": "どろぼう",
    "korean": "도둑질 또는 도둑",
    "level": "N5_N4"
  },
  {
    "kanji": "どんどん",
    "hiragana": "どんどん",
    "korean": "일이 순조롭게 진척되는 모양. 자꾸. 계속",
    "level": "N5_N4"
  },
  {
    "kanji": "どんな",
    "hiragana": "どんな",
    "korean": "어떤",
    "level": "N5_N4"
  },
  {
    "kanji": "ない",
    "hiragana": "ない",
    "korean": "없다",
    "level": "N5_N4"
  },
  {
    "kanji": "ナイフ",
    "hiragana": "ナイフ",
    "korean": "나이프. 칼",
    "level": "N5_N4"
  },
  {
    "kanji": "内部",
    "hiragana": "ないぶ",
    "korean": "내부",
    "level": "N5_N4"
  },
  {
    "kanji": "直す",
    "hiragana": "なおす",
    "korean": "고치다. 바로잡다. 수리하다",
    "level": "N5_N4"
  },
  {
    "kanji": "直る/治る",
    "hiragana": "なおる",
    "korean": "고쳐지다. 치료되다. 낫다",
    "level": "N5_N4"
  },
  {
    "kanji": "中",
    "hiragana": "なか",
    "korean": "가운데. 중. 안. 속",
    "level": "N5_N4"
  },
  {
    "kanji": "長い",
    "hiragana": "ながい",
    "korean": "길다. 오래다",
    "level": "N5_N4"
  },
  {
    "kanji": "流す",
    "hiragana": "ながす",
    "korean": "흘리다",
    "level": "N5_N4"
  },
  {
    "kanji": "なかなか",
    "hiragana": "なかなか",
    "korean": "제법. 꽤. 좀처럼",
    "level": "N5_N4"
  },
  {
    "kanji": "流れる",
    "hiragana": "ながれる",
    "korean": "흐르다",
    "level": "N5_N4"
  },
  {
    "kanji": "泣く",
    "hiragana": "なく",
    "korean": "울다",
    "level": "N5_N4"
  },
  {
    "kanji": "鳴く",
    "hiragana": "なく",
    "korean": "(동물 등이) 소리를 내어 울다",
    "level": "N5_N4"
  },
  {
    "kanji": "無くす",
    "hiragana": "なくす",
    "korean": "없애다. 잃다",
    "level": "N5_N4"
  },
  {
    "kanji": "亡くなる",
    "hiragana": "なくなる",
    "korean": "죽다. 돌아가시다",
    "level": "N5_N4"
  },
  {
    "kanji": "無くなる",
    "hiragana": "なくなる",
    "korean": "없어지다. 다 떨어지다",
    "level": "N5_N4"
  },
  {
    "kanji": "投げる",
    "hiragana": "なげる",
    "korean": "던지다",
    "level": "N5_N4"
  },
  {
    "kanji": "なさる",
    "hiragana": "なさる",
    "korean": "する의 높임말. 하시다",
    "level": "N5_N4"
  },
  {
    "kanji": "なぜ",
    "hiragana": "なぜ",
    "korean": "왜.어째서",
    "level": "N5_N4"
  },
  {
    "kanji": "夏",
    "hiragana": "なつ",
    "korean": "여름",
    "level": "N5_N4"
  },
  {
    "kanji": "夏休み",
    "hiragana": "なつやすみ",
    "korean": "여름방학. 여름휴가",
    "level": "N5_N4"
  },
  {
    "kanji": "等",
    "hiragana": "など",
    "korean": "등. 따위",
    "level": "N5_N4"
  },
  {
    "kanji": "七",
    "hiragana": "なな",
    "korean": "일곱 ＝しち",
    "level": "N5_N4"
  },
  {
    "kanji": "七つ",
    "hiragana": "ななつ",
    "korean": "일곱 개",
    "level": "N5_N4"
  },
  {
    "kanji": "何",
    "hiragana": "なに",
    "korean": "무엇",
    "level": "N5_N4"
  },
  {
    "kanji": "何か",
    "hiragana": "なにか",
    "korean": "무엇인가",
    "level": "N5_N4"
  },
  {
    "kanji": "何も",
    "hiragana": "なにも",
    "korean": "아무것도 (+부정문)",
    "level": "N5_N4"
  },
  {
    "kanji": "七日",
    "hiragana": "なのか",
    "korean": "7일",
    "level": "N5_N4"
  },
  {
    "kanji": "名前",
    "hiragana": "なまえ",
    "korean": "이름",
    "level": "N5_N4"
  },
  {
    "kanji": "習う",
    "hiragana": "ならう",
    "korean": "배우다",
    "level": "N5_N4"
  },
  {
    "kanji": "並ぶ",
    "hiragana": "ならぶ",
    "korean": "한 줄로 서다. 배열되다",
    "level": "N5_N4"
  },
  {
    "kanji": "並べる",
    "hiragana": "ならべる",
    "korean": "늘어놓다. 나란히 세우다",
    "level": "N5_N4"
  },
  {
    "kanji": "なる",
    "hiragana": "なる",
    "korean": "…이 되다",
    "level": "N5_N4"
  },
  {
    "kanji": "鳴る",
    "hiragana": "なる",
    "korean": "소리가 나다. 울리다",
    "level": "N5_N4"
  },
  {
    "kanji": "なるべく",
    "hiragana": "なるべく",
    "korean": "될 수 있는 한. 가능한 한. 되도록",
    "level": "N5_N4"
  },
  {
    "kanji": "なるほど",
    "hiragana": "なるほど",
    "korean": "정말. 과연 (그렇군요)",
    "level": "N5_N4"
  },
  {
    "kanji": "慣れる",
    "hiragana": "なれる",
    "korean": "익숙해지다",
    "level": "N5_N4"
  },
  {
    "kanji": "何",
    "hiragana": "なん",
    "korean": "무엇. 몇-",
    "level": "N5_N4"
  },
  {
    "kanji": "二",
    "hiragana": "に",
    "korean": "이. 둘",
    "level": "N5_N4"
  },
  {
    "kanji": "似合う",
    "hiragana": "にあう",
    "korean": "잘 맞다. 어울리다",
    "level": "N5_N4"
  },
  {
    "kanji": "匂い",
    "hiragana": "におい",
    "korean": "냄새",
    "level": "N5_N4"
  },
  {
    "kanji": "苦い",
    "hiragana": "にがい",
    "korean": "(맛이) 쓰다",
    "level": "N5_N4"
  },
  {
    "kanji": "にぎやかな",
    "hiragana": "にぎやかな",
    "korean": "번화한. 활기찬",
    "level": "N5_N4"
  },
  {
    "kanji": "肉",
    "hiragana": "にく",
    "korean": "고기",
    "level": "N5_N4"
  },
  {
    "kanji": "にくい",
    "hiragana": "にくい",
    "korean": "(ます형+) -하기 어렵다. -하기 힘들다",
    "level": "N5_N4"
  },
  {
    "kanji": "逃げる",
    "hiragana": "にげる",
    "korean": "도망치다. 달아나다",
    "level": "N5_N4"
  },
  {
    "kanji": "西",
    "hiragana": "にし",
    "korean": "서쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "-日",
    "hiragana": "にち",
    "korean": "-일",
    "level": "N5_N4"
  },
  {
    "kanji": "日曜日",
    "hiragana": "にちようび",
    "korean": "일요일",
    "level": "N5_N4"
  },
  {
    "kanji": "日記",
    "hiragana": "にっき",
    "korean": "일기",
    "level": "N5_N4"
  },
  {
    "kanji": "荷物",
    "hiragana": "にもつ",
    "korean": "짐",
    "level": "N5_N4"
  },
  {
    "kanji": "入院",
    "hiragana": "にゅういん",
    "korean": "입원",
    "level": "N5_N4"
  },
  {
    "kanji": "入学",
    "hiragana": "にゅうがく",
    "korean": "입학",
    "level": "N5_N4"
  },
  {
    "kanji": "入社",
    "hiragana": "にゅうしゃ",
    "korean": "입사",
    "level": "N5_N4"
  },
  {
    "kanji": "ニュース",
    "hiragana": "ニュース",
    "korean": "뉴스",
    "level": "N5_N4"
  },
  {
    "kanji": "似る",
    "hiragana": "にる",
    "korean": "닮다. 비슷하다",
    "level": "N5_N4"
  },
  {
    "kanji": "庭",
    "hiragana": "にわ",
    "korean": "정원. 뜰. 마당",
    "level": "N5_N4"
  },
  {
    "kanji": "-人",
    "hiragana": "にん",
    "korean": "-명",
    "level": "N5_N4"
  },
  {
    "kanji": "人形",
    "hiragana": "にんぎょう",
    "korean": "인형",
    "level": "N5_N4"
  },
  {
    "kanji": "脱ぐ",
    "hiragana": "ぬぐ",
    "korean": "벗다",
    "level": "N5_N4"
  },
  {
    "kanji": "盗む",
    "hiragana": "ぬすむ",
    "korean": "훔치다",
    "level": "N5_N4"
  },
  {
    "kanji": "塗る",
    "hiragana": "ぬる",
    "korean": "바르다. 칠하다",
    "level": "N5_N4"
  },
  {
    "kanji": "ぬるい",
    "hiragana": "ぬるい",
    "korean": "미지근하다",
    "level": "N5_N4"
  },
  {
    "kanji": "濡れる",
    "hiragana": "ぬれる",
    "korean": "젖다",
    "level": "N5_N4"
  },
  {
    "kanji": "願う",
    "hiragana": "ねがう",
    "korean": "원하다. 바라다",
    "level": "N5_N4"
  },
  {
    "kanji": "ネクタイ",
    "hiragana": "ネクタイ",
    "korean": "넥타이",
    "level": "N5_N4"
  },
  {
    "kanji": "猫",
    "hiragana": "ねこ",
    "korean": "고양이",
    "level": "N5_N4"
  },
  {
    "kanji": "値段",
    "hiragana": "ねだん",
    "korean": "값. 가격",
    "level": "N5_N4"
  },
  {
    "kanji": "熱",
    "hiragana": "ねつ",
    "korean": "열",
    "level": "N5_N4"
  },
  {
    "kanji": "寝坊",
    "hiragana": "ねぼう",
    "korean": "늦잠을 잠",
    "level": "N5_N4"
  },
  {
    "kanji": "眠い",
    "hiragana": "ねむい",
    "korean": "졸리다",
    "level": "N5_N4"
  },
  {
    "kanji": "眠たい",
    "hiragana": "ねむたい",
    "korean": "졸리다",
    "level": "N5_N4"
  },
  {
    "kanji": "眠る",
    "hiragana": "ねむる",
    "korean": "잠자다. 잠들다",
    "level": "N5_N4"
  },
  {
    "kanji": "寝る",
    "hiragana": "ねる",
    "korean": "자다",
    "level": "N5_N4"
  },
  {
    "kanji": "-年",
    "hiragana": "ねん",
    "korean": "-년",
    "level": "N5_N4"
  },
  {
    "kanji": "年代",
    "hiragana": "ねんだい",
    "korean": "연대",
    "level": "N5_N4"
  },
  {
    "kanji": "ノート",
    "hiragana": "ノート",
    "korean": "노트",
    "level": "N5_N4"
  },
  {
    "kanji": "残す",
    "hiragana": "のこす",
    "korean": "남기다",
    "level": "N5_N4"
  },
  {
    "kanji": "残る",
    "hiragana": "のこる",
    "korean": "남다 (어떤 기준 이하로 남다)",
    "level": "N5_N4"
  },
  {
    "kanji": "喉",
    "hiragana": "のど",
    "korean": "목구멍",
    "level": "N5_N4"
  },
  {
    "kanji": "登る",
    "hiragana": "のぼる",
    "korean": "(산에) 올라가다",
    "level": "N5_N4"
  },
  {
    "kanji": "飲み物",
    "hiragana": "のみもの",
    "korean": "마실 것. 음료",
    "level": "N5_N4"
  },
  {
    "kanji": "飲む",
    "hiragana": "のむ",
    "korean": "마시다. (술을) 먹다. (약을) 복용하다",
    "level": "N5_N4"
  },
  {
    "kanji": "乗り換え",
    "hiragana": "のりかえ",
    "korean": "갈아탐. 환승",
    "level": "N5_N4"
  },
  {
    "kanji": "乗り換える/乗り替える",
    "hiragana": "のりかえる",
    "korean": "갈아타다. 환승하다",
    "level": "N5_N4"
  },
  {
    "kanji": "乗り物",
    "hiragana": "のりもの",
    "korean": "탈것. 대중교통",
    "level": "N5_N4"
  },
  {
    "kanji": "乗る",
    "hiragana": "のる",
    "korean": "(-に+) 타다",
    "level": "N5_N4"
  },
  {
    "kanji": "歯",
    "hiragana": "は",
    "korean": "이",
    "level": "N5_N4"
  },
  {
    "kanji": "葉",
    "hiragana": "は",
    "korean": "잎",
    "level": "N5_N4"
  },
  {
    "kanji": "場合",
    "hiragana": "ばあい",
    "korean": "경우",
    "level": "N5_N4"
  },
  {
    "kanji": "パーティー",
    "hiragana": "パーティー",
    "korean": "파티",
    "level": "N5_N4"
  },
  {
    "kanji": "はい",
    "hiragana": "はい",
    "korean": "예. 네",
    "level": "N5_N4"
  },
  {
    "kanji": "-杯",
    "hiragana": "はい",
    "korean": "-잔",
    "level": "N5_N4"
  },
  {
    "kanji": "-倍",
    "hiragana": "ばい",
    "korean": "-배. 갑절",
    "level": "N5_N4"
  },
  {
    "kanji": "拝見する",
    "hiragana": "はいけんする",
    "korean": "見る의 낮춤말. 보다",
    "level": "N5_N4"
  },
  {
    "kanji": "歯医者",
    "hiragana": "はいしゃ",
    "korean": "치과 의사",
    "level": "N5_N4"
  },
  {
    "kanji": "入る",
    "hiragana": "はいる",
    "korean": "(1G) 들어가다. 들어오다",
    "level": "N5_N4"
  },
  {
    "kanji": "葉書",
    "hiragana": "はがき",
    "korean": "엽서",
    "level": "N5_N4"
  },
  {
    "kanji": "ばかり",
    "hiragana": "ばかり",
    "korean": "(안좋은 것)만. -한 지 얼마 안됐음",
    "level": "N5_N4"
  },
  {
    "kanji": "はく",
    "hiragana": "はく",
    "korean": "(바지 치마를) 입다. (신발을) 신다",
    "level": "N5_N4"
  },
  {
    "kanji": "バケツ",
    "hiragana": "バケツ",
    "korean": "양동이",
    "level": "N5_N4"
  },
  {
    "kanji": "箱",
    "hiragana": "はこ",
    "korean": "상자",
    "level": "N5_N4"
  },
  {
    "kanji": "運ぶ",
    "hiragana": "はこぶ",
    "korean": "운반하다. 옮기다. 나르다",
    "level": "N5_N4"
  },
  {
    "kanji": "橋",
    "hiragana": "はし",
    "korean": "다리",
    "level": "N5_N4"
  },
  {
    "kanji": "始まり",
    "hiragana": "はじまり",
    "korean": "시작. 시초",
    "level": "N5_N4"
  },
  {
    "kanji": "始まる",
    "hiragana": "はじまる",
    "korean": "시작되다",
    "level": "N5_N4"
  },
  {
    "kanji": "初めて",
    "hiragana": "はじめて",
    "korean": "처음으로. 비로소",
    "level": "N5_N4"
  },
  {
    "kanji": "はじめまして",
    "hiragana": "はじめまして",
    "korean": "처음 뵙겠습니다",
    "level": "N5_N4"
  },
  {
    "kanji": "始める",
    "hiragana": "はじめる",
    "korean": "시작하다",
    "level": "N5_N4"
  },
  {
    "kanji": "場所",
    "hiragana": "ばしょ",
    "korean": "장소. 곳",
    "level": "N5_N4"
  },
  {
    "kanji": "走る",
    "hiragana": "はしる",
    "korean": "(1G) 달리다",
    "level": "N5_N4"
  },
  {
    "kanji": "はず",
    "hiragana": "はず",
    "korean": "(강한 추측) 꼭 -할 터이다. -할 리(+가 없다)",
    "level": "N5_N4"
  },
  {
    "kanji": "バス",
    "hiragana": "バス",
    "korean": "버스",
    "level": "N5_N4"
  },
  {
    "kanji": "恥ずかしい",
    "hiragana": "はずかしい",
    "korean": "부끄럽다. 창피하다",
    "level": "N5_N4"
  },
  {
    "kanji": "バター",
    "hiragana": "バター",
    "korean": "버터",
    "level": "N5_N4"
  },
  {
    "kanji": "二十歳",
    "hiragana": "はたち",
    "korean": "스무살",
    "level": "N5_N4"
  },
  {
    "kanji": "働く",
    "hiragana": "はたらく",
    "korean": "일하다. 근무하다",
    "level": "N5_N4"
  },
  {
    "kanji": "八",
    "hiragana": "はち",
    "korean": "팔. 여덟",
    "level": "N5_N4"
  },
  {
    "kanji": "発音",
    "hiragana": "はつおん",
    "korean": "발음",
    "level": "N5_N4"
  },
  {
    "kanji": "二十日",
    "hiragana": "はつか",
    "korean": "20일",
    "level": "N5_N4"
  },
  {
    "kanji": "はっきり",
    "hiragana": "はっきり",
    "korean": "똑똑히. 명확히",
    "level": "N5_N4"
  },
  {
    "kanji": "花",
    "hiragana": "はな",
    "korean": "꽃",
    "level": "N5_N4"
  },
  {
    "kanji": "鼻",
    "hiragana": "はな",
    "korean": "코",
    "level": "N5_N4"
  },
  {
    "kanji": "話",
    "hiragana": "はなし",
    "korean": "이야기",
    "level": "N5_N4"
  },
  {
    "kanji": "話す",
    "hiragana": "はなす",
    "korean": "이야기하다",
    "level": "N5_N4"
  },
  {
    "kanji": "花見",
    "hiragana": "はなみ",
    "korean": "꽃구경. 꽃놀이",
    "level": "N5_N4"
  },
  {
    "kanji": "羽/羽根",
    "hiragana": "はね",
    "korean": "날개. 새털. 깃",
    "level": "N5_N4"
  },
  {
    "kanji": "母",
    "hiragana": "はは",
    "korean": "(나의)어머니",
    "level": "N5_N4"
  },
  {
    "kanji": "母親",
    "hiragana": "ははおや",
    "korean": "모친",
    "level": "N5_N4"
  },
  {
    "kanji": "早い/速い",
    "hiragana": "はやい",
    "korean": "이르다. 빠르다",
    "level": "N5_N4"
  },
  {
    "kanji": "林",
    "hiragana": "はやし",
    "korean": "수풀. 숲",
    "level": "N5_N4"
  },
  {
    "kanji": "払う",
    "hiragana": "はらう",
    "korean": "(돈을) 지불하다",
    "level": "N5_N4"
  },
  {
    "kanji": "はる",
    "hiragana": "はる",
    "korean": "(종이 등을) 붙이다",
    "level": "N5_N4"
  },
  {
    "kanji": "春",
    "hiragana": "はる",
    "korean": "봄",
    "level": "N5_N4"
  },
  {
    "kanji": "晴れ",
    "hiragana": "はれ",
    "korean": "하늘이 갬. 날씨가 좋음",
    "level": "N5_N4"
  },
  {
    "kanji": "晴れる",
    "hiragana": "はれる",
    "korean": "(날씨가) 개다",
    "level": "N5_N4"
  },
  {
    "kanji": "パン",
    "hiragana": "パン",
    "korean": "빵",
    "level": "N5_N4"
  },
  {
    "kanji": "-半",
    "hiragana": "はん",
    "korean": "-반. 30분",
    "level": "N5_N4"
  },
  {
    "kanji": "晩",
    "hiragana": "ばん",
    "korean": "밤",
    "level": "N5_N4"
  },
  {
    "kanji": "-番",
    "hiragana": "ばん",
    "korean": "-번 (번호)",
    "level": "N5_N4"
  },
  {
    "kanji": "番",
    "hiragana": "ばん",
    "korean": "순서. 차례 (your turn)",
    "level": "N5_N4"
  },
  {
    "kanji": "ハンカチ",
    "hiragana": "ハンカチ",
    "korean": "손수건",
    "level": "N5_N4"
  },
  {
    "kanji": "番組",
    "hiragana": "ばんぐみ",
    "korean": "방송 프로그램",
    "level": "N5_N4"
  },
  {
    "kanji": "番号",
    "hiragana": "ばんごう",
    "korean": "번호",
    "level": "N5_N4"
  },
  {
    "kanji": "晩御飯",
    "hiragana": "ばんごはん",
    "korean": "저녁 식사",
    "level": "N5_N4"
  },
  {
    "kanji": "ハンサムな",
    "hiragana": "ハンサムな",
    "korean": "잘생긴. 미남의",
    "level": "N5_N4"
  },
  {
    "kanji": "反対",
    "hiragana": "はんたい",
    "korean": "반대",
    "level": "N5_N4"
  },
  {
    "kanji": "半分",
    "hiragana": "はんぶん",
    "korean": "절반. 반",
    "level": "N5_N4"
  },
  {
    "kanji": "火",
    "hiragana": "ひ",
    "korean": "불",
    "level": "N5_N4"
  },
  {
    "kanji": "日",
    "hiragana": "ひ",
    "korean": "해. 태양. 햇빛. 햇볕",
    "level": "N5_N4"
  },
  {
    "kanji": "ピアノ",
    "hiragana": "ピアノ",
    "korean": "피아노",
    "level": "N5_N4"
  },
  {
    "kanji": "ビール",
    "hiragana": "ビール",
    "korean": "맥주",
    "level": "N5_N4"
  },
  {
    "kanji": "冷える",
    "hiragana": "ひえる",
    "korean": "차가워지다. 식다",
    "level": "N5_N4"
  },
  {
    "kanji": "東",
    "hiragana": "ひがし",
    "korean": "동쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "光",
    "hiragana": "ひかり",
    "korean": "빛",
    "level": "N5_N4"
  },
  {
    "kanji": "光る",
    "hiragana": "ひかる",
    "korean": "빛나다. 번쩍이다",
    "level": "N5_N4"
  },
  {
    "kanji": "-匹",
    "hiragana": "ひき",
    "korean": "-마리",
    "level": "N5_N4"
  },
  {
    "kanji": "引き出し",
    "hiragana": "ひきだし",
    "korean": "서랍. 인출",
    "level": "N5_N4"
  },
  {
    "kanji": "引く",
    "hiragana": "ひく",
    "korean": "끌다. 잡아당기다",
    "level": "N5_N4"
  },
  {
    "kanji": "弾く",
    "hiragana": "ひく",
    "korean": "악기를 연주하다. 치다. 켜다. 타다",
    "level": "N5_N4"
  },
  {
    "kanji": "低い",
    "hiragana": "ひくい",
    "korean": "낮다",
    "level": "N5_N4"
  },
  {
    "kanji": "ピクニック",
    "hiragana": "ピクニック",
    "korean": "피크닉. 소풍",
    "level": "N5_N4"
  },
  {
    "kanji": "ひげ",
    "hiragana": "ひげ",
    "korean": "수염",
    "level": "N5_N4"
  },
  {
    "kanji": "飛行機",
    "hiragana": "ひこうき",
    "korean": "비행기",
    "level": "N5_N4"
  },
  {
    "kanji": "美術館",
    "hiragana": "びじゅつかん",
    "korean": "미술관",
    "level": "N5_N4"
  },
  {
    "kanji": "左",
    "hiragana": "ひだり",
    "korean": "왼쪽. 좌측",
    "level": "N5_N4"
  },
  {
    "kanji": "びっくり",
    "hiragana": "びっくり",
    "korean": "깜짝 놀람",
    "level": "N5_N4"
  },
  {
    "kanji": "引っ越す",
    "hiragana": "ひっこす",
    "korean": "이사하다",
    "level": "N5_N4"
  },
  {
    "kanji": "必要な",
    "hiragana": "ひつような",
    "korean": "필요한",
    "level": "N5_N4"
  },
  {
    "kanji": "人",
    "hiragana": "ひと",
    "korean": "사람",
    "level": "N5_N4"
  },
  {
    "kanji": "ひどい",
    "hiragana": "ひどい",
    "korean": "심하다. 가혹하다. 호되다. 지독하다",
    "level": "N5_N4"
  },
  {
    "kanji": "一つ",
    "hiragana": "ひとつ",
    "korean": "한 개",
    "level": "N5_N4"
  },
  {
    "kanji": "一月",
    "hiragana": "ひとつき",
    "korean": "한 달. 1개월",
    "level": "N5_N4"
  },
  {
    "kanji": "一人",
    "hiragana": "ひとり",
    "korean": "한 사람",
    "level": "N5_N4"
  },
  {
    "kanji": "暇な",
    "hiragana": "ひまな",
    "korean": "한가한",
    "level": "N5_N4"
  },
  {
    "kanji": "百",
    "hiragana": "ひゃく",
    "korean": "백",
    "level": "N5_N4"
  },
  {
    "kanji": "-秒",
    "hiragana": "びょう",
    "korean": "-초",
    "level": "N5_N4"
  },
  {
    "kanji": "病院",
    "hiragana": "びょういん",
    "korean": "병원",
    "level": "N5_N4"
  },
  {
    "kanji": "病気",
    "hiragana": "びょうき",
    "korean": "병",
    "level": "N5_N4"
  },
  {
    "kanji": "昼",
    "hiragana": "ひる",
    "korean": "낮",
    "level": "N5_N4"
  },
  {
    "kanji": "昼御飯",
    "hiragana": "ひるごはん",
    "korean": "점심",
    "level": "N5_N4"
  },
  {
    "kanji": "昼間",
    "hiragana": "ひるま",
    "korean": "낮동안",
    "level": "N5_N4"
  },
  {
    "kanji": "昼休み",
    "hiragana": "ひるやすみ",
    "korean": "점심 시간. 점심 후의 휴식",
    "level": "N5_N4"
  },
  {
    "kanji": "広い",
    "hiragana": "ひろい",
    "korean": "넓다",
    "level": "N5_N4"
  },
  {
    "kanji": "拾う",
    "hiragana": "ひろう",
    "korean": "줍다",
    "level": "N5_N4"
  },
  {
    "kanji": "広さ",
    "hiragana": "ひろさ",
    "korean": "넓이",
    "level": "N5_N4"
  },
  {
    "kanji": "ピンク",
    "hiragana": "ピンク",
    "korean": "핑크. 분홍색",
    "level": "N5_N4"
  },
  {
    "kanji": "フィルム",
    "hiragana": "フィルム",
    "korean": "필름",
    "level": "N5_N4"
  },
  {
    "kanji": "封筒",
    "hiragana": "ふうとう",
    "korean": "봉투",
    "level": "N5_N4"
  },
  {
    "kanji": "プール",
    "hiragana": "プール",
    "korean": "풀장. 수영장",
    "level": "N5_N4"
  },
  {
    "kanji": "増える",
    "hiragana": "ふえる",
    "korean": "늘어나다. 증가되다",
    "level": "N5_N4"
  },
  {
    "kanji": "フォーク",
    "hiragana": "フォーク",
    "korean": "포크",
    "level": "N5_N4"
  },
  {
    "kanji": "深い",
    "hiragana": "ふかい",
    "korean": "깊다",
    "level": "N5_N4"
  },
  {
    "kanji": "吹く",
    "hiragana": "ふく",
    "korean": "불다",
    "level": "N5_N4"
  },
  {
    "kanji": "服",
    "hiragana": "ふく",
    "korean": "옷. 양복",
    "level": "N5_N4"
  },
  {
    "kanji": "複雑な",
    "hiragana": "ふくざつな",
    "korean": "복잡한",
    "level": "N5_N4"
  },
  {
    "kanji": "復習",
    "hiragana": "ふくしゅう",
    "korean": "복습",
    "level": "N5_N4"
  },
  {
    "kanji": "二つ",
    "hiragana": "ふたつ",
    "korean": "두 개",
    "level": "N5_N4"
  },
  {
    "kanji": "豚肉",
    "hiragana": "ぶたにく",
    "korean": "돼지고기",
    "level": "N5_N4"
  },
  {
    "kanji": "二人",
    "hiragana": "ふたり",
    "korean": "두 사람",
    "level": "N5_N4"
  },
  {
    "kanji": "普通",
    "hiragana": "ふつう",
    "korean": "보통",
    "level": "N5_N4"
  },
  {
    "kanji": "二日",
    "hiragana": "ふつか",
    "korean": "2일",
    "level": "N5_N4"
  },
  {
    "kanji": "ぶつかる",
    "hiragana": "ぶつかる",
    "korean": "부딪히다. 충돌하다",
    "level": "N5_N4"
  },
  {
    "kanji": "太い",
    "hiragana": "ふとい",
    "korean": "굵다",
    "level": "N5_N4"
  },
  {
    "kanji": "葡萄",
    "hiragana": "ぶどう",
    "korean": "포도",
    "level": "N5_N4"
  },
  {
    "kanji": "太る",
    "hiragana": "ふとる",
    "korean": "살찌다",
    "level": "N5_N4"
  },
  {
    "kanji": "布団",
    "hiragana": "ふとん",
    "korean": "이부자리. 이불",
    "level": "N5_N4"
  },
  {
    "kanji": "船/舟",
    "hiragana": "ふね",
    "korean": "배",
    "level": "N5_N4"
  },
  {
    "kanji": "不便な",
    "hiragana": "ふべんな",
    "korean": "불편한",
    "level": "N5_N4"
  },
  {
    "kanji": "踏む",
    "hiragana": "ふむ",
    "korean": "밟다",
    "level": "N5_N4"
  },
  {
    "kanji": "冬",
    "hiragana": "ふゆ",
    "korean": "겨울",
    "level": "N5_N4"
  },
  {
    "kanji": "プリント",
    "hiragana": "プリント",
    "korean": "프린트",
    "level": "N5_N4"
  },
  {
    "kanji": "降る",
    "hiragana": "ふる",
    "korean": "(비가) 내리다",
    "level": "N5_N4"
  },
  {
    "kanji": "古い",
    "hiragana": "ふるい",
    "korean": "오래되다. 낡다",
    "level": "N5_N4"
  },
  {
    "kanji": "プレゼント",
    "hiragana": "プレゼント",
    "korean": "선물",
    "level": "N5_N4"
  },
  {
    "kanji": "-分",
    "hiragana": "ふん/-ぷん",
    "korean": "-분",
    "level": "N5_N4"
  },
  {
    "kanji": "文化",
    "hiragana": "ぶんか",
    "korean": "문화",
    "level": "N5_N4"
  },
  {
    "kanji": "文学",
    "hiragana": "ぶんがく",
    "korean": "문학",
    "level": "N5_N4"
  },
  {
    "kanji": "文書",
    "hiragana": "ぶんしょ",
    "korean": "문서",
    "level": "N5_N4"
  },
  {
    "kanji": "文章",
    "hiragana": "ぶんしょう",
    "korean": "문장",
    "level": "N5_N4"
  },
  {
    "kanji": "文法",
    "hiragana": "ぶんぽう",
    "korean": "문법",
    "level": "N5_N4"
  },
  {
    "kanji": "ページ",
    "hiragana": "ページ",
    "korean": "페이지",
    "level": "N5_N4"
  },
  {
    "kanji": "下手な",
    "hiragana": "へたな",
    "korean": "못하는. 서투른",
    "level": "N5_N4"
  },
  {
    "kanji": "ベッド",
    "hiragana": "ベッド",
    "korean": "침대",
    "level": "N5_N4"
  },
  {
    "kanji": "別に",
    "hiragana": "べつに",
    "korean": "따로. 별개로. 별로",
    "level": "N5_N4"
  },
  {
    "kanji": "別の",
    "hiragana": "べつの",
    "korean": "또다른. 별개의",
    "level": "N5_N4"
  },
  {
    "kanji": "部屋",
    "hiragana": "へや",
    "korean": "방",
    "level": "N5_N4"
  },
  {
    "kanji": "ベル",
    "hiragana": "ベル",
    "korean": "벨. 종",
    "level": "N5_N4"
  },
  {
    "kanji": "減る",
    "hiragana": "へる",
    "korean": "(1G) 줄어들다. 감소되다",
    "level": "N5_N4"
  },
  {
    "kanji": "ペン",
    "hiragana": "ペン",
    "korean": "펜",
    "level": "N5_N4"
  },
  {
    "kanji": "辺",
    "hiragana": "へん",
    "korean": "근처. 부근. 정도",
    "level": "N5_N4"
  },
  {
    "kanji": "勉強",
    "hiragana": "べんきょう",
    "korean": "공부",
    "level": "N5_N4"
  },
  {
    "kanji": "返事",
    "hiragana": "へんじ",
    "korean": "대답. 답장. 응답",
    "level": "N5_N4"
  },
  {
    "kanji": "弁当",
    "hiragana": "べんとう",
    "korean": "도시락",
    "level": "N5_N4"
  },
  {
    "kanji": "変な",
    "hiragana": "へんな",
    "korean": "이상한",
    "level": "N5_N4"
  },
  {
    "kanji": "便利な",
    "hiragana": "べんりな",
    "korean": "편리한",
    "level": "N5_N4"
  },
  {
    "kanji": "方",
    "hiragana": "ほう",
    "korean": "방면. 방향. 쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "貿易",
    "hiragana": "ぼうえき",
    "korean": "무역",
    "level": "N5_N4"
  },
  {
    "kanji": "帽子",
    "hiragana": "ぼうし",
    "korean": "모자",
    "level": "N5_N4"
  },
  {
    "kanji": "放送",
    "hiragana": "ほうそう",
    "korean": "방송",
    "level": "N5_N4"
  },
  {
    "kanji": "法律",
    "hiragana": "ほうりつ",
    "korean": "법률",
    "level": "N5_N4"
  },
  {
    "kanji": "ボート",
    "hiragana": "ボート",
    "korean": "보트",
    "level": "N5_N4"
  },
  {
    "kanji": "ボール",
    "hiragana": "ボール",
    "korean": "볼. 공",
    "level": "N5_N4"
  },
  {
    "kanji": "ボールペン",
    "hiragana": "ボールペン",
    "korean": "볼펜",
    "level": "N5_N4"
  },
  {
    "kanji": "他",
    "hiragana": "ほか",
    "korean": "다른 것. 딴 것",
    "level": "N5_N4"
  },
  {
    "kanji": "他に",
    "hiragana": "ほかに",
    "korean": "그밖에. 그외에",
    "level": "N5_N4"
  },
  {
    "kanji": "他の",
    "hiragana": "ほかの",
    "korean": "다른",
    "level": "N5_N4"
  },
  {
    "kanji": "僕",
    "hiragana": "ぼく",
    "korean": "남자의 자칭. 나",
    "level": "N5_N4"
  },
  {
    "kanji": "ポケット",
    "hiragana": "ポケット",
    "korean": "포켓. 호주머니",
    "level": "N5_N4"
  },
  {
    "kanji": "星",
    "hiragana": "ほし",
    "korean": "별",
    "level": "N5_N4"
  },
  {
    "kanji": "欲しい",
    "hiragana": "ほしい",
    "korean": "갖고 싶다",
    "level": "N5_N4"
  },
  {
    "kanji": "ポスト",
    "hiragana": "ポスト",
    "korean": "포스트. 우체통. 우편함. 지위. 직위",
    "level": "N5_N4"
  },
  {
    "kanji": "細い",
    "hiragana": "ほそい",
    "korean": "가늘다",
    "level": "N5_N4"
  },
  {
    "kanji": "ボタン",
    "hiragana": "ボタン",
    "korean": "단추. 버튼",
    "level": "N5_N4"
  },
  {
    "kanji": "ホテル",
    "hiragana": "ホテル",
    "korean": "호텔",
    "level": "N5_N4"
  },
  {
    "kanji": "程",
    "hiragana": "ほど",
    "korean": "정도. 만큼",
    "level": "N5_N4"
  },
  {
    "kanji": "ほとんど",
    "hiragana": "ほとんど",
    "korean": "거의. 대부분",
    "level": "N5_N4"
  },
  {
    "kanji": "骨",
    "hiragana": "ほね",
    "korean": "뼈",
    "level": "N5_N4"
  },
  {
    "kanji": "ほめる",
    "hiragana": "ほめる",
    "korean": "칭찬하다",
    "level": "N5_N4"
  },
  {
    "kanji": "-本",
    "hiragana": "ほん/-ぽん/-ぼん",
    "korean": "-자루. -개비. -병",
    "level": "N5_N4"
  },
  {
    "kanji": "本",
    "hiragana": "ほん",
    "korean": "책",
    "level": "N5_N4"
  },
  {
    "kanji": "本気",
    "hiragana": "ほんき",
    "korean": "본마음. 진심. 본정신",
    "level": "N5_N4"
  },
  {
    "kanji": "本棚",
    "hiragana": "ほんだな",
    "korean": "책장",
    "level": "N5_N4"
  },
  {
    "kanji": "本当",
    "hiragana": "ほんとう",
    "korean": "진실. 정말",
    "level": "N5_N4"
  },
  {
    "kanji": "本当に",
    "hiragana": "ほんとうに",
    "korean": "정말로. 참으로",
    "level": "N5_N4"
  },
  {
    "kanji": "-枚",
    "hiragana": "まい",
    "korean": "-장",
    "level": "N5_N4"
  },
  {
    "kanji": "毎朝",
    "hiragana": "まいあさ",
    "korean": "매일 아침. 아침마다",
    "level": "N5_N4"
  },
  {
    "kanji": "毎月",
    "hiragana": "まいげつ",
    "korean": "매월 ＝まいつき",
    "level": "N5_N4"
  },
  {
    "kanji": "毎週",
    "hiragana": "まいしゅう",
    "korean": "매주",
    "level": "N5_N4"
  },
  {
    "kanji": "毎月",
    "hiragana": "まいつき",
    "korean": "매월",
    "level": "N5_N4"
  },
  {
    "kanji": "毎年",
    "hiragana": "まいとし",
    "korean": "매년",
    "level": "N5_N4"
  },
  {
    "kanji": "毎日",
    "hiragana": "まいにち",
    "korean": "매일",
    "level": "N5_N4"
  },
  {
    "kanji": "毎年",
    "hiragana": "まいねん",
    "korean": "매년 ＝まいとし",
    "level": "N5_N4"
  },
  {
    "kanji": "毎晩",
    "hiragana": "まいばん",
    "korean": "매일 밤. 밤마다",
    "level": "N5_N4"
  },
  {
    "kanji": "参る",
    "hiragana": "まいる",
    "korean": "(1G) 行く・来る의 낮춤말. 가다. 오다",
    "level": "N5_N4"
  },
  {
    "kanji": "前",
    "hiragana": "まえ",
    "korean": "앞. 전",
    "level": "N5_N4"
  },
  {
    "kanji": "曲がる",
    "hiragana": "まがる",
    "korean": "구부러지다. (우측 좌측으로) 돌다",
    "level": "N5_N4"
  },
  {
    "kanji": "負ける",
    "hiragana": "まける",
    "korean": "지다. 패하다",
    "level": "N5_N4"
  },
  {
    "kanji": "孫",
    "hiragana": "まご",
    "korean": "손자",
    "level": "N5_N4"
  },
  {
    "kanji": "真面目な",
    "hiragana": "まじめな",
    "korean": "성실한. 진지한",
    "level": "N5_N4"
  },
  {
    "kanji": "まず",
    "hiragana": "まず",
    "korean": "우선. 먼저. 첫째로",
    "level": "N5_N4"
  },
  {
    "kanji": "まずい",
    "hiragana": "まずい",
    "korean": "맛없다",
    "level": "N5_N4"
  },
  {
    "kanji": "マスク",
    "hiragana": "マスク",
    "korean": "마스크",
    "level": "N5_N4"
  },
  {
    "kanji": "また",
    "hiragana": "また",
    "korean": "또. 다시",
    "level": "N5_N4"
  },
  {
    "kanji": "まだ",
    "hiragana": "まだ",
    "korean": "아직",
    "level": "N5_N4"
  },
  {
    "kanji": "または",
    "hiragana": "または",
    "korean": "또는. 혹은",
    "level": "N5_N4"
  },
  {
    "kanji": "町",
    "hiragana": "まち",
    "korean": "동네. 동. 시내",
    "level": "N5_N4"
  },
  {
    "kanji": "間違える",
    "hiragana": "まちがえる",
    "korean": "잘못하다. 틀리다. 다른 것으로 착각하다",
    "level": "N5_N4"
  },
  {
    "kanji": "松",
    "hiragana": "まつ",
    "korean": "소나무",
    "level": "N5_N4"
  },
  {
    "kanji": "待つ",
    "hiragana": "まつ",
    "korean": "기다리다",
    "level": "N5_N4"
  },
  {
    "kanji": "まっすぐ",
    "hiragana": "まっすぐ",
    "korean": "쭉. 똑바로. 곧장. 직선으로",
    "level": "N5_N4"
  },
  {
    "kanji": "マッチ",
    "hiragana": "マッチ",
    "korean": "성냥",
    "level": "N5_N4"
  },
  {
    "kanji": "窓",
    "hiragana": "まど",
    "korean": "창. 창문",
    "level": "N5_N4"
  },
  {
    "kanji": "窓口",
    "hiragana": "まどぐち",
    "korean": "창구",
    "level": "N5_N4"
  },
  {
    "kanji": "間に合う",
    "hiragana": "まにあう",
    "korean": "제시간에 도착하다. 지각하지 않다",
    "level": "N5_N4"
  },
  {
    "kanji": "守る",
    "hiragana": "まもる",
    "korean": "지키다. 보호하다",
    "level": "N5_N4"
  },
  {
    "kanji": "丸い",
    "hiragana": "まるい",
    "korean": "둥글다. 동그랗다",
    "level": "N5_N4"
  },
  {
    "kanji": "回る",
    "hiragana": "まわる",
    "korean": "돌다. 회전하다",
    "level": "N5_N4"
  },
  {
    "kanji": "万",
    "hiragana": "まん",
    "korean": "만",
    "level": "N5_N4"
  },
  {
    "kanji": "漫画",
    "hiragana": "まんが",
    "korean": "만화",
    "level": "N5_N4"
  },
  {
    "kanji": "真ん中",
    "hiragana": "まんなか",
    "korean": "한가운데",
    "level": "N5_N4"
  },
  {
    "kanji": "万年筆",
    "hiragana": "まんねんひつ",
    "korean": "만년필",
    "level": "N5_N4"
  },
  {
    "kanji": "見える",
    "hiragana": "みえる",
    "korean": "보이다",
    "level": "N5_N4"
  },
  {
    "kanji": "磨く",
    "hiragana": "みがく",
    "korean": "닦다",
    "level": "N5_N4"
  },
  {
    "kanji": "右",
    "hiragana": "みぎ",
    "korean": "오른쪽. 우측",
    "level": "N5_N4"
  },
  {
    "kanji": "短い",
    "hiragana": "みじかい",
    "korean": "짧다",
    "level": "N5_N4"
  },
  {
    "kanji": "水",
    "hiragana": "みず",
    "korean": "물",
    "level": "N5_N4"
  },
  {
    "kanji": "店",
    "hiragana": "みせ",
    "korean": "가게",
    "level": "N5_N4"
  },
  {
    "kanji": "見せる",
    "hiragana": "みせる",
    "korean": "보여주다",
    "level": "N5_N4"
  },
  {
    "kanji": "道",
    "hiragana": "みち",
    "korean": "길",
    "level": "N5_N4"
  },
  {
    "kanji": "三日",
    "hiragana": "みっか",
    "korean": "3일",
    "level": "N5_N4"
  },
  {
    "kanji": "見付かる",
    "hiragana": "みつかる",
    "korean": "발견되다. 들키다",
    "level": "N5_N4"
  },
  {
    "kanji": "見付ける",
    "hiragana": "みつける",
    "korean": "발견하다. 찾아내다",
    "level": "N5_N4"
  },
  {
    "kanji": "三つ",
    "hiragana": "みっつ",
    "korean": "세 개",
    "level": "N5_N4"
  },
  {
    "kanji": "緑",
    "hiragana": "みどり",
    "korean": "녹색",
    "level": "N5_N4"
  },
  {
    "kanji": "皆さん",
    "hiragana": "みなさん",
    "korean": "여러분",
    "level": "N5_N4"
  },
  {
    "kanji": "港",
    "hiragana": "みなと",
    "korean": "항구",
    "level": "N5_N4"
  },
  {
    "kanji": "南",
    "hiragana": "みなみ",
    "korean": "남쪽",
    "level": "N5_N4"
  },
  {
    "kanji": "耳",
    "hiragana": "みみ",
    "korean": "귀",
    "level": "N5_N4"
  },
  {
    "kanji": "見る",
    "hiragana": "みる",
    "korean": "보다",
    "level": "N5_N4"
  },
  {
    "kanji": "みんな",
    "hiragana": "みんな",
    "korean": "모두들",
    "level": "N5_N4"
  },
  {
    "kanji": "六日",
    "hiragana": "むいか",
    "korean": "6일",
    "level": "N5_N4"
  },
  {
    "kanji": "向かい",
    "hiragana": "むかい",
    "korean": "맞은편",
    "level": "N5_N4"
  },
  {
    "kanji": "迎える",
    "hiragana": "むかえる",
    "korean": "맞이하다. 마중하다",
    "level": "N5_N4"
  },
  {
    "kanji": "昔",
    "hiragana": "むかし",
    "korean": "옛날. 예전",
    "level": "N5_N4"
  },
  {
    "kanji": "向こう",
    "hiragana": "むこう",
    "korean": "건너편. 저편",
    "level": "N5_N4"
  },
  {
    "kanji": "虫",
    "hiragana": "むし",
    "korean": "벌레. 곤충",
    "level": "N5_N4"
  },
  {
    "kanji": "難しい",
    "hiragana": "むずかしい",
    "korean": "어렵다",
    "level": "N5_N4"
  },
  {
    "kanji": "息子",
    "hiragana": "むすこ",
    "korean": "아들",
    "level": "N5_N4"
  },
  {
    "kanji": "娘",
    "hiragana": "むすめ",
    "korean": "딸. 아가씨",
    "level": "N5_N4"
  },
  {
    "kanji": "六つ",
    "hiragana": "むっつ",
    "korean": "여섯 개",
    "level": "N5_N4"
  },
  {
    "kanji": "村",
    "hiragana": "むら",
    "korean": "마을. 촌",
    "level": "N5_N4"
  },
  {
    "kanji": "無理な",
    "hiragana": "むりな",
    "korean": "무리한",
    "level": "N5_N4"
  },
  {
    "kanji": "目",
    "hiragana": "め",
    "korean": "눈",
    "level": "N5_N4"
  },
  {
    "kanji": "メートル",
    "hiragana": "メートル",
    "korean": "미터",
    "level": "N5_N4"
  },
  {
    "kanji": "眼鏡",
    "hiragana": "めがね",
    "korean": "안경",
    "level": "N5_N4"
  },
  {
    "kanji": "召し上がる",
    "hiragana": "めしあがる",
    "korean": "食べる・飲む의 높임말. 잡수시다. 드시다",
    "level": "N5_N4"
  },
  {
    "kanji": "珍しい",
    "hiragana": "めずらしい",
    "korean": "드물다. 희귀하다",
    "level": "N5_N4"
  },
  {
    "kanji": "もう",
    "hiragana": "もう",
    "korean": "이미. 벌써",
    "level": "N5_N4"
  },
  {
    "kanji": "もう一度",
    "hiragana": "もういちど",
    "korean": "한번 더. 다시 한번",
    "level": "N5_N4"
  },
  {
    "kanji": "申し上げる",
    "hiragana": "もうしあげる",
    "korean": "言う의 낮춤말. 말씀드리다. 보고를 올리다",
    "level": "N5_N4"
  },
  {
    "kanji": "申す",
    "hiragana": "もうす",
    "korean": "言う의 낮춤말. 말씀드리다",
    "level": "N5_N4"
  },
  {
    "kanji": "木曜日",
    "hiragana": "もくようび",
    "korean": "화요일",
    "level": "N5_N4"
  },
  {
    "kanji": "もし",
    "hiragana": "もし",
    "korean": "만약. 만일. 혹시",
    "level": "N5_N4"
  },
  {
    "kanji": "もしもし",
    "hiragana": "もしもし",
    "korean": "여보세요",
    "level": "N5_N4"
  },
  {
    "kanji": "勿論",
    "hiragana": "もちろん",
    "korean": "물론",
    "level": "N5_N4"
  },
  {
    "kanji": "持つ",
    "hiragana": "もつ",
    "korean": "들다. 가지다. 쥐다",
    "level": "N5_N4"
  },
  {
    "kanji": "もっと",
    "hiragana": "もっと",
    "korean": "더. 좀더. 더욱",
    "level": "N5_N4"
  },
  {
    "kanji": "戻す",
    "hiragana": "もどす",
    "korean": "되돌리다",
    "level": "N5_N4"
  },
  {
    "kanji": "戻る",
    "hiragana": "もどる",
    "korean": "되돌아가다",
    "level": "N5_N4"
  },
  {
    "kanji": "物",
    "hiragana": "もの",
    "korean": "물건",
    "level": "N5_N4"
  },
  {
    "kanji": "もらう",
    "hiragana": "もらう",
    "korean": "받다. 얻다",
    "level": "N5_N4"
  },
  {
    "kanji": "森",
    "hiragana": "もり",
    "korean": "수풀. 숲. 삼림",
    "level": "N5_N4"
  },
  {
    "kanji": "門",
    "hiragana": "もん",
    "korean": "대문",
    "level": "N5_N4"
  },
  {
    "kanji": "問題",
    "hiragana": "もんだい",
    "korean": "문제",
    "level": "N5_N4"
  },
  {
    "kanji": "-屋",
    "hiragana": "や",
    "korean": "그 직업을 가진 집 또는 사람. -가게. -쟁이. -꾼",
    "level": "N5_N4"
  },
  {
    "kanji": "八百屋",
    "hiragana": "やおや",
    "korean": "야채 가게",
    "level": "N5_N4"
  },
  {
    "kanji": "夜間",
    "hiragana": "やかん",
    "korean": "야간",
    "level": "N5_N4"
  },
  {
    "kanji": "焼く",
    "hiragana": "やく",
    "korean": "굽다. 태우다",
    "level": "N5_N4"
  },
  {
    "kanji": "約束",
    "hiragana": "やくそく",
    "korean": "약속",
    "level": "N5_N4"
  },
  {
    "kanji": "役に立つ",
    "hiragana": "やくにたつ",
    "korean": "도움이 되다",
    "level": "N5_N4"
  },
  {
    "kanji": "焼ける",
    "hiragana": "やける",
    "korean": "타다. 구워지다",
    "level": "N5_N4"
  },
  {
    "kanji": "野菜",
    "hiragana": "やさい",
    "korean": "야채. 채소",
    "level": "N5_N4"
  },
  {
    "kanji": "易しい",
    "hiragana": "やさしい",
    "korean": "쉽다",
    "level": "N5_N4"
  },
  {
    "kanji": "優しい",
    "hiragana": "やさしい",
    "korean": "상냥하다. 정답다",
    "level": "N5_N4"
  },
  {
    "kanji": "やすい",
    "hiragana": "やすい",
    "korean": "(ます형+) -하기 쉽다. -하기 편하다",
    "level": "N5_N4"
  },
  {
    "kanji": "安い",
    "hiragana": "やすい",
    "korean": "싸다",
    "level": "N5_N4"
  },
  {
    "kanji": "休み",
    "hiragana": "やすみ",
    "korean": "쉼. 휴식. 쉬는 시간. 휴일. 휴가",
    "level": "N5_N4"
  },
  {
    "kanji": "休む",
    "hiragana": "やすむ",
    "korean": "쉬다",
    "level": "N5_N4"
  },
  {
    "kanji": "やせる",
    "hiragana": "やせる",
    "korean": "살이 빠지다",
    "level": "N5_N4"
  },
  {
    "kanji": "八つ",
    "hiragana": "やっつ",
    "korean": "여덟 개",
    "level": "N5_N4"
  },
  {
    "kanji": "やっと",
    "hiragana": "やっと",
    "korean": "겨우. 가까스로",
    "level": "N5_N4"
  },
  {
    "kanji": "やっぱり",
    "hiragana": "やっぱり",
    "korean": "역시",
    "level": "N5_N4"
  },
  {
    "kanji": "やはり",
    "hiragana": "やはり",
    "korean": "역시 ＝やっぱり",
    "level": "N5_N4"
  },
  {
    "kanji": "山",
    "hiragana": "やま",
    "korean": "산",
    "level": "N5_N4"
  },
  {
    "kanji": "やむ",
    "hiragana": "やむ",
    "korean": "(비가) 멈추다. 그치다",
    "level": "N5_N4"
  },
  {
    "kanji": "やめる",
    "hiragana": "やめる",
    "korean": "그만두다. 중지하다. 끊다",
    "level": "N5_N4"
  },
  {
    "kanji": "やる",
    "hiragana": "やる",
    "korean": "(아랫사람이나 동물 식물에게) 주다",
    "level": "N5_N4"
  },
  {
    "kanji": "やる",
    "hiragana": "やる",
    "korean": "하다 ＝する",
    "level": "N5_N4"
  },
  {
    "kanji": "柔らかい",
    "hiragana": "やわらかい",
    "korean": "부드럽다",
    "level": "N5_N4"
  },
  {
    "kanji": "夕方",
    "hiragana": "ゆうがた",
    "korean": "저녁때",
    "level": "N5_N4"
  },
  {
    "kanji": "夕御飯",
    "hiragana": "ゆうごはん",
    "korean": "저녁 식사",
    "level": "N5_N4"
  },
  {
    "kanji": "夕飯",
    "hiragana": "ゆうはん",
    "korean": "저녁 식사 ＝ゆうごはん",
    "level": "N5_N4"
  },
  {
    "kanji": "郵便局",
    "hiragana": "ゆうびんきょく",
    "korean": "우체국",
    "level": "N5_N4"
  },
  {
    "kanji": "ゆうべ",
    "hiragana": "ゆうべ",
    "korean": "어제 저녁. 어젯밤",
    "level": "N5_N4"
  },
  {
    "kanji": "有名な",
    "hiragana": "ゆうめいな",
    "korean": "유명한",
    "level": "N5_N4"
  },
  {
    "kanji": "-行き",
    "hiragana": "ゆき",
    "korean": "-행",
    "level": "N5_N4"
  },
  {
    "kanji": "雪",
    "hiragana": "ゆき",
    "korean": "눈",
    "level": "N5_N4"
  },
  {
    "kanji": "輸出",
    "hiragana": "ゆしゅつ",
    "korean": "수출",
    "level": "N5_N4"
  },
  {
    "kanji": "ゆっくり",
    "hiragana": "ゆっくり",
    "korean": "천천히. 푹(+쉬다)",
    "level": "N5_N4"
  },
  {
    "kanji": "輸入",
    "hiragana": "ゆにゅう",
    "korean": "수입",
    "level": "N5_N4"
  },
  {
    "kanji": "指",
    "hiragana": "ゆび",
    "korean": "손가락",
    "level": "N5_N4"
  },
  {
    "kanji": "指輪",
    "hiragana": "ゆびわ",
    "korean": "반지",
    "level": "N5_N4"
  },
  {
    "kanji": "夢",
    "hiragana": "ゆめ",
    "korean": "꿈",
    "level": "N5_N4"
  },
  {
    "kanji": "揺れる",
    "hiragana": "ゆれる",
    "korean": "흔들리다",
    "level": "N5_N4"
  },
  {
    "kanji": "酔い",
    "hiragana": "よい",
    "korean": "취함. 취기. 멀미",
    "level": "N5_N4"
  },
  {
    "kanji": "良い",
    "hiragana": "よい",
    "korean": "좋다 ＝いい",
    "level": "N5_N4"
  },
  {
    "kanji": "用意",
    "hiragana": "ようい",
    "korean": "준비. 대비",
    "level": "N5_N4"
  },
  {
    "kanji": "八日",
    "hiragana": "ようか",
    "korean": "8일",
    "level": "N5_N4"
  },
  {
    "kanji": "用事",
    "hiragana": "ようじ",
    "korean": "볼일. 용건",
    "level": "N5_N4"
  },
  {
    "kanji": "洋服",
    "hiragana": "ようふく",
    "korean": "양복",
    "level": "N5_N4"
  },
  {
    "kanji": "よく",
    "hiragana": "よく",
    "korean": "(정도)잘. (빈도)자주",
    "level": "N5_N4"
  },
  {
    "kanji": "横",
    "hiragana": "よこ",
    "korean": "옆. 가로. 측면",
    "level": "N5_N4"
  },
  {
    "kanji": "汚れる",
    "hiragana": "よごれる",
    "korean": "더러워지다",
    "level": "N5_N4"
  },
  {
    "kanji": "予習",
    "hiragana": "よしゅう",
    "korean": "예습",
    "level": "N5_N4"
  },
  {
    "kanji": "四日",
    "hiragana": "よっか",
    "korean": "4일",
    "level": "N5_N4"
  },
  {
    "kanji": "四つ",
    "hiragana": "よっつ",
    "korean": "네 개",
    "level": "N5_N4"
  },
  {
    "kanji": "予定",
    "hiragana": "よてい",
    "korean": "예정",
    "level": "N5_N4"
  },
  {
    "kanji": "呼ぶ",
    "hiragana": "よぶ",
    "korean": "부르다",
    "level": "N5_N4"
  },
  {
    "kanji": "読む",
    "hiragana": "よむ",
    "korean": "읽다",
    "level": "N5_N4"
  },
  {
    "kanji": "予約",
    "hiragana": "よやく",
    "korean": "예약",
    "level": "N5_N4"
  },
  {
    "kanji": "寄る",
    "hiragana": "よる",
    "korean": "들르다. 접근하다. 다가가다",
    "level": "N5_N4"
  },
  {
    "kanji": "夜",
    "hiragana": "よる",
    "korean": "밤",
    "level": "N5_N4"
  },
  {
    "kanji": "喜ぶ",
    "hiragana": "よろこぶ",
    "korean": "기뻐하다",
    "level": "N5_N4"
  },
  {
    "kanji": "よろしい",
    "hiragana": "よろしい",
    "korean": "いい보다 더 공손한 말. 좋다",
    "level": "N5_N4"
  },
  {
    "kanji": "よろしく",
    "hiragana": "よろしく",
    "korean": "잘 (+부탁합니다)",
    "level": "N5_N4"
  },
  {
    "kanji": "弱い",
    "hiragana": "よわい",
    "korean": "약하다",
    "level": "N5_N4"
  },
  {
    "kanji": "四",
    "hiragana": "よん",
    "korean": "넷 ＝し",
    "level": "N5_N4"
  },
  {
    "kanji": "ラーメン",
    "hiragana": "ラーメン",
    "korean": "라면",
    "level": "N5_N4"
  },
  {
    "kanji": "来月",
    "hiragana": "らいげつ",
    "korean": "다음달",
    "level": "N5_N4"
  },
  {
    "kanji": "来週",
    "hiragana": "らいしゅう",
    "korean": "다음주",
    "level": "N5_N4"
  },
  {
    "kanji": "来年",
    "hiragana": "らいねん",
    "korean": "내년",
    "level": "N5_N4"
  },
  {
    "kanji": "ラジオ",
    "hiragana": "ラジオ",
    "korean": "라디오",
    "level": "N5_N4"
  },
  {
    "kanji": "立派な",
    "hiragana": "りっぱな",
    "korean": "훌륭한",
    "level": "N5_N4"
  },
  {
    "kanji": "理由",
    "hiragana": "りゆう",
    "korean": "이유",
    "level": "N5_N4"
  },
  {
    "kanji": "留学生",
    "hiragana": "りゅうがくせい",
    "korean": "유학생",
    "level": "N5_N4"
  },
  {
    "kanji": "利用",
    "hiragana": "りよう",
    "korean": "이용",
    "level": "N5_N4"
  },
  {
    "kanji": "両親",
    "hiragana": "りょうしん",
    "korean": "부모",
    "level": "N5_N4"
  },
  {
    "kanji": "両方",
    "hiragana": "りょうほう",
    "korean": "양쪽. 쌍방",
    "level": "N5_N4"
  },
  {
    "kanji": "料理",
    "hiragana": "りょうり",
    "korean": "요리",
    "level": "N5_N4"
  },
  {
    "kanji": "旅館",
    "hiragana": "りょかん",
    "korean": "여관",
    "level": "N5_N4"
  },
  {
    "kanji": "旅行",
    "hiragana": "りょこう",
    "korean": "여행",
    "level": "N5_N4"
  },
  {
    "kanji": "留守",
    "hiragana": "るす",
    "korean": "외출하고 집에 없음. 부재중",
    "level": "N5_N4"
  },
  {
    "kanji": "零",
    "hiragana": "れい",
    "korean": "영. 제로",
    "level": "N5_N4"
  },
  {
    "kanji": "冷蔵庫",
    "hiragana": "れいぞうこ",
    "korean": "냉장고",
    "level": "N5_N4"
  },
  {
    "kanji": "冷房",
    "hiragana": "れいぼう",
    "korean": "냉방",
    "level": "N5_N4"
  },
  {
    "kanji": "歴史",
    "hiragana": "れきし",
    "korean": "역사",
    "level": "N5_N4"
  },
  {
    "kanji": "レコード",
    "hiragana": "レコード",
    "korean": "레코드. 기록",
    "level": "N5_N4"
  },
  {
    "kanji": "レストラン",
    "hiragana": "レストラン",
    "korean": "레스토랑",
    "level": "N5_N4"
  },
  {
    "kanji": "列車",
    "hiragana": "れっしゃ",
    "korean": "열차",
    "level": "N5_N4"
  },
  {
    "kanji": "レベル",
    "hiragana": "レベル",
    "korean": "레벨. 수준",
    "level": "N5_N4"
  },
  {
    "kanji": "レポート",
    "hiragana": "レポート",
    "korean": "리포트. 보고서",
    "level": "N5_N4"
  },
  {
    "kanji": "練習",
    "hiragana": "れんしゅう",
    "korean": "연습",
    "level": "N5_N4"
  },
  {
    "kanji": "連絡",
    "hiragana": "れんらく",
    "korean": "연락",
    "level": "N5_N4"
  },
  {
    "kanji": "廊下",
    "hiragana": "ろうか",
    "korean": "복도",
    "level": "N5_N4"
  },
  {
    "kanji": "老人",
    "hiragana": "ろうじん",
    "korean": "노인",
    "level": "N5_N4"
  },
  {
    "kanji": "六",
    "hiragana": "ろく",
    "korean": "육. 여섯",
    "level": "N5_N4"
  },
  {
    "kanji": "ワイシャツ",
    "hiragana": "ワイシャツ",
    "korean": "와이셔츠",
    "level": "N5_N4"
  },
  {
    "kanji": "若い",
    "hiragana": "わかい",
    "korean": "젊다",
    "level": "N5_N4"
  },
  {
    "kanji": "沸かす",
    "hiragana": "わかす",
    "korean": "(물을) 끓이다",
    "level": "N5_N4"
  },
  {
    "kanji": "分かる",
    "hiragana": "わかる",
    "korean": "알다. 이해하다",
    "level": "N5_N4"
  },
  {
    "kanji": "別れる",
    "hiragana": "わかれる",
    "korean": "헤어지다. 이별하다",
    "level": "N5_N4"
  },
  {
    "kanji": "沸く",
    "hiragana": "わく",
    "korean": "(물이) 끓다",
    "level": "N5_N4"
  },
  {
    "kanji": "訳",
    "hiragana": "わけ",
    "korean": "뜻. 까닭. 사정",
    "level": "N5_N4"
  },
  {
    "kanji": "わざと",
    "hiragana": "わざと",
    "korean": "일부러. 고의로",
    "level": "N5_N4"
  },
  {
    "kanji": "わざわざ",
    "hiragana": "わざわざ",
    "korean": "일부러. 모처럼",
    "level": "N5_N4"
  },
  {
    "kanji": "忘れ物",
    "hiragana": "わすれもの",
    "korean": "물건을 깜박 잊고 옴 또는 그 잊은 물건",
    "level": "N5_N4"
  },
  {
    "kanji": "忘れる",
    "hiragana": "わすれる",
    "korean": "잊다. 잊어버리다",
    "level": "N5_N4"
  },
  {
    "kanji": "私",
    "hiragana": "わたくし",
    "korean": "わたし보다 더 공손한 말. 저",
    "level": "N5_N4"
  },
  {
    "kanji": "私",
    "hiragana": "わたし",
    "korean": "저",
    "level": "N5_N4"
  },
  {
    "kanji": "渡す",
    "hiragana": "わたす",
    "korean": "건네주다",
    "level": "N5_N4"
  },
  {
    "kanji": "渡る",
    "hiragana": "わたる",
    "korean": "건너다. 건너가다",
    "level": "N5_N4"
  },
  {
    "kanji": "笑う",
    "hiragana": "わらう",
    "korean": "웃다",
    "level": "N5_N4"
  },
  {
    "kanji": "割る",
    "hiragana": "わる",
    "korean": "나누다. 깨뜨리다",
    "level": "N5_N4"
  },
  {
    "kanji": "悪い",
    "hiragana": "わるい",
    "korean": "나쁘다",
    "level": "N5_N4"
  },
  {
    "kanji": "割れる",
    "hiragana": "われる",
    "korean": "갈라지다. 깨지다",
    "level": "N5_N4"
  },
  {
    "kanji": "ワンピース",
    "hiragana": "ワンピース",
    "korean": "원피스",
    "level": "N5_N4"
  },
  {
    "kanji": "愛",
    "hiragana": "あい",
    "korean": "사랑",
    "level": "N3"
  },
  {
    "kanji": "相変わらず",
    "hiragana": "あいかわらず",
    "korean": "변함없이. 여전히",
    "level": "N3"
  },
  {
    "kanji": "アイスクリーム",
    "hiragana": "アイスクリーム",
    "korean": "아이스크림",
    "level": "N3"
  },
  {
    "kanji": "愛する",
    "hiragana": "あいする",
    "korean": "사랑하다",
    "level": "N3"
  },
  {
    "kanji": "相手",
    "hiragana": "あいて",
    "korean": "상대",
    "level": "N3"
  },
  {
    "kanji": "アウト",
    "hiragana": "アウト",
    "korean": "아웃",
    "level": "N3"
  },
  {
    "kanji": "上がる",
    "hiragana": "あがる",
    "korean": "올라가다 ⇔さがる[下がる]",
    "level": "N3"
  },
  {
    "kanji": "赤ん坊",
    "hiragana": "あかんぼう",
    "korean": "아기 ＝あかちゃん",
    "level": "N3"
  },
  {
    "kanji": "明らかな",
    "hiragana": "あきらかな",
    "korean": "분명한. 명백한",
    "level": "N3"
  },
  {
    "kanji": "諦める",
    "hiragana": "あきらめる",
    "korean": "포기하다",
    "level": "N3"
  },
  {
    "kanji": "飽きる",
    "hiragana": "あきる",
    "korean": "싫증나다. 질리다. 지겹다",
    "level": "N3"
  },
  {
    "kanji": "握手",
    "hiragana": "あくしゅ",
    "korean": "악수",
    "level": "N3"
  },
  {
    "kanji": "あくび",
    "hiragana": "あくび",
    "korean": "하품",
    "level": "N3"
  },
  {
    "kanji": "挙げる",
    "hiragana": "あげる",
    "korean": "(예를) 들다. 거론하다",
    "level": "N3"
  },
  {
    "kanji": "上げる",
    "hiragana": "あげる",
    "korean": "올리다 ⇔さげる[下げる]",
    "level": "N3"
  },
  {
    "kanji": "明ける",
    "hiragana": "あける",
    "korean": "날이 새다. 새해가 되다",
    "level": "N3"
  },
  {
    "kanji": "憧れる",
    "hiragana": "あこがれる",
    "korean": "동경하다",
    "level": "N3"
  },
  {
    "kanji": "朝寝坊",
    "hiragana": "あさねぼう",
    "korean": "늦잠을 잠",
    "level": "N3"
  },
  {
    "kanji": "足跡",
    "hiragana": "あしあと",
    "korean": "발자취. 발자국",
    "level": "N3"
  },
  {
    "kanji": "足元",
    "hiragana": "あしもと",
    "korean": "발밑",
    "level": "N3"
  },
  {
    "kanji": "味わう",
    "hiragana": "あじわう",
    "korean": "맛보다. 음미하다",
    "level": "N3"
  },
  {
    "kanji": "預かる",
    "hiragana": "あずかる",
    "korean": "맡다. 보관하다",
    "level": "N3"
  },
  {
    "kanji": "預ける",
    "hiragana": "あずける",
    "korean": "맡기다",
    "level": "N3"
  },
  {
    "kanji": "与える",
    "hiragana": "あたえる",
    "korean": "주다. 수여하다",
    "level": "N3"
  },
  {
    "kanji": "暖まる/温まる",
    "hiragana": "あたたまる",
    "korean": "따뜻해지다. 훈훈해지다",
    "level": "N3"
  },
  {
    "kanji": "暖める/温める",
    "hiragana": "あたためる",
    "korean": "따뜻하게 하다. 데우다",
    "level": "N3"
  },
  {
    "kanji": "当たり前",
    "hiragana": "あたりまえ",
    "korean": "당연함. 마땅함",
    "level": "N3"
  },
  {
    "kanji": "悪化",
    "hiragana": "あっか",
    "korean": "악화",
    "level": "N3"
  },
  {
    "kanji": "扱う",
    "hiragana": "あつかう",
    "korean": "다루다. 취급하다",
    "level": "N3"
  },
  {
    "kanji": "集まり",
    "hiragana": "あつまり",
    "korean": "모임",
    "level": "N3"
  },
  {
    "kanji": "油",
    "hiragana": "あぶら",
    "korean": "기름",
    "level": "N3"
  },
  {
    "kanji": "溢れる",
    "hiragana": "あふれる",
    "korean": "넘치다",
    "level": "N3"
  },
  {
    "kanji": "アマチュア",
    "hiragana": "アマチュア",
    "korean": "아마추어",
    "level": "N3"
  },
  {
    "kanji": "余り",
    "hiragana": "あまり",
    "korean": "남은 것. 나머지",
    "level": "N3"
  },
  {
    "kanji": "怪しい",
    "hiragana": "あやしい",
    "korean": "수상하다. 의심스럽다",
    "level": "N3"
  },
  {
    "kanji": "表(わ)す",
    "hiragana": "あらわす",
    "korean": "(뜻을) 나타내다. 표현하다",
    "level": "N3"
  },
  {
    "kanji": "現(わ)れる",
    "hiragana": "あらわれる",
    "korean": "(모습이) 나타나다. 출현하다",
    "level": "N3"
  },
  {
    "kanji": "ありがたい",
    "hiragana": "ありがたい",
    "korean": "고맙다",
    "level": "N3"
  },
  {
    "kanji": "アルバム",
    "hiragana": "アルバム",
    "korean": "앨범",
    "level": "N3"
  },
  {
    "kanji": "あれこれ",
    "hiragana": "あれこれ",
    "korean": "이것저것. 여러 가지로",
    "level": "N3"
  },
  {
    "kanji": "泡",
    "hiragana": "あわ",
    "korean": "거품",
    "level": "N3"
  },
  {
    "kanji": "合わせる",
    "hiragana": "あわせる",
    "korean": "맞게 하다. 맞추어 보다. 합하다",
    "level": "N3"
  },
  {
    "kanji": "慌てる",
    "hiragana": "あわてる",
    "korean": "당황하다. 황급히 굴다. 허둥대다",
    "level": "N3"
  },
  {
    "kanji": "安易な",
    "hiragana": "あんいな",
    "korean": "안이한",
    "level": "N3"
  },
  {
    "kanji": "案外",
    "hiragana": "あんがい",
    "korean": "뜻밖에도. 예상 외로",
    "level": "N3"
  },
  {
    "kanji": "暗記",
    "hiragana": "あんき",
    "korean": "암기",
    "level": "N3"
  },
  {
    "kanji": "アンケート",
    "hiragana": "アンケート",
    "korean": "앙케트",
    "level": "N3"
  },
  {
    "kanji": "アンテナ",
    "hiragana": "アンテナ",
    "korean": "안테나",
    "level": "N3"
  },
  {
    "kanji": "いい加減な",
    "hiragana": "いいかげんな",
    "korean": "적당히 하는. 건성으로 하는. 무책임한",
    "level": "N3"
  },
  {
    "kanji": "言い出す",
    "hiragana": "いいだす",
    "korean": "말을 꺼내다. 말을 시작하다",
    "level": "N3"
  },
  {
    "kanji": "怒り",
    "hiragana": "いかり",
    "korean": "분노",
    "level": "N3"
  },
  {
    "kanji": "意義",
    "hiragana": "いぎ",
    "korean": "의의",
    "level": "N3"
  },
  {
    "kanji": "いきいきと",
    "hiragana": "いきいきと",
    "korean": "생생하게. 싱싱하게. 생기가 넘치게",
    "level": "N3"
  },
  {
    "kanji": "勢い",
    "hiragana": "いきおい",
    "korean": "기세. 기운",
    "level": "N3"
  },
  {
    "kanji": "いきなり",
    "hiragana": "いきなり",
    "korean": "갑자기. 돌연. 느닷없이",
    "level": "N3"
  },
  {
    "kanji": "生き物",
    "hiragana": "いきもの",
    "korean": "생물",
    "level": "N3"
  },
  {
    "kanji": "育児",
    "hiragana": "いくじ",
    "korean": "육아",
    "level": "N3"
  },
  {
    "kanji": "以後",
    "hiragana": "いご",
    "korean": "이후",
    "level": "N3"
  },
  {
    "kanji": "イコール",
    "hiragana": "イコール",
    "korean": "등호. 같음. 동등함",
    "level": "N3"
  },
  {
    "kanji": "勇ましい",
    "hiragana": "いさましい",
    "korean": "용맹하다. 씩씩하다",
    "level": "N3"
  },
  {
    "kanji": "医師",
    "hiragana": "いし",
    "korean": "의사 ＝いしゃ",
    "level": "N3"
  },
  {
    "kanji": "意地悪な",
    "hiragana": "いじわるな",
    "korean": "심술궂은. 짓궂은",
    "level": "N3"
  },
  {
    "kanji": "以前",
    "hiragana": "いぜん",
    "korean": "이전",
    "level": "N3"
  },
  {
    "kanji": "板",
    "hiragana": "いた",
    "korean": "판. 판자",
    "level": "N3"
  },
  {
    "kanji": "痛み",
    "hiragana": "いたみ",
    "korean": "아픔",
    "level": "N3"
  },
  {
    "kanji": "炒める",
    "hiragana": "いためる",
    "korean": "기름에 볶다. 지지다",
    "level": "N3"
  },
  {
    "kanji": "市場",
    "hiragana": "いちば",
    "korean": "시장",
    "level": "N3"
  },
  {
    "kanji": "一生",
    "hiragana": "いっしょう",
    "korean": "일생",
    "level": "N3"
  },
  {
    "kanji": "一斉に",
    "hiragana": "いっせいに",
    "korean": "일제히",
    "level": "N3"
  },
  {
    "kanji": "いとこ",
    "hiragana": "いとこ",
    "korean": "사촌",
    "level": "N3"
  },
  {
    "kanji": "居眠り",
    "hiragana": "いねむり",
    "korean": "앉아서 조는 일. 졸음. 말뚝잠",
    "level": "N3"
  },
  {
    "kanji": "違反",
    "hiragana": "いはん",
    "korean": "위반",
    "level": "N3"
  },
  {
    "kanji": "イメージ",
    "hiragana": "イメージ",
    "korean": "이미지",
    "level": "N3"
  },
  {
    "kanji": "嫌がる",
    "hiragana": "いやがる",
    "korean": "싫어하다",
    "level": "N3"
  },
  {
    "kanji": "いらいら",
    "hiragana": "いらいら",
    "korean": "신경질남. 짜증남",
    "level": "N3"
  },
  {
    "kanji": "医療",
    "hiragana": "いりょう",
    "korean": "의료",
    "level": "N3"
  },
  {
    "kanji": "岩",
    "hiragana": "いわ",
    "korean": "바위",
    "level": "N3"
  },
  {
    "kanji": "インク",
    "hiragana": "インク",
    "korean": "잉크 ＝インキ",
    "level": "N3"
  },
  {
    "kanji": "印象",
    "hiragana": "いんしょう",
    "korean": "인상",
    "level": "N3"
  },
  {
    "kanji": "インタビュー",
    "hiragana": "インタビュー",
    "korean": "인터뷰",
    "level": "N3"
  },
  {
    "kanji": "浮かべる",
    "hiragana": "うかべる",
    "korean": "뜨게 하다. 띄우다. 떠올리다",
    "level": "N3"
  },
  {
    "kanji": "受かる",
    "hiragana": "うかる",
    "korean": "합격되다",
    "level": "N3"
  },
  {
    "kanji": "浮く",
    "hiragana": "うく",
    "korean": "뜨다",
    "level": "N3"
  },
  {
    "kanji": "受け取る",
    "hiragana": "うけとる",
    "korean": "수취하다. 받다",
    "level": "N3"
  },
  {
    "kanji": "うさぎ",
    "hiragana": "うさぎ",
    "korean": "토끼",
    "level": "N3"
  },
  {
    "kanji": "牛",
    "hiragana": "うし",
    "korean": "소",
    "level": "N3"
  },
  {
    "kanji": "うっかり",
    "hiragana": "うっかり",
    "korean": "무심코. 멍청히. 깜박 (+잊다)",
    "level": "N3"
  },
  {
    "kanji": "移す",
    "hiragana": "うつす",
    "korean": "옮기다. 자리를 바꾸다",
    "level": "N3"
  },
  {
    "kanji": "映す",
    "hiragana": "うつす",
    "korean": "비치게 하다. 투영하다",
    "level": "N3"
  },
  {
    "kanji": "移る",
    "hiragana": "うつる",
    "korean": "옮겨지다. 이동되다",
    "level": "N3"
  },
  {
    "kanji": "映る",
    "hiragana": "うつる",
    "korean": "반영되다. 비치다",
    "level": "N3"
  },
  {
    "kanji": "馬",
    "hiragana": "うま",
    "korean": "말",
    "level": "N3"
  },
  {
    "kanji": "埋まる",
    "hiragana": "うまる",
    "korean": "메워지다",
    "level": "N3"
  },
  {
    "kanji": "生まれ",
    "hiragana": "うまれ",
    "korean": "출생. 출신",
    "level": "N3"
  },
  {
    "kanji": "梅",
    "hiragana": "うめ",
    "korean": "매화나무. 매실",
    "level": "N3"
  },
  {
    "kanji": "埋める",
    "hiragana": "うめる",
    "korean": "묻다. 메우다",
    "level": "N3"
  },
  {
    "kanji": "うらやましい",
    "hiragana": "うらやましい",
    "korean": "부럽다",
    "level": "N3"
  },
  {
    "kanji": "売り上げ",
    "hiragana": "うりあげ",
    "korean": "매상",
    "level": "N3"
  },
  {
    "kanji": "売り切れ",
    "hiragana": "うりきれ",
    "korean": "품절. 매진",
    "level": "N3"
  },
  {
    "kanji": "売れる",
    "hiragana": "うれる",
    "korean": "팔리다",
    "level": "N3"
  },
  {
    "kanji": "うろうろ",
    "hiragana": "うろうろ",
    "korean": "어정버정. 허둥지둥",
    "level": "N3"
  },
  {
    "kanji": "うわさ",
    "hiragana": "うわさ",
    "korean": "소문",
    "level": "N3"
  },
  {
    "kanji": "運河",
    "hiragana": "うんが",
    "korean": "운하",
    "level": "N3"
  },
  {
    "kanji": "運賃",
    "hiragana": "うんちん",
    "korean": "운임. 교통 요금",
    "level": "N3"
  },
  {
    "kanji": "永遠",
    "hiragana": "えいえん",
    "korean": "영원",
    "level": "N3"
  },
  {
    "kanji": "英文",
    "hiragana": "えいぶん",
    "korean": "영문",
    "level": "N3"
  },
  {
    "kanji": "栄養",
    "hiragana": "えいよう",
    "korean": "영양",
    "level": "N3"
  },
  {
    "kanji": "笑顔",
    "hiragana": "えがお",
    "korean": "미소",
    "level": "N3"
  },
  {
    "kanji": "エネルギー",
    "hiragana": "エネルギー",
    "korean": "에너지",
    "level": "N3"
  },
  {
    "kanji": "得る",
    "hiragana": "える",
    "korean": "얻다. 획득하다",
    "level": "N3"
  },
  {
    "kanji": "演劇",
    "hiragana": "えんげき",
    "korean": "연극",
    "level": "N3"
  },
  {
    "kanji": "エンジン",
    "hiragana": "エンジン",
    "korean": "엔진",
    "level": "N3"
  },
  {
    "kanji": "演奏",
    "hiragana": "えんそう",
    "korean": "연주",
    "level": "N3"
  },
  {
    "kanji": "遠足",
    "hiragana": "えんそく",
    "korean": "소풍",
    "level": "N3"
  },
  {
    "kanji": "追い越す",
    "hiragana": "おいこす",
    "korean": "앞지르다. 추월하다",
    "level": "N3"
  },
  {
    "kanji": "追う",
    "hiragana": "おう",
    "korean": "쫓아가다. 따라가다",
    "level": "N3"
  },
  {
    "kanji": "王様",
    "hiragana": "おうさま",
    "korean": "임금. 왕",
    "level": "N3"
  },
  {
    "kanji": "王子",
    "hiragana": "おうじ",
    "korean": "왕자",
    "level": "N3"
  },
  {
    "kanji": "応接間",
    "hiragana": "おうせつま",
    "korean": "응접실",
    "level": "N3"
  },
  {
    "kanji": "横断",
    "hiragana": "おうだん",
    "korean": "횡단",
    "level": "N3"
  },
  {
    "kanji": "往復",
    "hiragana": "おうふく",
    "korean": "왕복",
    "level": "N3"
  },
  {
    "kanji": "応募",
    "hiragana": "おうぼ",
    "korean": "응모",
    "level": "N3"
  },
  {
    "kanji": "終える",
    "hiragana": "おえる",
    "korean": "끝마치다",
    "level": "N3"
  },
  {
    "kanji": "大いに",
    "hiragana": "おおいに",
    "korean": "대단히. 크게. 매우",
    "level": "N3"
  },
  {
    "kanji": "大通り",
    "hiragana": "おおどおり",
    "korean": "넓은 길. 큰 거리",
    "level": "N3"
  },
  {
    "kanji": "大家さん",
    "hiragana": "おおやさん",
    "korean": "셋집 주인",
    "level": "N3"
  },
  {
    "kanji": "奥",
    "hiragana": "おく",
    "korean": "깊숙한 곳. 안. 속",
    "level": "N3"
  },
  {
    "kanji": "屋外",
    "hiragana": "おくがい",
    "korean": "옥외",
    "level": "N3"
  },
  {
    "kanji": "行(な)う",
    "hiragana": "おこなう",
    "korean": "행하다. 거행하다",
    "level": "N3"
  },
  {
    "kanji": "おごる",
    "hiragana": "おごる",
    "korean": "밥을 사주다. 한턱내다. 쏘다",
    "level": "N3"
  },
  {
    "kanji": "起こる",
    "hiragana": "おこる",
    "korean": "일어나다. 발생하다",
    "level": "N3"
  },
  {
    "kanji": "幼い",
    "hiragana": "おさない",
    "korean": "어리다",
    "level": "N3"
  },
  {
    "kanji": "おしゃれな",
    "hiragana": "おしゃれな",
    "korean": "멋을 잘 부리는. 멋진",
    "level": "N3"
  },
  {
    "kanji": "お知らせ",
    "hiragana": "おしらせ",
    "korean": "알림. 통지",
    "level": "N3"
  },
  {
    "kanji": "恐ろしい",
    "hiragana": "おそろしい",
    "korean": "두렵다. 무섭다. 겁나다",
    "level": "N3"
  },
  {
    "kanji": "教わる",
    "hiragana": "おそわる",
    "korean": "가르침을 받다. 배우다",
    "level": "N3"
  },
  {
    "kanji": "お互い",
    "hiragana": "おたがい",
    "korean": "서로. 상호간",
    "level": "N3"
  },
  {
    "kanji": "落ち着く",
    "hiragana": "おちつく",
    "korean": "안정되다. 침착해지다",
    "level": "N3"
  },
  {
    "kanji": "驚かす",
    "hiragana": "おどろかす",
    "korean": "놀라게 하다",
    "level": "N3"
  },
  {
    "kanji": "オフィス",
    "hiragana": "オフィス",
    "korean": "오피스",
    "level": "N3"
  },
  {
    "kanji": "お見舞い",
    "hiragana": "おみまい",
    "korean": "문안. 문병",
    "level": "N3"
  },
  {
    "kanji": "お土産",
    "hiragana": "おみやげ",
    "korean": "토산품. 여행 선물",
    "level": "N3"
  },
  {
    "kanji": "思い込む",
    "hiragana": "おもいこむ",
    "korean": "믿어버리다",
    "level": "N3"
  },
  {
    "kanji": "思いつく",
    "hiragana": "おもいつく",
    "korean": "문득 생각이 떠오르다",
    "level": "N3"
  },
  {
    "kanji": "思い出",
    "hiragana": "おもいで",
    "korean": "추억",
    "level": "N3"
  },
  {
    "kanji": "重たい",
    "hiragana": "おもたい",
    "korean": "무겁다. 묵직하다",
    "level": "N3"
  },
  {
    "kanji": "思わず",
    "hiragana": "おもわず",
    "korean": "엉겁결에. 뜻하지 않게. 무의식 중에",
    "level": "N3"
  },
  {
    "kanji": "およそ",
    "hiragana": "およそ",
    "korean": "약. 대략",
    "level": "N3"
  },
  {
    "kanji": "下りる",
    "hiragana": "おりる",
    "korean": "내려가다 ⇔のぼる[上る]",
    "level": "N3"
  },
  {
    "kanji": "お礼",
    "hiragana": "おれい",
    "korean": "사례. 사례의 선물",
    "level": "N3"
  },
  {
    "kanji": "降ろす",
    "hiragana": "おろす",
    "korean": "(차 등에서 짐 등을) 내려놓다",
    "level": "N3"
  },
  {
    "kanji": "おわび",
    "hiragana": "おわび",
    "korean": "사죄. 사과",
    "level": "N3"
  },
  {
    "kanji": "温室",
    "hiragana": "おんしつ",
    "korean": "온실",
    "level": "N3"
  },
  {
    "kanji": "温泉",
    "hiragana": "おんせん",
    "korean": "온천",
    "level": "N3"
  },
  {
    "kanji": "温度",
    "hiragana": "おんど",
    "korean": "온도",
    "level": "N3"
  },
  {
    "kanji": "カード",
    "hiragana": "カード",
    "korean": "카드",
    "level": "N3"
  },
  {
    "kanji": "カーブ",
    "hiragana": "カーブ",
    "korean": "커브",
    "level": "N3"
  },
  {
    "kanji": "カーペット",
    "hiragana": "カーペット",
    "korean": "카펫. 융단. 양탄자",
    "level": "N3"
  },
  {
    "kanji": "会員",
    "hiragana": "かいいん",
    "korean": "회원",
    "level": "N3"
  },
  {
    "kanji": "絵画",
    "hiragana": "かいが",
    "korean": "회화. 그림",
    "level": "N3"
  },
  {
    "kanji": "海外",
    "hiragana": "かいがい",
    "korean": "해외",
    "level": "N3"
  },
  {
    "kanji": "会館",
    "hiragana": "かいかん",
    "korean": "회관",
    "level": "N3"
  },
  {
    "kanji": "解決",
    "hiragana": "かいけつ",
    "korean": "해결",
    "level": "N3"
  },
  {
    "kanji": "回収",
    "hiragana": "かいしゅう",
    "korean": "회수",
    "level": "N3"
  },
  {
    "kanji": "外出",
    "hiragana": "がいしゅつ",
    "korean": "외출. 나들이",
    "level": "N3"
  },
  {
    "kanji": "海水浴",
    "hiragana": "かいすいよく",
    "korean": "해수욕",
    "level": "N3"
  },
  {
    "kanji": "回数券",
    "hiragana": "かいすうけん",
    "korean": "회수권",
    "level": "N3"
  },
  {
    "kanji": "解説",
    "hiragana": "かいせつ",
    "korean": "해설",
    "level": "N3"
  },
  {
    "kanji": "画家",
    "hiragana": "がか",
    "korean": "화가",
    "level": "N3"
  },
  {
    "kanji": "化学",
    "hiragana": "かがく",
    "korean": "화학",
    "level": "N3"
  },
  {
    "kanji": "価格",
    "hiragana": "かかく",
    "korean": "가격",
    "level": "N3"
  },
  {
    "kanji": "輝く",
    "hiragana": "かがやく",
    "korean": "빛나다. 반짝이다",
    "level": "N3"
  },
  {
    "kanji": "係",
    "hiragana": "かかり",
    "korean": "담당",
    "level": "N3"
  },
  {
    "kanji": "書留",
    "hiragana": "かきとめ",
    "korean": "등기우편",
    "level": "N3"
  },
  {
    "kanji": "書き取り",
    "hiragana": "かきとり",
    "korean": "받아쓰기",
    "level": "N3"
  },
  {
    "kanji": "家具",
    "hiragana": "かぐ",
    "korean": "가구",
    "level": "N3"
  },
  {
    "kanji": "覚悟",
    "hiragana": "かくご",
    "korean": "각오",
    "level": "N3"
  },
  {
    "kanji": "学者",
    "hiragana": "がくしゃ",
    "korean": "학자",
    "level": "N3"
  },
  {
    "kanji": "学習",
    "hiragana": "がくしゅう",
    "korean": "학습",
    "level": "N3"
  },
  {
    "kanji": "隠す",
    "hiragana": "かくす",
    "korean": "감추다. 숨기다",
    "level": "N3"
  },
  {
    "kanji": "拡大",
    "hiragana": "かくだい",
    "korean": "확대",
    "level": "N3"
  },
  {
    "kanji": "確認",
    "hiragana": "かくにん",
    "korean": "확인",
    "level": "N3"
  },
  {
    "kanji": "学部",
    "hiragana": "がくぶ",
    "korean": "학부",
    "level": "N3"
  },
  {
    "kanji": "学問",
    "hiragana": "がくもん",
    "korean": "학문",
    "level": "N3"
  },
  {
    "kanji": "学力",
    "hiragana": "がくりょく",
    "korean": "학력",
    "level": "N3"
  },
  {
    "kanji": "隠れる",
    "hiragana": "かくれる",
    "korean": "숨다",
    "level": "N3"
  },
  {
    "kanji": "囲む",
    "hiragana": "かこむ",
    "korean": "둘러싸다",
    "level": "N3"
  },
  {
    "kanji": "火災",
    "hiragana": "かさい",
    "korean": "화재. 불 ＝かじ[火事]",
    "level": "N3"
  },
  {
    "kanji": "重なる",
    "hiragana": "かさなる",
    "korean": "포개지다. 겹치다. 거듭되다",
    "level": "N3"
  },
  {
    "kanji": "重ねる",
    "hiragana": "かさねる",
    "korean": "포개다. 쌓아 올리다. 거듭하다",
    "level": "N3"
  },
  {
    "kanji": "賢い",
    "hiragana": "かしこい",
    "korean": "현명하다. 영리하다",
    "level": "N3"
  },
  {
    "kanji": "貸(し)出(し)",
    "hiragana": "かしだし",
    "korean": "대출",
    "level": "N3"
  },
  {
    "kanji": "稼ぐ",
    "hiragana": "かせぐ",
    "korean": "돈벌이하다. 벌다",
    "level": "N3"
  },
  {
    "kanji": "数える",
    "hiragana": "かぞえる",
    "korean": "(숫자를) 세다",
    "level": "N3"
  },
  {
    "kanji": "課題",
    "hiragana": "かだい",
    "korean": "과제",
    "level": "N3"
  },
  {
    "kanji": "方々",
    "hiragana": "かたがた",
    "korean": "…분들(ひとびと의 높임말)",
    "level": "N3"
  },
  {
    "kanji": "片付く",
    "hiragana": "かたづく",
    "korean": "정돈되다. 처리되다",
    "level": "N3"
  },
  {
    "kanji": "片道",
    "hiragana": "かたみち",
    "korean": "편도",
    "level": "N3"
  },
  {
    "kanji": "価値",
    "hiragana": "かち",
    "korean": "가치",
    "level": "N3"
  },
  {
    "kanji": "勝ち",
    "hiragana": "かち",
    "korean": "이김. 승리",
    "level": "N3"
  },
  {
    "kanji": "がっかり",
    "hiragana": "がっかり",
    "korean": "실망함. 낙담함",
    "level": "N3"
  },
  {
    "kanji": "楽器",
    "hiragana": "がっき",
    "korean": "악기",
    "level": "N3"
  },
  {
    "kanji": "活気",
    "hiragana": "かっき",
    "korean": "활기",
    "level": "N3"
  },
  {
    "kanji": "活動",
    "hiragana": "かつどう",
    "korean": "활동",
    "level": "N3"
  },
  {
    "kanji": "悲しむ",
    "hiragana": "かなしむ",
    "korean": "슬퍼하다",
    "level": "N3"
  },
  {
    "kanji": "必ずしも",
    "hiragana": "かならずしも",
    "korean": "반드시 (+…인 것은 아니다)",
    "level": "N3"
  },
  {
    "kanji": "カバー",
    "hiragana": "カバー",
    "korean": "커버",
    "level": "N3"
  },
  {
    "kanji": "かまわない/かまいません",
    "hiragana": "かまわない/かまいません",
    "korean": "괜찮(습니)다. 상관없(습니)다",
    "level": "N3"
  },
  {
    "kanji": "神",
    "hiragana": "かみ",
    "korean": "신",
    "level": "N3"
  },
  {
    "kanji": "かむ",
    "hiragana": "かむ",
    "korean": "깨물다. 씹다. (코를) 풀다",
    "level": "N3"
  },
  {
    "kanji": "科目",
    "hiragana": "かもく",
    "korean": "과목",
    "level": "N3"
  },
  {
    "kanji": "かゆい",
    "hiragana": "かゆい",
    "korean": "가렵다",
    "level": "N3"
  },
  {
    "kanji": "空",
    "hiragana": "から",
    "korean": "비어 있음. 공",
    "level": "N3"
  },
  {
    "kanji": "カラー",
    "hiragana": "カラー",
    "korean": "컬러. 색",
    "level": "N3"
  },
  {
    "kanji": "空っぽ",
    "hiragana": "からっぽ",
    "korean": "텅 빔. 아무것도 없음",
    "level": "N3"
  },
  {
    "kanji": "枯れる",
    "hiragana": "かれる",
    "korean": "시들다",
    "level": "N3"
  },
  {
    "kanji": "カロリー",
    "hiragana": "カロリー",
    "korean": "칼로리",
    "level": "N3"
  },
  {
    "kanji": "かわいそうな",
    "hiragana": "かわいそうな",
    "korean": "불쌍한. 가엾은. 딱한",
    "level": "N3"
  },
  {
    "kanji": "かわいらしい",
    "hiragana": "かわいらしい",
    "korean": "귀엽다. 사랑스럽다. 작고 예쁘장스럽다",
    "level": "N3"
  },
  {
    "kanji": "乾かす",
    "hiragana": "かわかす",
    "korean": "말리다",
    "level": "N3"
  },
  {
    "kanji": "缶",
    "hiragana": "かん",
    "korean": "깡통. 캔. …통",
    "level": "N3"
  },
  {
    "kanji": "考え",
    "hiragana": "かんがえ",
    "korean": "생각",
    "level": "N3"
  },
  {
    "kanji": "感覚",
    "hiragana": "かんかく",
    "korean": "감각",
    "level": "N3"
  },
  {
    "kanji": "環境",
    "hiragana": "かんきょう",
    "korean": "환경",
    "level": "N3"
  },
  {
    "kanji": "看護師",
    "hiragana": "かんごし",
    "korean": "간호사",
    "level": "N3"
  },
  {
    "kanji": "感じ",
    "hiragana": "かんじ",
    "korean": "느낌",
    "level": "N3"
  },
  {
    "kanji": "患者",
    "hiragana": "かんじゃ",
    "korean": "환자",
    "level": "N3"
  },
  {
    "kanji": "感謝",
    "hiragana": "かんしゃ",
    "korean": "감사",
    "level": "N3"
  },
  {
    "kanji": "感情",
    "hiragana": "かんじょう",
    "korean": "감정",
    "level": "N3"
  },
  {
    "kanji": "感じる",
    "hiragana": "かんじる",
    "korean": "느끼다",
    "level": "N3"
  },
  {
    "kanji": "感心",
    "hiragana": "かんしん",
    "korean": "감탄. 기특함",
    "level": "N3"
  },
  {
    "kanji": "関心",
    "hiragana": "かんしん",
    "korean": "관심 ＝きょうみ[興味]",
    "level": "N3"
  },
  {
    "kanji": "感心な",
    "hiragana": "かんしんな",
    "korean": "기특한",
    "level": "N3"
  },
  {
    "kanji": "完成",
    "hiragana": "かんせい",
    "korean": "완성",
    "level": "N3"
  },
  {
    "kanji": "間接的な",
    "hiragana": "かんせつてきな",
    "korean": "간접적인",
    "level": "N3"
  },
  {
    "kanji": "完全な",
    "hiragana": "かんぜんな",
    "korean": "완전한",
    "level": "N3"
  },
  {
    "kanji": "感想",
    "hiragana": "かんそう",
    "korean": "소감",
    "level": "N3"
  },
  {
    "kanji": "缶詰(め)",
    "hiragana": "かんづめ",
    "korean": "통조림",
    "level": "N3"
  },
  {
    "kanji": "感動",
    "hiragana": "かんどう",
    "korean": "감동",
    "level": "N3"
  },
  {
    "kanji": "乾杯",
    "hiragana": "かんぱい",
    "korean": "건배",
    "level": "N3"
  },
  {
    "kanji": "完了",
    "hiragana": "かんりょう",
    "korean": "완료",
    "level": "N3"
  },
  {
    "kanji": "気温",
    "hiragana": "きおん",
    "korean": "기온",
    "level": "N3"
  },
  {
    "kanji": "効く",
    "hiragana": "きく",
    "korean": "듣다. 효과가 있다",
    "level": "N3"
  },
  {
    "kanji": "刻む",
    "hiragana": "きざむ",
    "korean": "잘게 썰다. 새기다",
    "level": "N3"
  },
  {
    "kanji": "記事",
    "hiragana": "きじ",
    "korean": "기사",
    "level": "N3"
  },
  {
    "kanji": "傷",
    "hiragana": "きず",
    "korean": "상처. 흠",
    "level": "N3"
  },
  {
    "kanji": "期待",
    "hiragana": "きたい",
    "korean": "기대",
    "level": "N3"
  },
  {
    "kanji": "帰宅",
    "hiragana": "きたく",
    "korean": "귀가",
    "level": "N3"
  },
  {
    "kanji": "きちんと",
    "hiragana": "きちんと",
    "korean": "과부족 없이. 정확히. 깔끔히",
    "level": "N3"
  },
  {
    "kanji": "きつい",
    "hiragana": "きつい",
    "korean": "꼭 끼다. 빡빡하다. 빠듯하다. 타이트하다 ⇔ゆるい",
    "level": "N3"
  },
  {
    "kanji": "気付く",
    "hiragana": "きづく",
    "korean": "깨닫다. 눈치 채다",
    "level": "N3"
  },
  {
    "kanji": "ぎっしり",
    "hiragana": "ぎっしり",
    "korean": "가득. 잔뜩",
    "level": "N3"
  },
  {
    "kanji": "記入",
    "hiragana": "きにゅう",
    "korean": "기입",
    "level": "N3"
  },
  {
    "kanji": "記念",
    "hiragana": "きねん",
    "korean": "기념",
    "level": "N3"
  },
  {
    "kanji": "希望",
    "hiragana": "きぼう",
    "korean": "희망",
    "level": "N3"
  },
  {
    "kanji": "決まり",
    "hiragana": "きまり",
    "korean": "정해진 바. 결정. 규칙",
    "level": "N3"
  },
  {
    "kanji": "疑問",
    "hiragana": "ぎもん",
    "korean": "의문",
    "level": "N3"
  },
  {
    "kanji": "逆",
    "hiragana": "ぎゃく",
    "korean": "반대. 거꾸로임. 역",
    "level": "N3"
  },
  {
    "kanji": "キャンパス",
    "hiragana": "キャンパス",
    "korean": "캠퍼스",
    "level": "N3"
  },
  {
    "kanji": "キャンプ",
    "hiragana": "キャンプ",
    "korean": "캠프",
    "level": "N3"
  },
  {
    "kanji": "休暇",
    "hiragana": "きゅうか",
    "korean": "휴가",
    "level": "N3"
  },
  {
    "kanji": "休業",
    "hiragana": "きゅうぎょう",
    "korean": "휴업",
    "level": "N3"
  },
  {
    "kanji": "休憩",
    "hiragana": "きゅうけい",
    "korean": "휴게. 휴식",
    "level": "N3"
  },
  {
    "kanji": "給食",
    "hiragana": "きゅうしょく",
    "korean": "급식",
    "level": "N3"
  },
  {
    "kanji": "急な",
    "hiragana": "きゅうな",
    "korean": "급한. 가파른",
    "level": "N3"
  },
  {
    "kanji": "休養",
    "hiragana": "きゅうよう",
    "korean": "휴양",
    "level": "N3"
  },
  {
    "kanji": "給料",
    "hiragana": "きゅうりょう",
    "korean": "급료. 급여. 월급",
    "level": "N3"
  },
  {
    "kanji": "行",
    "hiragana": "ぎょう",
    "korean": "행. 글자의 가로 세로의 줄",
    "level": "N3"
  },
  {
    "kanji": "強化",
    "hiragana": "きょうか",
    "korean": "강화",
    "level": "N3"
  },
  {
    "kanji": "教科書",
    "hiragana": "きょうかしょ",
    "korean": "교과서",
    "level": "N3"
  },
  {
    "kanji": "教師",
    "hiragana": "きょうし",
    "korean": "교사",
    "level": "N3"
  },
  {
    "kanji": "行事",
    "hiragana": "ぎょうじ",
    "korean": "행사",
    "level": "N3"
  },
  {
    "kanji": "教授",
    "hiragana": "きょうじゅ",
    "korean": "교수",
    "level": "N3"
  },
  {
    "kanji": "競争",
    "hiragana": "きょうそう",
    "korean": "경쟁",
    "level": "N3"
  },
  {
    "kanji": "強調",
    "hiragana": "きょうちょう",
    "korean": "강조",
    "level": "N3"
  },
  {
    "kanji": "共通",
    "hiragana": "きょうつう",
    "korean": "공통",
    "level": "N3"
  },
  {
    "kanji": "協力",
    "hiragana": "きょうりょく",
    "korean": "협력",
    "level": "N3"
  },
  {
    "kanji": "許可",
    "hiragana": "きょか",
    "korean": "허가",
    "level": "N3"
  },
  {
    "kanji": "記録",
    "hiragana": "きろく",
    "korean": "기록",
    "level": "N3"
  },
  {
    "kanji": "禁煙",
    "hiragana": "きんえん",
    "korean": "금연",
    "level": "N3"
  },
  {
    "kanji": "禁止",
    "hiragana": "きんし",
    "korean": "금지",
    "level": "N3"
  },
  {
    "kanji": "勤務",
    "hiragana": "きんむ",
    "korean": "근무",
    "level": "N3"
  },
  {
    "kanji": "区域",
    "hiragana": "くいき",
    "korean": "구역",
    "level": "N3"
  },
  {
    "kanji": "クイズ",
    "hiragana": "クイズ",
    "korean": "퀴즈",
    "level": "N3"
  },
  {
    "kanji": "クーラー",
    "hiragana": "クーラー",
    "korean": "쿨러. 냉방 장치. 에어컨",
    "level": "N3"
  },
  {
    "kanji": "区間",
    "hiragana": "くかん",
    "korean": "구간",
    "level": "N3"
  },
  {
    "kanji": "臭い",
    "hiragana": "くさい",
    "korean": "(고약한) 냄새가 나다",
    "level": "N3"
  },
  {
    "kanji": "腐る",
    "hiragana": "くさる",
    "korean": "썩다. 상하다. 부패하다",
    "level": "N3"
  },
  {
    "kanji": "くじ",
    "hiragana": "くじ",
    "korean": "제비뽑기. 추첨",
    "level": "N3"
  },
  {
    "kanji": "くしゃみ",
    "hiragana": "くしゃみ",
    "korean": "재채기",
    "level": "N3"
  },
  {
    "kanji": "癖",
    "hiragana": "くせ",
    "korean": "버릇",
    "level": "N3"
  },
  {
    "kanji": "くたびれる",
    "hiragana": "くたびれる",
    "korean": "지치다. 피로하다",
    "level": "N3"
  },
  {
    "kanji": "くだらない",
    "hiragana": "くだらない",
    "korean": "하찮다. 시시하다",
    "level": "N3"
  },
  {
    "kanji": "下り",
    "hiragana": "くだり",
    "korean": "내려감 (특히 수도권에서 지방으로)",
    "level": "N3"
  },
  {
    "kanji": "下る",
    "hiragana": "くだる",
    "korean": "내려가다 ⇔のぼる[上る]",
    "level": "N3"
  },
  {
    "kanji": "ぐっすり",
    "hiragana": "ぐっすり",
    "korean": "푹 (+자다)",
    "level": "N3"
  },
  {
    "kanji": "配る",
    "hiragana": "くばる",
    "korean": "나누어 주다",
    "level": "N3"
  },
  {
    "kanji": "区別",
    "hiragana": "くべつ",
    "korean": "구별",
    "level": "N3"
  },
  {
    "kanji": "悔しい",
    "hiragana": "くやしい",
    "korean": "분하다. 억울하다",
    "level": "N3"
  },
  {
    "kanji": "暮らし",
    "hiragana": "くらし",
    "korean": "살림. 생계",
    "level": "N3"
  },
  {
    "kanji": "暮らす",
    "hiragana": "くらす",
    "korean": "살아가다. 세월을 보내다",
    "level": "N3"
  },
  {
    "kanji": "クリーニング",
    "hiragana": "クリーニング",
    "korean": "클리닝",
    "level": "N3"
  },
  {
    "kanji": "繰り返す",
    "hiragana": "くりかえす",
    "korean": "되풀이하다. 반복하다",
    "level": "N3"
  },
  {
    "kanji": "グループ",
    "hiragana": "グループ",
    "korean": "그룹",
    "level": "N3"
  },
  {
    "kanji": "苦しむ",
    "hiragana": "くるしむ",
    "korean": "괴로워하다",
    "level": "N3"
  },
  {
    "kanji": "苦労",
    "hiragana": "くろう",
    "korean": "고생",
    "level": "N3"
  },
  {
    "kanji": "加える",
    "hiragana": "くわえる",
    "korean": "가하다. 더하다. 보태다",
    "level": "N3"
  },
  {
    "kanji": "詳しい",
    "hiragana": "くわしい",
    "korean": "상세하다. 자세히 알고 있다",
    "level": "N3"
  },
  {
    "kanji": "加わる",
    "hiragana": "くわわる",
    "korean": "가해지다. 더해지다. 가담되다",
    "level": "N3"
  },
  {
    "kanji": "経営",
    "hiragana": "けいえい",
    "korean": "경영",
    "level": "N3"
  },
  {
    "kanji": "計算",
    "hiragana": "けいさん",
    "korean": "계산",
    "level": "N3"
  },
  {
    "kanji": "芸術",
    "hiragana": "げいじゅつ",
    "korean": "예술",
    "level": "N3"
  },
  {
    "kanji": "携帯",
    "hiragana": "けいたい",
    "korean": "휴대",
    "level": "N3"
  },
  {
    "kanji": "毛糸",
    "hiragana": "けいと",
    "korean": "모사. 털실",
    "level": "N3"
  },
  {
    "kanji": "系統",
    "hiragana": "けいとう",
    "korean": "계통",
    "level": "N3"
  },
  {
    "kanji": "契約",
    "hiragana": "けいやく",
    "korean": "계약",
    "level": "N3"
  },
  {
    "kanji": "ケース",
    "hiragana": "ケース",
    "korean": "케이스",
    "level": "N3"
  },
  {
    "kanji": "下旬",
    "hiragana": "げじゅん",
    "korean": "하순",
    "level": "N3"
  },
  {
    "kanji": "化粧",
    "hiragana": "けしょう",
    "korean": "화장",
    "level": "N3"
  },
  {
    "kanji": "下水",
    "hiragana": "げすい",
    "korean": "하수",
    "level": "N3"
  },
  {
    "kanji": "けちな",
    "hiragana": "けちな",
    "korean": "인색한",
    "level": "N3"
  },
  {
    "kanji": "血液",
    "hiragana": "けつえき",
    "korean": "혈액",
    "level": "N3"
  },
  {
    "kanji": "結果",
    "hiragana": "けっか",
    "korean": "결과",
    "level": "N3"
  },
  {
    "kanji": "結局",
    "hiragana": "けっきょく",
    "korean": "결국",
    "level": "N3"
  },
  {
    "kanji": "決心",
    "hiragana": "けっしん",
    "korean": "결심",
    "level": "N3"
  },
  {
    "kanji": "決定",
    "hiragana": "けってい",
    "korean": "결정",
    "level": "N3"
  },
  {
    "kanji": "欠点",
    "hiragana": "けってん",
    "korean": "결점. 단점 ＝たんしょ[短所]",
    "level": "N3"
  },
  {
    "kanji": "結論",
    "hiragana": "けつろん",
    "korean": "결론",
    "level": "N3"
  },
  {
    "kanji": "下品な",
    "hiragana": "げひんな",
    "korean": "인품이 천한. 품위가 없는 ⇔ じょうひんな[上品な]",
    "level": "N3"
  },
  {
    "kanji": "煙",
    "hiragana": "けむり",
    "korean": "연기",
    "level": "N3"
  },
  {
    "kanji": "蹴る",
    "hiragana": "ける",
    "korean": "(1G) (발로) 차다. 걷어차다",
    "level": "N3"
  },
  {
    "kanji": "けれど",
    "hiragana": "けれど",
    "korean": "하지만. 그렇지만 ＝けれども",
    "level": "N3"
  },
  {
    "kanji": "険しい",
    "hiragana": "けわしい",
    "korean": "험하다",
    "level": "N3"
  },
  {
    "kanji": "限界",
    "hiragana": "げんかい",
    "korean": "한계",
    "level": "N3"
  },
  {
    "kanji": "現金",
    "hiragana": "げんきん",
    "korean": "현금",
    "level": "N3"
  },
  {
    "kanji": "言語",
    "hiragana": "げんご",
    "korean": "언어",
    "level": "N3"
  },
  {
    "kanji": "健康",
    "hiragana": "けんこう",
    "korean": "건강",
    "level": "N3"
  },
  {
    "kanji": "健康な",
    "hiragana": "けんこうな",
    "korean": "건강한",
    "level": "N3"
  },
  {
    "kanji": "検査",
    "hiragana": "けんさ",
    "korean": "검사",
    "level": "N3"
  },
  {
    "kanji": "現在",
    "hiragana": "げんざい",
    "korean": "현재",
    "level": "N3"
  },
  {
    "kanji": "現実",
    "hiragana": "げんじつ",
    "korean": "현실",
    "level": "N3"
  },
  {
    "kanji": "建設",
    "hiragana": "けんせつ",
    "korean": "건설",
    "level": "N3"
  },
  {
    "kanji": "現代",
    "hiragana": "げんだい",
    "korean": "현대",
    "level": "N3"
  },
  {
    "kanji": "限度",
    "hiragana": "げんど",
    "korean": "한도. 한계",
    "level": "N3"
  },
  {
    "kanji": "濃い",
    "hiragana": "こい",
    "korean": "짙다. 진하다",
    "level": "N3"
  },
  {
    "kanji": "恋",
    "hiragana": "こい",
    "korean": "사랑. 연애",
    "level": "N3"
  },
  {
    "kanji": "恋人",
    "hiragana": "こいびと",
    "korean": "연인. 애인",
    "level": "N3"
  },
  {
    "kanji": "幸運",
    "hiragana": "こううん",
    "korean": "행운",
    "level": "N3"
  },
  {
    "kanji": "効果",
    "hiragana": "こうか",
    "korean": "효과",
    "level": "N3"
  },
  {
    "kanji": "工学",
    "hiragana": "こうがく",
    "korean": "공학",
    "level": "N3"
  },
  {
    "kanji": "合格",
    "hiragana": "ごうかく",
    "korean": "합격",
    "level": "N3"
  },
  {
    "kanji": "高級な",
    "hiragana": "こうきゅうな",
    "korean": "고급스러운",
    "level": "N3"
  },
  {
    "kanji": "広告",
    "hiragana": "こうこく",
    "korean": "광고",
    "level": "N3"
  },
  {
    "kanji": "交際",
    "hiragana": "こうさい",
    "korean": "교제",
    "level": "N3"
  },
  {
    "kanji": "こうして",
    "hiragana": "こうして",
    "korean": "이렇게. 이렇게 해서",
    "level": "N3"
  },
  {
    "kanji": "好調な",
    "hiragana": "こうちょうな",
    "korean": "호조로운. 순조로운",
    "level": "N3"
  },
  {
    "kanji": "校庭",
    "hiragana": "こうてい",
    "korean": "교정. 학교 마당",
    "level": "N3"
  },
  {
    "kanji": "行動",
    "hiragana": "こうどう",
    "korean": "행동",
    "level": "N3"
  },
  {
    "kanji": "合同",
    "hiragana": "ごうどう",
    "korean": "합동",
    "level": "N3"
  },
  {
    "kanji": "高等学校",
    "hiragana": "こうとうがっこう",
    "korean": "고등학교 ＝こうこう",
    "level": "N3"
  },
  {
    "kanji": "後輩",
    "hiragana": "こうはい",
    "korean": "후배",
    "level": "N3"
  },
  {
    "kanji": "幸福",
    "hiragana": "こうふく",
    "korean": "행복 ＝しあわせ",
    "level": "N3"
  },
  {
    "kanji": "幸福な",
    "hiragana": "こうふくな",
    "korean": "행복한 ＝しあわせな[幸せな]",
    "level": "N3"
  },
  {
    "kanji": "紅葉",
    "hiragana": "こうよう",
    "korean": "단풍이 듦",
    "level": "N3"
  },
  {
    "kanji": "公立",
    "hiragana": "こうりつ",
    "korean": "공립",
    "level": "N3"
  },
  {
    "kanji": "合流",
    "hiragana": "ごうりゅう",
    "korean": "합류",
    "level": "N3"
  },
  {
    "kanji": "効力",
    "hiragana": "こうりょく",
    "korean": "효력",
    "level": "N3"
  },
  {
    "kanji": "誤解",
    "hiragana": "ごかい",
    "korean": "오해",
    "level": "N3"
  },
  {
    "kanji": "語学",
    "hiragana": "ごがく",
    "korean": "어학",
    "level": "N3"
  },
  {
    "kanji": "故郷",
    "hiragana": "こきょう",
    "korean": "고향 ＝ふるさと",
    "level": "N3"
  },
  {
    "kanji": "国語",
    "hiragana": "こくご",
    "korean": "국어",
    "level": "N3"
  },
  {
    "kanji": "黒板",
    "hiragana": "こくばん",
    "korean": "칠판",
    "level": "N3"
  },
  {
    "kanji": "ございます",
    "hiragana": "ございます",
    "korean": "‘あります’의 공손한 말. 있습니다",
    "level": "N3"
  },
  {
    "kanji": "腰",
    "hiragana": "こし",
    "korean": "허리",
    "level": "N3"
  },
  {
    "kanji": "国会",
    "hiragana": "こっかい",
    "korean": "국회",
    "level": "N3"
  },
  {
    "kanji": "こっそり",
    "hiragana": "こっそり",
    "korean": "살짝. 몰래",
    "level": "N3"
  },
  {
    "kanji": "小包",
    "hiragana": "こづつみ",
    "korean": "소포",
    "level": "N3"
  },
  {
    "kanji": "断わる",
    "hiragana": "ことわる",
    "korean": "거절하다",
    "level": "N3"
  },
  {
    "kanji": "好み",
    "hiragana": "このみ",
    "korean": "좋아하는 것. 취향",
    "level": "N3"
  },
  {
    "kanji": "好む",
    "hiragana": "このむ",
    "korean": "좋아하다. 즐기다",
    "level": "N3"
  },
  {
    "kanji": "こぼす",
    "hiragana": "こぼす",
    "korean": "엎지르다. 흘리다",
    "level": "N3"
  },
  {
    "kanji": "こぼれる",
    "hiragana": "こぼれる",
    "korean": "넘치다. 흘러나오다",
    "level": "N3"
  },
  {
    "kanji": "転がす",
    "hiragana": "ころがす",
    "korean": "굴리다",
    "level": "N3"
  },
  {
    "kanji": "転がる",
    "hiragana": "ころがる",
    "korean": "구르다. 굴러가다",
    "level": "N3"
  },
  {
    "kanji": "殺す",
    "hiragana": "ころす",
    "korean": "죽이다",
    "level": "N3"
  },
  {
    "kanji": "今後",
    "hiragana": "こんご",
    "korean": "금후. 앞으로",
    "level": "N3"
  },
  {
    "kanji": "混雑",
    "hiragana": "こんざつ",
    "korean": "혼잡",
    "level": "N3"
  },
  {
    "kanji": "混乱",
    "hiragana": "こんらん",
    "korean": "혼란",
    "level": "N3"
  },
  {
    "kanji": "サービス",
    "hiragana": "サービス",
    "korean": "서비스",
    "level": "N3"
  },
  {
    "kanji": "最高",
    "hiragana": "さいこう",
    "korean": "최고",
    "level": "N3"
  },
  {
    "kanji": "祭日",
    "hiragana": "さいじつ",
    "korean": "공휴일 ＝しゅくじつ[祝日]",
    "level": "N3"
  },
  {
    "kanji": "サイズ",
    "hiragana": "サイズ",
    "korean": "사이즈",
    "level": "N3"
  },
  {
    "kanji": "再生",
    "hiragana": "さいせい",
    "korean": "재생",
    "level": "N3"
  },
  {
    "kanji": "最低",
    "hiragana": "さいてい",
    "korean": "최저. 인품·성질 등이 형편없음",
    "level": "N3"
  },
  {
    "kanji": "採点",
    "hiragana": "さいてん",
    "korean": "채점",
    "level": "N3"
  },
  {
    "kanji": "才能",
    "hiragana": "さいのう",
    "korean": "재능",
    "level": "N3"
  },
  {
    "kanji": "材料",
    "hiragana": "ざいりょう",
    "korean": "재료",
    "level": "N3"
  },
  {
    "kanji": "下がる",
    "hiragana": "さがる",
    "korean": "내려가다 ⇔あがる[上がる]",
    "level": "N3"
  },
  {
    "kanji": "作業",
    "hiragana": "さぎょう",
    "korean": "작업",
    "level": "N3"
  },
  {
    "kanji": "作者",
    "hiragana": "さくしゃ",
    "korean": "만든 사람. 작자. 작가",
    "level": "N3"
  },
  {
    "kanji": "叫ぶ",
    "hiragana": "さけぶ",
    "korean": "외치다. 부르짖다",
    "level": "N3"
  },
  {
    "kanji": "下げる",
    "hiragana": "さげる",
    "korean": "-를 내리다 ⇔あげる[上げる]",
    "level": "N3"
  },
  {
    "kanji": "避ける",
    "hiragana": "さける",
    "korean": "피하다. 꺼리다",
    "level": "N3"
  },
  {
    "kanji": "座席",
    "hiragana": "ざせき",
    "korean": "좌석",
    "level": "N3"
  },
  {
    "kanji": "誘う",
    "hiragana": "さそう",
    "korean": "꾀다. 부르다. 권하다. 유혹하다",
    "level": "N3"
  },
  {
    "kanji": "作家",
    "hiragana": "さっか",
    "korean": "작가",
    "level": "N3"
  },
  {
    "kanji": "作曲",
    "hiragana": "さっきょく",
    "korean": "작곡",
    "level": "N3"
  },
  {
    "kanji": "さっさと",
    "hiragana": "さっさと",
    "korean": "빨랑빨랑. 척척",
    "level": "N3"
  },
  {
    "kanji": "ざっと",
    "hiragana": "ざっと",
    "korean": "거춤거춤. 대충. 대강",
    "level": "N3"
  },
  {
    "kanji": "さっぱり",
    "hiragana": "さっぱり",
    "korean": "후련하게. 산뜻하게. 남김없이",
    "level": "N3"
  },
  {
    "kanji": "프 sabotage",
    "hiragana": "サボる",
    "korean": "게으름 피우다",
    "level": "N3"
  },
  {
    "kanji": "覚ます",
    "hiragana": "さます",
    "korean": "깨우다. 눈을 뜨다",
    "level": "N3"
  },
  {
    "kanji": "冷ます",
    "hiragana": "さます",
    "korean": "식히다",
    "level": "N3"
  },
  {
    "kanji": "覚める",
    "hiragana": "さめる",
    "korean": "깨다. 눈이 뜨이다",
    "level": "N3"
  },
  {
    "kanji": "冷める",
    "hiragana": "さめる",
    "korean": "식다",
    "level": "N3"
  },
  {
    "kanji": "皿",
    "hiragana": "さら",
    "korean": "접시",
    "level": "N3"
  },
  {
    "kanji": "サラリーマン",
    "hiragana": "サラリーマン",
    "korean": "샐러리맨",
    "level": "N3"
  },
  {
    "kanji": "猿",
    "hiragana": "さる",
    "korean": "원숭이",
    "level": "N3"
  },
  {
    "kanji": "去る",
    "hiragana": "さる",
    "korean": "떠나다. 때가 지나가다",
    "level": "N3"
  },
  {
    "kanji": "騒ぎ",
    "hiragana": "さわぎ",
    "korean": "소동. 소란",
    "level": "N3"
  },
  {
    "kanji": "参加",
    "hiragana": "さんか",
    "korean": "참가",
    "level": "N3"
  },
  {
    "kanji": "詩",
    "hiragana": "し",
    "korean": "시",
    "level": "N3"
  },
  {
    "kanji": "仕上がる",
    "hiragana": "しあがる",
    "korean": "마무리되다. 다 되다",
    "level": "N3"
  },
  {
    "kanji": "仕上げる",
    "hiragana": "しあげる",
    "korean": "일을 끝내다. 마무리하다",
    "level": "N3"
  },
  {
    "kanji": "幸せ",
    "hiragana": "しあわせ",
    "korean": "행복",
    "level": "N3"
  },
  {
    "kanji": "幸せな",
    "hiragana": "しあわせな",
    "korean": "행복한",
    "level": "N3"
  },
  {
    "kanji": "寺院",
    "hiragana": "じいん",
    "korean": "사원. 사찰. 절",
    "level": "N3"
  },
  {
    "kanji": "しいんと",
    "hiragana": "しいんと",
    "korean": "쥐 죽은 듯이. 찬물을 뿌린 듯. 괴괴히",
    "level": "N3"
  },
  {
    "kanji": "塩辛い",
    "hiragana": "しおからい",
    "korean": "짜다",
    "level": "N3"
  },
  {
    "kanji": "司会",
    "hiragana": "しかい",
    "korean": "사회(자)",
    "level": "N3"
  },
  {
    "kanji": "時間割",
    "hiragana": "じかんわり",
    "korean": "수업 시간표",
    "level": "N3"
  },
  {
    "kanji": "四季",
    "hiragana": "しき",
    "korean": "사계절. 사철",
    "level": "N3"
  },
  {
    "kanji": "事件",
    "hiragana": "じけん",
    "korean": "사건",
    "level": "N3"
  },
  {
    "kanji": "時刻",
    "hiragana": "じこく",
    "korean": "시각",
    "level": "N3"
  },
  {
    "kanji": "時刻表",
    "hiragana": "じこくひょう",
    "korean": "(철도) 시간표",
    "level": "N3"
  },
  {
    "kanji": "自習",
    "hiragana": "じしゅう",
    "korean": "자습",
    "level": "N3"
  },
  {
    "kanji": "事情",
    "hiragana": "じじょう",
    "korean": "사정",
    "level": "N3"
  },
  {
    "kanji": "詩人",
    "hiragana": "しじん",
    "korean": "시인",
    "level": "N3"
  },
  {
    "kanji": "沈む",
    "hiragana": "しずむ",
    "korean": "가라앉다",
    "level": "N3"
  },
  {
    "kanji": "事前",
    "hiragana": "じぜん",
    "korean": "사전 (일을 시작하기 전)",
    "level": "N3"
  },
  {
    "kanji": "自然",
    "hiragana": "しぜん",
    "korean": "자연",
    "level": "N3"
  },
  {
    "kanji": "自然な",
    "hiragana": "しぜんな",
    "korean": "자연스러운",
    "level": "N3"
  },
  {
    "kanji": "時速",
    "hiragana": "じそく",
    "korean": "시속",
    "level": "N3"
  },
  {
    "kanji": "従う",
    "hiragana": "したがう",
    "korean": "따르다",
    "level": "N3"
  },
  {
    "kanji": "失業",
    "hiragana": "しつぎょう",
    "korean": "실업. 실직",
    "level": "N3"
  },
  {
    "kanji": "実現",
    "hiragana": "じつげん",
    "korean": "실현",
    "level": "N3"
  },
  {
    "kanji": "しつこい",
    "hiragana": "しつこい",
    "korean": "끈덕지다. 끈질기다",
    "level": "N3"
  },
  {
    "kanji": "実行",
    "hiragana": "じっこう",
    "korean": "실행",
    "level": "N3"
  },
  {
    "kanji": "じっと",
    "hiragana": "じっと",
    "korean": "꼼짝 않고. 가만히. 꾹",
    "level": "N3"
  },
  {
    "kanji": "湿度",
    "hiragana": "しつど",
    "korean": "습도",
    "level": "N3"
  },
  {
    "kanji": "実は",
    "hiragana": "じつは",
    "korean": "실은. 사실은",
    "level": "N3"
  },
  {
    "kanji": "実力",
    "hiragana": "じつりょく",
    "korean": "실력",
    "level": "N3"
  },
  {
    "kanji": "失恋",
    "hiragana": "しつれん",
    "korean": "실연",
    "level": "N3"
  },
  {
    "kanji": "指定",
    "hiragana": "してい",
    "korean": "지정",
    "level": "N3"
  },
  {
    "kanji": "支店",
    "hiragana": "してん",
    "korean": "지점",
    "level": "N3"
  },
  {
    "kanji": "指導",
    "hiragana": "しどう",
    "korean": "지도",
    "level": "N3"
  },
  {
    "kanji": "品",
    "hiragana": "しな",
    "korean": "물건. 물품. 상품",
    "level": "N3"
  },
  {
    "kanji": "支払う",
    "hiragana": "しはらう",
    "korean": "지불하다",
    "level": "N3"
  },
  {
    "kanji": "しばらく",
    "hiragana": "しばらく",
    "korean": "잠깐. 당분간",
    "level": "N3"
  },
  {
    "kanji": "縛る",
    "hiragana": "しばる",
    "korean": "묶다. 매다. 결박하다",
    "level": "N3"
  },
  {
    "kanji": "死亡",
    "hiragana": "しぼう",
    "korean": "사망",
    "level": "N3"
  },
  {
    "kanji": "自慢",
    "hiragana": "じまん",
    "korean": "자랑",
    "level": "N3"
  },
  {
    "kanji": "しみじみ",
    "hiragana": "しみじみ",
    "korean": "마음속에 깊이 느끼는 모양. 진실로",
    "level": "N3"
  },
  {
    "kanji": "事務",
    "hiragana": "じむ",
    "korean": "사무",
    "level": "N3"
  },
  {
    "kanji": "氏名",
    "hiragana": "しめい",
    "korean": "성과 이름. 성명",
    "level": "N3"
  },
  {
    "kanji": "締(め)切(り)",
    "hiragana": "しめきり",
    "korean": "마감",
    "level": "N3"
  },
  {
    "kanji": "示す",
    "hiragana": "しめす",
    "korean": "가리키다. 보여주다. 나타내다",
    "level": "N3"
  },
  {
    "kanji": "地面",
    "hiragana": "じめん",
    "korean": "땅 위",
    "level": "N3"
  },
  {
    "kanji": "しゃがむ",
    "hiragana": "しゃがむ",
    "korean": "웅크리다. 쭈그리다",
    "level": "N3"
  },
  {
    "kanji": "車庫",
    "hiragana": "しゃこ",
    "korean": "차고",
    "level": "N3"
  },
  {
    "kanji": "社説",
    "hiragana": "しゃせつ",
    "korean": "사설",
    "level": "N3"
  },
  {
    "kanji": "車輪",
    "hiragana": "しゃりん",
    "korean": "차륜. 수레바퀴",
    "level": "N3"
  },
  {
    "kanji": "週",
    "hiragana": "しゅう",
    "korean": "주. 일주일. 7일간",
    "level": "N3"
  },
  {
    "kanji": "周囲",
    "hiragana": "しゅうい",
    "korean": "주위",
    "level": "N3"
  },
  {
    "kanji": "住居",
    "hiragana": "じゅうきょ",
    "korean": "주거",
    "level": "N3"
  },
  {
    "kanji": "重視",
    "hiragana": "じゅうし",
    "korean": "중시. 중요시",
    "level": "N3"
  },
  {
    "kanji": "就職",
    "hiragana": "しゅうしょく",
    "korean": "취직. 취업",
    "level": "N3"
  },
  {
    "kanji": "終点",
    "hiragana": "しゅうてん",
    "korean": "종점",
    "level": "N3"
  },
  {
    "kanji": "収入",
    "hiragana": "しゅうにゅう",
    "korean": "수입",
    "level": "N3"
  },
  {
    "kanji": "周辺",
    "hiragana": "しゅうへん",
    "korean": "주변",
    "level": "N3"
  },
  {
    "kanji": "住民",
    "hiragana": "じゅうみん",
    "korean": "주민",
    "level": "N3"
  },
  {
    "kanji": "重要な",
    "hiragana": "じゅうような",
    "korean": "중요한",
    "level": "N3"
  },
  {
    "kanji": "修理",
    "hiragana": "しゅうり",
    "korean": "수리",
    "level": "N3"
  },
  {
    "kanji": "祝日",
    "hiragana": "しゅくじつ",
    "korean": "공휴일 ＝さいじつ[祭日]",
    "level": "N3"
  },
  {
    "kanji": "縮小",
    "hiragana": "しゅくしょう",
    "korean": "축소",
    "level": "N3"
  },
  {
    "kanji": "宿泊",
    "hiragana": "しゅくはく",
    "korean": "숙박",
    "level": "N3"
  },
  {
    "kanji": "受験",
    "hiragana": "じゅけん",
    "korean": "수험",
    "level": "N3"
  },
  {
    "kanji": "手術",
    "hiragana": "しゅじゅつ",
    "korean": "수술",
    "level": "N3"
  },
  {
    "kanji": "手段",
    "hiragana": "しゅだん",
    "korean": "수단",
    "level": "N3"
  },
  {
    "kanji": "主張",
    "hiragana": "しゅちょう",
    "korean": "주장",
    "level": "N3"
  },
  {
    "kanji": "出勤",
    "hiragana": "しゅっきん",
    "korean": "출근",
    "level": "N3"
  },
  {
    "kanji": "出血",
    "hiragana": "しゅっけつ",
    "korean": "출혈",
    "level": "N3"
  },
  {
    "kanji": "出現",
    "hiragana": "しゅつげん",
    "korean": "출현",
    "level": "N3"
  },
  {
    "kanji": "出場",
    "hiragana": "しゅつじょう",
    "korean": "출장. 출전",
    "level": "N3"
  },
  {
    "kanji": "出身",
    "hiragana": "しゅっしん",
    "korean": "출신",
    "level": "N3"
  },
  {
    "kanji": "出版",
    "hiragana": "しゅっぱん",
    "korean": "출판",
    "level": "N3"
  },
  {
    "kanji": "首都",
    "hiragana": "しゅと",
    "korean": "수도",
    "level": "N3"
  },
  {
    "kanji": "主婦",
    "hiragana": "しゅふ",
    "korean": "주부",
    "level": "N3"
  },
  {
    "kanji": "寿命",
    "hiragana": "じゅみょう",
    "korean": "수명",
    "level": "N3"
  },
  {
    "kanji": "種類",
    "hiragana": "しゅるい",
    "korean": "종류",
    "level": "N3"
  },
  {
    "kanji": "受話器",
    "hiragana": "じゅわき",
    "korean": "수화기",
    "level": "N3"
  },
  {
    "kanji": "順番",
    "hiragana": "じゅんばん",
    "korean": "순번. 순서. 차례",
    "level": "N3"
  },
  {
    "kanji": "消化",
    "hiragana": "しょうか",
    "korean": "소화",
    "level": "N3"
  },
  {
    "kanji": "乗客",
    "hiragana": "じょうきゃく",
    "korean": "승객",
    "level": "N3"
  },
  {
    "kanji": "上級",
    "hiragana": "じょうきゅう",
    "korean": "상급",
    "level": "N3"
  },
  {
    "kanji": "消極的な",
    "hiragana": "しょうきょくてきな",
    "korean": "소극적인",
    "level": "N3"
  },
  {
    "kanji": "上下",
    "hiragana": "じょうげ",
    "korean": "상하. 위아래",
    "level": "N3"
  },
  {
    "kanji": "条件",
    "hiragana": "じょうけん",
    "korean": "조건",
    "level": "N3"
  },
  {
    "kanji": "正午",
    "hiragana": "しょうご",
    "korean": "정오",
    "level": "N3"
  },
  {
    "kanji": "上司",
    "hiragana": "じょうし",
    "korean": "상사. 직장의 윗사람",
    "level": "N3"
  },
  {
    "kanji": "常識",
    "hiragana": "じょうしき",
    "korean": "상식",
    "level": "N3"
  },
  {
    "kanji": "正直な",
    "hiragana": "しょうじきな",
    "korean": "정직한. 솔직한",
    "level": "N3"
  },
  {
    "kanji": "乗車",
    "hiragana": "じょうしゃ",
    "korean": "승차",
    "level": "N3"
  },
  {
    "kanji": "上旬",
    "hiragana": "じょうじゅん",
    "korean": "(달력의) 초순",
    "level": "N3"
  },
  {
    "kanji": "少女",
    "hiragana": "しょうじょ",
    "korean": "소녀",
    "level": "N3"
  },
  {
    "kanji": "少々",
    "hiragana": "しょうしょう",
    "korean": "조금. 약간. 잠시",
    "level": "N3"
  },
  {
    "kanji": "症状",
    "hiragana": "しょうじょう",
    "korean": "증상",
    "level": "N3"
  },
  {
    "kanji": "冗談",
    "hiragana": "じょうだん",
    "korean": "농담",
    "level": "N3"
  },
  {
    "kanji": "商店",
    "hiragana": "しょうてん",
    "korean": "상점",
    "level": "N3"
  },
  {
    "kanji": "少年",
    "hiragana": "しょうねん",
    "korean": "소년",
    "level": "N3"
  },
  {
    "kanji": "商売",
    "hiragana": "しょうばい",
    "korean": "장사",
    "level": "N3"
  },
  {
    "kanji": "消費",
    "hiragana": "しょうひ",
    "korean": "소비",
    "level": "N3"
  },
  {
    "kanji": "商品",
    "hiragana": "しょうひん",
    "korean": "상품",
    "level": "N3"
  },
  {
    "kanji": "賞品",
    "hiragana": "しょうひん",
    "korean": "상품 (상으로 주는 물품)",
    "level": "N3"
  },
  {
    "kanji": "上品な",
    "hiragana": "じょうひんな",
    "korean": "고상한. 품위가 있는 ⇔ げひんな[下品な]",
    "level": "N3"
  },
  {
    "kanji": "情報",
    "hiragana": "じょうほう",
    "korean": "정보",
    "level": "N3"
  },
  {
    "kanji": "消防署",
    "hiragana": "しょうぼうしょ",
    "korean": "소방서",
    "level": "N3"
  },
  {
    "kanji": "証明",
    "hiragana": "しょうめい",
    "korean": "증명",
    "level": "N3"
  },
  {
    "kanji": "正面",
    "hiragana": "しょうめん",
    "korean": "정면",
    "level": "N3"
  },
  {
    "kanji": "初級",
    "hiragana": "しょきゅう",
    "korean": "초급",
    "level": "N3"
  },
  {
    "kanji": "職業",
    "hiragana": "しょくぎょう",
    "korean": "직업",
    "level": "N3"
  },
  {
    "kanji": "職場",
    "hiragana": "しょくば",
    "korean": "직장",
    "level": "N3"
  },
  {
    "kanji": "食品",
    "hiragana": "しょくひん",
    "korean": "식품",
    "level": "N3"
  },
  {
    "kanji": "植物",
    "hiragana": "しょくぶつ",
    "korean": "식물",
    "level": "N3"
  },
  {
    "kanji": "食欲",
    "hiragana": "しょくよく",
    "korean": "식욕",
    "level": "N3"
  },
  {
    "kanji": "女子",
    "hiragana": "じょし",
    "korean": "여자 (학교 또는 스포츠에서)",
    "level": "N3"
  },
  {
    "kanji": "徐々に",
    "hiragana": "じょじょに",
    "korean": "서서히. 점차",
    "level": "N3"
  },
  {
    "kanji": "食器",
    "hiragana": "しょっき",
    "korean": "식기",
    "level": "N3"
  },
  {
    "kanji": "ショップ",
    "hiragana": "ショップ",
    "korean": "숍. 상점. 가게",
    "level": "N3"
  },
  {
    "kanji": "書店",
    "hiragana": "しょてん",
    "korean": "서점",
    "level": "N3"
  },
  {
    "kanji": "女優",
    "hiragana": "じょゆう",
    "korean": "여배우",
    "level": "N3"
  },
  {
    "kanji": "書類",
    "hiragana": "しょるい",
    "korean": "서류",
    "level": "N3"
  },
  {
    "kanji": "知り合い",
    "hiragana": "しりあい",
    "korean": "아는 사람. 아는 사이",
    "level": "N3"
  },
  {
    "kanji": "私立",
    "hiragana": "しりつ",
    "korean": "사립",
    "level": "N3"
  },
  {
    "kanji": "資料",
    "hiragana": "しりょう",
    "korean": "자료",
    "level": "N3"
  },
  {
    "kanji": "印",
    "hiragana": "しるし",
    "korean": "표. 표시",
    "level": "N3"
  },
  {
    "kanji": "進学",
    "hiragana": "しんがく",
    "korean": "진학",
    "level": "N3"
  },
  {
    "kanji": "新幹線",
    "hiragana": "しんかんせん",
    "korean": "일본 고속철도",
    "level": "N3"
  },
  {
    "kanji": "信号",
    "hiragana": "しんごう",
    "korean": "신호. 신호등",
    "level": "N3"
  },
  {
    "kanji": "診察",
    "hiragana": "しんさつ",
    "korean": "진찰",
    "level": "N3"
  },
  {
    "kanji": "人種",
    "hiragana": "じんしゅ",
    "korean": "인종",
    "level": "N3"
  },
  {
    "kanji": "申請",
    "hiragana": "しんせい",
    "korean": "신청",
    "level": "N3"
  },
  {
    "kanji": "人生",
    "hiragana": "じんせい",
    "korean": "인생",
    "level": "N3"
  },
  {
    "kanji": "親戚",
    "hiragana": "しんせき",
    "korean": "친척",
    "level": "N3"
  },
  {
    "kanji": "親切な",
    "hiragana": "しんせつな",
    "korean": "친절한",
    "level": "N3"
  },
  {
    "kanji": "身長",
    "hiragana": "しんちょう",
    "korean": "신장. 키",
    "level": "N3"
  },
  {
    "kanji": "進歩",
    "hiragana": "しんぽ",
    "korean": "진보. 발전",
    "level": "N3"
  },
  {
    "kanji": "深夜",
    "hiragana": "しんや",
    "korean": "심야",
    "level": "N3"
  },
  {
    "kanji": "親友",
    "hiragana": "しんゆう",
    "korean": "친한 친구",
    "level": "N3"
  },
  {
    "kanji": "心理",
    "hiragana": "しんり",
    "korean": "심리",
    "level": "N3"
  },
  {
    "kanji": "親類",
    "hiragana": "しんるい",
    "korean": "친척",
    "level": "N3"
  },
  {
    "kanji": "酢",
    "hiragana": "す",
    "korean": "초. 식초",
    "level": "N3"
  },
  {
    "kanji": "睡眠",
    "hiragana": "すいみん",
    "korean": "수면",
    "level": "N3"
  },
  {
    "kanji": "図々しい",
    "hiragana": "ずうずうしい",
    "korean": "뻔뻔스럽다",
    "level": "N3"
  },
  {
    "kanji": "末っ子",
    "hiragana": "すえっこ",
    "korean": "막내",
    "level": "N3"
  },
  {
    "kanji": "スカーフ",
    "hiragana": "スカーフ",
    "korean": "스카프",
    "level": "N3"
  },
  {
    "kanji": "好き嫌い",
    "hiragana": "すききらい",
    "korean": "호불호. 좋아함과 싫어함. 편식. 밥투정",
    "level": "N3"
  },
  {
    "kanji": "スクール",
    "hiragana": "スクール",
    "korean": "스쿨",
    "level": "N3"
  },
  {
    "kanji": "少なくとも",
    "hiragana": "すくなくとも",
    "korean": "적어도",
    "level": "N3"
  },
  {
    "kanji": "スケート",
    "hiragana": "スケート",
    "korean": "스케이트",
    "level": "N3"
  },
  {
    "kanji": "スケジュール",
    "hiragana": "スケジュール",
    "korean": "스케줄",
    "level": "N3"
  },
  {
    "kanji": "少しも",
    "hiragana": "すこしも",
    "korean": "조금도. 전혀",
    "level": "N3"
  },
  {
    "kanji": "過ごす",
    "hiragana": "すごす",
    "korean": "(시간을) 보내다. 지내다",
    "level": "N3"
  },
  {
    "kanji": "勧める",
    "hiragana": "すすめる",
    "korean": "권하다. 권유하다",
    "level": "N3"
  },
  {
    "kanji": "進める",
    "hiragana": "すすめる",
    "korean": "앞으로 나아가게 하다. 진행시키다",
    "level": "N3"
  },
  {
    "kanji": "スタイル",
    "hiragana": "スタイル",
    "korean": "스타일",
    "level": "N3"
  },
  {
    "kanji": "すてきな",
    "hiragana": "すてきな",
    "korean": "근사한. 멋진",
    "level": "N3"
  },
  {
    "kanji": "既に",
    "hiragana": "すでに",
    "korean": "이미. 벌써",
    "level": "N3"
  },
  {
    "kanji": "ストップ",
    "hiragana": "ストップ",
    "korean": "스톱",
    "level": "N3"
  },
  {
    "kanji": "ストレス",
    "hiragana": "ストレス",
    "korean": "스트레스",
    "level": "N3"
  },
  {
    "kanji": "素直な",
    "hiragana": "すなおな",
    "korean": "고분고분한. 순직한",
    "level": "N3"
  },
  {
    "kanji": "住まい",
    "hiragana": "すまい",
    "korean": "주거. 사는 곳",
    "level": "N3"
  },
  {
    "kanji": "済ませる",
    "hiragana": "すませる",
    "korean": "완료시키다. 끝내다",
    "level": "N3"
  },
  {
    "kanji": "隅",
    "hiragana": "すみ",
    "korean": "모퉁이. 귀퉁이. 구석",
    "level": "N3"
  },
  {
    "kanji": "済む",
    "hiragana": "すむ",
    "korean": "완료되다. 끝나다. 해결되다",
    "level": "N3"
  },
  {
    "kanji": "鋭い",
    "hiragana": "するどい",
    "korean": "날카롭다. 예리하다",
    "level": "N3"
  },
  {
    "kanji": "性格",
    "hiragana": "せいかく",
    "korean": "성격",
    "level": "N3"
  },
  {
    "kanji": "正確な",
    "hiragana": "せいかくな",
    "korean": "정확한",
    "level": "N3"
  },
  {
    "kanji": "税金",
    "hiragana": "ぜいきん",
    "korean": "세금",
    "level": "N3"
  },
  {
    "kanji": "成功",
    "hiragana": "せいこう",
    "korean": "성공",
    "level": "N3"
  },
  {
    "kanji": "正式",
    "hiragana": "せいしき",
    "korean": "정식",
    "level": "N3"
  },
  {
    "kanji": "正式な",
    "hiragana": "せいしきな",
    "korean": "정식적인. 정식의",
    "level": "N3"
  },
  {
    "kanji": "性質",
    "hiragana": "せいしつ",
    "korean": "성질",
    "level": "N3"
  },
  {
    "kanji": "青春",
    "hiragana": "せいしゅん",
    "korean": "청춘",
    "level": "N3"
  },
  {
    "kanji": "正常な",
    "hiragana": "せいじょうな",
    "korean": "정상의",
    "level": "N3"
  },
  {
    "kanji": "青少年",
    "hiragana": "せいしょうねん",
    "korean": "청소년",
    "level": "N3"
  },
  {
    "kanji": "成人",
    "hiragana": "せいじん",
    "korean": "성인. 어른",
    "level": "N3"
  },
  {
    "kanji": "成績",
    "hiragana": "せいせき",
    "korean": "성적",
    "level": "N3"
  },
  {
    "kanji": "成長",
    "hiragana": "せいちょう",
    "korean": "성장",
    "level": "N3"
  },
  {
    "kanji": "青年",
    "hiragana": "せいねん",
    "korean": "청년",
    "level": "N3"
  },
  {
    "kanji": "生年月日",
    "hiragana": "せいねんがっぴ",
    "korean": "생년월일",
    "level": "N3"
  },
  {
    "kanji": "製品",
    "hiragana": "せいひん",
    "korean": "제품",
    "level": "N3"
  },
  {
    "kanji": "制服",
    "hiragana": "せいふく",
    "korean": "제복. 교복",
    "level": "N3"
  },
  {
    "kanji": "正門",
    "hiragana": "せいもん",
    "korean": "정문",
    "level": "N3"
  },
  {
    "kanji": "西洋",
    "hiragana": "せいよう",
    "korean": "서양",
    "level": "N3"
  },
  {
    "kanji": "整理",
    "hiragana": "せいり",
    "korean": "정리",
    "level": "N3"
  },
  {
    "kanji": "セール",
    "hiragana": "セール",
    "korean": "세일",
    "level": "N3"
  },
  {
    "kanji": "咳",
    "hiragana": "せき",
    "korean": "기침",
    "level": "N3"
  },
  {
    "kanji": "責任",
    "hiragana": "せきにん",
    "korean": "책임",
    "level": "N3"
  },
  {
    "kanji": "石油",
    "hiragana": "せきゆ",
    "korean": "석유",
    "level": "N3"
  },
  {
    "kanji": "積極的な",
    "hiragana": "せっきょくてきな",
    "korean": "적극적인",
    "level": "N3"
  },
  {
    "kanji": "節約",
    "hiragana": "せつやく",
    "korean": "절약",
    "level": "N3"
  },
  {
    "kanji": "全員",
    "hiragana": "ぜんいん",
    "korean": "전원",
    "level": "N3"
  },
  {
    "kanji": "選挙",
    "hiragana": "せんきょ",
    "korean": "선거",
    "level": "N3"
  },
  {
    "kanji": "専攻",
    "hiragana": "せんこう",
    "korean": "전공",
    "level": "N3"
  },
  {
    "kanji": "洗剤",
    "hiragana": "せんざい",
    "korean": "세제",
    "level": "N3"
  },
  {
    "kanji": "先日",
    "hiragana": "せんじつ",
    "korean": "요전. 며칠 전",
    "level": "N3"
  },
  {
    "kanji": "全身",
    "hiragana": "ぜんしん",
    "korean": "전신. 온몸",
    "level": "N3"
  },
  {
    "kanji": "センター",
    "hiragana": "センター",
    "korean": "센터",
    "level": "N3"
  },
  {
    "kanji": "選択",
    "hiragana": "せんたく",
    "korean": "선택",
    "level": "N3"
  },
  {
    "kanji": "宣伝",
    "hiragana": "せんでん",
    "korean": "선전",
    "level": "N3"
  },
  {
    "kanji": "先輩",
    "hiragana": "せんぱい",
    "korean": "선배",
    "level": "N3"
  },
  {
    "kanji": "扇風機",
    "hiragana": "せんぷうき",
    "korean": "선풍기",
    "level": "N3"
  },
  {
    "kanji": "線路",
    "hiragana": "せんろ",
    "korean": "선로",
    "level": "N3"
  },
  {
    "kanji": "騒音",
    "hiragana": "そうおん",
    "korean": "소음",
    "level": "N3"
  },
  {
    "kanji": "送金",
    "hiragana": "そうきん",
    "korean": "송금",
    "level": "N3"
  },
  {
    "kanji": "総合",
    "hiragana": "そうごう",
    "korean": "종합",
    "level": "N3"
  },
  {
    "kanji": "想像",
    "hiragana": "そうぞう",
    "korean": "상상",
    "level": "N3"
  },
  {
    "kanji": "相当",
    "hiragana": "そうとう",
    "korean": "상당함. 상당히. 굉장히",
    "level": "N3"
  },
  {
    "kanji": "相当な",
    "hiragana": "そうとうな",
    "korean": "상당한. 굉장한",
    "level": "N3"
  },
  {
    "kanji": "送料",
    "hiragana": "そうりょう",
    "korean": "송료. 배송료",
    "level": "N3"
  },
  {
    "kanji": "ソース",
    "hiragana": "ソース",
    "korean": "소스",
    "level": "N3"
  },
  {
    "kanji": "続々",
    "hiragana": "ぞくぞく",
    "korean": "속속. 잇따라",
    "level": "N3"
  },
  {
    "kanji": "速達",
    "hiragana": "そくたつ",
    "korean": "속달. 빠른우편",
    "level": "N3"
  },
  {
    "kanji": "測定",
    "hiragana": "そくてい",
    "korean": "측정",
    "level": "N3"
  },
  {
    "kanji": "速度",
    "hiragana": "そくど",
    "korean": "속도",
    "level": "N3"
  },
  {
    "kanji": "底",
    "hiragana": "そこ",
    "korean": "바닥. 밑",
    "level": "N3"
  },
  {
    "kanji": "注ぐ",
    "hiragana": "そそぐ",
    "korean": "흘러 들어가다. 쏟다. 붓다",
    "level": "N3"
  },
  {
    "kanji": "そそっかしい",
    "hiragana": "そそっかしい",
    "korean": "경솔하다. 덜렁덜렁하다",
    "level": "N3"
  },
  {
    "kanji": "そっくりな",
    "hiragana": "そっくりな",
    "korean": "꼭 닮은",
    "level": "N3"
  },
  {
    "kanji": "そっと",
    "hiragana": "そっと",
    "korean": "살짝. 가만히",
    "level": "N3"
  },
  {
    "kanji": "袖",
    "hiragana": "そで",
    "korean": "소매",
    "level": "N3"
  },
  {
    "kanji": "ソファー",
    "hiragana": "ソファー",
    "korean": "소파",
    "level": "N3"
  },
  {
    "kanji": "それぞれ",
    "hiragana": "それぞれ",
    "korean": "각기. 각각. 각자",
    "level": "N3"
  },
  {
    "kanji": "そろう",
    "hiragana": "そろう",
    "korean": "갖추어지다",
    "level": "N3"
  },
  {
    "kanji": "そろえる",
    "hiragana": "そろえる",
    "korean": "가지런히 하다. 갖추다",
    "level": "N3"
  },
  {
    "kanji": "体育",
    "hiragana": "たいいく",
    "korean": "체육",
    "level": "N3"
  },
  {
    "kanji": "体温",
    "hiragana": "たいおん",
    "korean": "체온",
    "level": "N3"
  },
  {
    "kanji": "大会",
    "hiragana": "たいかい",
    "korean": "대회",
    "level": "N3"
  },
  {
    "kanji": "退学",
    "hiragana": "たいがく",
    "korean": "퇴학",
    "level": "N3"
  },
  {
    "kanji": "代金",
    "hiragana": "だいきん",
    "korean": "요금. 비용",
    "level": "N3"
  },
  {
    "kanji": "対策",
    "hiragana": "たいさく",
    "korean": "대책",
    "level": "N3"
  },
  {
    "kanji": "大した",
    "hiragana": "たいした",
    "korean": "대단한. 엄청난. 굉장한",
    "level": "N3"
  },
  {
    "kanji": "大して",
    "hiragana": "たいして",
    "korean": "그다지. 별로",
    "level": "N3"
  },
  {
    "kanji": "体重",
    "hiragana": "たいじゅう",
    "korean": "체중. 몸무게",
    "level": "N3"
  },
  {
    "kanji": "退職",
    "hiragana": "たいしょく",
    "korean": "퇴직",
    "level": "N3"
  },
  {
    "kanji": "態度",
    "hiragana": "たいど",
    "korean": "태도",
    "level": "N3"
  },
  {
    "kanji": "大統領",
    "hiragana": "だいとうりょう",
    "korean": "대통령",
    "level": "N3"
  },
  {
    "kanji": "代表",
    "hiragana": "だいひょう",
    "korean": "대표",
    "level": "N3"
  },
  {
    "kanji": "逮捕",
    "hiragana": "たいほ",
    "korean": "체포",
    "level": "N3"
  },
  {
    "kanji": "題名",
    "hiragana": "だいめい",
    "korean": "제목",
    "level": "N3"
  },
  {
    "kanji": "ダイヤモンド",
    "hiragana": "ダイヤモンド",
    "korean": "다이아몬드",
    "level": "N3"
  },
  {
    "kanji": "ダイヤル",
    "hiragana": "ダイヤル",
    "korean": "다이얼",
    "level": "N3"
  },
  {
    "kanji": "代理",
    "hiragana": "だいり",
    "korean": "대리",
    "level": "N3"
  },
  {
    "kanji": "体力",
    "hiragana": "たいりょく",
    "korean": "체력",
    "level": "N3"
  },
  {
    "kanji": "タオル",
    "hiragana": "タオル",
    "korean": "수건",
    "level": "N3"
  },
  {
    "kanji": "だが",
    "hiragana": "だが",
    "korean": "그러나",
    "level": "N3"
  },
  {
    "kanji": "高まる",
    "hiragana": "たかまる",
    "korean": "높아지다",
    "level": "N3"
  },
  {
    "kanji": "高める",
    "hiragana": "たかめる",
    "korean": "높이다",
    "level": "N3"
  },
  {
    "kanji": "宝",
    "hiragana": "たから",
    "korean": "보물. 보배",
    "level": "N3"
  },
  {
    "kanji": "抱く",
    "hiragana": "だく",
    "korean": "안다",
    "level": "N3"
  },
  {
    "kanji": "だけど",
    "hiragana": "だけど",
    "korean": "하지만. 그렇지만",
    "level": "N3"
  },
  {
    "kanji": "確かめる",
    "hiragana": "たしかめる",
    "korean": "확인하다",
    "level": "N3"
  },
  {
    "kanji": "多少",
    "hiragana": "たしょう",
    "korean": "다소. 약간",
    "level": "N3"
  },
  {
    "kanji": "助かる",
    "hiragana": "たすかる",
    "korean": "살아나다. 구조되다. 도움이 되다",
    "level": "N3"
  },
  {
    "kanji": "助ける",
    "hiragana": "たすける",
    "korean": "구조하다. 살리다. 돕다",
    "level": "N3"
  },
  {
    "kanji": "ただ",
    "hiragana": "ただ",
    "korean": "무료. 공짜",
    "level": "N3"
  },
  {
    "kanji": "戦い",
    "hiragana": "たたかい",
    "korean": "싸움. 전투",
    "level": "N3"
  },
  {
    "kanji": "叩く",
    "hiragana": "たたく",
    "korean": "치다. 두드리다",
    "level": "N3"
  },
  {
    "kanji": "畳む",
    "hiragana": "たたむ",
    "korean": "접다. 개다. 개키다",
    "level": "N3"
  },
  {
    "kanji": "立ち上がる",
    "hiragana": "たちあがる",
    "korean": "일어서다. 일어나다",
    "level": "N3"
  },
  {
    "kanji": "立ち止まる",
    "hiragana": "たちどまる",
    "korean": "멈추어 서다",
    "level": "N3"
  },
  {
    "kanji": "たっぷり",
    "hiragana": "たっぷり",
    "korean": "듬뿍. 넉넉히",
    "level": "N3"
  },
  {
    "kanji": "種",
    "hiragana": "たね",
    "korean": "종자. 씨",
    "level": "N3"
  },
  {
    "kanji": "楽しむ",
    "hiragana": "たのしむ",
    "korean": "즐기다",
    "level": "N3"
  },
  {
    "kanji": "頼もしい",
    "hiragana": "たのもしい",
    "korean": "믿음직하다. 미덥다",
    "level": "N3"
  },
  {
    "kanji": "旅",
    "hiragana": "たび",
    "korean": "여행",
    "level": "N3"
  },
  {
    "kanji": "だます",
    "hiragana": "だます",
    "korean": "속이다",
    "level": "N3"
  },
  {
    "kanji": "たまたま",
    "hiragana": "たまたま",
    "korean": "우연히. 때마침",
    "level": "N3"
  },
  {
    "kanji": "たまる",
    "hiragana": "たまる",
    "korean": "모아지다. 고이다. 어떤 곳에 머물다",
    "level": "N3"
  },
  {
    "kanji": "ダム",
    "hiragana": "ダム",
    "korean": "댐",
    "level": "N3"
  },
  {
    "kanji": "ためる",
    "hiragana": "ためる",
    "korean": "모으다. 저축하다",
    "level": "N3"
  },
  {
    "kanji": "短期",
    "hiragana": "たんき",
    "korean": "단기",
    "level": "N3"
  },
  {
    "kanji": "単語",
    "hiragana": "たんご",
    "korean": "단어",
    "level": "N3"
  },
  {
    "kanji": "男子",
    "hiragana": "だんし",
    "korean": "남자 (학교 또는 스포츠에서)",
    "level": "N3"
  },
  {
    "kanji": "短所",
    "hiragana": "たんしょ",
    "korean": "단점 ＝けってん[欠点]",
    "level": "N3"
  },
  {
    "kanji": "誕生",
    "hiragana": "たんじょう",
    "korean": "탄생",
    "level": "N3"
  },
  {
    "kanji": "団体",
    "hiragana": "だんたい",
    "korean": "단체",
    "level": "N3"
  },
  {
    "kanji": "担当",
    "hiragana": "たんとう",
    "korean": "담당",
    "level": "N3"
  },
  {
    "kanji": "単に",
    "hiragana": "たんに",
    "korean": "단지. 다만. 그저",
    "level": "N3"
  },
  {
    "kanji": "暖房",
    "hiragana": "だんぼう",
    "korean": "난방",
    "level": "N3"
  },
  {
    "kanji": "地下",
    "hiragana": "ちか",
    "korean": "지하",
    "level": "N3"
  },
  {
    "kanji": "違い",
    "hiragana": "ちがい",
    "korean": "차이. 상이함",
    "level": "N3"
  },
  {
    "kanji": "地下水",
    "hiragana": "ちかすい",
    "korean": "지하수",
    "level": "N3"
  },
  {
    "kanji": "近づく",
    "hiragana": "ちかづく",
    "korean": "가까워지다. 접근하다",
    "level": "N3"
  },
  {
    "kanji": "近づける",
    "hiragana": "ちかづける",
    "korean": "가까이 하다. 가까이 대다",
    "level": "N3"
  },
  {
    "kanji": "地球",
    "hiragana": "ちきゅう",
    "korean": "지구",
    "level": "N3"
  },
  {
    "kanji": "遅刻",
    "hiragana": "ちこく",
    "korean": "지각",
    "level": "N3"
  },
  {
    "kanji": "知人",
    "hiragana": "ちじん",
    "korean": "지인",
    "level": "N3"
  },
  {
    "kanji": "チップ",
    "hiragana": "チップ",
    "korean": "칩",
    "level": "N3"
  },
  {
    "kanji": "地方",
    "hiragana": "ちほう",
    "korean": "지방",
    "level": "N3"
  },
  {
    "kanji": "地名",
    "hiragana": "ちめい",
    "korean": "지명",
    "level": "N3"
  },
  {
    "kanji": "チャンス",
    "hiragana": "チャンス",
    "korean": "찬스",
    "level": "N3"
  },
  {
    "kanji": "ちゃんと",
    "hiragana": "ちゃんと",
    "korean": "정확하고 틀림이 없는 모양. 제대로",
    "level": "N3"
  },
  {
    "kanji": "中央",
    "hiragana": "ちゅうおう",
    "korean": "중앙",
    "level": "N3"
  },
  {
    "kanji": "中間",
    "hiragana": "ちゅうかん",
    "korean": "중간",
    "level": "N3"
  },
  {
    "kanji": "中級",
    "hiragana": "ちゅうきゅう",
    "korean": "중급",
    "level": "N3"
  },
  {
    "kanji": "中古",
    "hiragana": "ちゅうこ",
    "korean": "중고",
    "level": "N3"
  },
  {
    "kanji": "注射",
    "hiragana": "ちゅうしゃ",
    "korean": "주사",
    "level": "N3"
  },
  {
    "kanji": "中旬",
    "hiragana": "ちゅうじゅん",
    "korean": "중순",
    "level": "N3"
  },
  {
    "kanji": "昼食",
    "hiragana": "ちゅうしょく",
    "korean": "점심",
    "level": "N3"
  },
  {
    "kanji": "中心",
    "hiragana": "ちゅうしん",
    "korean": "중심",
    "level": "N3"
  },
  {
    "kanji": "中年",
    "hiragana": "ちゅうねん",
    "korean": "중년",
    "level": "N3"
  },
  {
    "kanji": "注目",
    "hiragana": "ちゅうもく",
    "korean": "주목",
    "level": "N3"
  },
  {
    "kanji": "注文",
    "hiragana": "ちゅうもん",
    "korean": "주문",
    "level": "N3"
  },
  {
    "kanji": "調査",
    "hiragana": "ちょうさ",
    "korean": "조사",
    "level": "N3"
  },
  {
    "kanji": "調子",
    "hiragana": "ちょうし",
    "korean": "상태",
    "level": "N3"
  },
  {
    "kanji": "長所",
    "hiragana": "ちょうしょ",
    "korean": "장점 ⇔たんしょ[短所]",
    "level": "N3"
  },
  {
    "kanji": "長女",
    "hiragana": "ちょうじょ",
    "korean": "장녀",
    "level": "N3"
  },
  {
    "kanji": "調整",
    "hiragana": "ちょうせい",
    "korean": "조정. 조절",
    "level": "N3"
  },
  {
    "kanji": "長男",
    "hiragana": "ちょうなん",
    "korean": "장남",
    "level": "N3"
  },
  {
    "kanji": "調味料",
    "hiragana": "ちょうみりょう",
    "korean": "조미료",
    "level": "N3"
  },
  {
    "kanji": "貯金",
    "hiragana": "ちょきん",
    "korean": "저금. 저축",
    "level": "N3"
  },
  {
    "kanji": "直後",
    "hiragana": "ちょくご",
    "korean": "직후",
    "level": "N3"
  },
  {
    "kanji": "直接",
    "hiragana": "ちょくせつ",
    "korean": "직접",
    "level": "N3"
  },
  {
    "kanji": "直線",
    "hiragana": "ちょくせん",
    "korean": "직선",
    "level": "N3"
  },
  {
    "kanji": "直前",
    "hiragana": "ちょくぜん",
    "korean": "직전",
    "level": "N3"
  },
  {
    "kanji": "直通",
    "hiragana": "ちょくつう",
    "korean": "직통",
    "level": "N3"
  },
  {
    "kanji": "散らかす",
    "hiragana": "ちらかす",
    "korean": "(쓰레기 먼지 등을) 흩뜨리다. 어지르다",
    "level": "N3"
  },
  {
    "kanji": "散らかる",
    "hiragana": "ちらかる",
    "korean": "(쓰레기 먼지 등이) 흩어지다. 어지러지다",
    "level": "N3"
  },
  {
    "kanji": "散る",
    "hiragana": "ちる",
    "korean": "(1G) 꽃잎이 지다",
    "level": "N3"
  },
  {
    "kanji": "対",
    "hiragana": "つい",
    "korean": "쌍. 짝",
    "level": "N3"
  },
  {
    "kanji": "ついに",
    "hiragana": "ついに",
    "korean": "드디어. 마침내. 끝끝내",
    "level": "N3"
  },
  {
    "kanji": "通過",
    "hiragana": "つうか",
    "korean": "통과",
    "level": "N3"
  },
  {
    "kanji": "通勤",
    "hiragana": "つうきん",
    "korean": "통근",
    "level": "N3"
  },
  {
    "kanji": "通行",
    "hiragana": "つうこう",
    "korean": "통행",
    "level": "N3"
  },
  {
    "kanji": "通じる",
    "hiragana": "つうじる",
    "korean": "통하다. 연결되다",
    "level": "N3"
  },
  {
    "kanji": "通信",
    "hiragana": "つうしん",
    "korean": "통신",
    "level": "N3"
  },
  {
    "kanji": "通帳",
    "hiragana": "つうちょう",
    "korean": "통장",
    "level": "N3"
  },
  {
    "kanji": "通訳",
    "hiragana": "つうやく",
    "korean": "통역",
    "level": "N3"
  },
  {
    "kanji": "捕まる",
    "hiragana": "つかまる",
    "korean": "잡히다",
    "level": "N3"
  },
  {
    "kanji": "つかむ",
    "hiragana": "つかむ",
    "korean": "잡다. 쥐다. 붙잡다. 손에 넣다",
    "level": "N3"
  },
  {
    "kanji": "付き合う",
    "hiragana": "つきあう",
    "korean": "교제하다. 사귀다",
    "level": "N3"
  },
  {
    "kanji": "次々",
    "hiragana": "つぎつぎ",
    "korean": "차례차례. 계속. 잇따라",
    "level": "N3"
  },
  {
    "kanji": "月日",
    "hiragana": "つきひ",
    "korean": "세월",
    "level": "N3"
  },
  {
    "kanji": "漬ける",
    "hiragana": "つける",
    "korean": "담그다. 절이다",
    "level": "N3"
  },
  {
    "kanji": "伝わる",
    "hiragana": "つたわる",
    "korean": "전해지다",
    "level": "N3"
  },
  {
    "kanji": "土",
    "hiragana": "つち",
    "korean": "흙",
    "level": "N3"
  },
  {
    "kanji": "包み",
    "hiragana": "つつみ",
    "korean": "싸는 일. 포장한 물건",
    "level": "N3"
  },
  {
    "kanji": "常に",
    "hiragana": "つねに",
    "korean": "늘. 항상. 언제나",
    "level": "N3"
  },
  {
    "kanji": "潰す",
    "hiragana": "つぶす",
    "korean": "찌부러뜨리다. 으깨다. 부수다",
    "level": "N3"
  },
  {
    "kanji": "潰れる",
    "hiragana": "つぶれる",
    "korean": "찌부러지다. 찌그러지다. 무너지다",
    "level": "N3"
  },
  {
    "kanji": "積む",
    "hiragana": "つむ",
    "korean": "쌓다. 싣다",
    "level": "N3"
  },
  {
    "kanji": "強まる",
    "hiragana": "つよまる",
    "korean": "강해지다. 세지다",
    "level": "N3"
  },
  {
    "kanji": "強める",
    "hiragana": "つよめる",
    "korean": "강하게 하다. 세게 하다",
    "level": "N3"
  },
  {
    "kanji": "つらい",
    "hiragana": "つらい",
    "korean": "(심적으로) 고통스럽다. 괴롭다",
    "level": "N3"
  },
  {
    "kanji": "出会い",
    "hiragana": "であい",
    "korean": "만남",
    "level": "N3"
  },
  {
    "kanji": "出会う",
    "hiragana": "であう",
    "korean": "우연히 만나다. 마주치다",
    "level": "N3"
  },
  {
    "kanji": "提案",
    "hiragana": "ていあん",
    "korean": "제안",
    "level": "N3"
  },
  {
    "kanji": "定員",
    "hiragana": "ていいん",
    "korean": "정원",
    "level": "N3"
  },
  {
    "kanji": "低下",
    "hiragana": "ていか",
    "korean": "저하",
    "level": "N3"
  },
  {
    "kanji": "定期",
    "hiragana": "ていき",
    "korean": "정기",
    "level": "N3"
  },
  {
    "kanji": "定期券",
    "hiragana": "ていきけん",
    "korean": "정기 승차권",
    "level": "N3"
  },
  {
    "kanji": "停車",
    "hiragana": "ていしゃ",
    "korean": "정차",
    "level": "N3"
  },
  {
    "kanji": "提出",
    "hiragana": "ていしゅつ",
    "korean": "제출",
    "level": "N3"
  },
  {
    "kanji": "停電",
    "hiragana": "ていでん",
    "korean": "정전",
    "level": "N3"
  },
  {
    "kanji": "出入り",
    "hiragana": "でいり",
    "korean": "출입",
    "level": "N3"
  },
  {
    "kanji": "データ",
    "hiragana": "データ",
    "korean": "데이터",
    "level": "N3"
  },
  {
    "kanji": "出来上がる",
    "hiragana": "できあがる",
    "korean": "완성되다. 이루어지다",
    "level": "N3"
  },
  {
    "kanji": "出来事",
    "hiragana": "できごと",
    "korean": "사건. 일",
    "level": "N3"
  },
  {
    "kanji": "適当な",
    "hiragana": "てきとうな",
    "korean": "적당한",
    "level": "N3"
  },
  {
    "kanji": "できれば",
    "hiragana": "できれば",
    "korean": "가능하면. 될 수 있으면",
    "level": "N3"
  },
  {
    "kanji": "手首",
    "hiragana": "てくび",
    "korean": "손목",
    "level": "N3"
  },
  {
    "kanji": "でございます",
    "hiragana": "でございます",
    "korean": "‘です’의 공손한 말. -입니다",
    "level": "N3"
  },
  {
    "kanji": "デザート",
    "hiragana": "デザート",
    "korean": "디저트",
    "level": "N3"
  },
  {
    "kanji": "手伝い",
    "hiragana": "てつだい",
    "korean": "도와주는 일",
    "level": "N3"
  },
  {
    "kanji": "鉄道",
    "hiragana": "てつどう",
    "korean": "철도",
    "level": "N3"
  },
  {
    "kanji": "出迎える",
    "hiragana": "でむかえる",
    "korean": "마중 나가다",
    "level": "N3"
  },
  {
    "kanji": "電球",
    "hiragana": "でんきゅう",
    "korean": "전구",
    "level": "N3"
  },
  {
    "kanji": "天国",
    "hiragana": "てんごく",
    "korean": "천국",
    "level": "N3"
  },
  {
    "kanji": "伝言",
    "hiragana": "でんごん",
    "korean": "전언",
    "level": "N3"
  },
  {
    "kanji": "展示",
    "hiragana": "てんじ",
    "korean": "전시",
    "level": "N3"
  },
  {
    "kanji": "伝染",
    "hiragana": "でんせん",
    "korean": "전염",
    "level": "N3"
  },
  {
    "kanji": "電柱",
    "hiragana": "でんちゅう",
    "korean": "전봇대",
    "level": "N3"
  },
  {
    "kanji": "問い合わせ",
    "hiragana": "といあわせ",
    "korean": "조회. 문의",
    "level": "N3"
  },
  {
    "kanji": "答案",
    "hiragana": "とうあん",
    "korean": "답안",
    "level": "N3"
  },
  {
    "kanji": "統計",
    "hiragana": "とうけい",
    "korean": "통계",
    "level": "N3"
  },
  {
    "kanji": "登場",
    "hiragana": "とうじょう",
    "korean": "등장",
    "level": "N3"
  },
  {
    "kanji": "灯台",
    "hiragana": "とうだい",
    "korean": "등대",
    "level": "N3"
  },
  {
    "kanji": "到着",
    "hiragana": "とうちゃく",
    "korean": "도착",
    "level": "N3"
  },
  {
    "kanji": "東洋",
    "hiragana": "とうよう",
    "korean": "동양",
    "level": "N3"
  },
  {
    "kanji": "道路",
    "hiragana": "どうろ",
    "korean": "도로",
    "level": "N3"
  },
  {
    "kanji": "通り過ぎる",
    "hiragana": "とおりすぎる",
    "korean": "지나가다. 통과하다",
    "level": "N3"
  },
  {
    "kanji": "溶かす",
    "hiragana": "とかす",
    "korean": "녹이다",
    "level": "N3"
  },
  {
    "kanji": "どきどき",
    "hiragana": "どきどき",
    "korean": "두근두근",
    "level": "N3"
  },
  {
    "kanji": "毒",
    "hiragana": "どく",
    "korean": "독",
    "level": "N3"
  },
  {
    "kanji": "得意な",
    "hiragana": "とくいな",
    "korean": "잘하는. 득의양양한 ⇔ にがてな[苦手な]",
    "level": "N3"
  },
  {
    "kanji": "読書",
    "hiragana": "どくしょ",
    "korean": "독서",
    "level": "N3"
  },
  {
    "kanji": "特色",
    "hiragana": "とくしょく",
    "korean": "특색",
    "level": "N3"
  },
  {
    "kanji": "独身",
    "hiragana": "どくしん",
    "korean": "독신. 총각",
    "level": "N3"
  },
  {
    "kanji": "特売",
    "hiragana": "とくばい",
    "korean": "특매. 특별히 싸게 판매함",
    "level": "N3"
  },
  {
    "kanji": "独立",
    "hiragana": "どくりつ",
    "korean": "독립",
    "level": "N3"
  },
  {
    "kanji": "登山",
    "hiragana": "とざん",
    "korean": "등산",
    "level": "N3"
  },
  {
    "kanji": "年寄り",
    "hiragana": "としより",
    "korean": "늙은이. 노인",
    "level": "N3"
  },
  {
    "kanji": "閉じる",
    "hiragana": "とじる",
    "korean": "닫다 ⇔ひらく[開く]",
    "level": "N3"
  },
  {
    "kanji": "土地",
    "hiragana": "とち",
    "korean": "토지. 땅",
    "level": "N3"
  },
  {
    "kanji": "突然",
    "hiragana": "とつぜん",
    "korean": "돌연. 갑자기",
    "level": "N3"
  },
  {
    "kanji": "トップ",
    "hiragana": "トップ",
    "korean": "톱",
    "level": "N3"
  },
  {
    "kanji": "飛ばす",
    "hiragana": "とばす",
    "korean": "날리다. 날게 하다",
    "level": "N3"
  },
  {
    "kanji": "飛び込む",
    "hiragana": "とびこむ",
    "korean": "뛰어들다",
    "level": "N3"
  },
  {
    "kanji": "飛び出す",
    "hiragana": "とびだす",
    "korean": "뛰어나가다. 튀어나오다",
    "level": "N3"
  },
  {
    "kanji": "徒歩",
    "hiragana": "とほ",
    "korean": "도보. 걸어서 감",
    "level": "N3"
  },
  {
    "kanji": "友",
    "hiragana": "とも",
    "korean": "벗",
    "level": "N3"
  },
  {
    "kanji": "虎",
    "hiragana": "とら",
    "korean": "호랑이",
    "level": "N3"
  },
  {
    "kanji": "ドライブ",
    "hiragana": "ドライブ",
    "korean": "드라이브",
    "level": "N3"
  },
  {
    "kanji": "取り消す",
    "hiragana": "とりけす",
    "korean": "취소하다",
    "level": "N3"
  },
  {
    "kanji": "取り出す",
    "hiragana": "とりだす",
    "korean": "꺼내다. 집어내다. 골라 내다",
    "level": "N3"
  },
  {
    "kanji": "取引",
    "hiragana": "とりひき",
    "korean": "거래",
    "level": "N3"
  },
  {
    "kanji": "努力",
    "hiragana": "どりょく",
    "korean": "노력",
    "level": "N3"
  },
  {
    "kanji": "トレーニング",
    "hiragana": "トレーニング",
    "korean": "트레이닝",
    "level": "N3"
  },
  {
    "kanji": "取れる",
    "hiragana": "とれる",
    "korean": "(붙어 있는 것이) 떨어지다. 빠지다",
    "level": "N3"
  },
  {
    "kanji": "泥",
    "hiragana": "どろ",
    "korean": "진흙",
    "level": "N3"
  },
  {
    "kanji": "とんでもない",
    "hiragana": "とんでもない",
    "korean": "터무니없다. 당치도 않다",
    "level": "N3"
  },
  {
    "kanji": "トンネル",
    "hiragana": "トンネル",
    "korean": "터널",
    "level": "N3"
  },
  {
    "kanji": "内科",
    "hiragana": "ないか",
    "korean": "내과",
    "level": "N3"
  },
  {
    "kanji": "内線",
    "hiragana": "ないせん",
    "korean": "내선. 구내 (전화)",
    "level": "N3"
  },
  {
    "kanji": "内容",
    "hiragana": "ないよう",
    "korean": "내용",
    "level": "N3"
  },
  {
    "kanji": "仲",
    "hiragana": "なか",
    "korean": "사이",
    "level": "N3"
  },
  {
    "kanji": "仲直り",
    "hiragana": "なかなおり",
    "korean": "화해",
    "level": "N3"
  },
  {
    "kanji": "長々と",
    "hiragana": "ながながと",
    "korean": "기다랗게. 장황하게",
    "level": "N3"
  },
  {
    "kanji": "仲良し",
    "hiragana": "なかよし",
    "korean": "사이가 좋음 또는 그런 친구",
    "level": "N3"
  },
  {
    "kanji": "亡くす",
    "hiragana": "なくす",
    "korean": "잃다. 여의다. 사별하다",
    "level": "N3"
  },
  {
    "kanji": "なだらかな",
    "hiragana": "なだらかな",
    "korean": "완만한. 가파르지 않은",
    "level": "N3"
  },
  {
    "kanji": "斜め",
    "hiragana": "ななめ",
    "korean": "기울어짐. 사선",
    "level": "N3"
  },
  {
    "kanji": "生",
    "hiragana": "なま",
    "korean": "가공하지 않음. 생…. 날…",
    "level": "N3"
  },
  {
    "kanji": "怠ける",
    "hiragana": "なまける",
    "korean": "게으름 피우다",
    "level": "N3"
  },
  {
    "kanji": "波",
    "hiragana": "なみ",
    "korean": "파도. 물결",
    "level": "N3"
  },
  {
    "kanji": "涙",
    "hiragana": "なみだ",
    "korean": "눈물",
    "level": "N3"
  },
  {
    "kanji": "悩む",
    "hiragana": "なやむ",
    "korean": "고민하다",
    "level": "N3"
  },
  {
    "kanji": "鳴らす",
    "hiragana": "ならす",
    "korean": "소리를 내다. 울리다",
    "level": "N3"
  },
  {
    "kanji": "南北",
    "hiragana": "なんぼく",
    "korean": "남북",
    "level": "N3"
  },
  {
    "kanji": "苦手な",
    "hiragana": "にがてな",
    "korean": "못하는. 서투른. 자신이 없는 ⇔ とくいな[得意な]",
    "level": "N3"
  },
  {
    "kanji": "握る",
    "hiragana": "にぎる",
    "korean": "(1G) 쥐다. 잡다. 장악하다",
    "level": "N3"
  },
  {
    "kanji": "憎い",
    "hiragana": "にくい",
    "korean": "밉다. 얄밉다",
    "level": "N3"
  },
  {
    "kanji": "日時",
    "hiragana": "にちじ",
    "korean": "일시. 시일",
    "level": "N3"
  },
  {
    "kanji": "日常",
    "hiragana": "にちじょう",
    "korean": "일상",
    "level": "N3"
  },
  {
    "kanji": "にっこり",
    "hiragana": "にっこり",
    "korean": "생긋. 방긋",
    "level": "N3"
  },
  {
    "kanji": "日中",
    "hiragana": "にっちゅう",
    "korean": "낮동안",
    "level": "N3"
  },
  {
    "kanji": "日程",
    "hiragana": "にってい",
    "korean": "일정",
    "level": "N3"
  },
  {
    "kanji": "入場",
    "hiragana": "にゅうじょう",
    "korean": "입장",
    "level": "N3"
  },
  {
    "kanji": "入浴",
    "hiragana": "にゅうよく",
    "korean": "입욕. 목욕함",
    "level": "N3"
  },
  {
    "kanji": "煮る",
    "hiragana": "にる",
    "korean": "삶다. 끓이다",
    "level": "N3"
  },
  {
    "kanji": "人気",
    "hiragana": "にんき",
    "korean": "인기",
    "level": "N3"
  },
  {
    "kanji": "人間",
    "hiragana": "にんげん",
    "korean": "인간",
    "level": "N3"
  },
  {
    "kanji": "抜く",
    "hiragana": "ぬく",
    "korean": "뽑다. 빼내다. 뽑아내다",
    "level": "N3"
  },
  {
    "kanji": "抜ける",
    "hiragana": "ぬける",
    "korean": "빠지다. 뽑아지다",
    "level": "N3"
  },
  {
    "kanji": "濡らす",
    "hiragana": "ぬらす",
    "korean": "적시다",
    "level": "N3"
  },
  {
    "kanji": "値上げ",
    "hiragana": "ねあげ",
    "korean": "값을 올림. 가격 인상",
    "level": "N3"
  },
  {
    "kanji": "願い",
    "hiragana": "ねがい",
    "korean": "원함. 소원. 바라는 바",
    "level": "N3"
  },
  {
    "kanji": "ねずみ",
    "hiragana": "ねずみ",
    "korean": "쥐",
    "level": "N3"
  },
  {
    "kanji": "ネックレス",
    "hiragana": "ネックレス",
    "korean": "목걸이",
    "level": "N3"
  },
  {
    "kanji": "熱心な",
    "hiragana": "ねっしんな",
    "korean": "열심인",
    "level": "N3"
  },
  {
    "kanji": "熱中",
    "hiragana": "ねっちゅう",
    "korean": "열중",
    "level": "N3"
  },
  {
    "kanji": "年間",
    "hiragana": "ねんかん",
    "korean": "연간",
    "level": "N3"
  },
  {
    "kanji": "年月",
    "hiragana": "ねんげつ",
    "korean": "세월",
    "level": "N3"
  },
  {
    "kanji": "年中",
    "hiragana": "ねんじゅう",
    "korean": "1년 내내",
    "level": "N3"
  },
  {
    "kanji": "農村",
    "hiragana": "のうそん",
    "korean": "농촌",
    "level": "N3"
  },
  {
    "kanji": "農民",
    "hiragana": "のうみん",
    "korean": "농민",
    "level": "N3"
  },
  {
    "kanji": "能力",
    "hiragana": "のうりょく",
    "korean": "능력",
    "level": "N3"
  },
  {
    "kanji": "載せる",
    "hiragana": "のせる",
    "korean": "위에 놓다. 얹다. 싣다. 게재하다",
    "level": "N3"
  },
  {
    "kanji": "乗せる",
    "hiragana": "のせる",
    "korean": "운반하는 도구 위에 두다. 태우다",
    "level": "N3"
  },
  {
    "kanji": "除く",
    "hiragana": "のぞく",
    "korean": "제거하다. 빼다. 제외하다",
    "level": "N3"
  },
  {
    "kanji": "ノック",
    "hiragana": "ノック",
    "korean": "노크",
    "level": "N3"
  },
  {
    "kanji": "延ばす",
    "hiragana": "のばす",
    "korean": "연장시키다. 연기하다",
    "level": "N3"
  },
  {
    "kanji": "伸ばす",
    "hiragana": "のばす",
    "korean": "펴다. 팽팽하게 하다",
    "level": "N3"
  },
  {
    "kanji": "延びる",
    "hiragana": "のびる",
    "korean": "연장되다. 연기되다",
    "level": "N3"
  },
  {
    "kanji": "伸びる",
    "hiragana": "のびる",
    "korean": "펴지다. 자라다. 발전하다",
    "level": "N3"
  },
  {
    "kanji": "上り",
    "hiragana": "のぼり",
    "korean": "올라감 (특히 지방에서 수도권으로)",
    "level": "N3"
  },
  {
    "kanji": "上る",
    "hiragana": "のぼる",
    "korean": "올라가다 ⇔おりる[下りる]. くだる[下る]",
    "level": "N3"
  },
  {
    "kanji": "載る",
    "hiragana": "のる",
    "korean": "얹혀지다. 실리다. 게재되다",
    "level": "N3"
  },
  {
    "kanji": "のろのろ",
    "hiragana": "のろのろ",
    "korean": "느릿느릿. 꾸물꾸물",
    "level": "N3"
  },
  {
    "kanji": "のんびり",
    "hiragana": "のんびり",
    "korean": "유유히. 한가로이. 태평스럽게",
    "level": "N3"
  },
  {
    "kanji": "パーセント",
    "hiragana": "パーセント",
    "korean": "퍼센트",
    "level": "N3"
  },
  {
    "kanji": "灰色",
    "hiragana": "はいいろ",
    "korean": "회색. 잿빛",
    "level": "N3"
  },
  {
    "kanji": "梅雨",
    "hiragana": "ばいう",
    "korean": "장마 ＝つゆ",
    "level": "N3"
  },
  {
    "kanji": "ハイキング",
    "hiragana": "ハイキング",
    "korean": "하이킹",
    "level": "N3"
  },
  {
    "kanji": "配達",
    "hiragana": "はいたつ",
    "korean": "배달",
    "level": "N3"
  },
  {
    "kanji": "売店",
    "hiragana": "ばいてん",
    "korean": "매점",
    "level": "N3"
  },
  {
    "kanji": "売買",
    "hiragana": "ばいばい",
    "korean": "매매",
    "level": "N3"
  },
  {
    "kanji": "量る/測る",
    "hiragana": "はかる",
    "korean": "무게 길이 깊이 넓이 등을 재다",
    "level": "N3"
  },
  {
    "kanji": "はきはき",
    "hiragana": "はきはき",
    "korean": "시원시원. 또깡또깡 (+말하다)",
    "level": "N3"
  },
  {
    "kanji": "掃く",
    "hiragana": "はく",
    "korean": "쓸다. 털다",
    "level": "N3"
  },
  {
    "kanji": "拍手",
    "hiragana": "はくしゅ",
    "korean": "박수",
    "level": "N3"
  },
  {
    "kanji": "博物館",
    "hiragana": "はくぶつかん",
    "korean": "박물관",
    "level": "N3"
  },
  {
    "kanji": "激しい",
    "hiragana": "はげしい",
    "korean": "격심하다. 세차다",
    "level": "N3"
  },
  {
    "kanji": "箸",
    "hiragana": "はし",
    "korean": "젓가락",
    "level": "N3"
  },
  {
    "kanji": "パス",
    "hiragana": "パス",
    "korean": "패스. 통과",
    "level": "N3"
  },
  {
    "kanji": "外す",
    "hiragana": "はずす",
    "korean": "떼어 내다. 빼다. 벗기다",
    "level": "N3"
  },
  {
    "kanji": "パスポート",
    "hiragana": "パスポート",
    "korean": "여권",
    "level": "N3"
  },
  {
    "kanji": "弾む",
    "hiragana": "はずむ",
    "korean": "튀다. 탄력이 있다",
    "level": "N3"
  },
  {
    "kanji": "畑",
    "hiragana": "はたけ",
    "korean": "밭",
    "level": "N3"
  },
  {
    "kanji": "働き",
    "hiragana": "はたらき",
    "korean": "작용",
    "level": "N3"
  },
  {
    "kanji": "発見",
    "hiragana": "はっけん",
    "korean": "발견",
    "level": "N3"
  },
  {
    "kanji": "発車",
    "hiragana": "はっしゃ",
    "korean": "발차. 출발",
    "level": "N3"
  },
  {
    "kanji": "発想",
    "hiragana": "はっそう",
    "korean": "발상",
    "level": "N3"
  },
  {
    "kanji": "発達",
    "hiragana": "はったつ",
    "korean": "발달",
    "level": "N3"
  },
  {
    "kanji": "ばったり",
    "hiragana": "ばったり",
    "korean": "푹. 딱 (+쓰러지다. +마주치다 등)",
    "level": "N3"
  },
  {
    "kanji": "発展",
    "hiragana": "はってん",
    "korean": "발전",
    "level": "N3"
  },
  {
    "kanji": "発電",
    "hiragana": "はつでん",
    "korean": "발전 (전기를 일으킴)",
    "level": "N3"
  },
  {
    "kanji": "発売",
    "hiragana": "はつばい",
    "korean": "발매. 판매",
    "level": "N3"
  },
  {
    "kanji": "発表",
    "hiragana": "はっぴょう",
    "korean": "발표",
    "level": "N3"
  },
  {
    "kanji": "発明",
    "hiragana": "はつめい",
    "korean": "발명",
    "level": "N3"
  },
  {
    "kanji": "話し合い",
    "hiragana": "はなしあい",
    "korean": "의논. 교섭. 상담",
    "level": "N3"
  },
  {
    "kanji": "話し合う",
    "hiragana": "はなしあう",
    "korean": "서로 이야기하다",
    "level": "N3"
  },
  {
    "kanji": "話し中",
    "hiragana": "はなしちゅう",
    "korean": "이야기하고 있는 중. 통화중",
    "level": "N3"
  },
  {
    "kanji": "花火",
    "hiragana": "はなび",
    "korean": "불꽃. 불꽃놀이",
    "level": "N3"
  },
  {
    "kanji": "幅",
    "hiragana": "はば",
    "korean": "폭",
    "level": "N3"
  },
  {
    "kanji": "歯磨(き)",
    "hiragana": "はみがき",
    "korean": "이를 닦음. 양치질",
    "level": "N3"
  },
  {
    "kanji": "場面",
    "hiragana": "ばめん",
    "korean": "장면",
    "level": "N3"
  },
  {
    "kanji": "早口",
    "hiragana": "はやくち",
    "korean": "말이 빠름",
    "level": "N3"
  },
  {
    "kanji": "腹",
    "hiragana": "はら",
    "korean": "배. 복부 (남자말) ＝おなか",
    "level": "N3"
  },
  {
    "kanji": "払い戻す",
    "hiragana": "はらいもどす",
    "korean": "환불하다",
    "level": "N3"
  },
  {
    "kanji": "針",
    "hiragana": "はり",
    "korean": "바늘. 침",
    "level": "N3"
  },
  {
    "kanji": "範囲",
    "hiragana": "はんい",
    "korean": "범위",
    "level": "N3"
  },
  {
    "kanji": "反する",
    "hiragana": "はんする",
    "korean": "위반되다. 어긋나다",
    "level": "N3"
  },
  {
    "kanji": "反省",
    "hiragana": "はんせい",
    "korean": "반성",
    "level": "N3"
  },
  {
    "kanji": "ハンドバッグ",
    "hiragana": "ハンドバッグ",
    "korean": "핸드백",
    "level": "N3"
  },
  {
    "kanji": "犯人",
    "hiragana": "はんにん",
    "korean": "범인",
    "level": "N3"
  },
  {
    "kanji": "販売",
    "hiragana": "はんばい",
    "korean": "판매",
    "level": "N3"
  },
  {
    "kanji": "日当たり",
    "hiragana": "ひあたり",
    "korean": "햇볕이 듦",
    "level": "N3"
  },
  {
    "kanji": "被害",
    "hiragana": "ひがい",
    "korean": "피해",
    "level": "N3"
  },
  {
    "kanji": "日帰り",
    "hiragana": "ひがえり",
    "korean": "당일치기",
    "level": "N3"
  },
  {
    "kanji": "ぴかぴか",
    "hiragana": "ぴかぴか",
    "korean": "반짝반짝. 번쩍번쩍",
    "level": "N3"
  },
  {
    "kanji": "引き受ける",
    "hiragana": "ひきうける",
    "korean": "떠맡다. 인수하다",
    "level": "N3"
  },
  {
    "kanji": "引き出す",
    "hiragana": "ひきだす",
    "korean": "꺼내다. 끄집어내다. 인출하다",
    "level": "N3"
  },
  {
    "kanji": "飛行",
    "hiragana": "ひこう",
    "korean": "비행",
    "level": "N3"
  },
  {
    "kanji": "美術",
    "hiragana": "びじゅつ",
    "korean": "미술",
    "level": "N3"
  },
  {
    "kanji": "美人",
    "hiragana": "びじん",
    "korean": "미인",
    "level": "N3"
  },
  {
    "kanji": "ビタミン",
    "hiragana": "ビタミン",
    "korean": "비타민",
    "level": "N3"
  },
  {
    "kanji": "筆記",
    "hiragana": "ひっき",
    "korean": "필기",
    "level": "N3"
  },
  {
    "kanji": "日付",
    "hiragana": "ひづけ",
    "korean": "날짜",
    "level": "N3"
  },
  {
    "kanji": "引っ越し",
    "hiragana": "ひっこし",
    "korean": "이사",
    "level": "N3"
  },
  {
    "kanji": "ぴったり",
    "hiragana": "ぴったり",
    "korean": "꼭. 딱 (+맞다)",
    "level": "N3"
  },
  {
    "kanji": "ビデオ",
    "hiragana": "ビデオ",
    "korean": "비디오",
    "level": "N3"
  },
  {
    "kanji": "人々",
    "hiragana": "ひとびと",
    "korean": "사람들",
    "level": "N3"
  },
  {
    "kanji": "紐",
    "hiragana": "ひも",
    "korean": "끈",
    "level": "N3"
  },
  {
    "kanji": "冷やす",
    "hiragana": "ひやす",
    "korean": "차게 하다. 식히다",
    "level": "N3"
  },
  {
    "kanji": "費用",
    "hiragana": "ひよう",
    "korean": "비용",
    "level": "N3"
  },
  {
    "kanji": "美容",
    "hiragana": "びよう",
    "korean": "미용",
    "level": "N3"
  },
  {
    "kanji": "表",
    "hiragana": "ひょう",
    "korean": "표 (table)",
    "level": "N3"
  },
  {
    "kanji": "表現",
    "hiragana": "ひょうげん",
    "korean": "표현",
    "level": "N3"
  },
  {
    "kanji": "表紙",
    "hiragana": "ひょうし",
    "korean": "표지",
    "level": "N3"
  },
  {
    "kanji": "表情",
    "hiragana": "ひょうじょう",
    "korean": "표정",
    "level": "N3"
  },
  {
    "kanji": "表面",
    "hiragana": "ひょうめん",
    "korean": "표면. 겉",
    "level": "N3"
  },
  {
    "kanji": "開く",
    "hiragana": "ひらく",
    "korean": "열다 ⇔とじる[閉じる]",
    "level": "N3"
  },
  {
    "kanji": "ビル",
    "hiragana": "ビル",
    "korean": "빌딩",
    "level": "N3"
  },
  {
    "kanji": "昼寝",
    "hiragana": "ひるね",
    "korean": "낮잠",
    "level": "N3"
  },
  {
    "kanji": "広がる",
    "hiragana": "ひろがる",
    "korean": "넓어지다. 퍼지다",
    "level": "N3"
  },
  {
    "kanji": "広げる",
    "hiragana": "ひろげる",
    "korean": "펴다. 펼치다. 넓히다",
    "level": "N3"
  },
  {
    "kanji": "ファイル",
    "hiragana": "ファイル",
    "korean": "파일",
    "level": "N3"
  },
  {
    "kanji": "ファスナー",
    "hiragana": "ファスナー",
    "korean": "파스너. 지퍼",
    "level": "N3"
  },
  {
    "kanji": "風景",
    "hiragana": "ふうけい",
    "korean": "풍경. 경치",
    "level": "N3"
  },
  {
    "kanji": "夫婦",
    "hiragana": "ふうふ",
    "korean": "부부",
    "level": "N3"
  },
  {
    "kanji": "部下",
    "hiragana": "ぶか",
    "korean": "부하",
    "level": "N3"
  },
  {
    "kanji": "深まる",
    "hiragana": "ふかまる",
    "korean": "깊어지다",
    "level": "N3"
  },
  {
    "kanji": "深める",
    "hiragana": "ふかめる",
    "korean": "깊게 하다",
    "level": "N3"
  },
  {
    "kanji": "拭く",
    "hiragana": "ふく",
    "korean": "닦다 (청소 등)",
    "level": "N3"
  },
  {
    "kanji": "不足",
    "hiragana": "ふそく",
    "korean": "부족",
    "level": "N3"
  },
  {
    "kanji": "蓋",
    "hiragana": "ふた",
    "korean": "뚜껑. 덮개. 딱지",
    "level": "N3"
  },
  {
    "kanji": "舞台",
    "hiragana": "ぶたい",
    "korean": "무대",
    "level": "N3"
  },
  {
    "kanji": "普段",
    "hiragana": "ふだん",
    "korean": "평소에. 평상시에",
    "level": "N3"
  },
  {
    "kanji": "縁",
    "hiragana": "ふち",
    "korean": "가장자리. 테두리",
    "level": "N3"
  },
  {
    "kanji": "物価",
    "hiragana": "ぶっか",
    "korean": "물가",
    "level": "N3"
  },
  {
    "kanji": "ぶつける",
    "hiragana": "ぶつける",
    "korean": "부딪치다. 던져 맞히다. 박아버리다",
    "level": "N3"
  },
  {
    "kanji": "ぶつぶつ",
    "hiragana": "ぶつぶつ",
    "korean": "중얼중얼",
    "level": "N3"
  },
  {
    "kanji": "物理",
    "hiragana": "ぶつり",
    "korean": "물리",
    "level": "N3"
  },
  {
    "kanji": "筆",
    "hiragana": "ふで",
    "korean": "붓",
    "level": "N3"
  },
  {
    "kanji": "部品",
    "hiragana": "ぶひん",
    "korean": "부품",
    "level": "N3"
  },
  {
    "kanji": "部分",
    "hiragana": "ぶぶん",
    "korean": "부분",
    "level": "N3"
  },
  {
    "kanji": "不満",
    "hiragana": "ふまん",
    "korean": "불만",
    "level": "N3"
  },
  {
    "kanji": "踏み切り",
    "hiragana": "ふみきり",
    "korean": "건널목",
    "level": "N3"
  },
  {
    "kanji": "増やす",
    "hiragana": "ふやす",
    "korean": "늘리다. 증가시키다",
    "level": "N3"
  },
  {
    "kanji": "ブラウス",
    "hiragana": "ブラウス",
    "korean": "블라우스",
    "level": "N3"
  },
  {
    "kanji": "ブラシ",
    "hiragana": "ブラシ",
    "korean": "브러시. 솔",
    "level": "N3"
  },
  {
    "kanji": "プラス",
    "hiragana": "プラス",
    "korean": "플러스",
    "level": "N3"
  },
  {
    "kanji": "ぶらぶら",
    "hiragana": "ぶらぶら",
    "korean": "흔들흔들. 어슬렁어슬렁. 빈둥빈둥 (+놀기만 하다)",
    "level": "N3"
  },
  {
    "kanji": "プラン",
    "hiragana": "プラン",
    "korean": "플랜. 계획",
    "level": "N3"
  },
  {
    "kanji": "振る",
    "hiragana": "ふる",
    "korean": "흔들다. 흔들어 휘두르다",
    "level": "N3"
  },
  {
    "kanji": "震える",
    "hiragana": "ふるえる",
    "korean": "떨리다. 진동하다",
    "level": "N3"
  },
  {
    "kanji": "故郷",
    "hiragana": "ふるさと",
    "korean": "고향",
    "level": "N3"
  },
  {
    "kanji": "ブレーキ",
    "hiragana": "ブレーキ",
    "korean": "브레이크. 제동",
    "level": "N3"
  },
  {
    "kanji": "雰囲気",
    "hiragana": "ふんいき",
    "korean": "분위기",
    "level": "N3"
  },
  {
    "kanji": "文献",
    "hiragana": "ぶんけん",
    "korean": "문헌",
    "level": "N3"
  },
  {
    "kanji": "文房具",
    "hiragana": "ぶんぼうぐ",
    "korean": "문방구",
    "level": "N3"
  },
  {
    "kanji": "平気な",
    "hiragana": "へいきな",
    "korean": "아무렇지도 않은. 태연한",
    "level": "N3"
  },
  {
    "kanji": "平均",
    "hiragana": "へいきん",
    "korean": "평균",
    "level": "N3"
  },
  {
    "kanji": "平日",
    "hiragana": "へいじつ",
    "korean": "평일",
    "level": "N3"
  },
  {
    "kanji": "平凡な",
    "hiragana": "へいぼんな",
    "korean": "평범한",
    "level": "N3"
  },
  {
    "kanji": "平和な",
    "hiragana": "へいわな",
    "korean": "평화로운",
    "level": "N3"
  },
  {
    "kanji": "別々",
    "hiragana": "べつべつ",
    "korean": "따로따로",
    "level": "N3"
  },
  {
    "kanji": "減らす",
    "hiragana": "へらす",
    "korean": "줄이다. 감소시키다",
    "level": "N3"
  },
  {
    "kanji": "ベルト",
    "hiragana": "ベルト",
    "korean": "벨트. 혁대. 띠",
    "level": "N3"
  },
  {
    "kanji": "変化",
    "hiragana": "へんか",
    "korean": "변화",
    "level": "N3"
  },
  {
    "kanji": "変更",
    "hiragana": "へんこう",
    "korean": "변경",
    "level": "N3"
  },
  {
    "kanji": "編集",
    "hiragana": "へんしゅう",
    "korean": "편집. 편찬",
    "level": "N3"
  },
  {
    "kanji": "報告",
    "hiragana": "ほうこく",
    "korean": "보고",
    "level": "N3"
  },
  {
    "kanji": "宝石",
    "hiragana": "ほうせき",
    "korean": "보석",
    "level": "N3"
  },
  {
    "kanji": "法則",
    "hiragana": "ほうそく",
    "korean": "법칙",
    "level": "N3"
  },
  {
    "kanji": "包丁",
    "hiragana": "ほうちょう",
    "korean": "식칼",
    "level": "N3"
  },
  {
    "kanji": "方法",
    "hiragana": "ほうほう",
    "korean": "방법",
    "level": "N3"
  },
  {
    "kanji": "方面",
    "hiragana": "ほうめん",
    "korean": "방면. 분야",
    "level": "N3"
  },
  {
    "kanji": "ボーナス",
    "hiragana": "ボーナス",
    "korean": "보너스",
    "level": "N3"
  },
  {
    "kanji": "ほこり",
    "hiragana": "ほこり",
    "korean": "먼지",
    "level": "N3"
  },
  {
    "kanji": "干す",
    "hiragana": "ほす",
    "korean": "말리다",
    "level": "N3"
  },
  {
    "kanji": "ポスター",
    "hiragana": "ポスター",
    "korean": "포스터",
    "level": "N3"
  },
  {
    "kanji": "保存",
    "hiragana": "ほぞん",
    "korean": "보존. 저장",
    "level": "N3"
  },
  {
    "kanji": "ほっと",
    "hiragana": "ほっと",
    "korean": "한숨 쉬는 모양. 후유",
    "level": "N3"
  },
  {
    "kanji": "歩道",
    "hiragana": "ほどう",
    "korean": "보도. 인도",
    "level": "N3"
  },
  {
    "kanji": "ほほえむ",
    "hiragana": "ほほえむ",
    "korean": "미소짓다",
    "level": "N3"
  },
  {
    "kanji": "本人",
    "hiragana": "ほんにん",
    "korean": "본인",
    "level": "N3"
  },
  {
    "kanji": "本部",
    "hiragana": "ほんぶ",
    "korean": "본부",
    "level": "N3"
  },
  {
    "kanji": "本物",
    "hiragana": "ほんもの",
    "korean": "진짜",
    "level": "N3"
  },
  {
    "kanji": "翻訳",
    "hiragana": "ほんやく",
    "korean": "번역",
    "level": "N3"
  },
  {
    "kanji": "迷子",
    "hiragana": "まいご",
    "korean": "미아. 길 잃은 아이",
    "level": "N3"
  },
  {
    "kanji": "毎度",
    "hiragana": "まいど",
    "korean": "매번. 번번이. 항상",
    "level": "N3"
  },
  {
    "kanji": "マイナス",
    "hiragana": "マイナス",
    "korean": "마이너스",
    "level": "N3"
  },
  {
    "kanji": "任せる",
    "hiragana": "まかせる",
    "korean": "맡기다. 위임하다",
    "level": "N3"
  },
  {
    "kanji": "巻く",
    "hiragana": "まく",
    "korean": "감다. 말다",
    "level": "N3"
  },
  {
    "kanji": "負け",
    "hiragana": "まけ",
    "korean": "짐. 패배",
    "level": "N3"
  },
  {
    "kanji": "曲げる",
    "hiragana": "まげる",
    "korean": "구부리다. 굽히다",
    "level": "N3"
  },
  {
    "kanji": "まごまご",
    "hiragana": "まごまご",
    "korean": "우물쭈물",
    "level": "N3"
  },
  {
    "kanji": "まさか",
    "hiragana": "まさか",
    "korean": "설마",
    "level": "N3"
  },
  {
    "kanji": "混ざる/交ざる",
    "hiragana": "まざる",
    "korean": "섞이다",
    "level": "N3"
  },
  {
    "kanji": "貧しい",
    "hiragana": "まずしい",
    "korean": "가난하다",
    "level": "N3"
  },
  {
    "kanji": "混ぜる/交ぜる",
    "hiragana": "まぜる",
    "korean": "넣어 섞다. 혼합하다",
    "level": "N3"
  },
  {
    "kanji": "街",
    "hiragana": "まち",
    "korean": "상가 따위가 밀집된 곳. 번화한 거리",
    "level": "N3"
  },
  {
    "kanji": "待ち合わせ",
    "hiragana": "まちあわせ",
    "korean": "약속하여 만나기로 함. 약속",
    "level": "N3"
  },
  {
    "kanji": "間違い",
    "hiragana": "まちがい",
    "korean": "틀림. 잘못",
    "level": "N3"
  },
  {
    "kanji": "街角/町角",
    "hiragana": "まちかど",
    "korean": "길모퉁이. 길목. 가두",
    "level": "N3"
  },
  {
    "kanji": "真っ赤な",
    "hiragana": "まっかな",
    "korean": "새빨간",
    "level": "N3"
  },
  {
    "kanji": "真っ暗な",
    "hiragana": "まっくらな",
    "korean": "캄캄한",
    "level": "N3"
  },
  {
    "kanji": "真っ黒な",
    "hiragana": "まっくろな",
    "korean": "새까만. 시커먼",
    "level": "N3"
  },
  {
    "kanji": "真っ青な",
    "hiragana": "まっさおな",
    "korean": "새파란",
    "level": "N3"
  },
  {
    "kanji": "真っ白な",
    "hiragana": "まっしろな",
    "korean": "새하얀",
    "level": "N3"
  },
  {
    "kanji": "祭(り)",
    "hiragana": "まつり",
    "korean": "축제 ＝おまつり",
    "level": "N3"
  },
  {
    "kanji": "まとまる",
    "hiragana": "まとまる",
    "korean": "뿔뿔이 된 것이 하나로 정리되다",
    "level": "N3"
  },
  {
    "kanji": "まとめる",
    "hiragana": "まとめる",
    "korean": "뿔뿔이 되어 있는 것을 하나로 정리하다",
    "level": "N3"
  },
  {
    "kanji": "学ぶ",
    "hiragana": "まなぶ",
    "korean": "배우다. 공부하다. 익히다",
    "level": "N3"
  },
  {
    "kanji": "真似",
    "hiragana": "まね",
    "korean": "흉내",
    "level": "N3"
  },
  {
    "kanji": "招く",
    "hiragana": "まねく",
    "korean": "손짓하여 부르다. 불러오다. 초대하다",
    "level": "N3"
  },
  {
    "kanji": "まぶしい",
    "hiragana": "まぶしい",
    "korean": "눈부시다",
    "level": "N3"
  },
  {
    "kanji": "マフラー",
    "hiragana": "マフラー",
    "korean": "머플러. 목도리",
    "level": "N3"
  },
  {
    "kanji": "まま",
    "hiragana": "まま",
    "korean": "…대로. 그대로. …채",
    "level": "N3"
  },
  {
    "kanji": "豆",
    "hiragana": "まめ",
    "korean": "콩. 특히 대두",
    "level": "N3"
  },
  {
    "kanji": "迷う",
    "hiragana": "まよう",
    "korean": "헤매다. 망설이다. 길을 잃다",
    "level": "N3"
  },
  {
    "kanji": "マラソン",
    "hiragana": "マラソン",
    "korean": "마라톤",
    "level": "N3"
  },
  {
    "kanji": "丸/円",
    "hiragana": "まる",
    "korean": "동그라미",
    "level": "N3"
  },
  {
    "kanji": "回す",
    "hiragana": "まわす",
    "korean": "돌리다. 회전시키다",
    "level": "N3"
  },
  {
    "kanji": "周り",
    "hiragana": "まわり",
    "korean": "사물의 둘레. 주위. 주변",
    "level": "N3"
  },
  {
    "kanji": "満員",
    "hiragana": "まんいん",
    "korean": "만원",
    "level": "N3"
  },
  {
    "kanji": "マンション",
    "hiragana": "マンション",
    "korean": "맨션",
    "level": "N3"
  },
  {
    "kanji": "満足な",
    "hiragana": "まんぞくな",
    "korean": "만족스러운",
    "level": "N3"
  },
  {
    "kanji": "満点",
    "hiragana": "まんてん",
    "korean": "만점",
    "level": "N3"
  },
  {
    "kanji": "見上げる",
    "hiragana": "みあげる",
    "korean": "우러러 보다. 올려다 보다",
    "level": "N3"
  },
  {
    "kanji": "見送る",
    "hiragana": "みおくる",
    "korean": "배웅하다. 보류하다",
    "level": "N3"
  },
  {
    "kanji": "見下ろす",
    "hiragana": "みおろす",
    "korean": "내려다보다",
    "level": "N3"
  },
  {
    "kanji": "見掛ける",
    "hiragana": "みかける",
    "korean": "눈에 띄다. 가끔 보다",
    "level": "N3"
  },
  {
    "kanji": "味方",
    "hiragana": "みかた",
    "korean": "자기 편. 아군. 편듦",
    "level": "N3"
  },
  {
    "kanji": "ミス",
    "hiragana": "ミス",
    "korean": "미스",
    "level": "N3"
  },
  {
    "kanji": "湖",
    "hiragana": "みずうみ",
    "korean": "호수",
    "level": "N3"
  },
  {
    "kanji": "水着",
    "hiragana": "みずぎ",
    "korean": "수영복",
    "level": "N3"
  },
  {
    "kanji": "見出し",
    "hiragana": "みだし",
    "korean": "표제. 표제어. 색인",
    "level": "N3"
  },
  {
    "kanji": "見直す",
    "hiragana": "みなおす",
    "korean": "다시 보다. 재검토하다. 재평가하다",
    "level": "N3"
  },
  {
    "kanji": "醜い",
    "hiragana": "みにくい",
    "korean": "추하다. 보기 흉하다",
    "level": "N3"
  },
  {
    "kanji": "見舞う",
    "hiragana": "みまう",
    "korean": "문안하다. 위문하다",
    "level": "N3"
  },
  {
    "kanji": "未来",
    "hiragana": "みらい",
    "korean": "미래",
    "level": "N3"
  },
  {
    "kanji": "診る",
    "hiragana": "みる",
    "korean": "진찰하다",
    "level": "N3"
  },
  {
    "kanji": "ミルク",
    "hiragana": "ミルク",
    "korean": "밀크",
    "level": "N3"
  },
  {
    "kanji": "民間",
    "hiragana": "みんかん",
    "korean": "민간",
    "level": "N3"
  },
  {
    "kanji": "向く",
    "hiragana": "むく",
    "korean": "향하다. (얼굴을) 돌리다",
    "level": "N3"
  },
  {
    "kanji": "無視",
    "hiragana": "むし",
    "korean": "무시",
    "level": "N3"
  },
  {
    "kanji": "無地",
    "hiragana": "むじ",
    "korean": "무지. 무늬가 없음",
    "level": "N3"
  },
  {
    "kanji": "蒸(し)暑い",
    "hiragana": "むしあつい",
    "korean": "무덥다",
    "level": "N3"
  },
  {
    "kanji": "虫歯",
    "hiragana": "むしば",
    "korean": "충치",
    "level": "N3"
  },
  {
    "kanji": "蒸す",
    "hiragana": "むす",
    "korean": "찌다",
    "level": "N3"
  },
  {
    "kanji": "結ぶ",
    "hiragana": "むすぶ",
    "korean": "잇다. 매다. 묶다. 맺다",
    "level": "N3"
  },
  {
    "kanji": "無線",
    "hiragana": "むせん",
    "korean": "무선",
    "level": "N3"
  },
  {
    "kanji": "無駄遣い",
    "hiragana": "むだづかい",
    "korean": "낭비. 돈 따위를 보람 없이 씀",
    "level": "N3"
  },
  {
    "kanji": "夢中",
    "hiragana": "むちゅう",
    "korean": "열중함. 몰두함. 푹 빠짐",
    "level": "N3"
  },
  {
    "kanji": "胸",
    "hiragana": "むね",
    "korean": "가슴",
    "level": "N3"
  },
  {
    "kanji": "無料",
    "hiragana": "むりょう",
    "korean": "무료 ＝ただ",
    "level": "N3"
  },
  {
    "kanji": "明確な",
    "hiragana": "めいかくな",
    "korean": "명확한",
    "level": "N3"
  },
  {
    "kanji": "名作",
    "hiragana": "めいさく",
    "korean": "명작",
    "level": "N3"
  },
  {
    "kanji": "名刺",
    "hiragana": "めいし",
    "korean": "명함",
    "level": "N3"
  },
  {
    "kanji": "名人",
    "hiragana": "めいじん",
    "korean": "명인. 그 분야에서 솜씨가 뛰어난 사람",
    "level": "N3"
  },
  {
    "kanji": "明白な",
    "hiragana": "めいはくな",
    "korean": "명백한. 분명한",
    "level": "N3"
  },
  {
    "kanji": "迷惑な",
    "hiragana": "めいわくな",
    "korean": "폐가 되는. 민폐의",
    "level": "N3"
  },
  {
    "kanji": "目上",
    "hiragana": "めうえ",
    "korean": "윗사람",
    "level": "N3"
  },
  {
    "kanji": "飯",
    "hiragana": "めし",
    "korean": "밥 (남자말)",
    "level": "N3"
  },
  {
    "kanji": "目下",
    "hiragana": "めした",
    "korean": "아랫사람. 손아래",
    "level": "N3"
  },
  {
    "kanji": "目立つ",
    "hiragana": "めだつ",
    "korean": "눈에 띄다. 표가 나다. 두드러지다",
    "level": "N3"
  },
  {
    "kanji": "メニュー",
    "hiragana": "メニュー",
    "korean": "메뉴",
    "level": "N3"
  },
  {
    "kanji": "めまい",
    "hiragana": "めまい",
    "korean": "현기증. 어지러움. 어찔함",
    "level": "N3"
  },
  {
    "kanji": "面会",
    "hiragana": "めんかい",
    "korean": "면회",
    "level": "N3"
  },
  {
    "kanji": "免許",
    "hiragana": "めんきょ",
    "korean": "면허(증)",
    "level": "N3"
  },
  {
    "kanji": "免税",
    "hiragana": "めんぜい",
    "korean": "면세",
    "level": "N3"
  },
  {
    "kanji": "面接",
    "hiragana": "めんせつ",
    "korean": "면접",
    "level": "N3"
  },
  {
    "kanji": "面倒",
    "hiragana": "めんどう",
    "korean": "돌봄. 보살핌",
    "level": "N3"
  },
  {
    "kanji": "面倒くさい",
    "hiragana": "めんどうくさい",
    "korean": "귀찮다. 성가시다",
    "level": "N3"
  },
  {
    "kanji": "面倒な",
    "hiragana": "めんどうな",
    "korean": "번잡하고 성가신. 귀찮은 ＝めんどうくさい",
    "level": "N3"
  },
  {
    "kanji": "メンバー",
    "hiragana": "メンバー",
    "korean": "멤버",
    "level": "N3"
  },
  {
    "kanji": "申し込む",
    "hiragana": "もうしこむ",
    "korean": "신청하다",
    "level": "N3"
  },
  {
    "kanji": "申し訳ありません",
    "hiragana": "もうしわけありません",
    "korean": "대단히 죄송합니다",
    "level": "N3"
  },
  {
    "kanji": "毛布",
    "hiragana": "もうふ",
    "korean": "모포. 담요",
    "level": "N3"
  },
  {
    "kanji": "燃える",
    "hiragana": "もえる",
    "korean": "불타다",
    "level": "N3"
  },
  {
    "kanji": "目的",
    "hiragana": "もくてき",
    "korean": "목적",
    "level": "N3"
  },
  {
    "kanji": "目標",
    "hiragana": "もくひょう",
    "korean": "목표",
    "level": "N3"
  },
  {
    "kanji": "文字",
    "hiragana": "もじ",
    "korean": "글자. 문자",
    "level": "N3"
  },
  {
    "kanji": "もったいない",
    "hiragana": "もったいない",
    "korean": "아깝다",
    "level": "N3"
  },
  {
    "kanji": "最も",
    "hiragana": "もっとも",
    "korean": "가장",
    "level": "N3"
  },
  {
    "kanji": "物置",
    "hiragana": "ものおき",
    "korean": "헛간. 곳간. 광",
    "level": "N3"
  },
  {
    "kanji": "物語",
    "hiragana": "ものがたり",
    "korean": "(문학)이야기. 수필",
    "level": "N3"
  },
  {
    "kanji": "燃やす",
    "hiragana": "もやす",
    "korean": "불태우다",
    "level": "N3"
  },
  {
    "kanji": "模様",
    "hiragana": "もよう",
    "korean": "무늬. 모양",
    "level": "N3"
  },
  {
    "kanji": "盛る",
    "hiragana": "もる",
    "korean": "높이 쌓아 올리다. 많이 담다. 넣다",
    "level": "N3"
  },
  {
    "kanji": "文句",
    "hiragana": "もんく",
    "korean": "문구. 불평. 불만",
    "level": "N3"
  },
  {
    "kanji": "やかましい",
    "hiragana": "やかましい",
    "korean": "시끄럽다. 떠들썩하다. 요란스럽다",
    "level": "N3"
  },
  {
    "kanji": "火傷",
    "hiragana": "やけど",
    "korean": "화상. 뎀",
    "level": "N3"
  },
  {
    "kanji": "家賃",
    "hiragana": "やちん",
    "korean": "집세",
    "level": "N3"
  },
  {
    "kanji": "薬局",
    "hiragana": "やっきょく",
    "korean": "약국",
    "level": "N3"
  },
  {
    "kanji": "破る",
    "hiragana": "やぶる",
    "korean": "찢다. 깨다. 깨뜨리다. 어기다",
    "level": "N3"
  },
  {
    "kanji": "破れる",
    "hiragana": "やぶれる",
    "korean": "찢어지다. 터지다. 깨지다",
    "level": "N3"
  },
  {
    "kanji": "やむを得ない",
    "hiragana": "やむをえない",
    "korean": "부득이하다. 어쩔 수 없다",
    "level": "N3"
  },
  {
    "kanji": "勇気",
    "hiragana": "ゆうき",
    "korean": "용기",
    "level": "N3"
  },
  {
    "kanji": "友情",
    "hiragana": "ゆうじょう",
    "korean": "우정",
    "level": "N3"
  },
  {
    "kanji": "友人",
    "hiragana": "ゆうじん",
    "korean": "친구",
    "level": "N3"
  },
  {
    "kanji": "郵送",
    "hiragana": "ゆうそう",
    "korean": "우송",
    "level": "N3"
  },
  {
    "kanji": "夕日",
    "hiragana": "ゆうひ",
    "korean": "석양",
    "level": "N3"
  },
  {
    "kanji": "郵便",
    "hiragana": "ゆうびん",
    "korean": "우편",
    "level": "N3"
  },
  {
    "kanji": "夕焼け",
    "hiragana": "ゆうやけ",
    "korean": "저녁놀",
    "level": "N3"
  },
  {
    "kanji": "有料",
    "hiragana": "ゆうりょう",
    "korean": "유료",
    "level": "N3"
  },
  {
    "kanji": "床",
    "hiragana": "ゆか",
    "korean": "마루. 방바닥",
    "level": "N3"
  },
  {
    "kanji": "ゆでる",
    "hiragana": "ゆでる",
    "korean": "데치다. 삶다",
    "level": "N3"
  },
  {
    "kanji": "ゆるい",
    "hiragana": "ゆるい",
    "korean": "느슨하다. 헐겁다. 엄하지 않다 ⇔きつい",
    "level": "N3"
  },
  {
    "kanji": "許す",
    "hiragana": "ゆるす",
    "korean": "허락하다. 용서하다",
    "level": "N3"
  },
  {
    "kanji": "夜明け",
    "hiragana": "よあけ",
    "korean": "새벽",
    "level": "N3"
  },
  {
    "kanji": "酔う",
    "hiragana": "よう",
    "korean": "술에 취하다. 멀미하다",
    "level": "N3"
  },
  {
    "kanji": "用",
    "hiragana": "よう",
    "korean": "용무. 용건. …용",
    "level": "N3"
  },
  {
    "kanji": "要求",
    "hiragana": "ようきゅう",
    "korean": "요구",
    "level": "N3"
  },
  {
    "kanji": "用件",
    "hiragana": "ようけん",
    "korean": "용건",
    "level": "N3"
  },
  {
    "kanji": "幼児",
    "hiragana": "ようじ",
    "korean": "유아",
    "level": "N3"
  },
  {
    "kanji": "幼稚園",
    "hiragana": "ようちえん",
    "korean": "유치원",
    "level": "N3"
  },
  {
    "kanji": "用途",
    "hiragana": "ようと",
    "korean": "용도",
    "level": "N3"
  },
  {
    "kanji": "ようやく",
    "hiragana": "ようやく",
    "korean": "겨우. 간신히",
    "level": "N3"
  },
  {
    "kanji": "ヨーロッパ",
    "hiragana": "ヨーロッパ",
    "korean": "유럽",
    "level": "N3"
  },
  {
    "kanji": "欲張りな",
    "hiragana": "よくばりな",
    "korean": "욕심이 많은",
    "level": "N3"
  },
  {
    "kanji": "横切る",
    "hiragana": "よこぎる",
    "korean": "(1G) 가로지르다. 횡단하다. 스치다",
    "level": "N3"
  },
  {
    "kanji": "よこす",
    "hiragana": "よこす",
    "korean": "넘겨주다. 보내다",
    "level": "N3"
  },
  {
    "kanji": "汚す",
    "hiragana": "よごす",
    "korean": "더럽히다",
    "level": "N3"
  },
  {
    "kanji": "予算",
    "hiragana": "よさん",
    "korean": "예산",
    "level": "N3"
  },
  {
    "kanji": "予想",
    "hiragana": "よそう",
    "korean": "예상",
    "level": "N3"
  },
  {
    "kanji": "夜中",
    "hiragana": "よなか",
    "korean": "밤중. 한밤중",
    "level": "N3"
  },
  {
    "kanji": "世の中",
    "hiragana": "よのなか",
    "korean": "세상",
    "level": "N3"
  },
  {
    "kanji": "呼び出す",
    "hiragana": "よびだす",
    "korean": "호출하다. 불러내다",
    "level": "N3"
  },
  {
    "kanji": "予報",
    "hiragana": "よほう",
    "korean": "예보",
    "level": "N3"
  },
  {
    "kanji": "予防",
    "hiragana": "よぼう",
    "korean": "예방",
    "level": "N3"
  },
  {
    "kanji": "喜び",
    "hiragana": "よろこび",
    "korean": "기쁨",
    "level": "N3"
  },
  {
    "kanji": "楽な",
    "hiragana": "らくな",
    "korean": "편한. 편안한. 간편한",
    "level": "N3"
  },
  {
    "kanji": "ランチ",
    "hiragana": "ランチ",
    "korean": "런치",
    "level": "N3"
  },
  {
    "kanji": "ランニング",
    "hiragana": "ランニング",
    "korean": "러닝",
    "level": "N3"
  },
  {
    "kanji": "理科",
    "hiragana": "りか",
    "korean": "이과",
    "level": "N3"
  },
  {
    "kanji": "理解",
    "hiragana": "りかい",
    "korean": "이해",
    "level": "N3"
  },
  {
    "kanji": "利口な",
    "hiragana": "りこうな",
    "korean": "영리한. 똑똑한",
    "level": "N3"
  },
  {
    "kanji": "離婚",
    "hiragana": "りこん",
    "korean": "이혼",
    "level": "N3"
  },
  {
    "kanji": "理想",
    "hiragana": "りそう",
    "korean": "이상",
    "level": "N3"
  },
  {
    "kanji": "リットル",
    "hiragana": "リットル",
    "korean": "리터",
    "level": "N3"
  },
  {
    "kanji": "リボン",
    "hiragana": "リボン",
    "korean": "리본",
    "level": "N3"
  },
  {
    "kanji": "留学",
    "hiragana": "りゅうがく",
    "korean": "유학",
    "level": "N3"
  },
  {
    "kanji": "流行",
    "hiragana": "りゅうこう",
    "korean": "유행",
    "level": "N3"
  },
  {
    "kanji": "量",
    "hiragana": "りょう",
    "korean": "양. 분량. …량",
    "level": "N3"
  },
  {
    "kanji": "両替",
    "hiragana": "りょうがえ",
    "korean": "환전. 돈을 바꿈",
    "level": "N3"
  },
  {
    "kanji": "両側",
    "hiragana": "りょうがわ",
    "korean": "양측. 양쪽",
    "level": "N3"
  },
  {
    "kanji": "料金",
    "hiragana": "りょうきん",
    "korean": "요금",
    "level": "N3"
  },
  {
    "kanji": "留守番",
    "hiragana": "るすばん",
    "korean": "집안사람들이 부재 중 집을 지킴 또는 그 사람",
    "level": "N3"
  },
  {
    "kanji": "例外",
    "hiragana": "れいがい",
    "korean": "예외",
    "level": "N3"
  },
  {
    "kanji": "冷静な",
    "hiragana": "れいせいな",
    "korean": "침착한",
    "level": "N3"
  },
  {
    "kanji": "冷凍",
    "hiragana": "れいとう",
    "korean": "냉동",
    "level": "N3"
  },
  {
    "kanji": "列",
    "hiragana": "れつ",
    "korean": "열. 행렬. 줄",
    "level": "N3"
  },
  {
    "kanji": "連休",
    "hiragana": "れんきゅう",
    "korean": "연휴",
    "level": "N3"
  },
  {
    "kanji": "レンズ",
    "hiragana": "レンズ",
    "korean": "렌즈",
    "level": "N3"
  },
  {
    "kanji": "録音",
    "hiragana": "ろくおん",
    "korean": "녹음",
    "level": "N3"
  },
  {
    "kanji": "ロビー",
    "hiragana": "ロビー",
    "korean": "로비",
    "level": "N3"
  },
  {
    "kanji": "輪",
    "hiragana": "わ",
    "korean": "고리. 바퀴",
    "level": "N3"
  },
  {
    "kanji": "別れ",
    "hiragana": "わかれ",
    "korean": "헤어짐. 이별",
    "level": "N3"
  },
  {
    "kanji": "分かれる",
    "hiragana": "わかれる",
    "korean": "갈라지다. 나뉘다",
    "level": "N3"
  },
  {
    "kanji": "分ける",
    "hiragana": "わける",
    "korean": "나누다. 가르다. 구분하다. 분배하다",
    "level": "N3"
  },
  {
    "kanji": "話題",
    "hiragana": "わだい",
    "korean": "화제",
    "level": "N3"
  },
  {
    "kanji": "笑い",
    "hiragana": "わらい",
    "korean": "웃음",
    "level": "N3"
  },
  {
    "kanji": "割引",
    "hiragana": "わりびき",
    "korean": "할인",
    "level": "N3"
  },
  {
    "kanji": "愛情",
    "hiragana": "あいじょう",
    "korean": "애정",
    "level": "N2"
  },
  {
    "kanji": "合図",
    "hiragana": "あいず",
    "korean": "신호",
    "level": "N2"
  },
  {
    "kanji": "アイデア",
    "hiragana": "アイデア",
    "korean": "아이디어",
    "level": "N2"
  },
  {
    "kanji": "あいにく",
    "hiragana": "あいにく",
    "korean": "공교롭게도. 마침",
    "level": "N2"
  },
  {
    "kanji": "曖昧な",
    "hiragana": "あいまいな",
    "korean": "애매한",
    "level": "N2"
  },
  {
    "kanji": "あおぐ",
    "hiragana": "あおぐ",
    "korean": "부채질하다",
    "level": "N2"
  },
  {
    "kanji": "青白い",
    "hiragana": "あおじろい",
    "korean": "창백하다",
    "level": "N2"
  },
  {
    "kanji": "赤字",
    "hiragana": "あかじ",
    "korean": "적자",
    "level": "N2"
  },
  {
    "kanji": "明かり",
    "hiragana": "あかり",
    "korean": "환한 빛. 밝은 빛",
    "level": "N2"
  },
  {
    "kanji": "明き/空き",
    "hiragana": "あき",
    "korean": "속이 빔. 빈 곳. 빈터. 빈자리. 결원",
    "level": "N2"
  },
  {
    "kanji": "あきれる",
    "hiragana": "あきれる",
    "korean": "어이없다. 기가 막히다",
    "level": "N2"
  },
  {
    "kanji": "悪",
    "hiragana": "あく",
    "korean": "악. 악함 ⇔ぜん[善]",
    "level": "N2"
  },
  {
    "kanji": "アクセント",
    "hiragana": "アクセント",
    "korean": "악센트",
    "level": "N2"
  },
  {
    "kanji": "悪魔",
    "hiragana": "あくま",
    "korean": "악마",
    "level": "N2"
  },
  {
    "kanji": "あくまで",
    "hiragana": "あくまで",
    "korean": "어디까지나",
    "level": "N2"
  },
  {
    "kanji": "明くる",
    "hiragana": "あくる",
    "korean": "다음…. 이듬…. 이튿…",
    "level": "N2"
  },
  {
    "kanji": "明け方",
    "hiragana": "あけがた",
    "korean": "새벽녘. 동틀녘",
    "level": "N2"
  },
  {
    "kanji": "揚げる",
    "hiragana": "あげる",
    "korean": "높이 올리다. 기름에 튀기다",
    "level": "N2"
  },
  {
    "kanji": "焦る",
    "hiragana": "あせる",
    "korean": "(1G) 안달하다. 초조하게 굴다",
    "level": "N2"
  },
  {
    "kanji": "辺り",
    "hiragana": "あたり",
    "korean": "근처. 쯤",
    "level": "N2"
  },
  {
    "kanji": "当たる",
    "hiragana": "あたる",
    "korean": "맞다. 적중하다",
    "level": "N2"
  },
  {
    "kanji": "あちこち",
    "hiragana": "あちこち",
    "korean": "여기저기",
    "level": "N2"
  },
  {
    "kanji": "あちらこちら",
    "hiragana": "あちらこちら",
    "korean": "여기저기",
    "level": "N2"
  },
  {
    "kanji": "あつかましい",
    "hiragana": "あつかましい",
    "korean": "뻔뻔스럽다. 철면피하다",
    "level": "N2"
  },
  {
    "kanji": "圧縮",
    "hiragana": "あっしゅく",
    "korean": "압축",
    "level": "N2"
  },
  {
    "kanji": "あて名",
    "hiragana": "あてな",
    "korean": "수신인명",
    "level": "N2"
  },
  {
    "kanji": "当てはまる",
    "hiragana": "あてはまる",
    "korean": "꼭 들어맞다. 적합하다",
    "level": "N2"
  },
  {
    "kanji": "当てはめる",
    "hiragana": "あてはめる",
    "korean": "꼭 들어맞추다. 적용시키다",
    "level": "N2"
  },
  {
    "kanji": "当てる",
    "hiragana": "あてる",
    "korean": "맞히다. 명중시키다",
    "level": "N2"
  },
  {
    "kanji": "跡",
    "hiragana": "あと",
    "korean": "흔적. 유적",
    "level": "N2"
  },
  {
    "kanji": "穴",
    "hiragana": "あな",
    "korean": "구멍. 구덩이",
    "level": "N2"
  },
  {
    "kanji": "暴れる",
    "hiragana": "あばれる",
    "korean": "난폭하게 굴다. 날뛰다",
    "level": "N2"
  },
  {
    "kanji": "脂",
    "hiragana": "あぶら",
    "korean": "기름기",
    "level": "N2"
  },
  {
    "kanji": "あぶる",
    "hiragana": "あぶる",
    "korean": "(불에) 쬐어 굽다",
    "level": "N2"
  },
  {
    "kanji": "甘やかす",
    "hiragana": "あまやかす",
    "korean": "응석 부리게 하다. 얼러 키우다",
    "level": "N2"
  },
  {
    "kanji": "余る",
    "hiragana": "あまる",
    "korean": "남다 (어떤 기준 이상으로 남다)",
    "level": "N2"
  },
  {
    "kanji": "編(み)物",
    "hiragana": "あみもの",
    "korean": "뜨개질 또는 뜨개질한 것",
    "level": "N2"
  },
  {
    "kanji": "編む",
    "hiragana": "あむ",
    "korean": "엮다. 짜다. 뜨개질하다",
    "level": "N2"
  },
  {
    "kanji": "危うい",
    "hiragana": "あやうい",
    "korean": "위태롭다",
    "level": "N2"
  },
  {
    "kanji": "過ち",
    "hiragana": "あやまち",
    "korean": "실수. 과오",
    "level": "N2"
  },
  {
    "kanji": "誤り",
    "hiragana": "あやまり",
    "korean": "잘못. 틀림",
    "level": "N2"
  },
  {
    "kanji": "荒い/粗い",
    "hiragana": "あらい",
    "korean": "거칠다. 사납다. 난폭하다. 조잡하다",
    "level": "N2"
  },
  {
    "kanji": "嵐",
    "hiragana": "あらし",
    "korean": "폭풍. 폭풍우",
    "level": "N2"
  },
  {
    "kanji": "あらすじ",
    "hiragana": "あらすじ",
    "korean": "대충의 줄거리. 개요",
    "level": "N2"
  },
  {
    "kanji": "争う",
    "hiragana": "あらそう",
    "korean": "다투다. 싸우다. 경쟁하다",
    "level": "N2"
  },
  {
    "kanji": "新たな",
    "hiragana": "あらたな",
    "korean": "새로운. 새로 시작한",
    "level": "N2"
  },
  {
    "kanji": "改めて",
    "hiragana": "あらためて",
    "korean": "딴 기회에. 새롭게",
    "level": "N2"
  },
  {
    "kanji": "改める",
    "hiragana": "あらためる",
    "korean": "고치다. 변경하다",
    "level": "N2"
  },
  {
    "kanji": "あらゆる",
    "hiragana": "あらゆる",
    "korean": "모든. 온갖. 일체의",
    "level": "N2"
  },
  {
    "kanji": "現(わ)す",
    "hiragana": "あらわす",
    "korean": "(모습을) 드러내다. 나타내다",
    "level": "N2"
  },
  {
    "kanji": "著(わ)す",
    "hiragana": "あらわす",
    "korean": "저술하다",
    "level": "N2"
  },
  {
    "kanji": "ある",
    "hiragana": "ある",
    "korean": "어떤. 어느",
    "level": "N2"
  },
  {
    "kanji": "あるいは",
    "hiragana": "あるいは",
    "korean": "혹은. 또는",
    "level": "N2"
  },
  {
    "kanji": "荒れる",
    "hiragana": "あれる",
    "korean": "거칠어지다. 난폭하게 굴다",
    "level": "N2"
  },
  {
    "kanji": "慌ただしい",
    "hiragana": "あわただしい",
    "korean": "어수선하다. 분주하다",
    "level": "N2"
  },
  {
    "kanji": "哀れな",
    "hiragana": "あわれな",
    "korean": "불쌍한. 가련한",
    "level": "N2"
  },
  {
    "kanji": "案",
    "hiragana": "あん",
    "korean": "안. 안건",
    "level": "N2"
  },
  {
    "kanji": "安定",
    "hiragana": "あんてい",
    "korean": "안정",
    "level": "N2"
  },
  {
    "kanji": "あんまり",
    "hiragana": "あんまり",
    "korean": "그다지. 별로 ＝あまり",
    "level": "N2"
  },
  {
    "kanji": "異-",
    "hiragana": "い-",
    "korean": "이- (different)",
    "level": "N2"
  },
  {
    "kanji": "胃",
    "hiragana": "い",
    "korean": "위",
    "level": "N2"
  },
  {
    "kanji": "言いつける",
    "hiragana": "いいつける",
    "korean": "분부하다. 명령하다. 고자질하다. 일러주다",
    "level": "N2"
  },
  {
    "kanji": "委員",
    "hiragana": "いいん",
    "korean": "위원",
    "level": "N2"
  },
  {
    "kanji": "意外な",
    "hiragana": "いがいな",
    "korean": "의외의. 뜻밖의",
    "level": "N2"
  },
  {
    "kanji": "息",
    "hiragana": "いき",
    "korean": "숨. 호흡",
    "level": "N2"
  },
  {
    "kanji": "幾分",
    "hiragana": "いくぶん",
    "korean": "어느 정도",
    "level": "N2"
  },
  {
    "kanji": "いけない",
    "hiragana": "いけない",
    "korean": "좋지 않다. 나쁘다. 바람직하지 않다",
    "level": "N2"
  },
  {
    "kanji": "生け花",
    "hiragana": "いけばな",
    "korean": "꽃꽂이",
    "level": "N2"
  },
  {
    "kanji": "以降",
    "hiragana": "いこう",
    "korean": "이후",
    "level": "N2"
  },
  {
    "kanji": "意志",
    "hiragana": "いし",
    "korean": "의지",
    "level": "N2"
  },
  {
    "kanji": "意思",
    "hiragana": "いし",
    "korean": "의사",
    "level": "N2"
  },
  {
    "kanji": "維持",
    "hiragana": "いじ",
    "korean": "유지",
    "level": "N2"
  },
  {
    "kanji": "意識",
    "hiragana": "いしき",
    "korean": "의식",
    "level": "N2"
  },
  {
    "kanji": "異常な",
    "hiragana": "いじょうな",
    "korean": "이상한. 보통이 아닌",
    "level": "N2"
  },
  {
    "kanji": "衣食住",
    "hiragana": "いしょくじゅう",
    "korean": "의식주",
    "level": "N2"
  },
  {
    "kanji": "泉",
    "hiragana": "いずみ",
    "korean": "샘",
    "level": "N2"
  },
  {
    "kanji": "いずれ",
    "hiragana": "いずれ",
    "korean": "부정칭의 지시 대명사. 어느(것). (부사적으로) 얼마 안 있어. 언젠가",
    "level": "N2"
  },
  {
    "kanji": "偉大な",
    "hiragana": "いだいな",
    "korean": "위대한",
    "level": "N2"
  },
  {
    "kanji": "抱く",
    "hiragana": "いだく",
    "korean": "(어떤 감정을) 안다. 품다",
    "level": "N2"
  },
  {
    "kanji": "いたずらな",
    "hiragana": "いたずらな",
    "korean": "장난을 치는. 못된. 짓궂은",
    "level": "N2"
  },
  {
    "kanji": "至る",
    "hiragana": "いたる",
    "korean": "이르다. 도달하다",
    "level": "N2"
  },
  {
    "kanji": "位置",
    "hiragana": "いち",
    "korean": "위치",
    "level": "N2"
  },
  {
    "kanji": "一応",
    "hiragana": "いちおう",
    "korean": "일단. 어떻든",
    "level": "N2"
  },
  {
    "kanji": "一度に",
    "hiragana": "いちどに",
    "korean": "일시에. 단번에. 한꺼번에",
    "level": "N2"
  },
  {
    "kanji": "一流",
    "hiragana": "いちりゅう",
    "korean": "일류",
    "level": "N2"
  },
  {
    "kanji": "一家",
    "hiragana": "いっか",
    "korean": "일가",
    "level": "N2"
  },
  {
    "kanji": "一種",
    "hiragana": "いっしゅ",
    "korean": "일종",
    "level": "N2"
  },
  {
    "kanji": "一瞬",
    "hiragana": "いっしゅん",
    "korean": "한순간",
    "level": "N2"
  },
  {
    "kanji": "一層",
    "hiragana": "いっそう",
    "korean": "한층 더. 더욱 더",
    "level": "N2"
  },
  {
    "kanji": "一旦",
    "hiragana": "いったん",
    "korean": "일단. 잠시",
    "level": "N2"
  },
  {
    "kanji": "一致",
    "hiragana": "いっち",
    "korean": "일치",
    "level": "N2"
  },
  {
    "kanji": "一定",
    "hiragana": "いってい",
    "korean": "일정함",
    "level": "N2"
  },
  {
    "kanji": "一般的な",
    "hiragana": "いっぱんてきな",
    "korean": "일반적인",
    "level": "N2"
  },
  {
    "kanji": "一方",
    "hiragana": "いっぽう",
    "korean": "한쪽. 한편",
    "level": "N2"
  },
  {
    "kanji": "一方的な",
    "hiragana": "いっぽうてきな",
    "korean": "일방적인",
    "level": "N2"
  },
  {
    "kanji": "いつまでも",
    "hiragana": "いつまでも",
    "korean": "언제까지나. 영원히",
    "level": "N2"
  },
  {
    "kanji": "移転",
    "hiragana": "いてん",
    "korean": "이전. 이사",
    "level": "N2"
  },
  {
    "kanji": "緯度",
    "hiragana": "いど",
    "korean": "위도",
    "level": "N2"
  },
  {
    "kanji": "井戸",
    "hiragana": "いど",
    "korean": "우물",
    "level": "N2"
  },
  {
    "kanji": "移動",
    "hiragana": "いどう",
    "korean": "이동",
    "level": "N2"
  },
  {
    "kanji": "稲",
    "hiragana": "いね",
    "korean": "벼",
    "level": "N2"
  },
  {
    "kanji": "威張る",
    "hiragana": "いばる",
    "korean": "뽐내다. 거만하게 굴다. 으스대다",
    "level": "N2"
  },
  {
    "kanji": "衣服",
    "hiragana": "いふく",
    "korean": "의복. 옷",
    "level": "N2"
  },
  {
    "kanji": "今に",
    "hiragana": "いまに",
    "korean": "곧. 조만간. 머지않아. 언젠가",
    "level": "N2"
  },
  {
    "kanji": "いよいよ",
    "hiragana": "いよいよ",
    "korean": "드디어",
    "level": "N2"
  },
  {
    "kanji": "以来",
    "hiragana": "いらい",
    "korean": "이래. 이후",
    "level": "N2"
  },
  {
    "kanji": "煎る",
    "hiragana": "いる",
    "korean": "(1G) (콩 등을 기름 없이) 볶다",
    "level": "N2"
  },
  {
    "kanji": "入れ物",
    "hiragana": "いれもの",
    "korean": "용기. 그릇",
    "level": "N2"
  },
  {
    "kanji": "祝(い)",
    "hiragana": "いわい",
    "korean": "축하. 축하 행사. 축하 선물",
    "level": "N2"
  },
  {
    "kanji": "言わば",
    "hiragana": "いわば",
    "korean": "말하자면. 비유해서 말한다면",
    "level": "N2"
  },
  {
    "kanji": "いわゆる",
    "hiragana": "いわゆる",
    "korean": "소위. 이른바",
    "level": "N2"
  },
  {
    "kanji": "インキ",
    "hiragana": "インキ",
    "korean": "잉크 ＝インク",
    "level": "N2"
  },
  {
    "kanji": "印刷",
    "hiragana": "いんさつ",
    "korean": "인쇄",
    "level": "N2"
  },
  {
    "kanji": "引退",
    "hiragana": "いんたい",
    "korean": "은퇴",
    "level": "N2"
  },
  {
    "kanji": "引用",
    "hiragana": "いんよう",
    "korean": "인용",
    "level": "N2"
  },
  {
    "kanji": "引力",
    "hiragana": "いんりょく",
    "korean": "인력",
    "level": "N2"
  },
  {
    "kanji": "ウイスキー",
    "hiragana": "ウイスキー",
    "korean": "위스키",
    "level": "N2"
  },
  {
    "kanji": "ウーマン",
    "hiragana": "ウーマン",
    "korean": "우먼. 여자",
    "level": "N2"
  },
  {
    "kanji": "ウール",
    "hiragana": "ウール",
    "korean": "울. 양털 ＝ようもう[羊毛]",
    "level": "N2"
  },
  {
    "kanji": "ウエートレス",
    "hiragana": "ウエートレス",
    "korean": "웨이트리스. 여자 종업원",
    "level": "N2"
  },
  {
    "kanji": "植木",
    "hiragana": "うえき",
    "korean": "정원수. 분재. 나무를 심는 일",
    "level": "N2"
  },
  {
    "kanji": "飢える",
    "hiragana": "うえる",
    "korean": "굶주리다",
    "level": "N2"
  },
  {
    "kanji": "うがい",
    "hiragana": "うがい",
    "korean": "양치질",
    "level": "N2"
  },
  {
    "kanji": "うかがう",
    "hiragana": "うかがう",
    "korean": "엿보다",
    "level": "N2"
  },
  {
    "kanji": "浮かぶ",
    "hiragana": "うかぶ",
    "korean": "뜨다",
    "level": "N2"
  },
  {
    "kanji": "承る",
    "hiragana": "うけたまわる",
    "korean": "聞く 受ける 承知する의 낮춤말. 삼가 듣다. 용건 부탁 등을",
    "level": "N2"
  },
  {
    "kanji": "受け取り",
    "hiragana": "うけとり",
    "korean": "수취. 받음",
    "level": "N2"
  },
  {
    "kanji": "失う",
    "hiragana": "うしなう",
    "korean": "잃다. 잃어버리다",
    "level": "N2"
  },
  {
    "kanji": "薄暗い",
    "hiragana": "うすぐらい",
    "korean": "좀 어둡다. 어스레하다. 어둑어둑하다",
    "level": "N2"
  },
  {
    "kanji": "薄める",
    "hiragana": "うすめる",
    "korean": "엷게 하다. 희석시키다",
    "level": "N2"
  },
  {
    "kanji": "疑う",
    "hiragana": "うたがう",
    "korean": "의심하다",
    "level": "N2"
  },
  {
    "kanji": "打ち合わせ",
    "hiragana": "うちあわせ",
    "korean": "(미리 하는) 협의. 회의",
    "level": "N2"
  },
  {
    "kanji": "打ち消す",
    "hiragana": "うちけす",
    "korean": "부정하다. 부인하다",
    "level": "N2"
  },
  {
    "kanji": "撃つ",
    "hiragana": "うつ",
    "korean": "총을 쏘다. 공격하다",
    "level": "N2"
  },
  {
    "kanji": "討つ",
    "hiragana": "うつ",
    "korean": "베어 죽이다. 토벌하다",
    "level": "N2"
  },
  {
    "kanji": "訴える",
    "hiragana": "うったえる",
    "korean": "호소하다. 소송을 걸다",
    "level": "N2"
  },
  {
    "kanji": "うなずく",
    "hiragana": "うなずく",
    "korean": "수긍하다. 끄덕이다",
    "level": "N2"
  },
  {
    "kanji": "うなる",
    "hiragana": "うなる",
    "korean": "웅웅 소리를 내다. 또는 그런 소리가 나다",
    "level": "N2"
  },
  {
    "kanji": "奪う",
    "hiragana": "うばう",
    "korean": "빼앗다. 빼앗아 가다",
    "level": "N2"
  },
  {
    "kanji": "有無",
    "hiragana": "うむ",
    "korean": "유무",
    "level": "N2"
  },
  {
    "kanji": "敬う",
    "hiragana": "うやまう",
    "korean": "존경하다. 숭상하다",
    "level": "N2"
  },
  {
    "kanji": "裏返す",
    "hiragana": "うらがえす",
    "korean": "뒤집다",
    "level": "N2"
  },
  {
    "kanji": "裏切る",
    "hiragana": "うらぎる",
    "korean": "(1G) 배신하다",
    "level": "N2"
  },
  {
    "kanji": "裏口",
    "hiragana": "うらぐち",
    "korean": "뒷문",
    "level": "N2"
  },
  {
    "kanji": "占う",
    "hiragana": "うらなう",
    "korean": "점치다",
    "level": "N2"
  },
  {
    "kanji": "恨み",
    "hiragana": "うらみ",
    "korean": "원한. 앙심",
    "level": "N2"
  },
  {
    "kanji": "恨む",
    "hiragana": "うらむ",
    "korean": "원망하다",
    "level": "N2"
  },
  {
    "kanji": "羨む",
    "hiragana": "うらやむ",
    "korean": "부러워하다. 샘하다",
    "level": "N2"
  },
  {
    "kanji": "売り切れる",
    "hiragana": "うりきれる",
    "korean": "다 팔리다. 매진되다",
    "level": "N2"
  },
  {
    "kanji": "-得る",
    "hiragana": "うる",
    "korean": "＝-しえる. … 수 있다",
    "level": "N2"
  },
  {
    "kanji": "売れ行き",
    "hiragana": "うれゆき",
    "korean": "팔리는 상태. 팔림새",
    "level": "N2"
  },
  {
    "kanji": "うんと",
    "hiragana": "うんと",
    "korean": "매우. 썩. 아주. 훨씬",
    "level": "N2"
  },
  {
    "kanji": "永久に",
    "hiragana": "えいきゅうに",
    "korean": "영구히. 영원히",
    "level": "N2"
  },
  {
    "kanji": "影響",
    "hiragana": "えいきょう",
    "korean": "영향",
    "level": "N2"
  },
  {
    "kanji": "衛星",
    "hiragana": "えいせい",
    "korean": "위성",
    "level": "N2"
  },
  {
    "kanji": "英和辞典",
    "hiragana": "えいわじてん",
    "korean": "영일사전",
    "level": "N2"
  },
  {
    "kanji": "描く",
    "hiragana": "えがく",
    "korean": "그리다. 묘사하다",
    "level": "N2"
  },
  {
    "kanji": "液体",
    "hiragana": "えきたい",
    "korean": "액체",
    "level": "N2"
  },
  {
    "kanji": "餌",
    "hiragana": "えさ",
    "korean": "먹이. 사료. 미끼",
    "level": "N2"
  },
  {
    "kanji": "エチケット",
    "hiragana": "エチケット",
    "korean": "에티켓. 예의범절",
    "level": "N2"
  },
  {
    "kanji": "絵の具",
    "hiragana": "えのぐ",
    "korean": "그림물감",
    "level": "N2"
  },
  {
    "kanji": "エプロン",
    "hiragana": "エプロン",
    "korean": "앞치마",
    "level": "N2"
  },
  {
    "kanji": "偉い",
    "hiragana": "えらい",
    "korean": "훌륭하다. 장하다. 지위 신분이 높다",
    "level": "N2"
  },
  {
    "kanji": "-得る",
    "hiragana": "える",
    "korean": "… 수 있다",
    "level": "N2"
  },
  {
    "kanji": "-園",
    "hiragana": "えん",
    "korean": "-원 (garden)",
    "level": "N2"
  },
  {
    "kanji": "延期",
    "hiragana": "えんき",
    "korean": "연기 (늦추는 일)",
    "level": "N2"
  },
  {
    "kanji": "演技",
    "hiragana": "えんぎ",
    "korean": "연기 (겉으로 꾸민 짓)",
    "level": "N2"
  },
  {
    "kanji": "園芸",
    "hiragana": "えんげい",
    "korean": "원예",
    "level": "N2"
  },
  {
    "kanji": "円周",
    "hiragana": "えんしゅう",
    "korean": "원주. 원둘레",
    "level": "N2"
  },
  {
    "kanji": "援助",
    "hiragana": "えんじょ",
    "korean": "원조",
    "level": "N2"
  },
  {
    "kanji": "演じる",
    "hiragana": "えんじる",
    "korean": "(무대에서) 연기하다",
    "level": "N2"
  },
  {
    "kanji": "演説",
    "hiragana": "えんぜつ",
    "korean": "연설",
    "level": "N2"
  },
  {
    "kanji": "延長",
    "hiragana": "えんちょう",
    "korean": "연장",
    "level": "N2"
  },
  {
    "kanji": "煙突",
    "hiragana": "えんとつ",
    "korean": "굴뚝",
    "level": "N2"
  },
  {
    "kanji": "おい",
    "hiragana": "おい",
    "korean": "조카",
    "level": "N2"
  },
  {
    "kanji": "追いかける",
    "hiragana": "おいかける",
    "korean": "뒤쫓아가다",
    "level": "N2"
  },
  {
    "kanji": "追い付く",
    "hiragana": "おいつく",
    "korean": "따라붙다. 따라잡다",
    "level": "N2"
  },
  {
    "kanji": "オイル",
    "hiragana": "オイル",
    "korean": "오일",
    "level": "N2"
  },
  {
    "kanji": "王",
    "hiragana": "おう",
    "korean": "왕. 임금. 군주",
    "level": "N2"
  },
  {
    "kanji": "応援",
    "hiragana": "おうえん",
    "korean": "응원",
    "level": "N2"
  },
  {
    "kanji": "王女",
    "hiragana": "おうじょ",
    "korean": "공주. 왕의 딸",
    "level": "N2"
  },
  {
    "kanji": "応じる",
    "hiragana": "おうじる",
    "korean": "(상대방 요구에) 응하다. 답하다",
    "level": "N2"
  },
  {
    "kanji": "応対",
    "hiragana": "おうたい",
    "korean": "응대. 응접",
    "level": "N2"
  },
  {
    "kanji": "欧米",
    "hiragana": "おうべい",
    "korean": "구미. 유럽과 미국",
    "level": "N2"
  },
  {
    "kanji": "応用",
    "hiragana": "おうよう",
    "korean": "응용",
    "level": "N2"
  },
  {
    "kanji": "覆う",
    "hiragana": "おおう",
    "korean": "덮다. 씌우다. 가리다",
    "level": "N2"
  },
  {
    "kanji": "大げさな",
    "hiragana": "おおげさな",
    "korean": "과장한. 허풍을 떠는",
    "level": "N2"
  },
  {
    "kanji": "オーケストラ",
    "hiragana": "オーケストラ",
    "korean": "오케스트라",
    "level": "N2"
  },
  {
    "kanji": "オートメーション",
    "hiragana": "オートメーション",
    "korean": "오토메이션",
    "level": "N2"
  },
  {
    "kanji": "オーバー",
    "hiragana": "オーバー",
    "korean": "오버",
    "level": "N2"
  },
  {
    "kanji": "おおよそ",
    "hiragana": "おおよそ",
    "korean": "대강. 대략. 대체로",
    "level": "N2"
  },
  {
    "kanji": "丘",
    "hiragana": "おか",
    "korean": "언덕. 작은 산. 구릉",
    "level": "N2"
  },
  {
    "kanji": "おかず",
    "hiragana": "おかず",
    "korean": "반찬. 부식",
    "level": "N2"
  },
  {
    "kanji": "侵す",
    "hiragana": "おかす",
    "korean": "침범하다. 침해하다",
    "level": "N2"
  },
  {
    "kanji": "拝む",
    "hiragana": "おがむ",
    "korean": "공손히 절하다. 기도하다",
    "level": "N2"
  },
  {
    "kanji": "お代わり",
    "hiragana": "おかわり",
    "korean": "같은 음식을 다시 더 먹음. 한그릇 더 주세요",
    "level": "N2"
  },
  {
    "kanji": "沖",
    "hiragana": "おき",
    "korean": "난바다. 물가에서 멀리 떨어진 바다 위",
    "level": "N2"
  },
  {
    "kanji": "補う",
    "hiragana": "おぎなう",
    "korean": "보충하다",
    "level": "N2"
  },
  {
    "kanji": "贈る",
    "hiragana": "おくる",
    "korean": "보내다. 주다. 선사하다",
    "level": "N2"
  },
  {
    "kanji": "治める",
    "hiragana": "おさめる",
    "korean": "다스리다. 지배하다. 통치하다",
    "level": "N2"
  },
  {
    "kanji": "収める",
    "hiragana": "おさめる",
    "korean": "거두다. 손에 넣다. 성과를 올리다",
    "level": "N2"
  },
  {
    "kanji": "納める",
    "hiragana": "おさめる",
    "korean": "바치다. 납부하다",
    "level": "N2"
  },
  {
    "kanji": "惜しい",
    "hiragana": "おしい",
    "korean": "아깝다. 아쉽다",
    "level": "N2"
  },
  {
    "kanji": "おじぎ",
    "hiragana": "おじぎ",
    "korean": "절함. 인사함",
    "level": "N2"
  },
  {
    "kanji": "おしゃべり",
    "hiragana": "おしゃべり",
    "korean": "지껄임. 수다. 잡담",
    "level": "N2"
  },
  {
    "kanji": "汚染",
    "hiragana": "おせん",
    "korean": "오염",
    "level": "N2"
  },
  {
    "kanji": "恐らく",
    "hiragana": "おそらく",
    "korean": "아마. 어쩌면",
    "level": "N2"
  },
  {
    "kanji": "恐れ",
    "hiragana": "おそれ",
    "korean": "두려움. 염려. 우려",
    "level": "N2"
  },
  {
    "kanji": "恐れる",
    "hiragana": "おそれる",
    "korean": "두려워하다. 무서워하다. 겁내다",
    "level": "N2"
  },
  {
    "kanji": "穏やかな",
    "hiragana": "おだやかな",
    "korean": "온화한. 평온한",
    "level": "N2"
  },
  {
    "kanji": "お手洗い",
    "hiragana": "おてあらい",
    "korean": "화장실",
    "level": "N2"
  },
  {
    "kanji": "お手伝いさん",
    "hiragana": "おてつだいさん",
    "korean": "가정부",
    "level": "N2"
  },
  {
    "kanji": "おどかす",
    "hiragana": "おどかす",
    "korean": "깜짝 놀라게 하다",
    "level": "N2"
  },
  {
    "kanji": "劣る",
    "hiragana": "おとる",
    "korean": "뒤떨어지다. 열등하다. 못하다",
    "level": "N2"
  },
  {
    "kanji": "鬼",
    "hiragana": "おに",
    "korean": "귀신. 도깨비",
    "level": "N2"
  },
  {
    "kanji": "おのおの",
    "hiragana": "おのおの",
    "korean": "각각. 각기",
    "level": "N2"
  },
  {
    "kanji": "帯",
    "hiragana": "おび",
    "korean": "띠",
    "level": "N2"
  },
  {
    "kanji": "脅かす",
    "hiragana": "おびやかす",
    "korean": "위협하다. 위태롭게 하다",
    "level": "N2"
  },
  {
    "kanji": "お昼",
    "hiragana": "おひる",
    "korean": "낮. 점심",
    "level": "N2"
  },
  {
    "kanji": "お坊さん",
    "hiragana": "おぼうさん",
    "korean": "중을 친숙하게 부르는 말",
    "level": "N2"
  },
  {
    "kanji": "溺れる",
    "hiragana": "おぼれる",
    "korean": "물에 빠지다. 탐닉하다",
    "level": "N2"
  },
  {
    "kanji": "お参り",
    "hiragana": "おまいり",
    "korean": "신불을 참배하러 감. 참배함",
    "level": "N2"
  },
  {
    "kanji": "おまけ",
    "hiragana": "おまけ",
    "korean": "덤. 경품",
    "level": "N2"
  },
  {
    "kanji": "お待ちどお様",
    "hiragana": "おまちどおさま",
    "korean": "오래 기다리셨습니다",
    "level": "N2"
  },
  {
    "kanji": "おめでたい",
    "hiragana": "おめでたい",
    "korean": "경사스럽다",
    "level": "N2"
  },
  {
    "kanji": "思いがけない",
    "hiragana": "おもいがけない",
    "korean": "의외이다. 뜻밖이다. 생각해 본 일도 없다",
    "level": "N2"
  },
  {
    "kanji": "思い切り",
    "hiragana": "おもいきり",
    "korean": "마음껏. 힘껏. 실컷",
    "level": "N2"
  },
  {
    "kanji": "主に",
    "hiragana": "おもに",
    "korean": "주로",
    "level": "N2"
  },
  {
    "kanji": "親",
    "hiragana": "おや",
    "korean": "부모",
    "level": "N2"
  },
  {
    "kanji": "親孝行",
    "hiragana": "おやこうこう",
    "korean": "효도",
    "level": "N2"
  },
  {
    "kanji": "おやつ",
    "hiragana": "おやつ",
    "korean": "오후의 간식",
    "level": "N2"
  },
  {
    "kanji": "及ぼす",
    "hiragana": "およぼす",
    "korean": "미치게 하다",
    "level": "N2"
  },
  {
    "kanji": "オルガン",
    "hiragana": "オルガン",
    "korean": "오르간",
    "level": "N2"
  },
  {
    "kanji": "恩",
    "hiragana": "おん",
    "korean": "은혜",
    "level": "N2"
  },
  {
    "kanji": "-音",
    "hiragana": "おん",
    "korean": "-음 (소리)",
    "level": "N2"
  },
  {
    "kanji": "恩恵",
    "hiragana": "おんけい",
    "korean": "은혜",
    "level": "N2"
  },
  {
    "kanji": "温帯",
    "hiragana": "おんたい",
    "korean": "온대",
    "level": "N2"
  },
  {
    "kanji": "温暖な",
    "hiragana": "おんだんな",
    "korean": "온난한",
    "level": "N2"
  },
  {
    "kanji": "御中",
    "hiragana": "おんちゅう",
    "korean": "귀중",
    "level": "N2"
  },
  {
    "kanji": "下-",
    "hiragana": "か-/しも-",
    "korean": "하- (아래)",
    "level": "N2"
  },
  {
    "kanji": "-下",
    "hiragana": "か",
    "korean": "-하 (밑)",
    "level": "N2"
  },
  {
    "kanji": "可",
    "hiragana": "か",
    "korean": "가 (좋음) ⇔ ふか[不可]",
    "level": "N2"
  },
  {
    "kanji": "-科",
    "hiragana": "か",
    "korean": "-과 (학과. 병원)",
    "level": "N2"
  },
  {
    "kanji": "-課",
    "hiragana": "か",
    "korean": "-과 (회사. 관청)",
    "level": "N2"
  },
  {
    "kanji": "蚊",
    "hiragana": "か",
    "korean": "모기",
    "level": "N2"
  },
  {
    "kanji": "カー",
    "hiragana": "カー",
    "korean": "카. 승용차",
    "level": "N2"
  },
  {
    "kanji": "-界",
    "hiragana": "かい",
    "korean": "-계 (사회. 분야)",
    "level": "N2"
  },
  {
    "kanji": "貝",
    "hiragana": "かい",
    "korean": "조개",
    "level": "N2"
  },
  {
    "kanji": "-外",
    "hiragana": "がい",
    "korean": "-외 (밖)",
    "level": "N2"
  },
  {
    "kanji": "害",
    "hiragana": "がい",
    "korean": "해. 방해. 지장",
    "level": "N2"
  },
  {
    "kanji": "-街",
    "hiragana": "がい",
    "korean": "-가 (거리)",
    "level": "N2"
  },
  {
    "kanji": "開会",
    "hiragana": "かいかい",
    "korean": "개회. 개막",
    "level": "N2"
  },
  {
    "kanji": "会計",
    "hiragana": "かいけい",
    "korean": "회계",
    "level": "N2"
  },
  {
    "kanji": "会見",
    "hiragana": "かいけん",
    "korean": "회견",
    "level": "N2"
  },
  {
    "kanji": "会合",
    "hiragana": "かいごう",
    "korean": "회합. 모임",
    "level": "N2"
  },
  {
    "kanji": "外交",
    "hiragana": "がいこう",
    "korean": "외교",
    "level": "N2"
  },
  {
    "kanji": "開催",
    "hiragana": "かいさい",
    "korean": "개최",
    "level": "N2"
  },
  {
    "kanji": "改札口",
    "hiragana": "かいさつぐち",
    "korean": "개찰구",
    "level": "N2"
  },
  {
    "kanji": "解散",
    "hiragana": "かいさん",
    "korean": "해산",
    "level": "N2"
  },
  {
    "kanji": "開始",
    "hiragana": "かいし",
    "korean": "개시. 시작",
    "level": "N2"
  },
  {
    "kanji": "解釈",
    "hiragana": "かいしゃく",
    "korean": "해석",
    "level": "N2"
  },
  {
    "kanji": "回数",
    "hiragana": "かいすう",
    "korean": "횟수",
    "level": "N2"
  },
  {
    "kanji": "快晴",
    "hiragana": "かいせい",
    "korean": "쾌청. 아주 맑은 날씨",
    "level": "N2"
  },
  {
    "kanji": "改正",
    "hiragana": "かいせい",
    "korean": "개정",
    "level": "N2"
  },
  {
    "kanji": "改善",
    "hiragana": "かいぜん",
    "korean": "개선",
    "level": "N2"
  },
  {
    "kanji": "改造",
    "hiragana": "かいぞう",
    "korean": "개조",
    "level": "N2"
  },
  {
    "kanji": "開通",
    "hiragana": "かいつう",
    "korean": "개통",
    "level": "N2"
  },
  {
    "kanji": "快適な",
    "hiragana": "かいてきな",
    "korean": "쾌적한",
    "level": "N2"
  },
  {
    "kanji": "回転",
    "hiragana": "かいてん",
    "korean": "회전",
    "level": "N2"
  },
  {
    "kanji": "解答",
    "hiragana": "かいとう",
    "korean": "해답. 답",
    "level": "N2"
  },
  {
    "kanji": "回答",
    "hiragana": "かいとう",
    "korean": "회답. 대답",
    "level": "N2"
  },
  {
    "kanji": "回復",
    "hiragana": "かいふく",
    "korean": "회복",
    "level": "N2"
  },
  {
    "kanji": "解放",
    "hiragana": "かいほう",
    "korean": "해방",
    "level": "N2"
  },
  {
    "kanji": "開放",
    "hiragana": "かいほう",
    "korean": "개방",
    "level": "N2"
  },
  {
    "kanji": "海洋",
    "hiragana": "かいよう",
    "korean": "해양",
    "level": "N2"
  },
  {
    "kanji": "概論",
    "hiragana": "がいろん",
    "korean": "개론",
    "level": "N2"
  },
  {
    "kanji": "帰す",
    "hiragana": "かえす",
    "korean": "돌려보내다. 돌아가게 하다",
    "level": "N2"
  },
  {
    "kanji": "かえって",
    "hiragana": "かえって",
    "korean": "도리어. 오히려. 반대로",
    "level": "N2"
  },
  {
    "kanji": "替える/換える",
    "hiragana": "かえる",
    "korean": "바꾸다. 교환하다. 갈다",
    "level": "N2"
  },
  {
    "kanji": "代える",
    "hiragana": "かえる",
    "korean": "대신하다",
    "level": "N2"
  },
  {
    "kanji": "家屋",
    "hiragana": "かおく",
    "korean": "가옥",
    "level": "N2"
  },
  {
    "kanji": "顔付き",
    "hiragana": "かおつき",
    "korean": "얼굴 생김새. 용모. 표정",
    "level": "N2"
  },
  {
    "kanji": "香り",
    "hiragana": "かおり",
    "korean": "향기. 좋은 냄새",
    "level": "N2"
  },
  {
    "kanji": "抱える",
    "hiragana": "かかえる",
    "korean": "팔에 안다. 부둥켜 들다. 끼다",
    "level": "N2"
  },
  {
    "kanji": "係わる",
    "hiragana": "かかわる",
    "korean": "관계되다. 관계가 있다. 구애되다",
    "level": "N2"
  },
  {
    "kanji": "垣根",
    "hiragana": "かきね",
    "korean": "울타리. 담 밑",
    "level": "N2"
  },
  {
    "kanji": "限り",
    "hiragana": "かぎり",
    "korean": "끝. 한계. 한도. (…하는) 한. …껏",
    "level": "N2"
  },
  {
    "kanji": "限る",
    "hiragana": "かぎる",
    "korean": "(1G) 제한하다. 한하다",
    "level": "N2"
  },
  {
    "kanji": "かく",
    "hiragana": "かく",
    "korean": "긁다. 할퀴다",
    "level": "N2"
  },
  {
    "kanji": "-学",
    "hiragana": "がく",
    "korean": "-학 (학문)",
    "level": "N2"
  },
  {
    "kanji": "描く",
    "hiragana": "かく",
    "korean": "그리다",
    "level": "N2"
  },
  {
    "kanji": "嗅ぐ",
    "hiragana": "かぐ",
    "korean": "냄새 맡다",
    "level": "N2"
  },
  {
    "kanji": "架空",
    "hiragana": "かくう",
    "korean": "가공. 상상으로 구며냄",
    "level": "N2"
  },
  {
    "kanji": "各自",
    "hiragana": "かくじ",
    "korean": "각자",
    "level": "N2"
  },
  {
    "kanji": "確実な",
    "hiragana": "かくじつな",
    "korean": "확실한",
    "level": "N2"
  },
  {
    "kanji": "拡充",
    "hiragana": "かくじゅう",
    "korean": "확충",
    "level": "N2"
  },
  {
    "kanji": "学術",
    "hiragana": "がくじゅつ",
    "korean": "학술",
    "level": "N2"
  },
  {
    "kanji": "各地",
    "hiragana": "かくち",
    "korean": "각지",
    "level": "N2"
  },
  {
    "kanji": "拡張",
    "hiragana": "かくちょう",
    "korean": "확장",
    "level": "N2"
  },
  {
    "kanji": "角度",
    "hiragana": "かくど",
    "korean": "각도",
    "level": "N2"
  },
  {
    "kanji": "学年",
    "hiragana": "がくねん",
    "korean": "학년",
    "level": "N2"
  },
  {
    "kanji": "確保",
    "hiragana": "かくほ",
    "korean": "확보",
    "level": "N2"
  },
  {
    "kanji": "影/陰",
    "hiragana": "かげ",
    "korean": "그림자. 그늘",
    "level": "N2"
  },
  {
    "kanji": "可決",
    "hiragana": "かけつ",
    "korean": "가결",
    "level": "N2"
  },
  {
    "kanji": "欠ける",
    "hiragana": "かける",
    "korean": "이지러지다. 귀떨어지다. 흠지다",
    "level": "N2"
  },
  {
    "kanji": "加減",
    "hiragana": "かげん",
    "korean": "가감. 더하기와 빼기",
    "level": "N2"
  },
  {
    "kanji": "過去",
    "hiragana": "かこ",
    "korean": "과거",
    "level": "N2"
  },
  {
    "kanji": "籠",
    "hiragana": "かご",
    "korean": "바구니",
    "level": "N2"
  },
  {
    "kanji": "下降",
    "hiragana": "かこう",
    "korean": "하강",
    "level": "N2"
  },
  {
    "kanji": "加工",
    "hiragana": "かこう",
    "korean": "가공",
    "level": "N2"
  },
  {
    "kanji": "火口",
    "hiragana": "かこう",
    "korean": "화구. 화산의 분화구",
    "level": "N2"
  },
  {
    "kanji": "火山",
    "hiragana": "かざん",
    "korean": "화산",
    "level": "N2"
  },
  {
    "kanji": "家事",
    "hiragana": "かじ",
    "korean": "집안 일",
    "level": "N2"
  },
  {
    "kanji": "貸し",
    "hiragana": "かし",
    "korean": "꾸어 줌. 빌려 줌",
    "level": "N2"
  },
  {
    "kanji": "果実",
    "hiragana": "かじつ",
    "korean": "과실. 열매",
    "level": "N2"
  },
  {
    "kanji": "過失",
    "hiragana": "かしつ",
    "korean": "과실",
    "level": "N2"
  },
  {
    "kanji": "箇所",
    "hiragana": "かしょ",
    "korean": "개소. 장소",
    "level": "N2"
  },
  {
    "kanji": "過剰",
    "hiragana": "かじょう",
    "korean": "과잉",
    "level": "N2"
  },
  {
    "kanji": "かじる",
    "hiragana": "かじる",
    "korean": "(1G) 갉다. 베어 먹다",
    "level": "N2"
  },
  {
    "kanji": "数",
    "hiragana": "かず",
    "korean": "수. 수효",
    "level": "N2"
  },
  {
    "kanji": "課税",
    "hiragana": "かぜい",
    "korean": "과세. 세금을 부과함",
    "level": "N2"
  },
  {
    "kanji": "カセット",
    "hiragana": "カセット",
    "korean": "카세트",
    "level": "N2"
  },
  {
    "kanji": "下線",
    "hiragana": "かせん",
    "korean": "밑줄",
    "level": "N2"
  },
  {
    "kanji": "河川",
    "hiragana": "かせん",
    "korean": "하천",
    "level": "N2"
  },
  {
    "kanji": "加速",
    "hiragana": "かそく",
    "korean": "가속",
    "level": "N2"
  },
  {
    "kanji": "-型",
    "hiragana": "がた",
    "korean": "-형 (type)",
    "level": "N2"
  },
  {
    "kanji": "型",
    "hiragana": "かた",
    "korean": "형식. 폼. 틀. 유형. 타입",
    "level": "N2"
  },
  {
    "kanji": "片-",
    "hiragana": "かた-",
    "korean": "짝- (둘 중의 한쪽)",
    "level": "N2"
  },
  {
    "kanji": "刀",
    "hiragana": "かたな",
    "korean": "큰 칼. 도검",
    "level": "N2"
  },
  {
    "kanji": "固まり/塊",
    "hiragana": "かたまり",
    "korean": "덩어리. 뭉치",
    "level": "N2"
  },
  {
    "kanji": "固まる",
    "hiragana": "かたまる",
    "korean": "굳어지다. 딱딱해지다. 엉기어 붙다",
    "level": "N2"
  },
  {
    "kanji": "傾く",
    "hiragana": "かたむく",
    "korean": "기울다. 한쪽으로 쏠리다",
    "level": "N2"
  },
  {
    "kanji": "片寄る/偏る",
    "hiragana": "かたよる",
    "korean": "치우치다. 기울다. 균형을 잃다",
    "level": "N2"
  },
  {
    "kanji": "語る",
    "hiragana": "かたる",
    "korean": "말하다. 이야기하다",
    "level": "N2"
  },
  {
    "kanji": "がち",
    "hiragana": "がち",
    "korean": "자꾸 -하는 (안좋은)경향이 있음",
    "level": "N2"
  },
  {
    "kanji": "学科",
    "hiragana": "がっか",
    "korean": "학과",
    "level": "N2"
  },
  {
    "kanji": "学会",
    "hiragana": "がっかい",
    "korean": "학회",
    "level": "N2"
  },
  {
    "kanji": "学期",
    "hiragana": "がっき",
    "korean": "학기",
    "level": "N2"
  },
  {
    "kanji": "学級",
    "hiragana": "がっきゅう",
    "korean": "학급. 반",
    "level": "N2"
  },
  {
    "kanji": "担ぐ",
    "hiragana": "かつぐ",
    "korean": "메다. 짊어지다",
    "level": "N2"
  },
  {
    "kanji": "括弧",
    "hiragana": "かっこ",
    "korean": "괄호",
    "level": "N2"
  },
  {
    "kanji": "活字",
    "hiragana": "かつじ",
    "korean": "활자",
    "level": "N2"
  },
  {
    "kanji": "勝手な",
    "hiragana": "かってな",
    "korean": "제멋대로의",
    "level": "N2"
  },
  {
    "kanji": "活躍",
    "hiragana": "かつやく",
    "korean": "활약",
    "level": "N2"
  },
  {
    "kanji": "活用",
    "hiragana": "かつよう",
    "korean": "활용",
    "level": "N2"
  },
  {
    "kanji": "活力",
    "hiragana": "かつりょく",
    "korean": "활력",
    "level": "N2"
  },
  {
    "kanji": "仮定",
    "hiragana": "かてい",
    "korean": "가정",
    "level": "N2"
  },
  {
    "kanji": "課程",
    "hiragana": "かてい",
    "korean": "과정 (교육 course)",
    "level": "N2"
  },
  {
    "kanji": "過程",
    "hiragana": "かてい",
    "korean": "과정 (process)",
    "level": "N2"
  },
  {
    "kanji": "かなう",
    "hiragana": "かなう",
    "korean": "희망대로 되다. 이루어지다",
    "level": "N2"
  },
  {
    "kanji": "仮名遣い",
    "hiragana": "かなづかい",
    "korean": "말을 かな로 표기하는 법",
    "level": "N2"
  },
  {
    "kanji": "鐘",
    "hiragana": "かね",
    "korean": "종. 종소리",
    "level": "N2"
  },
  {
    "kanji": "加熱",
    "hiragana": "かねつ",
    "korean": "가열",
    "level": "N2"
  },
  {
    "kanji": "かねない",
    "hiragana": "かねない",
    "korean": "…할 우려가 있다. …할지도 모른다",
    "level": "N2"
  },
  {
    "kanji": "かねる",
    "hiragana": "かねる",
    "korean": "…하기 어렵다. …하기가 좀 곤란하다 (주로 거절할 때 씀)",
    "level": "N2"
  },
  {
    "kanji": "兼ねる",
    "hiragana": "かねる",
    "korean": "겸하다",
    "level": "N2"
  },
  {
    "kanji": "可能な",
    "hiragana": "かのうな",
    "korean": "가능한",
    "level": "N2"
  },
  {
    "kanji": "過半数",
    "hiragana": "かはんすう",
    "korean": "과반수",
    "level": "N2"
  },
  {
    "kanji": "かび",
    "hiragana": "かび",
    "korean": "곰팡이",
    "level": "N2"
  },
  {
    "kanji": "株",
    "hiragana": "かぶ",
    "korean": "그루터기. …그루. …포기. 주식",
    "level": "N2"
  },
  {
    "kanji": "被せる",
    "hiragana": "かぶせる",
    "korean": "덮다. 씌우다. 끼얹다",
    "level": "N2"
  },
  {
    "kanji": "釜",
    "hiragana": "かま",
    "korean": "솥. 가마",
    "level": "N2"
  },
  {
    "kanji": "我慢",
    "hiragana": "がまん",
    "korean": "참음. 견딤. 자제함",
    "level": "N2"
  },
  {
    "kanji": "紙くず",
    "hiragana": "かみくず",
    "korean": "종이 나부랑이. 휴지",
    "level": "N2"
  },
  {
    "kanji": "神様",
    "hiragana": "かみさま",
    "korean": "신의 높임말",
    "level": "N2"
  },
  {
    "kanji": "かみそり",
    "hiragana": "かみそり",
    "korean": "면도칼",
    "level": "N2"
  },
  {
    "kanji": "雷",
    "hiragana": "かみなり",
    "korean": "천둥. 우레. 벼락",
    "level": "N2"
  },
  {
    "kanji": "髪の毛",
    "hiragana": "かみのけ",
    "korean": "머리털. 머리카락",
    "level": "N2"
  },
  {
    "kanji": "ガム",
    "hiragana": "ガム",
    "korean": "껌",
    "level": "N2"
  },
  {
    "kanji": "-かも知れない",
    "hiragana": "かもしれない",
    "korean": "…ㄹ지도 모른다",
    "level": "N2"
  },
  {
    "kanji": "貨物",
    "hiragana": "かもつ",
    "korean": "화물",
    "level": "N2"
  },
  {
    "kanji": "歌謡",
    "hiragana": "かよう",
    "korean": "가요",
    "level": "N2"
  },
  {
    "kanji": "殻",
    "hiragana": "から",
    "korean": "껍질. 껍데기. 허물",
    "level": "N2"
  },
  {
    "kanji": "柄",
    "hiragana": "がら",
    "korean": "무늬",
    "level": "N2"
  },
  {
    "kanji": "からかう",
    "hiragana": "からかう",
    "korean": "조롱하다. 놀리다",
    "level": "N2"
  },
  {
    "kanji": "仮-",
    "hiragana": "かり-",
    "korean": "가- (임시)",
    "level": "N2"
  },
  {
    "kanji": "刈る",
    "hiragana": "かる",
    "korean": "베다. 깎다",
    "level": "N2"
  },
  {
    "kanji": "革",
    "hiragana": "かわ",
    "korean": "가죽",
    "level": "N2"
  },
  {
    "kanji": "皮",
    "hiragana": "かわ",
    "korean": "껍질. 표면. 겉면",
    "level": "N2"
  },
  {
    "kanji": "かわいがる",
    "hiragana": "かわいがる",
    "korean": "귀여워하다",
    "level": "N2"
  },
  {
    "kanji": "渇く",
    "hiragana": "かわく",
    "korean": "(목이) 마르다",
    "level": "N2"
  },
  {
    "kanji": "為替",
    "hiragana": "かわせ",
    "korean": "환",
    "level": "N2"
  },
  {
    "kanji": "瓦",
    "hiragana": "かわら",
    "korean": "기와",
    "level": "N2"
  },
  {
    "kanji": "代わる",
    "hiragana": "かわる",
    "korean": "대신하다. 대표하다",
    "level": "N2"
  },
  {
    "kanji": "-間",
    "hiragana": "かん/ま",
    "korean": "-간 (사이) / -방",
    "level": "N2"
  },
  {
    "kanji": "-刊",
    "hiragana": "かん",
    "korean": "(숫자+)-간 (간행. 출판)",
    "level": "N2"
  },
  {
    "kanji": "-巻",
    "hiragana": "かん",
    "korean": "(숫자+)-권 (책)",
    "level": "N2"
  },
  {
    "kanji": "-官",
    "hiragana": "かん",
    "korean": "-관 (벼슬)",
    "level": "N2"
  },
  {
    "kanji": "-感",
    "hiragana": "かん",
    "korean": "-감 (느낌)",
    "level": "N2"
  },
  {
    "kanji": "-管",
    "hiragana": "かん",
    "korean": "-관 (pipe)",
    "level": "N2"
  },
  {
    "kanji": "-観",
    "hiragana": "かん",
    "korean": "-관 (견해)",
    "level": "N2"
  },
  {
    "kanji": "-館",
    "hiragana": "かん",
    "korean": "-관 (건물)",
    "level": "N2"
  },
  {
    "kanji": "癌",
    "hiragana": "がん",
    "korean": "암",
    "level": "N2"
  },
  {
    "kanji": "換気",
    "hiragana": "かんき",
    "korean": "환기",
    "level": "N2"
  },
  {
    "kanji": "観客",
    "hiragana": "かんきゃく",
    "korean": "관객",
    "level": "N2"
  },
  {
    "kanji": "歓迎",
    "hiragana": "かんげい",
    "korean": "환영",
    "level": "N2"
  },
  {
    "kanji": "感激",
    "hiragana": "かんげき",
    "korean": "감격",
    "level": "N2"
  },
  {
    "kanji": "関西",
    "hiragana": "かんさい",
    "korean": "오사카를 중심으로 하는 일본 서쪽 지방",
    "level": "N2"
  },
  {
    "kanji": "観察",
    "hiragana": "かんさつ",
    "korean": "관찰",
    "level": "N2"
  },
  {
    "kanji": "監視",
    "hiragana": "かんし",
    "korean": "감시",
    "level": "N2"
  },
  {
    "kanji": "元日",
    "hiragana": "がんじつ",
    "korean": "설날. 1월 1일",
    "level": "N2"
  },
  {
    "kanji": "鑑賞",
    "hiragana": "かんしょう",
    "korean": "감상",
    "level": "N2"
  },
  {
    "kanji": "関する",
    "hiragana": "かんする",
    "korean": "관계하다. …에 관하다",
    "level": "N2"
  },
  {
    "kanji": "乾燥",
    "hiragana": "かんそう",
    "korean": "건조",
    "level": "N2"
  },
  {
    "kanji": "観測",
    "hiragana": "かんそく",
    "korean": "관측",
    "level": "N2"
  },
  {
    "kanji": "寒帯",
    "hiragana": "かんたい",
    "korean": "한대",
    "level": "N2"
  },
  {
    "kanji": "勘違い",
    "hiragana": "かんちがい",
    "korean": "착각. 잘못 생각함",
    "level": "N2"
  },
  {
    "kanji": "官庁",
    "hiragana": "かんちょう",
    "korean": "관청",
    "level": "N2"
  },
  {
    "kanji": "乾電池",
    "hiragana": "かんでんち",
    "korean": "건전지 N2",
    "level": "N2"
  },
  {
    "kanji": "関東",
    "hiragana": "かんとう",
    "korean": "도쿄를 중심으로 하는 일본 동쪽 지방",
    "level": "N2"
  },
  {
    "kanji": "監督",
    "hiragana": "かんとく",
    "korean": "감독",
    "level": "N2"
  },
  {
    "kanji": "観念",
    "hiragana": "かんねん",
    "korean": "관념",
    "level": "N2"
  },
  {
    "kanji": "看板",
    "hiragana": "かんばん",
    "korean": "간판",
    "level": "N2"
  },
  {
    "kanji": "看病",
    "hiragana": "かんびょう",
    "korean": "간병",
    "level": "N2"
  },
  {
    "kanji": "冠",
    "hiragana": "かんむり",
    "korean": "(머리에 쓰는)관",
    "level": "N2"
  },
  {
    "kanji": "管理",
    "hiragana": "かんり",
    "korean": "관리",
    "level": "N2"
  },
  {
    "kanji": "関連",
    "hiragana": "かんれん",
    "korean": "관련",
    "level": "N2"
  },
  {
    "kanji": "漢和辞典",
    "hiragana": "かんわじてん",
    "korean": "한자사전. 옥편",
    "level": "N2"
  },
  {
    "kanji": "-器",
    "hiragana": "き",
    "korean": "-기 (작은 기구. 간단한 도구)",
    "level": "N2"
  },
  {
    "kanji": "-期",
    "hiragana": "き",
    "korean": "-기 (일정한 시기)",
    "level": "N2"
  },
  {
    "kanji": "-機",
    "hiragana": "き",
    "korean": "-기 (기계)",
    "level": "N2"
  },
  {
    "kanji": "気圧",
    "hiragana": "きあつ",
    "korean": "기압",
    "level": "N2"
  },
  {
    "kanji": "議員",
    "hiragana": "ぎいん",
    "korean": "의원",
    "level": "N2"
  },
  {
    "kanji": "記憶",
    "hiragana": "きおく",
    "korean": "기억",
    "level": "N2"
  },
  {
    "kanji": "議会",
    "hiragana": "ぎかい",
    "korean": "의회",
    "level": "N2"
  },
  {
    "kanji": "着替え",
    "hiragana": "きがえ",
    "korean": "옷을 갈아입음 또는 갈아입을 옷",
    "level": "N2"
  },
  {
    "kanji": "機関",
    "hiragana": "きかん",
    "korean": "기관",
    "level": "N2"
  },
  {
    "kanji": "機関車",
    "hiragana": "きかんしゃ",
    "korean": "기관차",
    "level": "N2"
  },
  {
    "kanji": "危機",
    "hiragana": "きき",
    "korean": "위기",
    "level": "N2"
  },
  {
    "kanji": "企業",
    "hiragana": "きぎょう",
    "korean": "기업",
    "level": "N2"
  },
  {
    "kanji": "飢饉",
    "hiragana": "ききん",
    "korean": "기근",
    "level": "N2"
  },
  {
    "kanji": "器具",
    "hiragana": "きぐ",
    "korean": "기구",
    "level": "N2"
  },
  {
    "kanji": "期限",
    "hiragana": "きげん",
    "korean": "기한",
    "level": "N2"
  },
  {
    "kanji": "機嫌",
    "hiragana": "きげん",
    "korean": "기분. 비위",
    "level": "N2"
  },
  {
    "kanji": "気候",
    "hiragana": "きこう",
    "korean": "기후",
    "level": "N2"
  },
  {
    "kanji": "記号",
    "hiragana": "きごう",
    "korean": "기호",
    "level": "N2"
  },
  {
    "kanji": "岸",
    "hiragana": "きし",
    "korean": "물가. 기슭",
    "level": "N2"
  },
  {
    "kanji": "技師",
    "hiragana": "ぎし",
    "korean": "기사",
    "level": "N2"
  },
  {
    "kanji": "生地",
    "hiragana": "きじ",
    "korean": "옷감. 천. 반죽",
    "level": "N2"
  },
  {
    "kanji": "儀式",
    "hiragana": "ぎしき",
    "korean": "의식",
    "level": "N2"
  },
  {
    "kanji": "基準",
    "hiragana": "きじゅん",
    "korean": "기준",
    "level": "N2"
  },
  {
    "kanji": "起床",
    "hiragana": "きしょう",
    "korean": "기상. 일어남",
    "level": "N2"
  },
  {
    "kanji": "規制",
    "hiragana": "きせい",
    "korean": "규제",
    "level": "N2"
  },
  {
    "kanji": "着せる",
    "hiragana": "きせる",
    "korean": "입히다",
    "level": "N2"
  },
  {
    "kanji": "基礎",
    "hiragana": "きそ",
    "korean": "기초",
    "level": "N2"
  },
  {
    "kanji": "気体",
    "hiragana": "きたい",
    "korean": "기체",
    "level": "N2"
  },
  {
    "kanji": "基地",
    "hiragana": "きち",
    "korean": "기지",
    "level": "N2"
  },
  {
    "kanji": "議長",
    "hiragana": "ぎちょう",
    "korean": "의장",
    "level": "N2"
  },
  {
    "kanji": "貴重な",
    "hiragana": "きちょうな",
    "korean": "귀중한",
    "level": "N2"
  },
  {
    "kanji": "きっかけ",
    "hiragana": "きっかけ",
    "korean": "계기",
    "level": "N2"
  },
  {
    "kanji": "きっぱり",
    "hiragana": "きっぱり",
    "korean": "딱 잘라. 단호히 (+거절하다)",
    "level": "N2"
  },
  {
    "kanji": "機能",
    "hiragana": "きのう",
    "korean": "기능",
    "level": "N2"
  },
  {
    "kanji": "気の毒な",
    "hiragana": "きのどくな",
    "korean": "딱한. 가엾은. 안쓰러운",
    "level": "N2"
  },
  {
    "kanji": "基盤",
    "hiragana": "きばん",
    "korean": "기반",
    "level": "N2"
  },
  {
    "kanji": "寄付",
    "hiragana": "きふ",
    "korean": "기부",
    "level": "N2"
  },
  {
    "kanji": "規模",
    "hiragana": "きぼ",
    "korean": "규모",
    "level": "N2"
  },
  {
    "kanji": "基本",
    "hiragana": "きほん",
    "korean": "기본",
    "level": "N2"
  },
  {
    "kanji": "-気味",
    "hiragana": "ぎみ",
    "korean": "(몸상태 심리상태의)안좋은 조짐. 징조",
    "level": "N2"
  },
  {
    "kanji": "気味",
    "hiragana": "きみ",
    "korean": "기미. 경향. 기분",
    "level": "N2"
  },
  {
    "kanji": "奇妙な",
    "hiragana": "きみょうな",
    "korean": "기묘한. 이상한",
    "level": "N2"
  },
  {
    "kanji": "義務",
    "hiragana": "ぎむ",
    "korean": "의무",
    "level": "N2"
  },
  {
    "kanji": "客席",
    "hiragana": "きゃくせき",
    "korean": "객석",
    "level": "N2"
  },
  {
    "kanji": "客間",
    "hiragana": "きゃくま",
    "korean": "응접실. 객실",
    "level": "N2"
  },
  {
    "kanji": "キャプテン",
    "hiragana": "キャプテン",
    "korean": "캡틴",
    "level": "N2"
  },
  {
    "kanji": "ギャング",
    "hiragana": "ギャング",
    "korean": "갱",
    "level": "N2"
  },
  {
    "kanji": "-球",
    "hiragana": "きゅう",
    "korean": "(숫자+)-구 (공)",
    "level": "N2"
  },
  {
    "kanji": "-級",
    "hiragana": "きゅう",
    "korean": "-급 (등급)",
    "level": "N2"
  },
  {
    "kanji": "旧-",
    "hiragana": "きゅう-",
    "korean": "구- (옛)",
    "level": "N2"
  },
  {
    "kanji": "急激な",
    "hiragana": "きゅうげきな",
    "korean": "급격한",
    "level": "N2"
  },
  {
    "kanji": "休講",
    "hiragana": "きゅうこう",
    "korean": "휴강",
    "level": "N2"
  },
  {
    "kanji": "吸収",
    "hiragana": "きゅうしゅう",
    "korean": "흡수",
    "level": "N2"
  },
  {
    "kanji": "救助",
    "hiragana": "きゅうじょ",
    "korean": "구조",
    "level": "N2"
  },
  {
    "kanji": "休息",
    "hiragana": "きゅうそく",
    "korean": "휴식",
    "level": "N2"
  },
  {
    "kanji": "清い",
    "hiragana": "きよい",
    "korean": "맑다. 깨끗하다. 청렴결백하다",
    "level": "N2"
  },
  {
    "kanji": "-業",
    "hiragana": "ぎょう",
    "korean": "-업 (직업)",
    "level": "N2"
  },
  {
    "kanji": "境界",
    "hiragana": "きょうかい",
    "korean": "경계 (border)",
    "level": "N2"
  },
  {
    "kanji": "競技",
    "hiragana": "きょうぎ",
    "korean": "경기",
    "level": "N2"
  },
  {
    "kanji": "行儀",
    "hiragana": "ぎょうぎ",
    "korean": "예의범절. 예절",
    "level": "N2"
  },
  {
    "kanji": "供給",
    "hiragana": "きょうきゅう",
    "korean": "공급",
    "level": "N2"
  },
  {
    "kanji": "共産",
    "hiragana": "きょうさん",
    "korean": "공산",
    "level": "N2"
  },
  {
    "kanji": "恐縮",
    "hiragana": "きょうしゅく",
    "korean": "남의 후의나 남에게 끼친 폐에 대해 황송함",
    "level": "N2"
  },
  {
    "kanji": "協調",
    "hiragana": "きょうちょう",
    "korean": "협조",
    "level": "N2"
  },
  {
    "kanji": "共同",
    "hiragana": "きょうどう",
    "korean": "공동",
    "level": "N2"
  },
  {
    "kanji": "器用な",
    "hiragana": "きような",
    "korean": "손재주가 있는",
    "level": "N2"
  },
  {
    "kanji": "恐怖",
    "hiragana": "きょうふ",
    "korean": "공포",
    "level": "N2"
  },
  {
    "kanji": "教養",
    "hiragana": "きょうよう",
    "korean": "교양",
    "level": "N2"
  },
  {
    "kanji": "強力な",
    "hiragana": "きょうりょくな",
    "korean": "강력한",
    "level": "N2"
  },
  {
    "kanji": "行列",
    "hiragana": "ぎょうれつ",
    "korean": "행렬",
    "level": "N2"
  },
  {
    "kanji": "漁業",
    "hiragana": "ぎょぎょう",
    "korean": "어업",
    "level": "N2"
  },
  {
    "kanji": "-局",
    "hiragana": "きょく",
    "korean": "-국 (관청. 회사)",
    "level": "N2"
  },
  {
    "kanji": "曲線",
    "hiragana": "きょくせん",
    "korean": "곡선",
    "level": "N2"
  },
  {
    "kanji": "巨大な",
    "hiragana": "きょだいな",
    "korean": "거대한",
    "level": "N2"
  },
  {
    "kanji": "嫌う",
    "hiragana": "きらう",
    "korean": "싫어하다",
    "level": "N2"
  },
  {
    "kanji": "霧",
    "hiragana": "きり",
    "korean": "안개",
    "level": "N2"
  },
  {
    "kanji": "規律",
    "hiragana": "きりつ",
    "korean": "규율",
    "level": "N2"
  },
  {
    "kanji": "-切れ",
    "hiragana": "きれ",
    "korean": "…조각. 유효기간이 지나감. 완전히 …함",
    "level": "N2"
  },
  {
    "kanji": "切れる",
    "hiragana": "きれる",
    "korean": "끊어지다. 잘라지다",
    "level": "N2"
  },
  {
    "kanji": "議論",
    "hiragana": "ぎろん",
    "korean": "의논",
    "level": "N2"
  },
  {
    "kanji": "金",
    "hiragana": "きん",
    "korean": "금",
    "level": "N2"
  },
  {
    "kanji": "銀",
    "hiragana": "ぎん",
    "korean": "은",
    "level": "N2"
  },
  {
    "kanji": "金額",
    "hiragana": "きんがく",
    "korean": "금액",
    "level": "N2"
  },
  {
    "kanji": "金庫",
    "hiragana": "きんこ",
    "korean": "금고",
    "level": "N2"
  },
  {
    "kanji": "禁じる",
    "hiragana": "きんじる",
    "korean": "금하다. 금지하다",
    "level": "N2"
  },
  {
    "kanji": "金銭",
    "hiragana": "きんせん",
    "korean": "금전",
    "level": "N2"
  },
  {
    "kanji": "金属",
    "hiragana": "きんぞく",
    "korean": "금속",
    "level": "N2"
  },
  {
    "kanji": "近代",
    "hiragana": "きんだい",
    "korean": "근대",
    "level": "N2"
  },
  {
    "kanji": "緊張",
    "hiragana": "きんちょう",
    "korean": "긴장",
    "level": "N2"
  },
  {
    "kanji": "筋肉",
    "hiragana": "きんにく",
    "korean": "근육",
    "level": "N2"
  },
  {
    "kanji": "金融",
    "hiragana": "きんゆう",
    "korean": "금융",
    "level": "N2"
  },
  {
    "kanji": "-句",
    "hiragana": "く",
    "korean": "(숫자+)-구 (글)",
    "level": "N2"
  },
  {
    "kanji": "-区",
    "hiragana": "く",
    "korean": "-구 (구획)",
    "level": "N2"
  },
  {
    "kanji": "食う",
    "hiragana": "くう",
    "korean": "먹다 (남자말)",
    "level": "N2"
  },
  {
    "kanji": "偶数",
    "hiragana": "ぐうすう",
    "korean": "짝수",
    "level": "N2"
  },
  {
    "kanji": "偶然",
    "hiragana": "ぐうぜん",
    "korean": "우연히",
    "level": "N2"
  },
  {
    "kanji": "空想",
    "hiragana": "くうそう",
    "korean": "공상",
    "level": "N2"
  },
  {
    "kanji": "空中",
    "hiragana": "くうちゅう",
    "korean": "공중",
    "level": "N2"
  },
  {
    "kanji": "くぎ",
    "hiragana": "くぎ",
    "korean": "못",
    "level": "N2"
  },
  {
    "kanji": "区切る/句切る",
    "hiragana": "くぎる",
    "korean": "(1G) 단락을 짓다. 구획 짓다",
    "level": "N2"
  },
  {
    "kanji": "鎖",
    "hiragana": "くさり",
    "korean": "사슬",
    "level": "N2"
  },
  {
    "kanji": "くし",
    "hiragana": "くし",
    "korean": "빗",
    "level": "N2"
  },
  {
    "kanji": "苦情",
    "hiragana": "くじょう",
    "korean": "고충. 불평. 불만",
    "level": "N2"
  },
  {
    "kanji": "苦心",
    "hiragana": "くしん",
    "korean": "고심",
    "level": "N2"
  },
  {
    "kanji": "くず",
    "hiragana": "くず",
    "korean": "쓰레기. 부스러기",
    "level": "N2"
  },
  {
    "kanji": "崩す",
    "hiragana": "くずす",
    "korean": "무너뜨리다",
    "level": "N2"
  },
  {
    "kanji": "崩れる",
    "hiragana": "くずれる",
    "korean": "무너지다. 허물어지다. 붕괴하다",
    "level": "N2"
  },
  {
    "kanji": "管",
    "hiragana": "くだ",
    "korean": "관. 속이 빈 둥근 막대",
    "level": "N2"
  },
  {
    "kanji": "具体的な",
    "hiragana": "ぐたいてきな",
    "korean": "구체적인",
    "level": "N2"
  },
  {
    "kanji": "砕く",
    "hiragana": "くだく",
    "korean": "부수다. 깨뜨리다",
    "level": "N2"
  },
  {
    "kanji": "砕ける",
    "hiragana": "くだける",
    "korean": "부서지다. 깨지다",
    "level": "N2"
  },
  {
    "kanji": "唇",
    "hiragana": "くちびる",
    "korean": "입술",
    "level": "N2"
  },
  {
    "kanji": "口紅",
    "hiragana": "くちべに",
    "korean": "입술연지. 립스틱",
    "level": "N2"
  },
  {
    "kanji": "苦痛",
    "hiragana": "くつう",
    "korean": "고통",
    "level": "N2"
  },
  {
    "kanji": "くっつく",
    "hiragana": "くっつく",
    "korean": "달라붙다",
    "level": "N2"
  },
  {
    "kanji": "くっつける",
    "hiragana": "くっつける",
    "korean": "붙이다. 들러붙게 하다",
    "level": "N2"
  },
  {
    "kanji": "くどい",
    "hiragana": "くどい",
    "korean": "지루할 정도로 장황하다. 끈덕지다",
    "level": "N2"
  },
  {
    "kanji": "句読点",
    "hiragana": "くとうてん",
    "korean": "구두점",
    "level": "N2"
  },
  {
    "kanji": "工夫",
    "hiragana": "くふう",
    "korean": "여러 가지로 궁리함. 고안함",
    "level": "N2"
  },
  {
    "kanji": "区分",
    "hiragana": "くぶん",
    "korean": "구분",
    "level": "N2"
  },
  {
    "kanji": "組",
    "hiragana": "くみ",
    "korean": "조. 반. 학급. 한 패. 세트. 쌍. 조판",
    "level": "N2"
  },
  {
    "kanji": "組合",
    "hiragana": "くみあい",
    "korean": "(노동)조합",
    "level": "N2"
  },
  {
    "kanji": "組み合わせ",
    "hiragana": "くみあわせ",
    "korean": "짜 맞춤. 편성. 조합",
    "level": "N2"
  },
  {
    "kanji": "組み立てる",
    "hiragana": "くみたてる",
    "korean": "조립하다",
    "level": "N2"
  },
  {
    "kanji": "くむ",
    "hiragana": "くむ",
    "korean": "(물을) 푸다. 퍼올리다",
    "level": "N2"
  },
  {
    "kanji": "酌む",
    "hiragana": "くむ",
    "korean": "따라서 마시다. 추측하다. 참작하다",
    "level": "N2"
  },
  {
    "kanji": "組む",
    "hiragana": "くむ",
    "korean": "엇걸다. 끼다. 짜다",
    "level": "N2"
  },
  {
    "kanji": "悔(や)む",
    "hiragana": "くやむ",
    "korean": "후회하다",
    "level": "N2"
  },
  {
    "kanji": "クラシック",
    "hiragana": "クラシック",
    "korean": "클래식",
    "level": "N2"
  },
  {
    "kanji": "クリーム",
    "hiragana": "クリーム",
    "korean": "크림",
    "level": "N2"
  },
  {
    "kanji": "クリスマス",
    "hiragana": "クリスマス",
    "korean": "크리스마스",
    "level": "N2"
  },
  {
    "kanji": "狂う",
    "hiragana": "くるう",
    "korean": "미치다. 이상해지다",
    "level": "N2"
  },
  {
    "kanji": "くるむ",
    "hiragana": "くるむ",
    "korean": "휩싸다. 감싸다. 둘러싸다",
    "level": "N2"
  },
  {
    "kanji": "暮れ",
    "hiragana": "くれ",
    "korean": "해질 녘. 연말",
    "level": "N2"
  },
  {
    "kanji": "黒字",
    "hiragana": "くろじ",
    "korean": "흑자",
    "level": "N2"
  },
  {
    "kanji": "くわえる",
    "hiragana": "くわえる",
    "korean": "물다",
    "level": "N2"
  },
  {
    "kanji": "-軍",
    "hiragana": "ぐん",
    "korean": "-군 (군대)",
    "level": "N2"
  },
  {
    "kanji": "軍隊",
    "hiragana": "ぐんたい",
    "korean": "군대",
    "level": "N2"
  },
  {
    "kanji": "訓読",
    "hiragana": "くんどく",
    "korean": "한자를 훈으로 읽음. 훈독",
    "level": "N2"
  },
  {
    "kanji": "訓読(み)",
    "hiragana": "くんよみ",
    "korean": "한자를 훈으로 읽음. 훈독 ＝くんどく[訓読]",
    "level": "N2"
  },
  {
    "kanji": "訓練",
    "hiragana": "くんれん",
    "korean": "훈련",
    "level": "N2"
  },
  {
    "kanji": "計-",
    "hiragana": "けい-",
    "korean": "총- (합계)",
    "level": "N2"
  },
  {
    "kanji": "軽-",
    "hiragana": "けい-",
    "korean": "경- (가벼운)",
    "level": "N2"
  },
  {
    "kanji": "敬意",
    "hiragana": "けいい",
    "korean": "경의",
    "level": "N2"
  },
  {
    "kanji": "契機",
    "hiragana": "けいき",
    "korean": "계기",
    "level": "N2"
  },
  {
    "kanji": "景気",
    "hiragana": "けいき",
    "korean": "경기",
    "level": "N2"
  },
  {
    "kanji": "敬語",
    "hiragana": "けいご",
    "korean": "경어",
    "level": "N2"
  },
  {
    "kanji": "稽古",
    "hiragana": "けいこ",
    "korean": "배움",
    "level": "N2"
  },
  {
    "kanji": "傾向",
    "hiragana": "けいこう",
    "korean": "경향",
    "level": "N2"
  },
  {
    "kanji": "蛍光灯",
    "hiragana": "けいこうとう",
    "korean": "형광등",
    "level": "N2"
  },
  {
    "kanji": "警告",
    "hiragana": "けいこく",
    "korean": "경고",
    "level": "N2"
  },
  {
    "kanji": "刑事",
    "hiragana": "けいじ",
    "korean": "형사",
    "level": "N2"
  },
  {
    "kanji": "掲示",
    "hiragana": "けいじ",
    "korean": "게시",
    "level": "N2"
  },
  {
    "kanji": "形式",
    "hiragana": "けいしき",
    "korean": "형식",
    "level": "N2"
  },
  {
    "kanji": "継続",
    "hiragana": "けいぞく",
    "korean": "계속",
    "level": "N2"
  },
  {
    "kanji": "経度",
    "hiragana": "けいど",
    "korean": "경도",
    "level": "N2"
  },
  {
    "kanji": "芸能",
    "hiragana": "げいのう",
    "korean": "예능. 연예",
    "level": "N2"
  },
  {
    "kanji": "競馬",
    "hiragana": "けいば",
    "korean": "경마",
    "level": "N2"
  },
  {
    "kanji": "警備",
    "hiragana": "けいび",
    "korean": "경비",
    "level": "N2"
  },
  {
    "kanji": "経由",
    "hiragana": "けいゆ",
    "korean": "경유",
    "level": "N2"
  },
  {
    "kanji": "形容詞",
    "hiragana": "けいようし",
    "korean": "형용사",
    "level": "N2"
  },
  {
    "kanji": "形容動詞",
    "hiragana": "けいようどうし",
    "korean": "형용동사. な형용사",
    "level": "N2"
  },
  {
    "kanji": "外科",
    "hiragana": "げか",
    "korean": "외과",
    "level": "N2"
  },
  {
    "kanji": "毛皮",
    "hiragana": "けがわ",
    "korean": "모피. 털가죽",
    "level": "N2"
  },
  {
    "kanji": "劇",
    "hiragana": "げき",
    "korean": "극. 연극",
    "level": "N2"
  },
  {
    "kanji": "劇場",
    "hiragana": "げきじょう",
    "korean": "극장",
    "level": "N2"
  },
  {
    "kanji": "激増",
    "hiragana": "げきぞう",
    "korean": "격증. 크게 증가함",
    "level": "N2"
  },
  {
    "kanji": "下車",
    "hiragana": "げしゃ",
    "korean": "하차",
    "level": "N2"
  },
  {
    "kanji": "削る",
    "hiragana": "けずる",
    "korean": "깎다. 깎아내다. 삭감하다",
    "level": "N2"
  },
  {
    "kanji": "げた",
    "hiragana": "げた",
    "korean": "나막신",
    "level": "N2"
  },
  {
    "kanji": "桁",
    "hiragana": "けた",
    "korean": "자릿수",
    "level": "N2"
  },
  {
    "kanji": "血圧",
    "hiragana": "けつあつ",
    "korean": "혈압",
    "level": "N2"
  },
  {
    "kanji": "欠陥",
    "hiragana": "けっかん",
    "korean": "결함",
    "level": "N2"
  },
  {
    "kanji": "月給",
    "hiragana": "げっきゅう",
    "korean": "월급",
    "level": "N2"
  },
  {
    "kanji": "決行",
    "hiragana": "けっこう",
    "korean": "결행. 단행",
    "level": "N2"
  },
  {
    "kanji": "傑作",
    "hiragana": "けっさく",
    "korean": "걸작",
    "level": "N2"
  },
  {
    "kanji": "月末",
    "hiragana": "げつまつ",
    "korean": "월말",
    "level": "N2"
  },
  {
    "kanji": "気配",
    "hiragana": "けはい",
    "korean": "기미. 기색",
    "level": "N2"
  },
  {
    "kanji": "けむい",
    "hiragana": "けむい",
    "korean": "(연기 등이) 맵다. 냅다 ＝けむたい",
    "level": "N2"
  },
  {
    "kanji": "けむたい",
    "hiragana": "けむたい",
    "korean": "(연기 등이) 맵다. 냅다",
    "level": "N2"
  },
  {
    "kanji": "-券",
    "hiragana": "けん",
    "korean": "-권 (ticket)",
    "level": "N2"
  },
  {
    "kanji": "-権",
    "hiragana": "けん",
    "korean": "-권 (권리)",
    "level": "N2"
  },
  {
    "kanji": "県",
    "hiragana": "けん",
    "korean": "현 (일본의 행정 구분. 都1 道1 府2 県43)",
    "level": "N2"
  },
  {
    "kanji": "現-",
    "hiragana": "げん-",
    "korean": "현- (지금)",
    "level": "N2"
  },
  {
    "kanji": "見解",
    "hiragana": "けんかい",
    "korean": "견해",
    "level": "N2"
  },
  {
    "kanji": "見学",
    "hiragana": "けんがく",
    "korean": "견학",
    "level": "N2"
  },
  {
    "kanji": "謙虚な",
    "hiragana": "けんきょな",
    "korean": "겸허한",
    "level": "N2"
  },
  {
    "kanji": "原稿",
    "hiragana": "げんこう",
    "korean": "원고",
    "level": "N2"
  },
  {
    "kanji": "原産",
    "hiragana": "げんさん",
    "korean": "원산(지)",
    "level": "N2"
  },
  {
    "kanji": "原始的な",
    "hiragana": "げんしてきな",
    "korean": "원시적인",
    "level": "N2"
  },
  {
    "kanji": "研修",
    "hiragana": "けんしゅう",
    "korean": "연수",
    "level": "N2"
  },
  {
    "kanji": "厳重な",
    "hiragana": "げんじゅうな",
    "korean": "엄중한",
    "level": "N2"
  },
  {
    "kanji": "現象",
    "hiragana": "げんしょう",
    "korean": "현상",
    "level": "N2"
  },
  {
    "kanji": "現状",
    "hiragana": "げんじょう",
    "korean": "현재 상황",
    "level": "N2"
  },
  {
    "kanji": "謙遜",
    "hiragana": "けんそん",
    "korean": "겸손",
    "level": "N2"
  },
  {
    "kanji": "建築",
    "hiragana": "けんちく",
    "korean": "건축",
    "level": "N2"
  },
  {
    "kanji": "県庁",
    "hiragana": "けんちょう",
    "korean": "현청 (도청에 해당함)",
    "level": "N2"
  },
  {
    "kanji": "検討",
    "hiragana": "けんとう",
    "korean": "검토",
    "level": "N2"
  },
  {
    "kanji": "見当",
    "hiragana": "けんとう",
    "korean": "어림을 잡음",
    "level": "N2"
  },
  {
    "kanji": "現に",
    "hiragana": "げんに",
    "korean": "실제로. 목전에",
    "level": "N2"
  },
  {
    "kanji": "現場",
    "hiragana": "げんば",
    "korean": "현장",
    "level": "N2"
  },
  {
    "kanji": "顕微鏡",
    "hiragana": "けんびきょう",
    "korean": "현미경",
    "level": "N2"
  },
  {
    "kanji": "憲法",
    "hiragana": "けんぽう",
    "korean": "헌법",
    "level": "N2"
  },
  {
    "kanji": "懸命な",
    "hiragana": "けんめいな",
    "korean": "힘껏 한. 열심인. 결사적인",
    "level": "N2"
  },
  {
    "kanji": "賢明な",
    "hiragana": "けんめいな",
    "korean": "현명한",
    "level": "N2"
  },
  {
    "kanji": "原油",
    "hiragana": "げんゆ",
    "korean": "원유",
    "level": "N2"
  },
  {
    "kanji": "権利",
    "hiragana": "けんり",
    "korean": "권리",
    "level": "N2"
  },
  {
    "kanji": "原理",
    "hiragana": "げんり",
    "korean": "원리",
    "level": "N2"
  },
  {
    "kanji": "原料",
    "hiragana": "げんりょう",
    "korean": "원료",
    "level": "N2"
  },
  {
    "kanji": "-後",
    "hiragana": "ご",
    "korean": "-후 (뒤)",
    "level": "N2"
  },
  {
    "kanji": "碁",
    "hiragana": "ご",
    "korean": "바둑",
    "level": "N2"
  },
  {
    "kanji": "恋しい",
    "hiragana": "こいしい",
    "korean": "그립다",
    "level": "N2"
  },
  {
    "kanji": "-校",
    "hiragana": "こう",
    "korean": "-교 (학교)",
    "level": "N2"
  },
  {
    "kanji": "-号",
    "hiragana": "ごう",
    "korean": "-호 (명칭)",
    "level": "N2"
  },
  {
    "kanji": "強引な",
    "hiragana": "ごういんな",
    "korean": "억지로 시키는. 강제적인",
    "level": "N2"
  },
  {
    "kanji": "講演",
    "hiragana": "こうえん",
    "korean": "강연",
    "level": "N2"
  },
  {
    "kanji": "硬貨",
    "hiragana": "こうか",
    "korean": "동전",
    "level": "N2"
  },
  {
    "kanji": "公害",
    "hiragana": "こうがい",
    "korean": "공해",
    "level": "N2"
  },
  {
    "kanji": "高価な",
    "hiragana": "こうかな",
    "korean": "고가의. 값이 비싼",
    "level": "N2"
  },
  {
    "kanji": "豪華な",
    "hiragana": "ごうかな",
    "korean": "호화로운",
    "level": "N2"
  },
  {
    "kanji": "交換",
    "hiragana": "こうかん",
    "korean": "교환",
    "level": "N2"
  },
  {
    "kanji": "公共",
    "hiragana": "こうきょう",
    "korean": "공공",
    "level": "N2"
  },
  {
    "kanji": "航空",
    "hiragana": "こうくう",
    "korean": "항공",
    "level": "N2"
  },
  {
    "kanji": "光景",
    "hiragana": "こうけい",
    "korean": "광경",
    "level": "N2"
  },
  {
    "kanji": "工芸",
    "hiragana": "こうげい",
    "korean": "공예",
    "level": "N2"
  },
  {
    "kanji": "合計",
    "hiragana": "ごうけい",
    "korean": "합계. 총액",
    "level": "N2"
  },
  {
    "kanji": "攻撃",
    "hiragana": "こうげき",
    "korean": "공격",
    "level": "N2"
  },
  {
    "kanji": "貢献",
    "hiragana": "こうけん",
    "korean": "공헌",
    "level": "N2"
  },
  {
    "kanji": "交差",
    "hiragana": "こうさ",
    "korean": "교차",
    "level": "N2"
  },
  {
    "kanji": "耕作",
    "hiragana": "こうさく",
    "korean": "경작",
    "level": "N2"
  },
  {
    "kanji": "講師",
    "hiragana": "こうし",
    "korean": "강사",
    "level": "N2"
  },
  {
    "kanji": "公式",
    "hiragana": "こうしき",
    "korean": "공식",
    "level": "N2"
  },
  {
    "kanji": "口実",
    "hiragana": "こうじつ",
    "korean": "구실. 핑계",
    "level": "N2"
  },
  {
    "kanji": "後者",
    "hiragana": "こうしゃ",
    "korean": "후자 (둘 중의 뒤의 것)",
    "level": "N2"
  },
  {
    "kanji": "校舎",
    "hiragana": "こうしゃ",
    "korean": "교사 (학교 건물)",
    "level": "N2"
  },
  {
    "kanji": "公衆",
    "hiragana": "こうしゅう",
    "korean": "공중",
    "level": "N2"
  },
  {
    "kanji": "向上",
    "hiragana": "こうじょう",
    "korean": "향상",
    "level": "N2"
  },
  {
    "kanji": "香水",
    "hiragana": "こうすい",
    "korean": "향수",
    "level": "N2"
  },
  {
    "kanji": "構成",
    "hiragana": "こうせい",
    "korean": "구성",
    "level": "N2"
  },
  {
    "kanji": "公正な",
    "hiragana": "こうせいな",
    "korean": "공정한",
    "level": "N2"
  },
  {
    "kanji": "功績",
    "hiragana": "こうせき",
    "korean": "공적. 공로",
    "level": "N2"
  },
  {
    "kanji": "光線",
    "hiragana": "こうせん",
    "korean": "광선",
    "level": "N2"
  },
  {
    "kanji": "構造",
    "hiragana": "こうぞう",
    "korean": "구조",
    "level": "N2"
  },
  {
    "kanji": "高層",
    "hiragana": "こうそう",
    "korean": "고층",
    "level": "N2"
  },
  {
    "kanji": "高速",
    "hiragana": "こうそく",
    "korean": "고속",
    "level": "N2"
  },
  {
    "kanji": "交替/交代",
    "hiragana": "こうたい",
    "korean": "교체. 교대",
    "level": "N2"
  },
  {
    "kanji": "耕地",
    "hiragana": "こうち",
    "korean": "경지. 경작지",
    "level": "N2"
  },
  {
    "kanji": "肯定",
    "hiragana": "こうてい",
    "korean": "긍정",
    "level": "N2"
  },
  {
    "kanji": "高度",
    "hiragana": "こうど",
    "korean": "고도. 높이",
    "level": "N2"
  },
  {
    "kanji": "強盗",
    "hiragana": "ごうとう",
    "korean": "강도",
    "level": "N2"
  },
  {
    "kanji": "高等",
    "hiragana": "こうとう",
    "korean": "고등",
    "level": "N2"
  },
  {
    "kanji": "高度な",
    "hiragana": "こうどな",
    "korean": "고도의. 정도가 높은",
    "level": "N2"
  },
  {
    "kanji": "公表",
    "hiragana": "こうひょう",
    "korean": "공표. 세상에 널리 알림",
    "level": "N2"
  },
  {
    "kanji": "鉱物",
    "hiragana": "こうぶつ",
    "korean": "광물",
    "level": "N2"
  },
  {
    "kanji": "公平な",
    "hiragana": "こうへいな",
    "korean": "공평한",
    "level": "N2"
  },
  {
    "kanji": "候補",
    "hiragana": "こうほ",
    "korean": "후보",
    "level": "N2"
  },
  {
    "kanji": "公務",
    "hiragana": "こうむ",
    "korean": "공무",
    "level": "N2"
  },
  {
    "kanji": "項目",
    "hiragana": "こうもく",
    "korean": "항목",
    "level": "N2"
  },
  {
    "kanji": "合理的な",
    "hiragana": "ごうりてきな",
    "korean": "합리적인",
    "level": "N2"
  },
  {
    "kanji": "交流",
    "hiragana": "こうりゅう",
    "korean": "교류",
    "level": "N2"
  },
  {
    "kanji": "考慮",
    "hiragana": "こうりょ",
    "korean": "고려",
    "level": "N2"
  },
  {
    "kanji": "越える",
    "hiragana": "こえる",
    "korean": "넘다. 넘어가다",
    "level": "N2"
  },
  {
    "kanji": "超える",
    "hiragana": "こえる",
    "korean": "기준을 넘다. 초월하다",
    "level": "N2"
  },
  {
    "kanji": "コース",
    "hiragana": "コース",
    "korean": "코스",
    "level": "N2"
  },
  {
    "kanji": "コーチ",
    "hiragana": "コーチ",
    "korean": "코치",
    "level": "N2"
  },
  {
    "kanji": "コード",
    "hiragana": "コード",
    "korean": "코드",
    "level": "N2"
  },
  {
    "kanji": "コーラス",
    "hiragana": "コーラス",
    "korean": "코러스. 합창",
    "level": "N2"
  },
  {
    "kanji": "ゴール",
    "hiragana": "ゴール",
    "korean": "골. 승점",
    "level": "N2"
  },
  {
    "kanji": "凍る",
    "hiragana": "こおる",
    "korean": "얼다",
    "level": "N2"
  },
  {
    "kanji": "焦がす",
    "hiragana": "こがす",
    "korean": "눌리다. 태우다",
    "level": "N2"
  },
  {
    "kanji": "呼吸",
    "hiragana": "こきゅう",
    "korean": "호흡",
    "level": "N2"
  },
  {
    "kanji": "極",
    "hiragana": "ごく",
    "korean": "극히. 아주",
    "level": "N2"
  },
  {
    "kanji": "語句",
    "hiragana": "ごく",
    "korean": "어구. 어귀",
    "level": "N2"
  },
  {
    "kanji": "国王",
    "hiragana": "こくおう",
    "korean": "국왕",
    "level": "N2"
  },
  {
    "kanji": "国籍",
    "hiragana": "こくせき",
    "korean": "국적",
    "level": "N2"
  },
  {
    "kanji": "克服",
    "hiragana": "こくふく",
    "korean": "극복",
    "level": "N2"
  },
  {
    "kanji": "穀物",
    "hiragana": "こくもつ",
    "korean": "곡물. 곡식",
    "level": "N2"
  },
  {
    "kanji": "ご苦労様",
    "hiragana": "ごくろうさま",
    "korean": "수고하셨습니다. 수고를 하셨군요",
    "level": "N2"
  },
  {
    "kanji": "焦げる",
    "hiragana": "こげる",
    "korean": "눋다. 타다",
    "level": "N2"
  },
  {
    "kanji": "凍える",
    "hiragana": "こごえる",
    "korean": "얼다. 추위로 떨다",
    "level": "N2"
  },
  {
    "kanji": "心当たり",
    "hiragana": "こころあたり",
    "korean": "짐작. 짐작 가는 곳",
    "level": "N2"
  },
  {
    "kanji": "心得る",
    "hiragana": "こころえる",
    "korean": "알다. 납득하다",
    "level": "N2"
  },
  {
    "kanji": "腰掛け",
    "hiragana": "こしかけ",
    "korean": "걸상",
    "level": "N2"
  },
  {
    "kanji": "腰掛ける",
    "hiragana": "こしかける",
    "korean": "걸터앉다",
    "level": "N2"
  },
  {
    "kanji": "こしょう",
    "hiragana": "こしょう",
    "korean": "후추. 후춧가루",
    "level": "N2"
  },
  {
    "kanji": "こしらえる",
    "hiragana": "こしらえる",
    "korean": "만들다. 마련하다. 장만하다",
    "level": "N2"
  },
  {
    "kanji": "越す",
    "hiragana": "こす",
    "korean": "넘다. 넘어가다",
    "level": "N2"
  },
  {
    "kanji": "超す",
    "hiragana": "こす",
    "korean": "넘다. 초과하다",
    "level": "N2"
  },
  {
    "kanji": "擦る",
    "hiragana": "こする",
    "korean": "문지르다. 비비다",
    "level": "N2"
  },
  {
    "kanji": "個体",
    "hiragana": "こたい",
    "korean": "개체",
    "level": "N2"
  },
  {
    "kanji": "国家",
    "hiragana": "こっか",
    "korean": "국가",
    "level": "N2"
  },
  {
    "kanji": "小遣い",
    "hiragana": "こづかい",
    "korean": "용돈",
    "level": "N2"
  },
  {
    "kanji": "国境",
    "hiragana": "こっきょう",
    "korean": "국경",
    "level": "N2"
  },
  {
    "kanji": "コック",
    "hiragana": "コック",
    "korean": "요리사",
    "level": "N2"
  },
  {
    "kanji": "骨折",
    "hiragana": "こっせつ",
    "korean": "골절",
    "level": "N2"
  },
  {
    "kanji": "古典",
    "hiragana": "こてん",
    "korean": "고전",
    "level": "N2"
  },
  {
    "kanji": "琴",
    "hiragana": "こと",
    "korean": "거문고",
    "level": "N2"
  },
  {
    "kanji": "ことづける",
    "hiragana": "ことづける",
    "korean": "전언을 부탁하다",
    "level": "N2"
  },
  {
    "kanji": "異なる",
    "hiragana": "ことなる",
    "korean": "다르다. 같지 않다",
    "level": "N2"
  },
  {
    "kanji": "言葉遣い",
    "hiragana": "ことばづかい",
    "korean": "말씨. 말투",
    "level": "N2"
  },
  {
    "kanji": "ことわざ",
    "hiragana": "ことわざ",
    "korean": "속담",
    "level": "N2"
  },
  {
    "kanji": "粉",
    "hiragana": "こな",
    "korean": "가루",
    "level": "N2"
  },
  {
    "kanji": "ご無沙汰-",
    "hiragana": "ごぶさたしております",
    "korean": "오래간만입니다 (방문. 편지에서)",
    "level": "N2"
  },
  {
    "kanji": "ゴム",
    "hiragana": "ゴム",
    "korean": "고무",
    "level": "N2"
  },
  {
    "kanji": "小麦",
    "hiragana": "こむぎ",
    "korean": "소맥. 밀",
    "level": "N2"
  },
  {
    "kanji": "込める",
    "hiragana": "こめる",
    "korean": "속에 넣다. (마음을)담다",
    "level": "N2"
  },
  {
    "kanji": "小屋",
    "hiragana": "こや",
    "korean": "오두막집. 작고 초라한 집",
    "level": "N2"
  },
  {
    "kanji": "堪える",
    "hiragana": "こらえる",
    "korean": "참다. 견디다. 용서하다",
    "level": "N2"
  },
  {
    "kanji": "娯楽",
    "hiragana": "ごらく",
    "korean": "오락",
    "level": "N2"
  },
  {
    "kanji": "ご覧",
    "hiragana": "ごらん",
    "korean": "보렴. …해보렴",
    "level": "N2"
  },
  {
    "kanji": "コレクション",
    "hiragana": "コレクション",
    "korean": "컬렉션. 수집",
    "level": "N2"
  },
  {
    "kanji": "これら",
    "hiragana": "これら",
    "korean": "이들. 이것들",
    "level": "N2"
  },
  {
    "kanji": "頃",
    "hiragana": "ころ",
    "korean": "경. 시절. 시기",
    "level": "N2"
  },
  {
    "kanji": "紺色",
    "hiragana": "こんいろ",
    "korean": "곤색",
    "level": "N2"
  },
  {
    "kanji": "コンクール",
    "hiragana": "コンクール",
    "korean": "콩쿠르. 경연 대회",
    "level": "N2"
  },
  {
    "kanji": "コンクリート",
    "hiragana": "コンクリート",
    "korean": "콘크리트",
    "level": "N2"
  },
  {
    "kanji": "混合",
    "hiragana": "こんごう",
    "korean": "혼합",
    "level": "N2"
  },
  {
    "kanji": "コンセント",
    "hiragana": "コンセント",
    "korean": "콘센트",
    "level": "N2"
  },
  {
    "kanji": "献立",
    "hiragana": "こんだて",
    "korean": "차림표. 메뉴",
    "level": "N2"
  },
  {
    "kanji": "困難な",
    "hiragana": "こんなんな",
    "korean": "곤란한. 힘든",
    "level": "N2"
  },
  {
    "kanji": "今日",
    "hiragana": "こんにち",
    "korean": "오늘날. 요즘",
    "level": "N2"
  },
  {
    "kanji": "婚約",
    "hiragana": "こんやく",
    "korean": "약혼",
    "level": "N2"
  },
  {
    "kanji": "差",
    "hiragana": "さ",
    "korean": "차. 차이",
    "level": "N2"
  },
  {
    "kanji": "サークル",
    "hiragana": "サークル",
    "korean": "서클. 동아리",
    "level": "N2"
  },
  {
    "kanji": "再-",
    "hiragana": "さい-",
    "korean": "재- (다시)",
    "level": "N2"
  },
  {
    "kanji": "最-",
    "hiragana": "さい-",
    "korean": "최- (가장)",
    "level": "N2"
  },
  {
    "kanji": "際",
    "hiragana": "さい",
    "korean": "때. 기회",
    "level": "N2"
  },
  {
    "kanji": "在学",
    "hiragana": "ざいがく",
    "korean": "재학",
    "level": "N2"
  },
  {
    "kanji": "再三",
    "hiragana": "さいさん",
    "korean": "재삼. 여러 번",
    "level": "N2"
  },
  {
    "kanji": "財産",
    "hiragana": "ざいさん",
    "korean": "재산",
    "level": "N2"
  },
  {
    "kanji": "最終",
    "hiragana": "さいしゅう",
    "korean": "최종",
    "level": "N2"
  },
  {
    "kanji": "催促",
    "hiragana": "さいそく",
    "korean": "재촉. 독촉",
    "level": "N2"
  },
  {
    "kanji": "最中",
    "hiragana": "さいちゅう",
    "korean": "한창 …하고 있는 중",
    "level": "N2"
  },
  {
    "kanji": "災難",
    "hiragana": "さいなん",
    "korean": "재난",
    "level": "N2"
  },
  {
    "kanji": "裁判",
    "hiragana": "さいばん",
    "korean": "재판",
    "level": "N2"
  },
  {
    "kanji": "裁縫",
    "hiragana": "さいほう",
    "korean": "재봉. 바느질",
    "level": "N2"
  },
  {
    "kanji": "材木",
    "hiragana": "ざいもく",
    "korean": "재목. 목재",
    "level": "N2"
  },
  {
    "kanji": "サイレン",
    "hiragana": "サイレン",
    "korean": "사이렌",
    "level": "N2"
  },
  {
    "kanji": "幸い(に)",
    "hiragana": "さいわい(に)",
    "korean": "다행히",
    "level": "N2"
  },
  {
    "kanji": "幸いな",
    "hiragana": "さいわいな",
    "korean": "다행스러운",
    "level": "N2"
  },
  {
    "kanji": "境",
    "hiragana": "さかい",
    "korean": "경계. 갈림길. 기로",
    "level": "N2"
  },
  {
    "kanji": "逆さ",
    "hiragana": "さかさ",
    "korean": "＝さかさま",
    "level": "N2"
  },
  {
    "kanji": "逆さま",
    "hiragana": "さかさま",
    "korean": "거꾸로 됨. 반대로 됨. 역",
    "level": "N2"
  },
  {
    "kanji": "遡る",
    "hiragana": "さかのぼる",
    "korean": "거슬러 올라가다. 소급하다",
    "level": "N2"
  },
  {
    "kanji": "酒場",
    "hiragana": "さかば",
    "korean": "술집",
    "level": "N2"
  },
  {
    "kanji": "逆らう",
    "hiragana": "さからう",
    "korean": "거스르다. 거슬러 나아가다. 거역하다",
    "level": "N2"
  },
  {
    "kanji": "盛り",
    "hiragana": "さかり",
    "korean": "한창. 성행. 발정",
    "level": "N2"
  },
  {
    "kanji": "先程",
    "hiragana": "さきほど",
    "korean": "아까. 조금 전",
    "level": "N2"
  },
  {
    "kanji": "-作",
    "hiragana": "さく",
    "korean": "-작 (만듦)",
    "level": "N2"
  },
  {
    "kanji": "昨-",
    "hiragana": "さく-",
    "korean": "작- (지난)",
    "level": "N2"
  },
  {
    "kanji": "索引",
    "hiragana": "さくいん",
    "korean": "색인. 인덱스",
    "level": "N2"
  },
  {
    "kanji": "削除",
    "hiragana": "さくじょ",
    "korean": "삭제",
    "level": "N2"
  },
  {
    "kanji": "作成",
    "hiragana": "さくせい",
    "korean": "작성",
    "level": "N2"
  },
  {
    "kanji": "作製",
    "hiragana": "さくせい",
    "korean": "제작. 만듦",
    "level": "N2"
  },
  {
    "kanji": "作物",
    "hiragana": "さくもつ",
    "korean": "작물. 농작물",
    "level": "N2"
  },
  {
    "kanji": "探る",
    "hiragana": "さぐる",
    "korean": "뒤지다. 더듬어 찾다. 탐지하다. 살피다",
    "level": "N2"
  },
  {
    "kanji": "支える",
    "hiragana": "ささえる",
    "korean": "버티다. 떠받치다. 유지하다. 지탱하다",
    "level": "N2"
  },
  {
    "kanji": "ささやく",
    "hiragana": "ささやく",
    "korean": "속삭이다. 소곤거리다",
    "level": "N2"
  },
  {
    "kanji": "刺さる",
    "hiragana": "ささる",
    "korean": "박히다. 꽂히다. 찔리다",
    "level": "N2"
  },
  {
    "kanji": "さじ",
    "hiragana": "さじ",
    "korean": "숟가락",
    "level": "N2"
  },
  {
    "kanji": "座敷",
    "hiragana": "ざしき",
    "korean": "다다미방. 특히 객실",
    "level": "N2"
  },
  {
    "kanji": "差し支え",
    "hiragana": "さしつかえ",
    "korean": "지장. 지장되는 일",
    "level": "N2"
  },
  {
    "kanji": "刺(し)身",
    "hiragana": "さしみ",
    "korean": "생선회",
    "level": "N2"
  },
  {
    "kanji": "刺す",
    "hiragana": "さす",
    "korean": "찌르다. 쏘다",
    "level": "N2"
  },
  {
    "kanji": "指す",
    "hiragana": "さす",
    "korean": "가리키다. 지적하다",
    "level": "N2"
  },
  {
    "kanji": "挿す",
    "hiragana": "さす",
    "korean": "꽂다. 끼우다",
    "level": "N2"
  },
  {
    "kanji": "注す",
    "hiragana": "さす",
    "korean": "붓다. 따르다",
    "level": "N2"
  },
  {
    "kanji": "さすが",
    "hiragana": "さすが",
    "korean": "역시. 뭐라고 해도. 과연 (+그렇구나)",
    "level": "N2"
  },
  {
    "kanji": "札",
    "hiragana": "さつ",
    "korean": "지폐",
    "level": "N2"
  },
  {
    "kanji": "撮影",
    "hiragana": "さつえい",
    "korean": "촬영",
    "level": "N2"
  },
  {
    "kanji": "雑音",
    "hiragana": "ざつおん",
    "korean": "잡음",
    "level": "N2"
  },
  {
    "kanji": "早速",
    "hiragana": "さっそく",
    "korean": "즉시. 바로",
    "level": "N2"
  },
  {
    "kanji": "雑談",
    "hiragana": "ざつだん",
    "korean": "잡담",
    "level": "N2"
  },
  {
    "kanji": "さて",
    "hiragana": "さて",
    "korean": "그런데. 그럼. 자",
    "level": "N2"
  },
  {
    "kanji": "砂漠",
    "hiragana": "さばく",
    "korean": "사막",
    "level": "N2"
  },
  {
    "kanji": "さび",
    "hiragana": "さび",
    "korean": "녹",
    "level": "N2"
  },
  {
    "kanji": "さびる",
    "hiragana": "さびる",
    "korean": "녹슬다",
    "level": "N2"
  },
  {
    "kanji": "座布団",
    "hiragana": "ざぶとん",
    "korean": "방석",
    "level": "N2"
  },
  {
    "kanji": "差別",
    "hiragana": "さべつ",
    "korean": "차별",
    "level": "N2"
  },
  {
    "kanji": "作法",
    "hiragana": "さほう",
    "korean": "예의범절",
    "level": "N2"
  },
  {
    "kanji": "様々な",
    "hiragana": "さまざまな",
    "korean": "여러 가지의. 각양각색의",
    "level": "N2"
  },
  {
    "kanji": "妨げる",
    "hiragana": "さまたげる",
    "korean": "방해하다",
    "level": "N2"
  },
  {
    "kanji": "左右",
    "hiragana": "さゆう",
    "korean": "좌우",
    "level": "N2"
  },
  {
    "kanji": "更に",
    "hiragana": "さらに",
    "korean": "더욱더. 거듭",
    "level": "N2"
  },
  {
    "kanji": "騒がしい",
    "hiragana": "さわがしい",
    "korean": "시끄럽다. 소란스럽다. 뒤숭숭하다",
    "level": "N2"
  },
  {
    "kanji": "爽やかな",
    "hiragana": "さわやかな",
    "korean": "상쾌한. 산뜻한",
    "level": "N2"
  },
  {
    "kanji": "-産",
    "hiragana": "さん",
    "korean": "-산 (생산)",
    "level": "N2"
  },
  {
    "kanji": "参考",
    "hiragana": "さんこう",
    "korean": "참고",
    "level": "N2"
  },
  {
    "kanji": "酸性",
    "hiragana": "さんせい",
    "korean": "산성",
    "level": "N2"
  },
  {
    "kanji": "酸素",
    "hiragana": "さんそ",
    "korean": "산소",
    "level": "N2"
  },
  {
    "kanji": "産地",
    "hiragana": "さんち",
    "korean": "(생)산지",
    "level": "N2"
  },
  {
    "kanji": "サンプル",
    "hiragana": "サンプル",
    "korean": "샘플",
    "level": "N2"
  },
  {
    "kanji": "山林",
    "hiragana": "さんりん",
    "korean": "산림",
    "level": "N2"
  },
  {
    "kanji": "-史",
    "hiragana": "し",
    "korean": "-사 (역사)",
    "level": "N2"
  },
  {
    "kanji": "-士",
    "hiragana": "し",
    "korean": "-사 (선비. 특별한 자격을 갖춤)",
    "level": "N2"
  },
  {
    "kanji": "-師",
    "hiragana": "し",
    "korean": "-사 (스승. 종교 지도자. 전문가)",
    "level": "N2"
  },
  {
    "kanji": "-氏",
    "hiragana": "し",
    "korean": "-씨 (호칭)",
    "level": "N2"
  },
  {
    "kanji": "-次",
    "hiragana": "じ",
    "korean": "-차 (번째)",
    "level": "N2"
  },
  {
    "kanji": "しあさって",
    "hiragana": "しあさって",
    "korean": "글피",
    "level": "N2"
  },
  {
    "kanji": "シーズン",
    "hiragana": "シーズン",
    "korean": "시즌",
    "level": "N2"
  },
  {
    "kanji": "シーツ",
    "hiragana": "シーツ",
    "korean": "시트",
    "level": "N2"
  },
  {
    "kanji": "ジーパン",
    "hiragana": "ジーパン",
    "korean": "청바지 ＝ジーンズ",
    "level": "N2"
  },
  {
    "kanji": "ジーンズ",
    "hiragana": "ジーンズ",
    "korean": "진. 청바지",
    "level": "N2"
  },
  {
    "kanji": "自衛",
    "hiragana": "じえい",
    "korean": "자위",
    "level": "N2"
  },
  {
    "kanji": "ジェット機",
    "hiragana": "ジェットき",
    "korean": "제트기",
    "level": "N2"
  },
  {
    "kanji": "四角",
    "hiragana": "しかく",
    "korean": "사각(형)",
    "level": "N2"
  },
  {
    "kanji": "四角い",
    "hiragana": "しかくい",
    "korean": "네모지다",
    "level": "N2"
  },
  {
    "kanji": "直に",
    "hiragana": "じかに",
    "korean": "직접",
    "level": "N2"
  },
  {
    "kanji": "しかも",
    "hiragana": "しかも",
    "korean": "게다가. 더구나",
    "level": "N2"
  },
  {
    "kanji": "時期",
    "hiragana": "じき",
    "korean": "시기",
    "level": "N2"
  },
  {
    "kanji": "-式",
    "hiragana": "しき",
    "korean": "-식 (formula. style. ceremony)",
    "level": "N2"
  },
  {
    "kanji": "敷地",
    "hiragana": "しきち",
    "korean": "부지. 대지",
    "level": "N2"
  },
  {
    "kanji": "直に",
    "hiragana": "じきに",
    "korean": "곧. 금방. 바로",
    "level": "N2"
  },
  {
    "kanji": "支給",
    "hiragana": "しきゅう",
    "korean": "지급 (돈)",
    "level": "N2"
  },
  {
    "kanji": "至急",
    "hiragana": "しきゅう",
    "korean": "지급. 빨리",
    "level": "N2"
  },
  {
    "kanji": "しきりに",
    "hiragana": "しきりに",
    "korean": "자꾸만. 계속적으로. 끊임없이",
    "level": "N2"
  },
  {
    "kanji": "敷く",
    "hiragana": "しく",
    "korean": "깔다",
    "level": "N2"
  },
  {
    "kanji": "刺激",
    "hiragana": "しげき",
    "korean": "자극",
    "level": "N2"
  },
  {
    "kanji": "茂る",
    "hiragana": "しげる",
    "korean": "(1G) 초목이 무성하다. 빽빽히 들어차다",
    "level": "N2"
  },
  {
    "kanji": "資源",
    "hiragana": "しげん",
    "korean": "자원",
    "level": "N2"
  },
  {
    "kanji": "思考",
    "hiragana": "しこう",
    "korean": "사고. 생각",
    "level": "N2"
  },
  {
    "kanji": "自殺",
    "hiragana": "じさつ",
    "korean": "자살",
    "level": "N2"
  },
  {
    "kanji": "持参",
    "hiragana": "じさん",
    "korean": "지참",
    "level": "N2"
  },
  {
    "kanji": "事実",
    "hiragana": "じじつ",
    "korean": "사실",
    "level": "N2"
  },
  {
    "kanji": "磁石",
    "hiragana": "じしゃく",
    "korean": "자석",
    "level": "N2"
  },
  {
    "kanji": "四捨五入",
    "hiragana": "ししゃごにゅう",
    "korean": "사사오입. 반올림",
    "level": "N2"
  },
  {
    "kanji": "始終",
    "hiragana": "しじゅう",
    "korean": "시종. 처음부터 끝까지",
    "level": "N2"
  },
  {
    "kanji": "支出",
    "hiragana": "ししゅつ",
    "korean": "지출",
    "level": "N2"
  },
  {
    "kanji": "自身",
    "hiragana": "じしん",
    "korean": "자신. 자기. 스스로. 그 자체",
    "level": "N2"
  },
  {
    "kanji": "静まる",
    "hiragana": "しずまる",
    "korean": "조용해지다. 가라앉다. 안정되다",
    "level": "N2"
  },
  {
    "kanji": "姿勢",
    "hiragana": "しせい",
    "korean": "자세",
    "level": "N2"
  },
  {
    "kanji": "思想",
    "hiragana": "しそう",
    "korean": "사상",
    "level": "N2"
  },
  {
    "kanji": "子孫",
    "hiragana": "しそん",
    "korean": "자손",
    "level": "N2"
  },
  {
    "kanji": "死体",
    "hiragana": "したい",
    "korean": "시체",
    "level": "N2"
  },
  {
    "kanji": "-次第",
    "hiragana": "しだい",
    "korean": "…하는 대로 (즉시). …여부에 달려 있음",
    "level": "N2"
  },
  {
    "kanji": "下書(き)",
    "hiragana": "したがき",
    "korean": "초를 잡음. 초잡은 글. 초고",
    "level": "N2"
  },
  {
    "kanji": "従って",
    "hiragana": "したがって",
    "korean": "따라서. 그러므로",
    "level": "N2"
  },
  {
    "kanji": "自宅",
    "hiragana": "じたく",
    "korean": "자택",
    "level": "N2"
  },
  {
    "kanji": "下町",
    "hiragana": "したまち",
    "korean": "도시 안에 있는 개발이 덜 되어서 옛날 분위기가 남아 있는 지역",
    "level": "N2"
  },
  {
    "kanji": "自治",
    "hiragana": "じち",
    "korean": "자치",
    "level": "N2"
  },
  {
    "kanji": "-室",
    "hiragana": "しつ",
    "korean": "-실 (방)",
    "level": "N2"
  },
  {
    "kanji": "質",
    "hiragana": "しつ",
    "korean": "질",
    "level": "N2"
  },
  {
    "kanji": "実感",
    "hiragana": "じっかん",
    "korean": "실감",
    "level": "N2"
  },
  {
    "kanji": "湿気",
    "hiragana": "しっけ",
    "korean": "습기",
    "level": "N2"
  },
  {
    "kanji": "実験",
    "hiragana": "じっけん",
    "korean": "실험",
    "level": "N2"
  },
  {
    "kanji": "実際",
    "hiragana": "じっさい",
    "korean": "실제",
    "level": "N2"
  },
  {
    "kanji": "実施",
    "hiragana": "じっし",
    "korean": "실시",
    "level": "N2"
  },
  {
    "kanji": "実習",
    "hiragana": "じっしゅう",
    "korean": "실습",
    "level": "N2"
  },
  {
    "kanji": "実績",
    "hiragana": "じっせき",
    "korean": "실적",
    "level": "N2"
  },
  {
    "kanji": "実に",
    "hiragana": "じつに",
    "korean": "실로. 참으로. 정말로",
    "level": "N2"
  },
  {
    "kanji": "執筆",
    "hiragana": "しっぴつ",
    "korean": "집필",
    "level": "N2"
  },
  {
    "kanji": "実物",
    "hiragana": "じつぶつ",
    "korean": "실물",
    "level": "N2"
  },
  {
    "kanji": "しっぽ",
    "hiragana": "しっぽ",
    "korean": "꼬리",
    "level": "N2"
  },
  {
    "kanji": "失望",
    "hiragana": "しつぼう",
    "korean": "실망",
    "level": "N2"
  },
  {
    "kanji": "実用",
    "hiragana": "じつよう",
    "korean": "실용",
    "level": "N2"
  },
  {
    "kanji": "実例",
    "hiragana": "じつれい",
    "korean": "실례",
    "level": "N2"
  },
  {
    "kanji": "私鉄",
    "hiragana": "してつ",
    "korean": "사철. 민영 철도",
    "level": "N2"
  },
  {
    "kanji": "児童",
    "hiragana": "じどう",
    "korean": "아동",
    "level": "N2"
  },
  {
    "kanji": "支配",
    "hiragana": "しはい",
    "korean": "지배",
    "level": "N2"
  },
  {
    "kanji": "芝居",
    "hiragana": "しばい",
    "korean": "연극. 연기",
    "level": "N2"
  },
  {
    "kanji": "しばしば",
    "hiragana": "しばしば",
    "korean": "자주. 여러 번",
    "level": "N2"
  },
  {
    "kanji": "芝生",
    "hiragana": "しばふ",
    "korean": "잔디밭",
    "level": "N2"
  },
  {
    "kanji": "地盤",
    "hiragana": "じばん",
    "korean": "지반",
    "level": "N2"
  },
  {
    "kanji": "しびれる",
    "hiragana": "しびれる",
    "korean": "저리다. 마비되다. 황홀해지다",
    "level": "N2"
  },
  {
    "kanji": "紙幣",
    "hiragana": "しへい",
    "korean": "지폐",
    "level": "N2"
  },
  {
    "kanji": "しぼむ",
    "hiragana": "しぼむ",
    "korean": "시들다. 오므라지다",
    "level": "N2"
  },
  {
    "kanji": "絞る",
    "hiragana": "しぼる",
    "korean": "짜다. 물기를 빼다",
    "level": "N2"
  },
  {
    "kanji": "資本",
    "hiragana": "しほん",
    "korean": "자본",
    "level": "N2"
  },
  {
    "kanji": "しま",
    "hiragana": "しま",
    "korean": "줄무늬",
    "level": "N2"
  },
  {
    "kanji": "しまった",
    "hiragana": "しまった",
    "korean": "아차. 아뿔싸",
    "level": "N2"
  },
  {
    "kanji": "地味な",
    "hiragana": "じみな",
    "korean": "수수한. 검소한 ⇔ はでな[派手な]",
    "level": "N2"
  },
  {
    "kanji": "締め切る",
    "hiragana": "しめきる",
    "korean": "(1G) 완전히 닫다. 마감하다",
    "level": "N2"
  },
  {
    "kanji": "湿る",
    "hiragana": "しめる",
    "korean": "(1G) 축축해지다",
    "level": "N2"
  },
  {
    "kanji": "占める",
    "hiragana": "しめる",
    "korean": "차지하다",
    "level": "N2"
  },
  {
    "kanji": "霜",
    "hiragana": "しも",
    "korean": "서리",
    "level": "N2"
  },
  {
    "kanji": "-者",
    "hiragana": "しゃ/-もの",
    "korean": "-자 (사람)",
    "level": "N2"
  },
  {
    "kanji": "-社",
    "hiragana": "しゃ",
    "korean": "-사 (회사)",
    "level": "N2"
  },
  {
    "kanji": "ジャーナリスト",
    "hiragana": "ジャーナリスト",
    "korean": "저널리스트",
    "level": "N2"
  },
  {
    "kanji": "蛇口",
    "hiragana": "じゃぐち",
    "korean": "수도꼭지",
    "level": "N2"
  },
  {
    "kanji": "弱点",
    "hiragana": "じゃくてん",
    "korean": "약점",
    "level": "N2"
  },
  {
    "kanji": "車掌",
    "hiragana": "しゃしょう",
    "korean": "차장",
    "level": "N2"
  },
  {
    "kanji": "写生",
    "hiragana": "しゃせい",
    "korean": "사생. 스케치",
    "level": "N2"
  },
  {
    "kanji": "借金",
    "hiragana": "しゃっきん",
    "korean": "빚",
    "level": "N2"
  },
  {
    "kanji": "しゃっくり",
    "hiragana": "しゃっくり",
    "korean": "딸꾹질",
    "level": "N2"
  },
  {
    "kanji": "シャッター",
    "hiragana": "シャッター",
    "korean": "셔터",
    "level": "N2"
  },
  {
    "kanji": "しゃぶる",
    "hiragana": "しゃぶる",
    "korean": "입안에 넣고 핥다",
    "level": "N2"
  },
  {
    "kanji": "しゃべる",
    "hiragana": "しゃべる",
    "korean": "(1G) 지껄이다. 수다를 떨다",
    "level": "N2"
  },
  {
    "kanji": "じゃんけん",
    "hiragana": "じゃんけん",
    "korean": "가위바위보",
    "level": "N2"
  },
  {
    "kanji": "主-",
    "hiragana": "しゅ-",
    "korean": "주- (주요한)",
    "level": "N2"
  },
  {
    "kanji": "-州",
    "hiragana": "しゅう",
    "korean": "-주 (행정 구획)",
    "level": "N2"
  },
  {
    "kanji": "-集",
    "hiragana": "しゅう",
    "korean": "-집 (모음)",
    "level": "N2"
  },
  {
    "kanji": "重-",
    "hiragana": "じゅう-",
    "korean": "중- (무거운)",
    "level": "N2"
  },
  {
    "kanji": "銃",
    "hiragana": "じゅう",
    "korean": "총",
    "level": "N2"
  },
  {
    "kanji": "集会",
    "hiragana": "しゅうかい",
    "korean": "집회",
    "level": "N2"
  },
  {
    "kanji": "収穫",
    "hiragana": "しゅうかく",
    "korean": "수확",
    "level": "N2"
  },
  {
    "kanji": "宗教",
    "hiragana": "しゅうきょう",
    "korean": "종교",
    "level": "N2"
  },
  {
    "kanji": "集金",
    "hiragana": "しゅうきん",
    "korean": "수금",
    "level": "N2"
  },
  {
    "kanji": "集合",
    "hiragana": "しゅうごう",
    "korean": "집합",
    "level": "N2"
  },
  {
    "kanji": "修士",
    "hiragana": "しゅうし",
    "korean": "석사",
    "level": "N2"
  },
  {
    "kanji": "習字",
    "hiragana": "しゅうじ",
    "korean": "(학교에서 배우는) 서예",
    "level": "N2"
  },
  {
    "kanji": "修正",
    "hiragana": "しゅうせい",
    "korean": "수정",
    "level": "N2"
  },
  {
    "kanji": "渋滞",
    "hiragana": "じゅうたい",
    "korean": "정체. 밀림",
    "level": "N2"
  },
  {
    "kanji": "重体/重態",
    "hiragana": "じゅうたい",
    "korean": "중태",
    "level": "N2"
  },
  {
    "kanji": "重大な",
    "hiragana": "じゅうだいな",
    "korean": "중대한",
    "level": "N2"
  },
  {
    "kanji": "住宅",
    "hiragana": "じゅうたく",
    "korean": "주택",
    "level": "N2"
  },
  {
    "kanji": "じゅうたん",
    "hiragana": "じゅうたん",
    "korean": "카펫. 융단. 양탄자",
    "level": "N2"
  },
  {
    "kanji": "集団",
    "hiragana": "しゅうだん",
    "korean": "집단",
    "level": "N2"
  },
  {
    "kanji": "執着",
    "hiragana": "しゅうちゃく",
    "korean": "집착",
    "level": "N2"
  },
  {
    "kanji": "集中",
    "hiragana": "しゅうちゅう",
    "korean": "집중",
    "level": "N2"
  },
  {
    "kanji": "重点",
    "hiragana": "じゅうてん",
    "korean": "중점",
    "level": "N2"
  },
  {
    "kanji": "就任",
    "hiragana": "しゅうにん",
    "korean": "취임",
    "level": "N2"
  },
  {
    "kanji": "重役",
    "hiragana": "じゅうやく",
    "korean": "중역 (중요한 임원)",
    "level": "N2"
  },
  {
    "kanji": "終了",
    "hiragana": "しゅうりょう",
    "korean": "종료",
    "level": "N2"
  },
  {
    "kanji": "重量",
    "hiragana": "じゅうりょう",
    "korean": "중량. 무게",
    "level": "N2"
  },
  {
    "kanji": "重力",
    "hiragana": "じゅうりょく",
    "korean": "중력",
    "level": "N2"
  },
  {
    "kanji": "主義",
    "hiragana": "しゅぎ",
    "korean": "주의",
    "level": "N2"
  },
  {
    "kanji": "熟語",
    "hiragana": "じゅくご",
    "korean": "숙어",
    "level": "N2"
  },
  {
    "kanji": "主語",
    "hiragana": "しゅご",
    "korean": "주어",
    "level": "N2"
  },
  {
    "kanji": "取材",
    "hiragana": "しゅざい",
    "korean": "취재",
    "level": "N2"
  },
  {
    "kanji": "首相",
    "hiragana": "しゅしょう",
    "korean": "수상. 총리",
    "level": "N2"
  },
  {
    "kanji": "主人公",
    "hiragana": "しゅじんこう",
    "korean": "주인공",
    "level": "N2"
  },
  {
    "kanji": "述語",
    "hiragana": "じゅつご",
    "korean": "술어",
    "level": "N2"
  },
  {
    "kanji": "出世",
    "hiragana": "しゅっせ",
    "korean": "출세",
    "level": "N2"
  },
  {
    "kanji": "出張",
    "hiragana": "しゅっちょう",
    "korean": "출장",
    "level": "N2"
  },
  {
    "kanji": "主役",
    "hiragana": "しゅやく",
    "korean": "주역",
    "level": "N2"
  },
  {
    "kanji": "需要",
    "hiragana": "じゅよう",
    "korean": "수요",
    "level": "N2"
  },
  {
    "kanji": "主要な",
    "hiragana": "しゅような",
    "korean": "주요한",
    "level": "N2"
  },
  {
    "kanji": "準-",
    "hiragana": "じゅん-",
    "korean": "준- (semi-)",
    "level": "N2"
  },
  {
    "kanji": "-順",
    "hiragana": "じゅん",
    "korean": "-순 (순서)",
    "level": "N2"
  },
  {
    "kanji": "瞬間",
    "hiragana": "しゅんかん",
    "korean": "순간",
    "level": "N2"
  },
  {
    "kanji": "順序",
    "hiragana": "じゅんじょ",
    "korean": "순서",
    "level": "N2"
  },
  {
    "kanji": "純情な",
    "hiragana": "じゅんじょうな",
    "korean": "순진한",
    "level": "N2"
  },
  {
    "kanji": "純粋な",
    "hiragana": "じゅんすいな",
    "korean": "순수한",
    "level": "N2"
  },
  {
    "kanji": "順調な",
    "hiragana": "じゅんちょうな",
    "korean": "순조로운",
    "level": "N2"
  },
  {
    "kanji": "-所",
    "hiragana": "しょ/-じょ",
    "korean": "-소 (장소)",
    "level": "N2"
  },
  {
    "kanji": "-書",
    "hiragana": "しょ",
    "korean": "-서 (책)",
    "level": "N2"
  },
  {
    "kanji": "諸-",
    "hiragana": "しょ-",
    "korean": "제-. 여러…",
    "level": "N2"
  },
  {
    "kanji": "女-",
    "hiragana": "じょ-",
    "korean": "여- (여자)",
    "level": "N2"
  },
  {
    "kanji": "上-",
    "hiragana": "じょう-/かみ-",
    "korean": "상- (위)",
    "level": "N2"
  },
  {
    "kanji": "小-",
    "hiragana": "しょう-/こ-",
    "korean": "소- (작은)",
    "level": "N2"
  },
  {
    "kanji": "使用",
    "hiragana": "しよう",
    "korean": "사용",
    "level": "N2"
  },
  {
    "kanji": "-勝",
    "hiragana": "しょう",
    "korean": "(숫자+)-승 (이김)",
    "level": "N2"
  },
  {
    "kanji": "-商",
    "hiragana": "しょう",
    "korean": "-상 (장사)",
    "level": "N2"
  },
  {
    "kanji": "-省",
    "hiragana": "しょう",
    "korean": "-성 (행정기관)",
    "level": "N2"
  },
  {
    "kanji": "-章",
    "hiragana": "しょう",
    "korean": "(숫자+)-장 (chapter)",
    "level": "N2"
  },
  {
    "kanji": "-証",
    "hiragana": "しょう",
    "korean": "-증 (증명서)",
    "level": "N2"
  },
  {
    "kanji": "-賞",
    "hiragana": "しょう",
    "korean": "-상 (prize)",
    "level": "N2"
  },
  {
    "kanji": "-上",
    "hiragana": "じょう",
    "korean": "-상 (위. -에 있어서)",
    "level": "N2"
  },
  {
    "kanji": "-条",
    "hiragana": "じょう",
    "korean": "(숫자+)-조 (조항)",
    "level": "N2"
  },
  {
    "kanji": "-状",
    "hiragana": "じょう",
    "korean": "-상 (모양). -장 (문서)",
    "level": "N2"
  },
  {
    "kanji": "-畳",
    "hiragana": "じょう",
    "korean": "(숫자+)-장 (다다미 넓이)",
    "level": "N2"
  },
  {
    "kanji": "障害",
    "hiragana": "しょうがい",
    "korean": "장애",
    "level": "N2"
  },
  {
    "kanji": "しょうがない",
    "hiragana": "しょうがない",
    "korean": "어쩔 수 없다. 할 수 없다",
    "level": "N2"
  },
  {
    "kanji": "将棋",
    "hiragana": "しょうぎ",
    "korean": "장기",
    "level": "N2"
  },
  {
    "kanji": "蒸気",
    "hiragana": "じょうき",
    "korean": "증기. 김",
    "level": "N2"
  },
  {
    "kanji": "定規",
    "hiragana": "じょうぎ",
    "korean": "자",
    "level": "N2"
  },
  {
    "kanji": "商業",
    "hiragana": "しょうぎょう",
    "korean": "상업",
    "level": "N2"
  },
  {
    "kanji": "上京",
    "hiragana": "じょうきょう",
    "korean": "상경 (지방에서 도쿄로 올라감)",
    "level": "N2"
  },
  {
    "kanji": "状況",
    "hiragana": "じょうきょう",
    "korean": "상황",
    "level": "N2"
  },
  {
    "kanji": "賞金",
    "hiragana": "しょうきん",
    "korean": "상금",
    "level": "N2"
  },
  {
    "kanji": "障子",
    "hiragana": "しょうじ",
    "korean": "장지문 (미닫이문)",
    "level": "N2"
  },
  {
    "kanji": "商社",
    "hiragana": "しょうしゃ",
    "korean": "상사",
    "level": "N2"
  },
  {
    "kanji": "上昇",
    "hiragana": "じょうしょう",
    "korean": "상승",
    "level": "N2"
  },
  {
    "kanji": "生じる",
    "hiragana": "しょうじる",
    "korean": "생기다. 나다. 발생하다",
    "level": "N2"
  },
  {
    "kanji": "小数",
    "hiragana": "しょうすう",
    "korean": "소수",
    "level": "N2"
  },
  {
    "kanji": "情勢",
    "hiragana": "じょうせい",
    "korean": "정세",
    "level": "N2"
  },
  {
    "kanji": "状態",
    "hiragana": "じょうたい",
    "korean": "상태",
    "level": "N2"
  },
  {
    "kanji": "上達",
    "hiragana": "じょうたつ",
    "korean": "숙달됨. 향상됨",
    "level": "N2"
  },
  {
    "kanji": "承知致しました",
    "hiragana": "しょうちいたしました",
    "korean": "알겠습니다",
    "level": "N2"
  },
  {
    "kanji": "象徴",
    "hiragana": "しょうちょう",
    "korean": "상징",
    "level": "N2"
  },
  {
    "kanji": "焦点",
    "hiragana": "しょうてん",
    "korean": "초점",
    "level": "N2"
  },
  {
    "kanji": "上等な",
    "hiragana": "じょうとうな",
    "korean": "상등의. 고급스러운. 호화로운",
    "level": "N2"
  },
  {
    "kanji": "消毒",
    "hiragana": "しょうどく",
    "korean": "소독",
    "level": "N2"
  },
  {
    "kanji": "衝突",
    "hiragana": "しょうとつ",
    "korean": "충돌",
    "level": "N2"
  },
  {
    "kanji": "商人",
    "hiragana": "しょうにん",
    "korean": "상인. 장사꾼",
    "level": "N2"
  },
  {
    "kanji": "承認",
    "hiragana": "しょうにん",
    "korean": "승인",
    "level": "N2"
  },
  {
    "kanji": "勝敗",
    "hiragana": "しょうはい",
    "korean": "승패",
    "level": "N2"
  },
  {
    "kanji": "蒸発",
    "hiragana": "じょうはつ",
    "korean": "증발",
    "level": "N2"
  },
  {
    "kanji": "勝負",
    "hiragana": "しょうぶ",
    "korean": "승부",
    "level": "N2"
  },
  {
    "kanji": "小便",
    "hiragana": "しょうべん",
    "korean": "소변. 오줌",
    "level": "N2"
  },
  {
    "kanji": "消耗",
    "hiragana": "しょうもう",
    "korean": "소모",
    "level": "N2"
  },
  {
    "kanji": "省略",
    "hiragana": "しょうりゃく",
    "korean": "생략",
    "level": "N2"
  },
  {
    "kanji": "女王",
    "hiragana": "じょおう",
    "korean": "여왕",
    "level": "N2"
  },
  {
    "kanji": "助教授",
    "hiragana": "じょきょうじゅ",
    "korean": "조교수",
    "level": "N2"
  },
  {
    "kanji": "-職",
    "hiragana": "しょく",
    "korean": "-직 (직업)",
    "level": "N2"
  },
  {
    "kanji": "-色",
    "hiragana": "しょく",
    "korean": "(지역을 나타내는 명사+)-색 (특색)",
    "level": "N2"
  },
  {
    "kanji": "食塩",
    "hiragana": "しょくえん",
    "korean": "식염. 소금",
    "level": "N2"
  },
  {
    "kanji": "食卓",
    "hiragana": "しょくたく",
    "korean": "식탁",
    "level": "N2"
  },
  {
    "kanji": "職人",
    "hiragana": "しょくにん",
    "korean": "장인",
    "level": "N2"
  },
  {
    "kanji": "食物",
    "hiragana": "しょくもつ",
    "korean": "식물. 음식물",
    "level": "N2"
  },
  {
    "kanji": "食料",
    "hiragana": "しょくりょう",
    "korean": "식료. 음식물",
    "level": "N2"
  },
  {
    "kanji": "食糧",
    "hiragana": "しょくりょう",
    "korean": "식량",
    "level": "N2"
  },
  {
    "kanji": "書斎",
    "hiragana": "しょさい",
    "korean": "서재",
    "level": "N2"
  },
  {
    "kanji": "助手",
    "hiragana": "じょしゅ",
    "korean": "조수. 조교",
    "level": "N2"
  },
  {
    "kanji": "初旬",
    "hiragana": "しょじゅん",
    "korean": "초순 ＝じょうじゅん[上旬]",
    "level": "N2"
  },
  {
    "kanji": "書籍",
    "hiragana": "しょせき",
    "korean": "서적. 책",
    "level": "N2"
  },
  {
    "kanji": "書道",
    "hiragana": "しょどう",
    "korean": "서예",
    "level": "N2"
  },
  {
    "kanji": "初歩",
    "hiragana": "しょほ",
    "korean": "초보. 첫걸음",
    "level": "N2"
  },
  {
    "kanji": "署名",
    "hiragana": "しょめい",
    "korean": "서명",
    "level": "N2"
  },
  {
    "kanji": "書物",
    "hiragana": "しょもつ",
    "korean": "책. 도서",
    "level": "N2"
  },
  {
    "kanji": "処理",
    "hiragana": "しょり",
    "korean": "처리",
    "level": "N2"
  },
  {
    "kanji": "白髪",
    "hiragana": "しらが",
    "korean": "백발. 새치머리",
    "level": "N2"
  },
  {
    "kanji": "尻",
    "hiragana": "しり",
    "korean": "엉덩이",
    "level": "N2"
  },
  {
    "kanji": "シリーズ",
    "hiragana": "シリーズ",
    "korean": "시리즈",
    "level": "N2"
  },
  {
    "kanji": "汁",
    "hiragana": "しる",
    "korean": "즙. 국물",
    "level": "N2"
  },
  {
    "kanji": "城",
    "hiragana": "しろ",
    "korean": "성",
    "level": "N2"
  },
  {
    "kanji": "素人",
    "hiragana": "しろうと",
    "korean": "비전문가. 아마추어",
    "level": "N2"
  },
  {
    "kanji": "しわ",
    "hiragana": "しわ",
    "korean": "주름. 구김살",
    "level": "N2"
  },
  {
    "kanji": "-心",
    "hiragana": "しん",
    "korean": "-심 (마음)",
    "level": "N2"
  },
  {
    "kanji": "新-",
    "hiragana": "しん-",
    "korean": "신- (새)",
    "level": "N2"
  },
  {
    "kanji": "芯",
    "hiragana": "しん",
    "korean": "심. 심지",
    "level": "N2"
  },
  {
    "kanji": "真空",
    "hiragana": "しんくう",
    "korean": "진공",
    "level": "N2"
  },
  {
    "kanji": "神経",
    "hiragana": "しんけい",
    "korean": "신경",
    "level": "N2"
  },
  {
    "kanji": "真剣な",
    "hiragana": "しんけんな",
    "korean": "진심의. 진지한",
    "level": "N2"
  },
  {
    "kanji": "信仰",
    "hiragana": "しんこう",
    "korean": "신앙",
    "level": "N2"
  },
  {
    "kanji": "進行",
    "hiragana": "しんこう",
    "korean": "진행",
    "level": "N2"
  },
  {
    "kanji": "人工",
    "hiragana": "じんこう",
    "korean": "인공",
    "level": "N2"
  },
  {
    "kanji": "申告",
    "hiragana": "しんこく",
    "korean": "신고",
    "level": "N2"
  },
  {
    "kanji": "深刻な",
    "hiragana": "しんこくな",
    "korean": "심각한",
    "level": "N2"
  },
  {
    "kanji": "人事",
    "hiragana": "じんじ",
    "korean": "인사",
    "level": "N2"
  },
  {
    "kanji": "信じる",
    "hiragana": "しんじる",
    "korean": "믿다. 신용하다. 신앙하다",
    "level": "N2"
  },
  {
    "kanji": "心身",
    "hiragana": "しんしん",
    "korean": "심신. 마음과 몸",
    "level": "N2"
  },
  {
    "kanji": "新人",
    "hiragana": "しんじん",
    "korean": "신인",
    "level": "N2"
  },
  {
    "kanji": "新鮮な",
    "hiragana": "しんせんな",
    "korean": "신선한",
    "level": "N2"
  },
  {
    "kanji": "心臓",
    "hiragana": "しんぞう",
    "korean": "심장",
    "level": "N2"
  },
  {
    "kanji": "人造",
    "hiragana": "じんぞう",
    "korean": "인조",
    "level": "N2"
  },
  {
    "kanji": "寝台",
    "hiragana": "しんだい",
    "korean": "침대",
    "level": "N2"
  },
  {
    "kanji": "身体",
    "hiragana": "しんたい",
    "korean": "신체. 몸",
    "level": "N2"
  },
  {
    "kanji": "診断",
    "hiragana": "しんだん",
    "korean": "진단",
    "level": "N2"
  },
  {
    "kanji": "慎重な",
    "hiragana": "しんちょうな",
    "korean": "신중한",
    "level": "N2"
  },
  {
    "kanji": "侵入",
    "hiragana": "しんにゅう",
    "korean": "침입",
    "level": "N2"
  },
  {
    "kanji": "審判",
    "hiragana": "しんぱん",
    "korean": "심판",
    "level": "N2"
  },
  {
    "kanji": "人物",
    "hiragana": "じんぶつ",
    "korean": "인물",
    "level": "N2"
  },
  {
    "kanji": "人命",
    "hiragana": "じんめい",
    "korean": "인명",
    "level": "N2"
  },
  {
    "kanji": "信用",
    "hiragana": "しんよう",
    "korean": "신용",
    "level": "N2"
  },
  {
    "kanji": "信頼",
    "hiragana": "しんらい",
    "korean": "신뢰",
    "level": "N2"
  },
  {
    "kanji": "森林",
    "hiragana": "しんりん",
    "korean": "삼림",
    "level": "N2"
  },
  {
    "kanji": "人類",
    "hiragana": "じんるい",
    "korean": "인류",
    "level": "N2"
  },
  {
    "kanji": "進路",
    "hiragana": "しんろ",
    "korean": "진로. 나아갈 길",
    "level": "N2"
  },
  {
    "kanji": "図",
    "hiragana": "ず",
    "korean": "그림. 도면. 도형",
    "level": "N2"
  },
  {
    "kanji": "巣",
    "hiragana": "す",
    "korean": "새 곤충 따위의 집. 보금자리. 둥지",
    "level": "N2"
  },
  {
    "kanji": "水産",
    "hiragana": "すいさん",
    "korean": "수산",
    "level": "N2"
  },
  {
    "kanji": "炊事",
    "hiragana": "すいじ",
    "korean": "취사",
    "level": "N2"
  },
  {
    "kanji": "水準",
    "hiragana": "すいじゅん",
    "korean": "수준",
    "level": "N2"
  },
  {
    "kanji": "水蒸気",
    "hiragana": "すいじょうき",
    "korean": "수증기. 김",
    "level": "N2"
  },
  {
    "kanji": "推薦",
    "hiragana": "すいせん",
    "korean": "추천",
    "level": "N2"
  },
  {
    "kanji": "水素",
    "hiragana": "すいそ",
    "korean": "수소",
    "level": "N2"
  },
  {
    "kanji": "垂直な",
    "hiragana": "すいちょくな",
    "korean": "수직한",
    "level": "N2"
  },
  {
    "kanji": "スイッチ",
    "hiragana": "スイッチ",
    "korean": "스위치",
    "level": "N2"
  },
  {
    "kanji": "推定",
    "hiragana": "すいてい",
    "korean": "추정",
    "level": "N2"
  },
  {
    "kanji": "水滴",
    "hiragana": "すいてき",
    "korean": "물방울. 연적",
    "level": "N2"
  },
  {
    "kanji": "水筒",
    "hiragana": "すいとう",
    "korean": "물통",
    "level": "N2"
  },
  {
    "kanji": "随筆",
    "hiragana": "ずいひつ",
    "korean": "수필. 에세이",
    "level": "N2"
  },
  {
    "kanji": "水分",
    "hiragana": "すいぶん",
    "korean": "수분. 물기",
    "level": "N2"
  },
  {
    "kanji": "水平線",
    "hiragana": "すいへいせん",
    "korean": "수평선",
    "level": "N2"
  },
  {
    "kanji": "水平な",
    "hiragana": "すいへいな",
    "korean": "수평한",
    "level": "N2"
  },
  {
    "kanji": "水面",
    "hiragana": "すいめん",
    "korean": "수면 (물 표면)",
    "level": "N2"
  },
  {
    "kanji": "数-",
    "hiragana": "すう-",
    "korean": "몇- (several)",
    "level": "N2"
  },
  {
    "kanji": "-数",
    "hiragana": "すう",
    "korean": "-수 (수효)",
    "level": "N2"
  },
  {
    "kanji": "数字",
    "hiragana": "すうじ",
    "korean": "숫자",
    "level": "N2"
  },
  {
    "kanji": "スープ",
    "hiragana": "スープ",
    "korean": "수프. 국",
    "level": "N2"
  },
  {
    "kanji": "末",
    "hiragana": "すえ",
    "korean": "끝. 마지막",
    "level": "N2"
  },
  {
    "kanji": "姿",
    "hiragana": "すがた",
    "korean": "모습",
    "level": "N2"
  },
  {
    "kanji": "図鑑",
    "hiragana": "ずかん",
    "korean": "도감",
    "level": "N2"
  },
  {
    "kanji": "スキー",
    "hiragana": "スキー",
    "korean": "스키",
    "level": "N2"
  },
  {
    "kanji": "透き通る",
    "hiragana": "すきとおる",
    "korean": "비쳐 보이다. 투명하다",
    "level": "N2"
  },
  {
    "kanji": "隙間",
    "hiragana": "すきま",
    "korean": "틈. 겨를. 짬",
    "level": "N2"
  },
  {
    "kanji": "救う",
    "hiragana": "すくう",
    "korean": "구하다. 구원하다. 구제하다",
    "level": "N2"
  },
  {
    "kanji": "優れる",
    "hiragana": "すぐれる",
    "korean": "뛰어나다. 우수하다. 훌륭하다",
    "level": "N2"
  },
  {
    "kanji": "図形",
    "hiragana": "ずけい",
    "korean": "도형. 그림",
    "level": "N2"
  },
  {
    "kanji": "筋",
    "hiragana": "すじ",
    "korean": "줄기. 줄거리. 가닥",
    "level": "N2"
  },
  {
    "kanji": "鈴",
    "hiragana": "すず",
    "korean": "방울",
    "level": "N2"
  },
  {
    "kanji": "涼む",
    "hiragana": "すずむ",
    "korean": "시원한 바람을 쐬다. 납량하다",
    "level": "N2"
  },
  {
    "kanji": "スター",
    "hiragana": "スター",
    "korean": "스타",
    "level": "N2"
  },
  {
    "kanji": "スタート",
    "hiragana": "スタート",
    "korean": "스타트",
    "level": "N2"
  },
  {
    "kanji": "スタンド",
    "hiragana": "スタンド",
    "korean": "스탠드",
    "level": "N2"
  },
  {
    "kanji": "スチュワーデス",
    "hiragana": "スチュワーデス",
    "korean": "스튜어디스. 여자 승무원",
    "level": "N2"
  },
  {
    "kanji": "頭痛",
    "hiragana": "ずつう",
    "korean": "두통",
    "level": "N2"
  },
  {
    "kanji": "すっとする",
    "hiragana": "すっとする",
    "korean": "후련해지다. 상쾌해지다",
    "level": "N2"
  },
  {
    "kanji": "酸っぱい",
    "hiragana": "すっぱい",
    "korean": "(맛이) 시다",
    "level": "N2"
  },
  {
    "kanji": "ステージ",
    "hiragana": "ステージ",
    "korean": "스테이지. 무대",
    "level": "N2"
  },
  {
    "kanji": "ストッキング",
    "hiragana": "ストッキング",
    "korean": "스타킹",
    "level": "N2"
  },
  {
    "kanji": "すなわち",
    "hiragana": "すなわち",
    "korean": "즉. 곧",
    "level": "N2"
  },
  {
    "kanji": "頭脳",
    "hiragana": "ずのう",
    "korean": "두뇌",
    "level": "N2"
  },
  {
    "kanji": "図表",
    "hiragana": "ずひょう",
    "korean": "도표. 그래프",
    "level": "N2"
  },
  {
    "kanji": "全て",
    "hiragana": "すべて",
    "korean": "전부. 모두",
    "level": "N2"
  },
  {
    "kanji": "スマート",
    "hiragana": "スマート",
    "korean": "스마트",
    "level": "N2"
  },
  {
    "kanji": "済まない",
    "hiragana": "すまない",
    "korean": "미안하다",
    "level": "N2"
  },
  {
    "kanji": "-済み",
    "hiragana": "ずみ",
    "korean": "…이 끝남. …필",
    "level": "N2"
  },
  {
    "kanji": "墨",
    "hiragana": "すみ",
    "korean": "먹. 먹물",
    "level": "N2"
  },
  {
    "kanji": "相撲",
    "hiragana": "すもう",
    "korean": "씨름",
    "level": "N2"
  },
  {
    "kanji": "スライド",
    "hiragana": "スライド",
    "korean": "슬라이드",
    "level": "N2"
  },
  {
    "kanji": "ずらす",
    "hiragana": "ずらす",
    "korean": "(겹치지 않도록) 비키어 놓다. 시프트하다",
    "level": "N2"
  },
  {
    "kanji": "刷る",
    "hiragana": "する",
    "korean": "(1G) 인쇄하다",
    "level": "N2"
  },
  {
    "kanji": "ずるい",
    "hiragana": "ずるい",
    "korean": "교활하다",
    "level": "N2"
  },
  {
    "kanji": "擦れ違う",
    "hiragana": "すれちがう",
    "korean": "스치듯 지나가다. 엇갈리다",
    "level": "N2"
  },
  {
    "kanji": "ずれる",
    "hiragana": "ずれる",
    "korean": "어긋나다. 벗어나다",
    "level": "N2"
  },
  {
    "kanji": "寸法",
    "hiragana": "すんぽう",
    "korean": "치수",
    "level": "N2"
  },
  {
    "kanji": "せい",
    "hiragana": "せい",
    "korean": "원인. 이유. 탓",
    "level": "N2"
  },
  {
    "kanji": "-制",
    "hiragana": "せい",
    "korean": "-제 (제도)",
    "level": "N2"
  },
  {
    "kanji": "姓",
    "hiragana": "せい",
    "korean": "성 (family name)",
    "level": "N2"
  },
  {
    "kanji": "性",
    "hiragana": "せい",
    "korean": "성 (sex)",
    "level": "N2"
  },
  {
    "kanji": "-性",
    "hiragana": "せい",
    "korean": "-성 (성질)",
    "level": "N2"
  },
  {
    "kanji": "正-",
    "hiragana": "せい-",
    "korean": "정- (올바름. 정식)",
    "level": "N2"
  },
  {
    "kanji": "-生",
    "hiragana": "せい",
    "korean": "-생 (학생)",
    "level": "N2"
  },
  {
    "kanji": "正解",
    "hiragana": "せいかい",
    "korean": "정답",
    "level": "N2"
  },
  {
    "kanji": "税関",
    "hiragana": "ぜいかん",
    "korean": "세관",
    "level": "N2"
  },
  {
    "kanji": "世紀",
    "hiragana": "せいき",
    "korean": "세기",
    "level": "N2"
  },
  {
    "kanji": "請求",
    "hiragana": "せいきゅう",
    "korean": "청구",
    "level": "N2"
  },
  {
    "kanji": "清潔な",
    "hiragana": "せいけつな",
    "korean": "청결한",
    "level": "N2"
  },
  {
    "kanji": "制限",
    "hiragana": "せいげん",
    "korean": "제한",
    "level": "N2"
  },
  {
    "kanji": "制作",
    "hiragana": "せいさく",
    "korean": "제작 (예술작품)",
    "level": "N2"
  },
  {
    "kanji": "製作",
    "hiragana": "せいさく",
    "korean": "제작",
    "level": "N2"
  },
  {
    "kanji": "清書",
    "hiragana": "せいしょ",
    "korean": "청서. 정서. 깨끗하게 씀",
    "level": "N2"
  },
  {
    "kanji": "精神",
    "hiragana": "せいしん",
    "korean": "정신",
    "level": "N2"
  },
  {
    "kanji": "整数",
    "hiragana": "せいすう",
    "korean": "정수",
    "level": "N2"
  },
  {
    "kanji": "精々",
    "hiragana": "せいぜい",
    "korean": "힘껏 노력하여. 힘 있는 한. 기껏",
    "level": "N2"
  },
  {
    "kanji": "清掃",
    "hiragana": "せいそう",
    "korean": "청소. 쓰레기나 분뇨 따위를 처리함",
    "level": "N2"
  },
  {
    "kanji": "製造",
    "hiragana": "せいぞう",
    "korean": "제조",
    "level": "N2"
  },
  {
    "kanji": "生存",
    "hiragana": "せいぞん",
    "korean": "생존",
    "level": "N2"
  },
  {
    "kanji": "贅沢な",
    "hiragana": "ぜいたくな",
    "korean": "사치스러운",
    "level": "N2"
  },
  {
    "kanji": "生長",
    "hiragana": "せいちょう",
    "korean": "생장. 초목 따위가 자람",
    "level": "N2"
  },
  {
    "kanji": "制度",
    "hiragana": "せいど",
    "korean": "제도",
    "level": "N2"
  },
  {
    "kanji": "政党",
    "hiragana": "せいとう",
    "korean": "정당",
    "level": "N2"
  },
  {
    "kanji": "性能",
    "hiragana": "せいのう",
    "korean": "성능",
    "level": "N2"
  },
  {
    "kanji": "整備",
    "hiragana": "せいび",
    "korean": "정비",
    "level": "N2"
  },
  {
    "kanji": "政府",
    "hiragana": "せいふ",
    "korean": "정부",
    "level": "N2"
  },
  {
    "kanji": "生物",
    "hiragana": "せいぶつ",
    "korean": "생물 ＝いきもの",
    "level": "N2"
  },
  {
    "kanji": "成分",
    "hiragana": "せいぶん",
    "korean": "성분",
    "level": "N2"
  },
  {
    "kanji": "性別",
    "hiragana": "せいべつ",
    "korean": "성별",
    "level": "N2"
  },
  {
    "kanji": "正方形",
    "hiragana": "せいほうけい",
    "korean": "정사각형",
    "level": "N2"
  },
  {
    "kanji": "生命",
    "hiragana": "せいめい",
    "korean": "생명",
    "level": "N2"
  },
  {
    "kanji": "成立",
    "hiragana": "せいりつ",
    "korean": "성립",
    "level": "N2"
  },
  {
    "kanji": "西暦",
    "hiragana": "せいれき",
    "korean": "서기",
    "level": "N2"
  },
  {
    "kanji": "背負う",
    "hiragana": "せおう",
    "korean": "짊어지다. 등에 메다. 업다. 지다",
    "level": "N2"
  },
  {
    "kanji": "石炭",
    "hiragana": "せきたん",
    "korean": "석탄",
    "level": "N2"
  },
  {
    "kanji": "赤道",
    "hiragana": "せきどう",
    "korean": "적도",
    "level": "N2"
  },
  {
    "kanji": "世間",
    "hiragana": "せけん",
    "korean": "세간. 세상. 세상 사람들",
    "level": "N2"
  },
  {
    "kanji": "説",
    "hiragana": "せつ",
    "korean": "설. 학설. 주장. 의견",
    "level": "N2"
  },
  {
    "kanji": "せっかく",
    "hiragana": "せっかく",
    "korean": "모처럼. 애써. 일부러",
    "level": "N2"
  },
  {
    "kanji": "接近",
    "hiragana": "せっきん",
    "korean": "접근",
    "level": "N2"
  },
  {
    "kanji": "設計",
    "hiragana": "せっけい",
    "korean": "설계",
    "level": "N2"
  },
  {
    "kanji": "接する",
    "hiragana": "せっする",
    "korean": "접하다",
    "level": "N2"
  },
  {
    "kanji": "せっせと",
    "hiragana": "せっせと",
    "korean": "열심히. 부지런히",
    "level": "N2"
  },
  {
    "kanji": "接続",
    "hiragana": "せつぞく",
    "korean": "접속",
    "level": "N2"
  },
  {
    "kanji": "絶対",
    "hiragana": "ぜったい",
    "korean": "절대로",
    "level": "N2"
  },
  {
    "kanji": "説得",
    "hiragana": "せっとく",
    "korean": "설득",
    "level": "N2"
  },
  {
    "kanji": "設備",
    "hiragana": "せつび",
    "korean": "설비. 시설",
    "level": "N2"
  },
  {
    "kanji": "絶滅",
    "hiragana": "ぜつめつ",
    "korean": "절멸. 멸종",
    "level": "N2"
  },
  {
    "kanji": "瀬戸物",
    "hiragana": "せともの",
    "korean": "도자기. 사기그릇",
    "level": "N2"
  },
  {
    "kanji": "是非とも",
    "hiragana": "ぜひとも",
    "korean": "꼭. 무슨 일이 있어도",
    "level": "N2"
  },
  {
    "kanji": "迫る",
    "hiragana": "せまる",
    "korean": "다가오다. 다가가다. 육박하다",
    "level": "N2"
  },
  {
    "kanji": "ゼミ",
    "hiragana": "ゼミ",
    "korean": "세미나",
    "level": "N2"
  },
  {
    "kanji": "せめて",
    "hiragana": "せめて",
    "korean": "하다못해. 적어도. 최소한",
    "level": "N2"
  },
  {
    "kanji": "攻める",
    "hiragana": "せめる",
    "korean": "공격하다",
    "level": "N2"
  },
  {
    "kanji": "責める",
    "hiragana": "せめる",
    "korean": "비난하다. 나무라다",
    "level": "N2"
  },
  {
    "kanji": "セメント",
    "hiragana": "セメント",
    "korean": "시멘트",
    "level": "N2"
  },
  {
    "kanji": "台詞",
    "hiragana": "せりふ",
    "korean": "대사",
    "level": "N2"
  },
  {
    "kanji": "先-",
    "hiragana": "せん-",
    "korean": "지난…",
    "level": "N2"
  },
  {
    "kanji": "栓",
    "hiragana": "せん",
    "korean": "마개",
    "level": "N2"
  },
  {
    "kanji": "前-",
    "hiragana": "ぜん-",
    "korean": "전- (이전의)",
    "level": "N2"
  },
  {
    "kanji": "善",
    "hiragana": "ぜん",
    "korean": "선. 선함 ⇔あく[悪]",
    "level": "N2"
  },
  {
    "kanji": "前後",
    "hiragana": "ぜんご",
    "korean": "전후. 앞뒤",
    "level": "N2"
  },
  {
    "kanji": "前者",
    "hiragana": "ぜんしゃ",
    "korean": "전자 (둘 중의 앞의 것)",
    "level": "N2"
  },
  {
    "kanji": "前進",
    "hiragana": "ぜんしん",
    "korean": "전진",
    "level": "N2"
  },
  {
    "kanji": "扇子",
    "hiragana": "せんす",
    "korean": "쥘부채",
    "level": "N2"
  },
  {
    "kanji": "先祖",
    "hiragana": "せんぞ",
    "korean": "선조. 조상",
    "level": "N2"
  },
  {
    "kanji": "先端",
    "hiragana": "せんたん",
    "korean": "첨단. 선단",
    "level": "N2"
  },
  {
    "kanji": "センチ",
    "hiragana": "センチ",
    "korean": "센티미터",
    "level": "N2"
  },
  {
    "kanji": "先頭",
    "hiragana": "せんとう",
    "korean": "선두",
    "level": "N2"
  },
  {
    "kanji": "全般的な",
    "hiragana": "ぜんぱんてきな",
    "korean": "전반적인",
    "level": "N2"
  },
  {
    "kanji": "洗面",
    "hiragana": "せんめん",
    "korean": "세면. 세수",
    "level": "N2"
  },
  {
    "kanji": "全力",
    "hiragana": "ぜんりょく",
    "korean": "전력",
    "level": "N2"
  },
  {
    "kanji": "象",
    "hiragana": "ぞう",
    "korean": "코끼리",
    "level": "N2"
  },
  {
    "kanji": "総-",
    "hiragana": "そう-",
    "korean": "총- (통틀어)",
    "level": "N2"
  },
  {
    "kanji": "相違",
    "hiragana": "そうい",
    "korean": "상위. 다름. 틀림",
    "level": "N2"
  },
  {
    "kanji": "増加",
    "hiragana": "ぞうか",
    "korean": "증가",
    "level": "N2"
  },
  {
    "kanji": "雑巾",
    "hiragana": "ぞうきん",
    "korean": "걸레",
    "level": "N2"
  },
  {
    "kanji": "増減",
    "hiragana": "ぞうげん",
    "korean": "증감",
    "level": "N2"
  },
  {
    "kanji": "倉庫",
    "hiragana": "そうこ",
    "korean": "창고",
    "level": "N2"
  },
  {
    "kanji": "相互",
    "hiragana": "そうご",
    "korean": "상호",
    "level": "N2"
  },
  {
    "kanji": "捜査",
    "hiragana": "そうさ",
    "korean": "수사",
    "level": "N2"
  },
  {
    "kanji": "操作",
    "hiragana": "そうさ",
    "korean": "조작",
    "level": "N2"
  },
  {
    "kanji": "創作",
    "hiragana": "そうさく",
    "korean": "창작",
    "level": "N2"
  },
  {
    "kanji": "葬式",
    "hiragana": "そうしき",
    "korean": "장례식",
    "level": "N2"
  },
  {
    "kanji": "造船",
    "hiragana": "ぞうせん",
    "korean": "조선",
    "level": "N2"
  },
  {
    "kanji": "騒々しい",
    "hiragana": "そうぞうしい",
    "korean": "시끄럽다. 떠들썩하다",
    "level": "N2"
  },
  {
    "kanji": "相続",
    "hiragana": "そうぞく",
    "korean": "상속",
    "level": "N2"
  },
  {
    "kanji": "増大",
    "hiragana": "ぞうだい",
    "korean": "증대",
    "level": "N2"
  },
  {
    "kanji": "装置",
    "hiragana": "そうち",
    "korean": "장치",
    "level": "N2"
  },
  {
    "kanji": "送別",
    "hiragana": "そうべつ",
    "korean": "송별",
    "level": "N2"
  },
  {
    "kanji": "草履",
    "hiragana": "ぞうり",
    "korean": "짚신",
    "level": "N2"
  },
  {
    "kanji": "総理大臣",
    "hiragana": "そうりだいじん",
    "korean": "총리. 수상",
    "level": "N2"
  },
  {
    "kanji": "属する",
    "hiragana": "ぞくする",
    "korean": "속하다",
    "level": "N2"
  },
  {
    "kanji": "測量",
    "hiragana": "そくりょう",
    "korean": "측량",
    "level": "N2"
  },
  {
    "kanji": "速力",
    "hiragana": "そくりょく",
    "korean": "속력",
    "level": "N2"
  },
  {
    "kanji": "そこで",
    "hiragana": "そこで",
    "korean": "그래서. 그러기 위해서",
    "level": "N2"
  },
  {
    "kanji": "組織",
    "hiragana": "そしき",
    "korean": "조직",
    "level": "N2"
  },
  {
    "kanji": "素質",
    "hiragana": "そしつ",
    "korean": "소질",
    "level": "N2"
  },
  {
    "kanji": "祖先",
    "hiragana": "そせん",
    "korean": "선조. 조상",
    "level": "N2"
  },
  {
    "kanji": "率直な",
    "hiragana": "そっちょくな",
    "korean": "솔직한",
    "level": "N2"
  },
  {
    "kanji": "備える",
    "hiragana": "そなえる",
    "korean": "준비하다. 대비하다. 갖추다",
    "level": "N2"
  },
  {
    "kanji": "その上",
    "hiragana": "そのうえ",
    "korean": "그 위에. 더구나. 게다가",
    "level": "N2"
  },
  {
    "kanji": "そのうち",
    "hiragana": "そのうち",
    "korean": "가까운 시일 안에. 머지않아. 언젠가는",
    "level": "N2"
  },
  {
    "kanji": "そのため",
    "hiragana": "そのため",
    "korean": "그 때문에",
    "level": "N2"
  },
  {
    "kanji": "その外",
    "hiragana": "そのほか",
    "korean": "그 외. 기타",
    "level": "N2"
  },
  {
    "kanji": "素朴な",
    "hiragana": "そぼくな",
    "korean": "소박한",
    "level": "N2"
  },
  {
    "kanji": "粗末な",
    "hiragana": "そまつな",
    "korean": "허술한. 변변치 않은. 조잡한",
    "level": "N2"
  },
  {
    "kanji": "そる",
    "hiragana": "そる",
    "korean": "(수염을) 깎다. 면도하다",
    "level": "N2"
  },
  {
    "kanji": "それでも",
    "hiragana": "それでも",
    "korean": "그런데도. 그래도",
    "level": "N2"
  },
  {
    "kanji": "それとも",
    "hiragana": "それとも",
    "korean": "그렇지 않으면. 아니면. 혹은",
    "level": "N2"
  },
  {
    "kanji": "それなのに",
    "hiragana": "それなのに",
    "korean": "그런데도. 그러함에도 불구하고",
    "level": "N2"
  },
  {
    "kanji": "それなら",
    "hiragana": "それなら",
    "korean": "그렇다면. 그러면",
    "level": "N2"
  },
  {
    "kanji": "それる",
    "hiragana": "それる",
    "korean": "빗나가다. 벗어나다",
    "level": "N2"
  },
  {
    "kanji": "算盤",
    "hiragana": "そろばん",
    "korean": "주판",
    "level": "N2"
  },
  {
    "kanji": "損",
    "hiragana": "そん",
    "korean": "손해",
    "level": "N2"
  },
  {
    "kanji": "損害",
    "hiragana": "そんがい",
    "korean": "손해",
    "level": "N2"
  },
  {
    "kanji": "尊敬",
    "hiragana": "そんけい",
    "korean": "존경",
    "level": "N2"
  },
  {
    "kanji": "存在",
    "hiragana": "そんざい",
    "korean": "존재",
    "level": "N2"
  },
  {
    "kanji": "尊重",
    "hiragana": "そんちょう",
    "korean": "존중",
    "level": "N2"
  },
  {
    "kanji": "損得",
    "hiragana": "そんとく",
    "korean": "손실과 이득. 손익",
    "level": "N2"
  },
  {
    "kanji": "損な",
    "hiragana": "そんな",
    "korean": "손해의. 불리한",
    "level": "N2"
  },
  {
    "kanji": "他-",
    "hiragana": "た-",
    "korean": "타- (다른)",
    "level": "N2"
  },
  {
    "kanji": "田",
    "hiragana": "た",
    "korean": "논 ＝たんぼ",
    "level": "N2"
  },
  {
    "kanji": "大-",
    "hiragana": "だい-/おお-",
    "korean": "대- (큰)",
    "level": "N2"
  },
  {
    "kanji": "対-",
    "hiragana": "たい-",
    "korean": "대- (to)",
    "level": "N2"
  },
  {
    "kanji": "-隊",
    "hiragana": "たい",
    "korean": "-대 (무리)",
    "level": "N2"
  },
  {
    "kanji": "-代",
    "hiragana": "だい",
    "korean": "-비 (값). -대 (구분된 기간. 연대)",
    "level": "N2"
  },
  {
    "kanji": "題",
    "hiragana": "だい",
    "korean": "제목. 표제",
    "level": "N2"
  },
  {
    "kanji": "第一",
    "hiragana": "だいいち",
    "korean": "제일. 첫번째",
    "level": "N2"
  },
  {
    "kanji": "大学院",
    "hiragana": "だいがくいん",
    "korean": "대학원",
    "level": "N2"
  },
  {
    "kanji": "大気",
    "hiragana": "たいき",
    "korean": "대기. 공기",
    "level": "N2"
  },
  {
    "kanji": "大工",
    "hiragana": "だいく",
    "korean": "목수",
    "level": "N2"
  },
  {
    "kanji": "退屈な",
    "hiragana": "たいくつな",
    "korean": "지루한. 심심한. 따분한",
    "level": "N2"
  },
  {
    "kanji": "体系",
    "hiragana": "たいけい",
    "korean": "체계",
    "level": "N2"
  },
  {
    "kanji": "太鼓",
    "hiragana": "たいこ",
    "korean": "북",
    "level": "N2"
  },
  {
    "kanji": "滞在",
    "hiragana": "たいざい",
    "korean": "체재. 체류",
    "level": "N2"
  },
  {
    "kanji": "大使",
    "hiragana": "たいし",
    "korean": "대사",
    "level": "N2"
  },
  {
    "kanji": "対照",
    "hiragana": "たいしょう",
    "korean": "대조",
    "level": "N2"
  },
  {
    "kanji": "対象",
    "hiragana": "たいしょう",
    "korean": "대상",
    "level": "N2"
  },
  {
    "kanji": "大小",
    "hiragana": "だいしょう",
    "korean": "대소. 크고 작음",
    "level": "N2"
  },
  {
    "kanji": "大臣",
    "hiragana": "だいじん",
    "korean": "대신. 장관",
    "level": "N2"
  },
  {
    "kanji": "体制",
    "hiragana": "たいせい",
    "korean": "체제",
    "level": "N2"
  },
  {
    "kanji": "体積",
    "hiragana": "たいせき",
    "korean": "체적. 부피",
    "level": "N2"
  },
  {
    "kanji": "大戦",
    "hiragana": "たいせん",
    "korean": "대전. 특히 세계 대전",
    "level": "N2"
  },
  {
    "kanji": "体操",
    "hiragana": "たいそう",
    "korean": "체조",
    "level": "N2"
  },
  {
    "kanji": "大半",
    "hiragana": "たいはん",
    "korean": "과반수. 대부분",
    "level": "N2"
  },
  {
    "kanji": "大部分",
    "hiragana": "だいぶぶん",
    "korean": "대부분. 거의",
    "level": "N2"
  },
  {
    "kanji": "タイプライター",
    "hiragana": "タイプライター",
    "korean": "타이프라이터. 타자기",
    "level": "N2"
  },
  {
    "kanji": "大分",
    "hiragana": "だいぶん",
    "korean": "＝だいぶ 어지간히. 상당히. 꽤",
    "level": "N2"
  },
  {
    "kanji": "大木",
    "hiragana": "たいぼく",
    "korean": "거목. 큰 나무",
    "level": "N2"
  },
  {
    "kanji": "代名詞",
    "hiragana": "だいめいし",
    "korean": "대명사",
    "level": "N2"
  },
  {
    "kanji": "ダイヤ",
    "hiragana": "ダイヤ",
    "korean": "다이아몬드",
    "level": "N2"
  },
  {
    "kanji": "タイヤ",
    "hiragana": "タイヤ",
    "korean": "타이어",
    "level": "N2"
  },
  {
    "kanji": "ダイヤグラム",
    "hiragana": "ダイヤグラム",
    "korean": "다이어그램. 열차의 운행표",
    "level": "N2"
  },
  {
    "kanji": "太陽",
    "hiragana": "たいよう",
    "korean": "태양. 해",
    "level": "N2"
  },
  {
    "kanji": "平らな",
    "hiragana": "たいらな",
    "korean": "평평한. 평탄한",
    "level": "N2"
  },
  {
    "kanji": "大陸",
    "hiragana": "たいりく",
    "korean": "대륙",
    "level": "N2"
  },
  {
    "kanji": "対立",
    "hiragana": "たいりつ",
    "korean": "대립",
    "level": "N2"
  },
  {
    "kanji": "田植え",
    "hiragana": "たうえ",
    "korean": "모내기. 이앙",
    "level": "N2"
  },
  {
    "kanji": "絶えず",
    "hiragana": "たえず",
    "korean": "끊임없이",
    "level": "N2"
  },
  {
    "kanji": "楕円",
    "hiragana": "だえん",
    "korean": "타원",
    "level": "N2"
  },
  {
    "kanji": "互いに",
    "hiragana": "たがいに",
    "korean": "서로 ＝おたがいに[お互いに]",
    "level": "N2"
  },
  {
    "kanji": "耕す",
    "hiragana": "たがやす",
    "korean": "(밭을) 갈다",
    "level": "N2"
  },
  {
    "kanji": "滝",
    "hiragana": "たき",
    "korean": "폭포",
    "level": "N2"
  },
  {
    "kanji": "たく",
    "hiragana": "たく",
    "korean": "(불을) 때다. 피우다",
    "level": "N2"
  },
  {
    "kanji": "炊く",
    "hiragana": "たく",
    "korean": "(밥을) 짓다",
    "level": "N2"
  },
  {
    "kanji": "蓄える",
    "hiragana": "たくわえる",
    "korean": "대비해 두다. 저장하다",
    "level": "N2"
  },
  {
    "kanji": "尋ねる",
    "hiragana": "たずねる",
    "korean": "찾아다니다. 물어보다",
    "level": "N2"
  },
  {
    "kanji": "ただ",
    "hiragana": "ただ",
    "korean": "다만. 단지. 단",
    "level": "N2"
  },
  {
    "kanji": "戦う",
    "hiragana": "たたかう",
    "korean": "싸우다. 전쟁하다",
    "level": "N2"
  },
  {
    "kanji": "ただし",
    "hiragana": "ただし",
    "korean": "다만",
    "level": "N2"
  },
  {
    "kanji": "直ちに",
    "hiragana": "ただちに",
    "korean": "곧. 바로. 즉시. 즉각",
    "level": "N2"
  },
  {
    "kanji": "立場",
    "hiragana": "たちば",
    "korean": "입장. 처지",
    "level": "N2"
  },
  {
    "kanji": "たちまち",
    "hiragana": "たちまち",
    "korean": "홀연. 곧. 금세",
    "level": "N2"
  },
  {
    "kanji": "経つ",
    "hiragana": "たつ",
    "korean": "지나다. 경과하다",
    "level": "N2"
  },
  {
    "kanji": "達する",
    "hiragana": "たっする",
    "korean": "달하다. 이르다",
    "level": "N2"
  },
  {
    "kanji": "脱線",
    "hiragana": "だっせん",
    "korean": "탈선",
    "level": "N2"
  },
  {
    "kanji": "たった",
    "hiragana": "たった",
    "korean": "겨우. 단지. 다만",
    "level": "N2"
  },
  {
    "kanji": "だって",
    "hiragana": "だって",
    "korean": "왜냐하면",
    "level": "N2"
  },
  {
    "kanji": "だって",
    "hiragana": "だって",
    "korean": "…라도. …도 또한. …도 역시",
    "level": "N2"
  },
  {
    "kanji": "妥当な",
    "hiragana": "だとうな",
    "korean": "타당한",
    "level": "N2"
  },
  {
    "kanji": "たとえ",
    "hiragana": "たとえ",
    "korean": "가령. 비록 (+…일지라도)",
    "level": "N2"
  },
  {
    "kanji": "例える",
    "hiragana": "たとえる",
    "korean": "예를 들다. 비유하다",
    "level": "N2"
  },
  {
    "kanji": "谷",
    "hiragana": "たに",
    "korean": "산골짜기",
    "level": "N2"
  },
  {
    "kanji": "他人",
    "hiragana": "たにん",
    "korean": "타인. 남",
    "level": "N2"
  },
  {
    "kanji": "束",
    "hiragana": "たば",
    "korean": "다발. 뭉치. 단",
    "level": "N2"
  },
  {
    "kanji": "度",
    "hiragana": "たび",
    "korean": "(-할) 때마다",
    "level": "N2"
  },
  {
    "kanji": "度々",
    "hiragana": "たびたび",
    "korean": "여러 번. 자주",
    "level": "N2"
  },
  {
    "kanji": "だぶだぶ",
    "hiragana": "だぶだぶ",
    "korean": "헐렁헐렁",
    "level": "N2"
  },
  {
    "kanji": "球",
    "hiragana": "たま",
    "korean": "구형의 것. 야구 탁구 따위의 공",
    "level": "N2"
  },
  {
    "kanji": "玉",
    "hiragana": "たま",
    "korean": "옥. 구슬. 공",
    "level": "N2"
  },
  {
    "kanji": "弾",
    "hiragana": "たま",
    "korean": "총알. 탄알",
    "level": "N2"
  },
  {
    "kanji": "たまらない",
    "hiragana": "たまらない",
    "korean": "참을 수 없다. 견딜 수 없다",
    "level": "N2"
  },
  {
    "kanji": "黙る",
    "hiragana": "だまる",
    "korean": "말을 하지 않다. 가만히 있다",
    "level": "N2"
  },
  {
    "kanji": "ため息",
    "hiragana": "ためいき",
    "korean": "한숨",
    "level": "N2"
  },
  {
    "kanji": "試し",
    "hiragana": "ためし",
    "korean": "시험. 시도",
    "level": "N2"
  },
  {
    "kanji": "試す",
    "hiragana": "ためす",
    "korean": "시험하다. 실제로 해보다",
    "level": "N2"
  },
  {
    "kanji": "ためらう",
    "hiragana": "ためらう",
    "korean": "주저하다. 망설이다",
    "level": "N2"
  },
  {
    "kanji": "便り",
    "hiragana": "たより",
    "korean": "소식",
    "level": "N2"
  },
  {
    "kanji": "頼る",
    "hiragana": "たよる",
    "korean": "의지하다. 의뢰하다",
    "level": "N2"
  },
  {
    "kanji": "だらしない",
    "hiragana": "だらしない",
    "korean": "야무지지 못하다. 칠칠치 못하다",
    "level": "N2"
  },
  {
    "kanji": "足る",
    "hiragana": "たる",
    "korean": "족하다. 충분하다 ＝たりる[足りる]",
    "level": "N2"
  },
  {
    "kanji": "短-",
    "hiragana": "たん-",
    "korean": "단- (짧은)",
    "level": "N2"
  },
  {
    "kanji": "-団",
    "hiragana": "だん",
    "korean": "-단 (단체)",
    "level": "N2"
  },
  {
    "kanji": "-段",
    "hiragana": "だん",
    "korean": "(숫자+)-단 (계단. 등급)",
    "level": "N2"
  },
  {
    "kanji": "単位",
    "hiragana": "たんい",
    "korean": "단위. 학점",
    "level": "N2"
  },
  {
    "kanji": "段階",
    "hiragana": "だんかい",
    "korean": "단계",
    "level": "N2"
  },
  {
    "kanji": "炭鉱",
    "hiragana": "たんこう",
    "korean": "탄광",
    "level": "N2"
  },
  {
    "kanji": "単純な",
    "hiragana": "たんじゅんな",
    "korean": "단순한",
    "level": "N2"
  },
  {
    "kanji": "たんす",
    "hiragana": "たんす",
    "korean": "옷장. 장롱",
    "level": "N2"
  },
  {
    "kanji": "断水",
    "hiragana": "だんすい",
    "korean": "단수. 수돗물이 끊어짐",
    "level": "N2"
  },
  {
    "kanji": "単数",
    "hiragana": "たんすう",
    "korean": "단수. 홑수",
    "level": "N2"
  },
  {
    "kanji": "団地",
    "hiragana": "だんち",
    "korean": "단지. 연립주택",
    "level": "N2"
  },
  {
    "kanji": "断定",
    "hiragana": "だんてい",
    "korean": "단정",
    "level": "N2"
  },
  {
    "kanji": "単なる",
    "hiragana": "たんなる",
    "korean": "단순한. 그냥…",
    "level": "N2"
  },
  {
    "kanji": "短編",
    "hiragana": "たんぺん",
    "korean": "단편",
    "level": "N2"
  },
  {
    "kanji": "田んぼ",
    "hiragana": "たんぼ",
    "korean": "논",
    "level": "N2"
  },
  {
    "kanji": "-地",
    "hiragana": "ち",
    "korean": "-지 (땅)",
    "level": "N2"
  },
  {
    "kanji": "地位",
    "hiragana": "ちい",
    "korean": "지위",
    "level": "N2"
  },
  {
    "kanji": "地域",
    "hiragana": "ちいき",
    "korean": "지역",
    "level": "N2"
  },
  {
    "kanji": "チーズ",
    "hiragana": "チーズ",
    "korean": "치즈",
    "level": "N2"
  },
  {
    "kanji": "チーム",
    "hiragana": "チーム",
    "korean": "팀",
    "level": "N2"
  },
  {
    "kanji": "知恵",
    "hiragana": "ちえ",
    "korean": "지혜. 꾀",
    "level": "N2"
  },
  {
    "kanji": "誓う",
    "hiragana": "ちかう",
    "korean": "맹세하다. 서약하다",
    "level": "N2"
  },
  {
    "kanji": "近頃",
    "hiragana": "ちかごろ",
    "korean": "최근. 요즘. 요새",
    "level": "N2"
  },
  {
    "kanji": "近々",
    "hiragana": "ちかぢか",
    "korean": "머지않아. 가까운 시일내에",
    "level": "N2"
  },
  {
    "kanji": "近寄る",
    "hiragana": "ちかよる",
    "korean": "접근하다. 가까이 가다",
    "level": "N2"
  },
  {
    "kanji": "力強い",
    "hiragana": "ちからづよい",
    "korean": "힘차다. 마음 든든하다",
    "level": "N2"
  },
  {
    "kanji": "地区",
    "hiragana": "ちく",
    "korean": "지구",
    "level": "N2"
  },
  {
    "kanji": "知事",
    "hiragana": "ちじ",
    "korean": "(도)지사",
    "level": "N2"
  },
  {
    "kanji": "知識",
    "hiragana": "ちしき",
    "korean": "지식",
    "level": "N2"
  },
  {
    "kanji": "地質",
    "hiragana": "ちしつ",
    "korean": "지질",
    "level": "N2"
  },
  {
    "kanji": "地帯",
    "hiragana": "ちたい",
    "korean": "지대",
    "level": "N2"
  },
  {
    "kanji": "縮む",
    "hiragana": "ちぢむ",
    "korean": "주름이 지다. 쪼글쪼글해지다. 줄어들다",
    "level": "N2"
  },
  {
    "kanji": "縮める",
    "hiragana": "ちぢめる",
    "korean": "줄어지도록 하다. 줄이다. 단축하다",
    "level": "N2"
  },
  {
    "kanji": "縮れる",
    "hiragana": "ちぢれる",
    "korean": "주름이 져서 오그라지다. 주름이 지다",
    "level": "N2"
  },
  {
    "kanji": "地点",
    "hiragana": "ちてん",
    "korean": "지점 (point)",
    "level": "N2"
  },
  {
    "kanji": "知能",
    "hiragana": "ちのう",
    "korean": "지능",
    "level": "N2"
  },
  {
    "kanji": "地平線",
    "hiragana": "ちへいせん",
    "korean": "지평선",
    "level": "N2"
  },
  {
    "kanji": "茶",
    "hiragana": "ちゃ",
    "korean": "차. 찻잎. 다도",
    "level": "N2"
  },
  {
    "kanji": "-着",
    "hiragana": "ちゃく",
    "korean": "-착 (도착)",
    "level": "N2"
  },
  {
    "kanji": "着々と",
    "hiragana": "ちゃくちゃくと",
    "korean": "착착. 한걸음 한걸음",
    "level": "N2"
  },
  {
    "kanji": "抽象的な",
    "hiragana": "ちゅうしょうてきな",
    "korean": "추상적인",
    "level": "N2"
  },
  {
    "kanji": "中世",
    "hiragana": "ちゅうせい",
    "korean": "중세",
    "level": "N2"
  },
  {
    "kanji": "中性",
    "hiragana": "ちゅうせい",
    "korean": "중성",
    "level": "N2"
  },
  {
    "kanji": "中途",
    "hiragana": "ちゅうと",
    "korean": "중도",
    "level": "N2"
  },
  {
    "kanji": "中立",
    "hiragana": "ちゅうりつ",
    "korean": "중립",
    "level": "N2"
  },
  {
    "kanji": "長-",
    "hiragana": "ちょう-/なが-",
    "korean": "장- (긴)",
    "level": "N2"
  },
  {
    "kanji": "兆",
    "hiragana": "ちょう",
    "korean": "조 (1 000 000 000 000)",
    "level": "N2"
  },
  {
    "kanji": "-庁",
    "hiragana": "ちょう",
    "korean": "-청 (관청)",
    "level": "N2"
  },
  {
    "kanji": "町",
    "hiragana": "ちょう",
    "korean": "행정 구분. ‘동’에 해당됨",
    "level": "N2"
  },
  {
    "kanji": "-長",
    "hiragana": "ちょう",
    "korean": "-장 (우두머리)",
    "level": "N2"
  },
  {
    "kanji": "超過",
    "hiragana": "ちょうか",
    "korean": "초과",
    "level": "N2"
  },
  {
    "kanji": "朝刊",
    "hiragana": "ちょうかん",
    "korean": "조간",
    "level": "N2"
  },
  {
    "kanji": "長官",
    "hiragana": "ちょうかん",
    "korean": "장관",
    "level": "N2"
  },
  {
    "kanji": "長期",
    "hiragana": "ちょうき",
    "korean": "장기",
    "level": "N2"
  },
  {
    "kanji": "彫刻",
    "hiragana": "ちょうこく",
    "korean": "조각",
    "level": "N2"
  },
  {
    "kanji": "頂上",
    "hiragana": "ちょうじょう",
    "korean": "정상. 꼭대기",
    "level": "N2"
  },
  {
    "kanji": "調節",
    "hiragana": "ちょうせつ",
    "korean": "조절",
    "level": "N2"
  },
  {
    "kanji": "頂戴",
    "hiragana": "ちょうだい",
    "korean": "줘요. …해줘요",
    "level": "N2"
  },
  {
    "kanji": "長短",
    "hiragana": "ちょうたん",
    "korean": "장단. 긴 것과 짧은 것",
    "level": "N2"
  },
  {
    "kanji": "頂点",
    "hiragana": "ちょうてん",
    "korean": "정점. 꼭대기",
    "level": "N2"
  },
  {
    "kanji": "長方形",
    "hiragana": "ちょうほうけい",
    "korean": "직사각형",
    "level": "N2"
  },
  {
    "kanji": "調理",
    "hiragana": "ちょうり",
    "korean": "조리",
    "level": "N2"
  },
  {
    "kanji": "チョーク",
    "hiragana": "チョーク",
    "korean": "초크. 백묵. 분필",
    "level": "N2"
  },
  {
    "kanji": "直流",
    "hiragana": "ちょくりゅう",
    "korean": "직류",
    "level": "N2"
  },
  {
    "kanji": "著者",
    "hiragana": "ちょしゃ",
    "korean": "저자",
    "level": "N2"
  },
  {
    "kanji": "著書",
    "hiragana": "ちょしょ",
    "korean": "저서",
    "level": "N2"
  },
  {
    "kanji": "貯蔵",
    "hiragana": "ちょぞう",
    "korean": "저장",
    "level": "N2"
  },
  {
    "kanji": "直角",
    "hiragana": "ちょっかく",
    "korean": "직각",
    "level": "N2"
  },
  {
    "kanji": "直径",
    "hiragana": "ちょっけい",
    "korean": "직경. 지름",
    "level": "N2"
  },
  {
    "kanji": "散らす",
    "hiragana": "ちらす",
    "korean": "흩뜨리다. 어지르다. 어수선하게 하다",
    "level": "N2"
  },
  {
    "kanji": "ちり紙",
    "hiragana": "ちりがみ",
    "korean": "휴지. 화장지",
    "level": "N2"
  },
  {
    "kanji": "治療",
    "hiragana": "ちりょう",
    "korean": "치료",
    "level": "N2"
  },
  {
    "kanji": "-賃",
    "hiragana": "ちん",
    "korean": "-값. -비 (요금)",
    "level": "N2"
  },
  {
    "kanji": "追加",
    "hiragana": "ついか",
    "korean": "추가",
    "level": "N2"
  },
  {
    "kanji": "次いで",
    "hiragana": "ついで",
    "korean": "뒤이어. 그 다음에",
    "level": "N2"
  },
  {
    "kanji": "ついでに",
    "hiragana": "ついでに",
    "korean": "…하는 김에",
    "level": "N2"
  },
  {
    "kanji": "-通",
    "hiragana": "つう",
    "korean": "(숫자+)-통 (편지)",
    "level": "N2"
  },
  {
    "kanji": "通貨",
    "hiragana": "つうか",
    "korean": "통화",
    "level": "N2"
  },
  {
    "kanji": "通学",
    "hiragana": "つうがく",
    "korean": "통학",
    "level": "N2"
  },
  {
    "kanji": "通知",
    "hiragana": "つうち",
    "korean": "통지. 알림",
    "level": "N2"
  },
  {
    "kanji": "通用",
    "hiragana": "つうよう",
    "korean": "통용",
    "level": "N2"
  },
  {
    "kanji": "通路",
    "hiragana": "つうろ",
    "korean": "통로",
    "level": "N2"
  },
  {
    "kanji": "-遣い",
    "hiragana": "づかい",
    "korean": "…의 쓰임새. 상태",
    "level": "N2"
  },
  {
    "kanji": "疲れ",
    "hiragana": "つかれ",
    "korean": "피로",
    "level": "N2"
  },
  {
    "kanji": "-付(き)",
    "hiragana": "つき",
    "korean": "…이 붙음",
    "level": "N2"
  },
  {
    "kanji": "付き合い",
    "hiragana": "つきあい",
    "korean": "교제",
    "level": "N2"
  },
  {
    "kanji": "突き当たり",
    "hiragana": "つきあたり",
    "korean": "막다른 곳",
    "level": "N2"
  },
  {
    "kanji": "突き当たる",
    "hiragana": "つきあたる",
    "korean": "부딪치다. 충돌하다",
    "level": "N2"
  },
  {
    "kanji": "尽きる",
    "hiragana": "つきる",
    "korean": "다하다. 끝나다",
    "level": "N2"
  },
  {
    "kanji": "次ぐ",
    "hiragana": "つぐ",
    "korean": "뒤를 잇다. 다음가다. 버금가다",
    "level": "N2"
  },
  {
    "kanji": "就く",
    "hiragana": "つく",
    "korean": "취임하다",
    "level": "N2"
  },
  {
    "kanji": "注ぐ",
    "hiragana": "つぐ",
    "korean": "쏟다. 붓다. 따르다",
    "level": "N2"
  },
  {
    "kanji": "点く",
    "hiragana": "つく",
    "korean": "불이 켜지다. 점화되다",
    "level": "N2"
  },
  {
    "kanji": "突く",
    "hiragana": "つく",
    "korean": "찌르다",
    "level": "N2"
  },
  {
    "kanji": "造る",
    "hiragana": "つくる",
    "korean": "만들다. 짓다. 꾸미다",
    "level": "N2"
  },
  {
    "kanji": "浸ける",
    "hiragana": "つける",
    "korean": "잠그다. 담그다",
    "level": "N2"
  },
  {
    "kanji": "着ける",
    "hiragana": "つける",
    "korean": "대다. 닿게 하다",
    "level": "N2"
  },
  {
    "kanji": "点ける",
    "hiragana": "つける",
    "korean": "불을 켜다. 점화하다",
    "level": "N2"
  },
  {
    "kanji": "続き",
    "hiragana": "つづき",
    "korean": "계속되는 것. 잇따른 것",
    "level": "N2"
  },
  {
    "kanji": "突っ込む",
    "hiragana": "つっこむ",
    "korean": "돌입하다. 깊이 파고들다. 처넣다",
    "level": "N2"
  },
  {
    "kanji": "勤め",
    "hiragana": "つとめ",
    "korean": "근무",
    "level": "N2"
  },
  {
    "kanji": "務め",
    "hiragana": "つとめ",
    "korean": "할 일. 의무. 임무",
    "level": "N2"
  },
  {
    "kanji": "努める",
    "hiragana": "つとめる",
    "korean": "힘쓰다. 노력하다. 애쓰다",
    "level": "N2"
  },
  {
    "kanji": "務める",
    "hiragana": "つとめる",
    "korean": "역을 맡다. 역할을 다하다",
    "level": "N2"
  },
  {
    "kanji": "綱",
    "hiragana": "つな",
    "korean": "밧줄",
    "level": "N2"
  },
  {
    "kanji": "つながり",
    "hiragana": "つながり",
    "korean": "연계. 이어짐. 유대 관계",
    "level": "N2"
  },
  {
    "kanji": "つながる",
    "hiragana": "つながる",
    "korean": "이어지다. 연결되다",
    "level": "N2"
  },
  {
    "kanji": "つなげる",
    "hiragana": "つなげる",
    "korean": "잇다. 연결하다 ＝つなぐ",
    "level": "N2"
  },
  {
    "kanji": "つねる",
    "hiragana": "つねる",
    "korean": "(1G) 꼬집다",
    "level": "N2"
  },
  {
    "kanji": "唾",
    "hiragana": "つば",
    "korean": "침",
    "level": "N2"
  },
  {
    "kanji": "翼",
    "hiragana": "つばさ",
    "korean": "날개",
    "level": "N2"
  },
  {
    "kanji": "粒",
    "hiragana": "つぶ",
    "korean": "둥글고 작은 것. 알",
    "level": "N2"
  },
  {
    "kanji": "つまずく",
    "hiragana": "つまずく",
    "korean": "(발이 걸려) 넘어지다",
    "level": "N2"
  },
  {
    "kanji": "詰まり",
    "hiragana": "つまり",
    "korean": "막힘",
    "level": "N2"
  },
  {
    "kanji": "詰まる",
    "hiragana": "つまる",
    "korean": "막히다",
    "level": "N2"
  },
  {
    "kanji": "罪",
    "hiragana": "つみ",
    "korean": "죄",
    "level": "N2"
  },
  {
    "kanji": "詰める",
    "hiragana": "つめる",
    "korean": "채우다. 대기하다",
    "level": "N2"
  },
  {
    "kanji": "つや",
    "hiragana": "つや",
    "korean": "윤기. 광택",
    "level": "N2"
  },
  {
    "kanji": "強気な",
    "hiragana": "つよきな",
    "korean": "기세가 좋은. 강하게 나오는",
    "level": "N2"
  },
  {
    "kanji": "釣り合う",
    "hiragana": "つりあう",
    "korean": "균형이 잡히다. 어울리다",
    "level": "N2"
  },
  {
    "kanji": "吊る",
    "hiragana": "つる",
    "korean": "달다. 드리우다",
    "level": "N2"
  },
  {
    "kanji": "吊るす",
    "hiragana": "つるす",
    "korean": "달아매다. 매달다",
    "level": "N2"
  },
  {
    "kanji": "連れ",
    "hiragana": "つれ",
    "korean": "동행. 동반자",
    "level": "N2"
  },
  {
    "kanji": "定価",
    "hiragana": "ていか",
    "korean": "정가",
    "level": "N2"
  },
  {
    "kanji": "抵抗",
    "hiragana": "ていこう",
    "korean": "저항",
    "level": "N2"
  },
  {
    "kanji": "停止",
    "hiragana": "ていし",
    "korean": "정지",
    "level": "N2"
  },
  {
    "kanji": "程度",
    "hiragana": "ていど",
    "korean": "정도",
    "level": "N2"
  },
  {
    "kanji": "停留所",
    "hiragana": "ていりゅうじょ",
    "korean": "정류장. 정거장",
    "level": "N2"
  },
  {
    "kanji": "手入れ",
    "hiragana": "ていれ",
    "korean": "손질함",
    "level": "N2"
  },
  {
    "kanji": "デート",
    "hiragana": "デート",
    "korean": "데이트",
    "level": "N2"
  },
  {
    "kanji": "テーマ",
    "hiragana": "テーマ",
    "korean": "테마. 주제",
    "level": "N2"
  },
  {
    "kanji": "敵",
    "hiragana": "てき",
    "korean": "적",
    "level": "N2"
  },
  {
    "kanji": "-的",
    "hiragana": "てき",
    "korean": "-적 (-ic. -ical)",
    "level": "N2"
  },
  {
    "kanji": "出来上がり",
    "hiragana": "できあがり",
    "korean": "완성함. 다 됨",
    "level": "N2"
  },
  {
    "kanji": "的確/適確な",
    "hiragana": "てきかくな",
    "korean": "딱 들어맞는. 정확한. 확실한",
    "level": "N2"
  },
  {
    "kanji": "適する",
    "hiragana": "てきする",
    "korean": "알맞다. 적합하다",
    "level": "N2"
  },
  {
    "kanji": "適切な",
    "hiragana": "てきせつな",
    "korean": "적절한",
    "level": "N2"
  },
  {
    "kanji": "適度な",
    "hiragana": "てきどな",
    "korean": "적당한 정도의",
    "level": "N2"
  },
  {
    "kanji": "適用",
    "hiragana": "てきよう",
    "korean": "적용",
    "level": "N2"
  },
  {
    "kanji": "出くわす",
    "hiragana": "でくわす",
    "korean": "우연히 만나다. 맞닥뜨리다",
    "level": "N2"
  },
  {
    "kanji": "凸凹",
    "hiragana": "でこぼこ",
    "korean": "요철. 울퉁불퉁",
    "level": "N2"
  },
  {
    "kanji": "弟子",
    "hiragana": "でし",
    "korean": "제자",
    "level": "N2"
  },
  {
    "kanji": "手品",
    "hiragana": "てじな",
    "korean": "요술. 매직",
    "level": "N2"
  },
  {
    "kanji": "ですから",
    "hiragana": "ですから",
    "korean": "그러니까. 그래서",
    "level": "N2"
  },
  {
    "kanji": "でたらめな",
    "hiragana": "でたらめな",
    "korean": "엉터리의",
    "level": "N2"
  },
  {
    "kanji": "手帳",
    "hiragana": "てちょう",
    "korean": "수첩",
    "level": "N2"
  },
  {
    "kanji": "鉄",
    "hiragana": "てつ",
    "korean": "철",
    "level": "N2"
  },
  {
    "kanji": "哲学",
    "hiragana": "てつがく",
    "korean": "철학",
    "level": "N2"
  },
  {
    "kanji": "鉄橋",
    "hiragana": "てっきょう",
    "korean": "철교",
    "level": "N2"
  },
  {
    "kanji": "手続(き)",
    "hiragana": "てつづき",
    "korean": "수속. 절차",
    "level": "N2"
  },
  {
    "kanji": "徹底的に",
    "hiragana": "てっていてきに",
    "korean": "철저히",
    "level": "N2"
  },
  {
    "kanji": "鉄砲",
    "hiragana": "てっぽう",
    "korean": "총. 총포류",
    "level": "N2"
  },
  {
    "kanji": "徹夜",
    "hiragana": "てつや",
    "korean": "철야. 밤샘",
    "level": "N2"
  },
  {
    "kanji": "手ぬぐい",
    "hiragana": "てぬぐい",
    "korean": "수건",
    "level": "N2"
  },
  {
    "kanji": "手間",
    "hiragana": "てま",
    "korean": "품. 수고",
    "level": "N2"
  },
  {
    "kanji": "出迎え",
    "hiragana": "でむかえ",
    "korean": "마중. 영접함",
    "level": "N2"
  },
  {
    "kanji": "デモ",
    "hiragana": "デモ",
    "korean": "데모. 시위 →デモンストレーション 데먼스트레이션",
    "level": "N2"
  },
  {
    "kanji": "照らす",
    "hiragana": "てらす",
    "korean": "빛을 비추다. 비추어 밝히다",
    "level": "N2"
  },
  {
    "kanji": "照る",
    "hiragana": "てる",
    "korean": "(1G) 비치다. 빛나다. 개다",
    "level": "N2"
  },
  {
    "kanji": "展開",
    "hiragana": "てんかい",
    "korean": "전개",
    "level": "N2"
  },
  {
    "kanji": "伝記",
    "hiragana": "でんき",
    "korean": "전기",
    "level": "N2"
  },
  {
    "kanji": "典型的な",
    "hiragana": "てんけいてきな",
    "korean": "전형적인",
    "level": "N2"
  },
  {
    "kanji": "天候",
    "hiragana": "てんこう",
    "korean": "천후. 기후. 날씨",
    "level": "N2"
  },
  {
    "kanji": "電子",
    "hiragana": "でんし",
    "korean": "전자",
    "level": "N2"
  },
  {
    "kanji": "点数",
    "hiragana": "てんすう",
    "korean": "점수",
    "level": "N2"
  },
  {
    "kanji": "電池",
    "hiragana": "でんち",
    "korean": "전지. 배터리",
    "level": "N2"
  },
  {
    "kanji": "点々",
    "hiragana": "てんてん",
    "korean": "몇 개의 점. 얼룩. 반점",
    "level": "N2"
  },
  {
    "kanji": "転々と",
    "hiragana": "てんてんと",
    "korean": "전전하여. 여기저기 옮겨",
    "level": "N2"
  },
  {
    "kanji": "テント",
    "hiragana": "テント",
    "korean": "텐트. 천막",
    "level": "N2"
  },
  {
    "kanji": "伝統",
    "hiragana": "でんとう",
    "korean": "전통",
    "level": "N2"
  },
  {
    "kanji": "天然",
    "hiragana": "てんねん",
    "korean": "천연",
    "level": "N2"
  },
  {
    "kanji": "電波",
    "hiragana": "でんぱ",
    "korean": "전파",
    "level": "N2"
  },
  {
    "kanji": "テンポ",
    "hiragana": "テンポ",
    "korean": "템포",
    "level": "N2"
  },
  {
    "kanji": "電流",
    "hiragana": "でんりゅう",
    "korean": "전류",
    "level": "N2"
  },
  {
    "kanji": "電力",
    "hiragana": "でんりょく",
    "korean": "전력",
    "level": "N2"
  },
  {
    "kanji": "問(い)",
    "hiragana": "とい",
    "korean": "물음. 질문. 문제",
    "level": "N2"
  },
  {
    "kanji": "党",
    "hiragana": "とう",
    "korean": "당 ＝せいとう[政党]",
    "level": "N2"
  },
  {
    "kanji": "塔",
    "hiragana": "とう",
    "korean": "탑",
    "level": "N2"
  },
  {
    "kanji": "当-",
    "hiragana": "とう-",
    "korean": "저희…. 여기…",
    "level": "N2"
  },
  {
    "kanji": "-等",
    "hiragana": "とう",
    "korean": "-등 (따위. 등급)",
    "level": "N2"
  },
  {
    "kanji": "-頭",
    "hiragana": "とう",
    "korean": "(숫자+)-마리 (큰 동물)",
    "level": "N2"
  },
  {
    "kanji": "同-",
    "hiragana": "どう-",
    "korean": "같은-. 그-",
    "level": "N2"
  },
  {
    "kanji": "-道",
    "hiragana": "どう",
    "korean": "-도 (도로. 무술. 행정구역)",
    "level": "N2"
  },
  {
    "kanji": "銅",
    "hiragana": "どう",
    "korean": "동. 구리",
    "level": "N2"
  },
  {
    "kanji": "統一",
    "hiragana": "とういつ",
    "korean": "통일",
    "level": "N2"
  },
  {
    "kanji": "同一な",
    "hiragana": "どういつな",
    "korean": "동일한. 똑같은",
    "level": "N2"
  },
  {
    "kanji": "どうか",
    "hiragana": "どうか",
    "korean": "제발. 부디. 어떻게든",
    "level": "N2"
  },
  {
    "kanji": "峠",
    "hiragana": "とうげ",
    "korean": "산마루. 고개",
    "level": "N2"
  },
  {
    "kanji": "動作",
    "hiragana": "どうさ",
    "korean": "동작",
    "level": "N2"
  },
  {
    "kanji": "東西",
    "hiragana": "とうざい",
    "korean": "동서",
    "level": "N2"
  },
  {
    "kanji": "当時",
    "hiragana": "とうじ",
    "korean": "당시. 그 무렵",
    "level": "N2"
  },
  {
    "kanji": "動詞",
    "hiragana": "どうし",
    "korean": "동사",
    "level": "N2"
  },
  {
    "kanji": "同時",
    "hiragana": "どうじ",
    "korean": "동시",
    "level": "N2"
  },
  {
    "kanji": "当日",
    "hiragana": "とうじつ",
    "korean": "당일",
    "level": "N2"
  },
  {
    "kanji": "どうしても",
    "hiragana": "どうしても",
    "korean": "아무리 하여도. 무슨 일이 있어도. 꼭",
    "level": "N2"
  },
  {
    "kanji": "投書",
    "hiragana": "とうしょ",
    "korean": "투서. 투고",
    "level": "N2"
  },
  {
    "kanji": "どうせ",
    "hiragana": "どうせ",
    "korean": "어차피. 어떻든 간에. 내친 김에. 이왕",
    "level": "N2"
  },
  {
    "kanji": "当然",
    "hiragana": "とうぜん",
    "korean": "당연히",
    "level": "N2"
  },
  {
    "kanji": "道徳",
    "hiragana": "どうとく",
    "korean": "도덕",
    "level": "N2"
  },
  {
    "kanji": "盗難",
    "hiragana": "とうなん",
    "korean": "도난",
    "level": "N2"
  },
  {
    "kanji": "当番",
    "hiragana": "とうばん",
    "korean": "당번",
    "level": "N2"
  },
  {
    "kanji": "投票",
    "hiragana": "とうひょう",
    "korean": "투표",
    "level": "N2"
  },
  {
    "kanji": "-等分",
    "hiragana": "とうぶん",
    "korean": "-등분",
    "level": "N2"
  },
  {
    "kanji": "透明な",
    "hiragana": "とうめいな",
    "korean": "투명한",
    "level": "N2"
  },
  {
    "kanji": "灯油",
    "hiragana": "とうゆ",
    "korean": "등유",
    "level": "N2"
  },
  {
    "kanji": "童謡",
    "hiragana": "どうよう",
    "korean": "동요 (노래)",
    "level": "N2"
  },
  {
    "kanji": "同様な",
    "hiragana": "どうような",
    "korean": "같은. 비슷한",
    "level": "N2"
  },
  {
    "kanji": "同僚",
    "hiragana": "どうりょう",
    "korean": "동료",
    "level": "N2"
  },
  {
    "kanji": "登録",
    "hiragana": "とうろく",
    "korean": "등록",
    "level": "N2"
  },
  {
    "kanji": "討論",
    "hiragana": "とうろん",
    "korean": "토론",
    "level": "N2"
  },
  {
    "kanji": "童話",
    "hiragana": "どうわ",
    "korean": "동화",
    "level": "N2"
  },
  {
    "kanji": "通す",
    "hiragana": "とおす",
    "korean": "통하게 하다. 내다. 뚫다",
    "level": "N2"
  },
  {
    "kanji": "遠回り",
    "hiragana": "とおまわり",
    "korean": "멀리 돌아감. 우회함",
    "level": "N2"
  },
  {
    "kanji": "通りかかる",
    "hiragana": "とおりかかる",
    "korean": "마침 지나가다",
    "level": "N2"
  },
  {
    "kanji": "都会",
    "hiragana": "とかい",
    "korean": "도회지. 도시",
    "level": "N2"
  },
  {
    "kanji": "尖る",
    "hiragana": "とがる",
    "korean": "뾰족해지다",
    "level": "N2"
  },
  {
    "kanji": "どく",
    "hiragana": "どく",
    "korean": "물러나다. 비키다",
    "level": "N2"
  },
  {
    "kanji": "解く",
    "hiragana": "とく",
    "korean": "풀다",
    "level": "N2"
  },
  {
    "kanji": "得",
    "hiragana": "とく",
    "korean": "이득. 이익",
    "level": "N2"
  },
  {
    "kanji": "特殊な",
    "hiragana": "とくしゅな",
    "korean": "특수한",
    "level": "N2"
  },
  {
    "kanji": "特長/特徴",
    "hiragana": "とくちょう",
    "korean": "특징",
    "level": "N2"
  },
  {
    "kanji": "特定",
    "hiragana": "とくてい",
    "korean": "특정",
    "level": "N2"
  },
  {
    "kanji": "独特な",
    "hiragana": "どくとくな",
    "korean": "독특한",
    "level": "N2"
  },
  {
    "kanji": "溶け込む",
    "hiragana": "とけこむ",
    "korean": "녹아서 완전히 섞이다. 용해하다. 융화하다",
    "level": "N2"
  },
  {
    "kanji": "どける",
    "hiragana": "どける",
    "korean": "치우다. 비키다. 물리치다",
    "level": "N2"
  },
  {
    "kanji": "解ける",
    "hiragana": "とける",
    "korean": "풀리다",
    "level": "N2"
  },
  {
    "kanji": "溶ける",
    "hiragana": "とける",
    "korean": "녹다",
    "level": "N2"
  },
  {
    "kanji": "ところが",
    "hiragana": "ところが",
    "korean": "그랬더니. 그런데",
    "level": "N2"
  },
  {
    "kanji": "ところで",
    "hiragana": "ところで",
    "korean": "그런데. 그건 그렇고",
    "level": "N2"
  },
  {
    "kanji": "所々",
    "hiragana": "ところどころ",
    "korean": "군데군데",
    "level": "N2"
  },
  {
    "kanji": "年月",
    "hiragana": "としつき",
    "korean": "해와 달. 긴 세월",
    "level": "N2"
  },
  {
    "kanji": "都心",
    "hiragana": "としん",
    "korean": "도심",
    "level": "N2"
  },
  {
    "kanji": "戸棚",
    "hiragana": "とだな",
    "korean": "찬장",
    "level": "N2"
  },
  {
    "kanji": "-途端",
    "hiragana": "とたん",
    "korean": "(…한)순간. …하자마자",
    "level": "N2"
  },
  {
    "kanji": "とっくに",
    "hiragana": "とっくに",
    "korean": "훨씬 전에. 벌써",
    "level": "N2"
  },
  {
    "kanji": "どっと",
    "hiragana": "どっと",
    "korean": "와. 우르르. 왈칵. 벌렁. 털썩",
    "level": "N2"
  },
  {
    "kanji": "整う",
    "hiragana": "ととのう",
    "korean": "가락이 나다. 컨디션이 좋아지다",
    "level": "N2"
  },
  {
    "kanji": "とどまる",
    "hiragana": "とどまる",
    "korean": "머물다. 체재하다",
    "level": "N2"
  },
  {
    "kanji": "怒鳴る",
    "hiragana": "どなる",
    "korean": "큰소리로 부르다. 고함치다. 호통치다",
    "level": "N2"
  },
  {
    "kanji": "とにかく",
    "hiragana": "とにかく",
    "korean": "하여간. 어쨌든",
    "level": "N2"
  },
  {
    "kanji": "跳ぶ",
    "hiragana": "とぶ",
    "korean": "뛰어넘다. 도약하다",
    "level": "N2"
  },
  {
    "kanji": "留まる",
    "hiragana": "とまる",
    "korean": "머물다. 고정되다",
    "level": "N2"
  },
  {
    "kanji": "留める",
    "hiragana": "とめる",
    "korean": "만류하다. 고정시키다",
    "level": "N2"
  },
  {
    "kanji": "ともかく",
    "hiragana": "ともかく",
    "korean": "하여간. 어쨌든 ＝とにかく",
    "level": "N2"
  },
  {
    "kanji": "伴う",
    "hiragana": "ともなう",
    "korean": "동반되다",
    "level": "N2"
  },
  {
    "kanji": "共に",
    "hiragana": "ともに",
    "korean": "함께. 같이. 동시에",
    "level": "N2"
  },
  {
    "kanji": "捕らえる/捉える",
    "hiragana": "とらえる",
    "korean": "붙잡다 / 인식하다. 파악하다",
    "level": "N2"
  },
  {
    "kanji": "トランプ",
    "hiragana": "トランプ",
    "korean": "트럼프. 카드",
    "level": "N2"
  },
  {
    "kanji": "取り敢えず",
    "hiragana": "とりあえず",
    "korean": "일단. 우선. 급히",
    "level": "N2"
  },
  {
    "kanji": "取り上げる",
    "hiragana": "とりあげる",
    "korean": "집어 들다. 들어 올리다. 빼앗다",
    "level": "N2"
  },
  {
    "kanji": "取り入れる",
    "hiragana": "とりいれる",
    "korean": "안에 넣다. 거두어들이다. 받아들이다",
    "level": "N2"
  },
  {
    "kanji": "捕る",
    "hiragana": "とる",
    "korean": "잡다",
    "level": "N2"
  },
  {
    "kanji": "トン",
    "hiragana": "トン",
    "korean": "톤",
    "level": "N2"
  },
  {
    "kanji": "丼",
    "hiragana": "どんぶり",
    "korean": "사발. 덮밥",
    "level": "N2"
  },
  {
    "kanji": "名",
    "hiragana": "な",
    "korean": "이름. 명칭",
    "level": "N2"
  },
  {
    "kanji": "-内",
    "hiragana": "ない",
    "korean": "-내 (안)",
    "level": "N2"
  },
  {
    "kanji": "ナイロン",
    "hiragana": "ナイロン",
    "korean": "나일론",
    "level": "N2"
  },
  {
    "kanji": "なお",
    "hiragana": "なお",
    "korean": "역시. 여전히. 더욱이",
    "level": "N2"
  },
  {
    "kanji": "半ば",
    "hiragana": "なかば",
    "korean": "절반. 중간",
    "level": "N2"
  },
  {
    "kanji": "長引く",
    "hiragana": "ながびく",
    "korean": "오래 끌다. 지연되다",
    "level": "N2"
  },
  {
    "kanji": "仲間",
    "hiragana": "なかま",
    "korean": "한패. 동료. 친구들",
    "level": "N2"
  },
  {
    "kanji": "中身",
    "hiragana": "なかみ",
    "korean": "속. 알맹이. 내용물",
    "level": "N2"
  },
  {
    "kanji": "眺め",
    "hiragana": "ながめ",
    "korean": "바라봄. 조망. 경관",
    "level": "N2"
  },
  {
    "kanji": "眺める",
    "hiragana": "ながめる",
    "korean": "바라보다. 전망하다",
    "level": "N2"
  },
  {
    "kanji": "流れ",
    "hiragana": "ながれ",
    "korean": "흐름",
    "level": "N2"
  },
  {
    "kanji": "慰める",
    "hiragana": "なぐさめる",
    "korean": "위로하다. 달래다",
    "level": "N2"
  },
  {
    "kanji": "殴る",
    "hiragana": "なぐる",
    "korean": "때리다",
    "level": "N2"
  },
  {
    "kanji": "無し",
    "hiragana": "なし",
    "korean": "없음",
    "level": "N2"
  },
  {
    "kanji": "成す",
    "hiragana": "なす",
    "korean": "하다. 행하다. 이루다",
    "level": "N2"
  },
  {
    "kanji": "謎",
    "hiragana": "なぞ",
    "korean": "수수께끼. 불가사의",
    "level": "N2"
  },
  {
    "kanji": "謎々",
    "hiragana": "なぞなぞ",
    "korean": "수수께끼",
    "level": "N2"
  },
  {
    "kanji": "懐かしい",
    "hiragana": "なつかしい",
    "korean": "(오래간만에 접하니) 그립다. 반갑다",
    "level": "N2"
  },
  {
    "kanji": "納得",
    "hiragana": "なっとく",
    "korean": "납득. 이해",
    "level": "N2"
  },
  {
    "kanji": "なでる",
    "hiragana": "なでる",
    "korean": "어루만지다. 쓰다듬다",
    "level": "N2"
  },
  {
    "kanji": "何しろ",
    "hiragana": "なにしろ",
    "korean": "어쨌든. 하여튼. 아무튼",
    "level": "N2"
  },
  {
    "kanji": "何分",
    "hiragana": "なにぶん",
    "korean": "다소간",
    "level": "N2"
  },
  {
    "kanji": "鍋",
    "hiragana": "なべ",
    "korean": "냄비. 냄비 요리",
    "level": "N2"
  },
  {
    "kanji": "生意気な",
    "hiragana": "なまいきな",
    "korean": "건방진. 주제넘은",
    "level": "N2"
  },
  {
    "kanji": "並木",
    "hiragana": "なみき",
    "korean": "가로수",
    "level": "N2"
  },
  {
    "kanji": "なる",
    "hiragana": "なる",
    "korean": "(열매가) 열리다. 맺히다. 생기다",
    "level": "N2"
  },
  {
    "kanji": "縄",
    "hiragana": "なわ",
    "korean": "새끼. 줄. 포승",
    "level": "N2"
  },
  {
    "kanji": "難-",
    "hiragana": "なん-",
    "korean": "난- (어려운)",
    "level": "N2"
  },
  {
    "kanji": "なんか",
    "hiragana": "なんか",
    "korean": "등. 따위 (예시. 비난. 겸손) ＝-なんて",
    "level": "N2"
  },
  {
    "kanji": "南極",
    "hiragana": "なんきょく",
    "korean": "남극",
    "level": "N2"
  },
  {
    "kanji": "なんて",
    "hiragana": "なんて",
    "korean": "…라고. …라는. …따위는. …이라니",
    "level": "N2"
  },
  {
    "kanji": "何で",
    "hiragana": "なんで",
    "korean": "어째서. 무슨 이유로. 왜",
    "level": "N2"
  },
  {
    "kanji": "何でも",
    "hiragana": "なんでも",
    "korean": "무엇이든지. 무엇이나",
    "level": "N2"
  },
  {
    "kanji": "何とか",
    "hiragana": "なんとか",
    "korean": "뭐라고. 그럭저럭",
    "level": "N2"
  },
  {
    "kanji": "何となく",
    "hiragana": "なんとなく",
    "korean": "왠지 모르게. 어쩐지",
    "level": "N2"
  },
  {
    "kanji": "何とも",
    "hiragana": "なんとも",
    "korean": "정말. 참으로. 뭐라고(+부정문). 아무렇지도(+않다)",
    "level": "N2"
  },
  {
    "kanji": "ナンバー",
    "hiragana": "ナンバー",
    "korean": "넘버",
    "level": "N2"
  },
  {
    "kanji": "南米",
    "hiragana": "なんべい",
    "korean": "남미. 남아메리카",
    "level": "N2"
  },
  {
    "kanji": "煮える",
    "hiragana": "にえる",
    "korean": "삶아지다. 익다",
    "level": "N2"
  },
  {
    "kanji": "匂う",
    "hiragana": "におう",
    "korean": "냄새가 나다",
    "level": "N2"
  },
  {
    "kanji": "逃がす",
    "hiragana": "にがす",
    "korean": "놓아주다. 놓치다",
    "level": "N2"
  },
  {
    "kanji": "憎む",
    "hiragana": "にくむ",
    "korean": "미워하다. 증오하다",
    "level": "N2"
  },
  {
    "kanji": "憎らしい",
    "hiragana": "にくらしい",
    "korean": "밉살스럽다. 얄밉다",
    "level": "N2"
  },
  {
    "kanji": "にこにこ",
    "hiragana": "にこにこ",
    "korean": "생긋생긋. 싱글벙글",
    "level": "N2"
  },
  {
    "kanji": "濁る",
    "hiragana": "にごる",
    "korean": "탁해지다. 흐려지다",
    "level": "N2"
  },
  {
    "kanji": "虹",
    "hiragana": "にじ",
    "korean": "무지개",
    "level": "N2"
  },
  {
    "kanji": "-に違いない",
    "hiragana": "にちがいない",
    "korean": "…임에 틀림없다",
    "level": "N2"
  },
  {
    "kanji": "日課",
    "hiragana": "にっか",
    "korean": "일과",
    "level": "N2"
  },
  {
    "kanji": "日光",
    "hiragana": "にっこう",
    "korean": "일광. 햇볕",
    "level": "N2"
  },
  {
    "kanji": "鈍い",
    "hiragana": "にぶい",
    "korean": "둔하다. 무디다",
    "level": "N2"
  },
  {
    "kanji": "女房",
    "hiragana": "にょうぼう",
    "korean": "마누라",
    "level": "N2"
  },
  {
    "kanji": "縫う",
    "hiragana": "ぬう",
    "korean": "꿰매다. 바느질하다",
    "level": "N2"
  },
  {
    "kanji": "布",
    "hiragana": "ぬの",
    "korean": "천 (직물의 총칭)",
    "level": "N2"
  },
  {
    "kanji": "根",
    "hiragana": "ね",
    "korean": "뿌리",
    "level": "N2"
  },
  {
    "kanji": "値",
    "hiragana": "ね",
    "korean": "값. 값어치",
    "level": "N2"
  },
  {
    "kanji": "値下げ",
    "hiragana": "ねさげ",
    "korean": "값을 내림. 가격 인하",
    "level": "N2"
  },
  {
    "kanji": "ねじ",
    "hiragana": "ねじ",
    "korean": "나사",
    "level": "N2"
  },
  {
    "kanji": "ねじる",
    "hiragana": "ねじる",
    "korean": "(1G) 비틀다. 뒤틀다. 쥐어짜다",
    "level": "N2"
  },
  {
    "kanji": "熱する",
    "hiragana": "ねっする",
    "korean": "뜨겁게 하다. 열을 가하다",
    "level": "N2"
  },
  {
    "kanji": "熱帯",
    "hiragana": "ねったい",
    "korean": "열대",
    "level": "N2"
  },
  {
    "kanji": "値引き",
    "hiragana": "ねびき",
    "korean": "값을 깎음. 깎아 줌",
    "level": "N2"
  },
  {
    "kanji": "寝間着",
    "hiragana": "ねまき",
    "korean": "잠옷",
    "level": "N2"
  },
  {
    "kanji": "狙い",
    "hiragana": "ねらい",
    "korean": "겨눔. 겨냥. 표적. 목적",
    "level": "N2"
  },
  {
    "kanji": "狙う",
    "hiragana": "ねらう",
    "korean": "겨누다. 겨냥하다. 노리다",
    "level": "N2"
  },
  {
    "kanji": "年度",
    "hiragana": "ねんど",
    "korean": "연도",
    "level": "N2"
  },
  {
    "kanji": "年齢",
    "hiragana": "ねんれい",
    "korean": "연령",
    "level": "N2"
  },
  {
    "kanji": "野",
    "hiragana": "の",
    "korean": "들",
    "level": "N2"
  },
  {
    "kanji": "農家",
    "hiragana": "のうか",
    "korean": "농가",
    "level": "N2"
  },
  {
    "kanji": "農業",
    "hiragana": "のうぎょう",
    "korean": "농업",
    "level": "N2"
  },
  {
    "kanji": "農産物",
    "hiragana": "のうさんぶつ",
    "korean": "농산물",
    "level": "N2"
  },
  {
    "kanji": "濃度",
    "hiragana": "のうど",
    "korean": "농도",
    "level": "N2"
  },
  {
    "kanji": "農薬",
    "hiragana": "のうやく",
    "korean": "농약",
    "level": "N2"
  },
  {
    "kanji": "能率",
    "hiragana": "のうりつ",
    "korean": "능률",
    "level": "N2"
  },
  {
    "kanji": "ノー",
    "hiragana": "ノー",
    "korean": "노. 부정",
    "level": "N2"
  },
  {
    "kanji": "逃(が)す",
    "hiragana": "のがす",
    "korean": "놓치다",
    "level": "N2"
  },
  {
    "kanji": "軒",
    "hiragana": "のき",
    "korean": "처마",
    "level": "N2"
  },
  {
    "kanji": "のこぎり",
    "hiragana": "のこぎり",
    "korean": "톱",
    "level": "N2"
  },
  {
    "kanji": "残らず",
    "hiragana": "のこらず",
    "korean": "남김없이",
    "level": "N2"
  },
  {
    "kanji": "残り",
    "hiragana": "のこり",
    "korean": "남은 것. 나머지",
    "level": "N2"
  },
  {
    "kanji": "のぞく",
    "hiragana": "のぞく",
    "korean": "엿보다. 들여다 보다",
    "level": "N2"
  },
  {
    "kanji": "望み",
    "hiragana": "のぞみ",
    "korean": "바라는 마음. 희망하는 일",
    "level": "N2"
  },
  {
    "kanji": "望む",
    "hiragana": "のぞむ",
    "korean": "바라다. 소망하다",
    "level": "N2"
  },
  {
    "kanji": "後",
    "hiragana": "のち",
    "korean": "뒤. 후",
    "level": "N2"
  },
  {
    "kanji": "述べる",
    "hiragana": "のべる",
    "korean": "말하다. 진술하다. 서술하다",
    "level": "N2"
  },
  {
    "kanji": "昇る",
    "hiragana": "のぼる",
    "korean": "높이 올라가다. 지위가 오르다",
    "level": "N2"
  },
  {
    "kanji": "のり",
    "hiragana": "のり",
    "korean": "풀",
    "level": "N2"
  },
  {
    "kanji": "乗(り)越し",
    "hiragana": "のりこし",
    "korean": "타고 가다가 목적지를 지나침",
    "level": "N2"
  },
  {
    "kanji": "のろい",
    "hiragana": "のろい",
    "korean": "느리다. 재빠르지 않다. 둔하다",
    "level": "N2"
  },
  {
    "kanji": "のんきな",
    "hiragana": "のんきな",
    "korean": "성격이 느긋한",
    "level": "N2"
  },
  {
    "kanji": "場",
    "hiragana": "ば",
    "korean": "장소. 곳. 자리",
    "level": "N2"
  },
  {
    "kanji": "灰",
    "hiragana": "はい",
    "korean": "재",
    "level": "N2"
  },
  {
    "kanji": "-敗",
    "hiragana": "はい",
    "korean": "(숫자+)-패 (짐)",
    "level": "N2"
  },
  {
    "kanji": "バイオリン",
    "hiragana": "バイオリン",
    "korean": "바이올린",
    "level": "N2"
  },
  {
    "kanji": "俳句",
    "hiragana": "はいく",
    "korean": "일본의 단형시(短型詩)",
    "level": "N2"
  },
  {
    "kanji": "バイバイ",
    "hiragana": "バイバイ",
    "korean": "빠이빠이. 안녕",
    "level": "N2"
  },
  {
    "kanji": "パイプ",
    "hiragana": "パイプ",
    "korean": "파이프. 관",
    "level": "N2"
  },
  {
    "kanji": "配分",
    "hiragana": "はいぶん",
    "korean": "배분",
    "level": "N2"
  },
  {
    "kanji": "俳優",
    "hiragana": "はいゆう",
    "korean": "배우",
    "level": "N2"
  },
  {
    "kanji": "パイロット",
    "hiragana": "パイロット",
    "korean": "파일럿",
    "level": "N2"
  },
  {
    "kanji": "生える",
    "hiragana": "はえる",
    "korean": "나다",
    "level": "N2"
  },
  {
    "kanji": "馬鹿",
    "hiragana": "ばか",
    "korean": "바보",
    "level": "N2"
  },
  {
    "kanji": "墓",
    "hiragana": "はか",
    "korean": "묘. 무덤",
    "level": "N2"
  },
  {
    "kanji": "剝がす",
    "hiragana": "はがす",
    "korean": "벗기다. 떼다",
    "level": "N2"
  },
  {
    "kanji": "博士",
    "hiragana": "はかせ",
    "korean": "박사",
    "level": "N2"
  },
  {
    "kanji": "馬鹿な",
    "hiragana": "ばかな",
    "korean": "어리석은. 바보스러운",
    "level": "N2"
  },
  {
    "kanji": "馬鹿らしい",
    "hiragana": "ばからしい",
    "korean": "어리석다. 시시하다",
    "level": "N2"
  },
  {
    "kanji": "はかり",
    "hiragana": "はかり",
    "korean": "저울",
    "level": "N2"
  },
  {
    "kanji": "計る",
    "hiragana": "はかる",
    "korean": "재어보다. 헤아리다",
    "level": "N2"
  },
  {
    "kanji": "吐き気",
    "hiragana": "はきけ",
    "korean": "구역질",
    "level": "N2"
  },
  {
    "kanji": "吐く",
    "hiragana": "はく",
    "korean": "토하다. 뱉다. 내뿜다",
    "level": "N2"
  },
  {
    "kanji": "博士",
    "hiragana": "はくし",
    "korean": "박사(과정. 학위)",
    "level": "N2"
  },
  {
    "kanji": "莫大な",
    "hiragana": "ばくだいな",
    "korean": "막대한",
    "level": "N2"
  },
  {
    "kanji": "爆発",
    "hiragana": "ばくはつ",
    "korean": "폭발",
    "level": "N2"
  },
  {
    "kanji": "歯車",
    "hiragana": "はぐるま",
    "korean": "톱니바퀴. 기어",
    "level": "N2"
  },
  {
    "kanji": "挟まる",
    "hiragana": "はさまる",
    "korean": "틈에 끼이다",
    "level": "N2"
  },
  {
    "kanji": "はさみ",
    "hiragana": "はさみ",
    "korean": "가위",
    "level": "N2"
  },
  {
    "kanji": "挟む",
    "hiragana": "はさむ",
    "korean": "끼다. 사이에 두다. 집다",
    "level": "N2"
  },
  {
    "kanji": "破産",
    "hiragana": "はさん",
    "korean": "파산",
    "level": "N2"
  },
  {
    "kanji": "端",
    "hiragana": "はし",
    "korean": "끝. 가장자리",
    "level": "N2"
  },
  {
    "kanji": "はしご",
    "hiragana": "はしご",
    "korean": "사다리",
    "level": "N2"
  },
  {
    "kanji": "外れる",
    "hiragana": "はずれる",
    "korean": "빠지다. 벗겨지다",
    "level": "N2"
  },
  {
    "kanji": "旗",
    "hiragana": "はた",
    "korean": "깃발",
    "level": "N2"
  },
  {
    "kanji": "肌",
    "hiragana": "はだ",
    "korean": "피부. 살",
    "level": "N2"
  },
  {
    "kanji": "パターン",
    "hiragana": "パターン",
    "korean": "패턴",
    "level": "N2"
  },
  {
    "kanji": "裸",
    "hiragana": "はだか",
    "korean": "알몸. 맨몸. 발가숭이",
    "level": "N2"
  },
  {
    "kanji": "肌着",
    "hiragana": "はだぎ",
    "korean": "내의. 속옷",
    "level": "N2"
  },
  {
    "kanji": "果たして",
    "hiragana": "はたして",
    "korean": "과연(+일까?)",
    "level": "N2"
  },
  {
    "kanji": "鉢",
    "hiragana": "はち",
    "korean": "주발. 사발. 화분",
    "level": "N2"
  },
  {
    "kanji": "ばつ",
    "hiragana": "ばつ",
    "korean": "×표",
    "level": "N2"
  },
  {
    "kanji": "-発",
    "hiragana": "はつ",
    "korean": "-발 (출발)",
    "level": "N2"
  },
  {
    "kanji": "発揮",
    "hiragana": "はっき",
    "korean": "발휘",
    "level": "N2"
  },
  {
    "kanji": "バッグ",
    "hiragana": "バッグ",
    "korean": "백. 가방",
    "level": "N2"
  },
  {
    "kanji": "バック",
    "hiragana": "バック",
    "korean": "백. 뒤",
    "level": "N2"
  },
  {
    "kanji": "発掘",
    "hiragana": "はっくつ",
    "korean": "발굴",
    "level": "N2"
  },
  {
    "kanji": "発行",
    "hiragana": "はっこう",
    "korean": "발행",
    "level": "N2"
  },
  {
    "kanji": "発射",
    "hiragana": "はっしゃ",
    "korean": "발사",
    "level": "N2"
  },
  {
    "kanji": "罰する",
    "hiragana": "ばっする",
    "korean": "벌하다. 처벌하다",
    "level": "N2"
  },
  {
    "kanji": "派手な",
    "hiragana": "はでな",
    "korean": "화려한 ⇔ じみな[地味な]",
    "level": "N2"
  },
  {
    "kanji": "話しかける",
    "hiragana": "はなしかける",
    "korean": "말을 걸다. 이야기를 시작하다",
    "level": "N2"
  },
  {
    "kanji": "放す",
    "hiragana": "はなす",
    "korean": "풀어놓다. 놓아주다",
    "level": "N2"
  },
  {
    "kanji": "離す",
    "hiragana": "はなす",
    "korean": "떼어놓다",
    "level": "N2"
  },
  {
    "kanji": "甚だしい",
    "hiragana": "はなはだしい",
    "korean": "(정도가) 너무 심하다",
    "level": "N2"
  },
  {
    "kanji": "花嫁",
    "hiragana": "はなよめ",
    "korean": "신부. 새색시",
    "level": "N2"
  },
  {
    "kanji": "放れる",
    "hiragana": "はなれる",
    "korean": "놓아지다. 풀리다",
    "level": "N2"
  },
  {
    "kanji": "離れる",
    "hiragana": "はなれる",
    "korean": "떨어지다",
    "level": "N2"
  },
  {
    "kanji": "ばね",
    "hiragana": "ばね",
    "korean": "용수철. 스프링",
    "level": "N2"
  },
  {
    "kanji": "跳ねる",
    "hiragana": "はねる",
    "korean": "뛰다. 뛰어오르다. 튀다",
    "level": "N2"
  },
  {
    "kanji": "省く",
    "hiragana": "はぶく",
    "korean": "생략하다. 줄이다. 없애다",
    "level": "N2"
  },
  {
    "kanji": "破片",
    "hiragana": "はへん",
    "korean": "파편",
    "level": "N2"
  },
  {
    "kanji": "はめる",
    "hiragana": "はめる",
    "korean": "끼우다. 끼다",
    "level": "N2"
  },
  {
    "kanji": "流行る",
    "hiragana": "はやる",
    "korean": "유행하다",
    "level": "N2"
  },
  {
    "kanji": "原",
    "hiragana": "はら",
    "korean": "들. 벌판",
    "level": "N2"
  },
  {
    "kanji": "払い込む",
    "hiragana": "はらいこむ",
    "korean": "납부하다",
    "level": "N2"
  },
  {
    "kanji": "はらはら",
    "hiragana": "はらはら",
    "korean": "아슬아슬. 조마조마",
    "level": "N2"
  },
  {
    "kanji": "バランス",
    "hiragana": "バランス",
    "korean": "밸런스",
    "level": "N2"
  },
  {
    "kanji": "針金",
    "hiragana": "はりがね",
    "korean": "철사",
    "level": "N2"
  },
  {
    "kanji": "張り切る",
    "hiragana": "はりきる",
    "korean": "(1G) 기운이 넘치다",
    "level": "N2"
  },
  {
    "kanji": "バン",
    "hiragana": "バン",
    "korean": "밴. 상자 모양의 화물 자동차",
    "level": "N2"
  },
  {
    "kanji": "半-",
    "hiragana": "はん-",
    "korean": "반- (half)",
    "level": "N2"
  },
  {
    "kanji": "反-",
    "hiragana": "はん-",
    "korean": "반- (반대)",
    "level": "N2"
  },
  {
    "kanji": "反映",
    "hiragana": "はんえい",
    "korean": "반영",
    "level": "N2"
  },
  {
    "kanji": "半径",
    "hiragana": "はんけい",
    "korean": "반경. 반지름",
    "level": "N2"
  },
  {
    "kanji": "判子",
    "hiragana": "はんこ",
    "korean": "도장",
    "level": "N2"
  },
  {
    "kanji": "反抗",
    "hiragana": "はんこう",
    "korean": "반항",
    "level": "N2"
  },
  {
    "kanji": "犯罪",
    "hiragana": "はんざい",
    "korean": "범죄",
    "level": "N2"
  },
  {
    "kanji": "万歳",
    "hiragana": "ばんざい",
    "korean": "만세",
    "level": "N2"
  },
  {
    "kanji": "判事",
    "hiragana": "はんじ",
    "korean": "판사",
    "level": "N2"
  },
  {
    "kanji": "判断",
    "hiragana": "はんだん",
    "korean": "판단",
    "level": "N2"
  },
  {
    "kanji": "番地",
    "hiragana": "ばんち",
    "korean": "번지",
    "level": "N2"
  },
  {
    "kanji": "パンツ",
    "hiragana": "パンツ",
    "korean": "팬티. 팬츠(양복바지)",
    "level": "N2"
  },
  {
    "kanji": "バンド",
    "hiragana": "バンド",
    "korean": "밴드",
    "level": "N2"
  },
  {
    "kanji": "半島",
    "hiragana": "はんとう",
    "korean": "반도",
    "level": "N2"
  },
  {
    "kanji": "ハンドル",
    "hiragana": "ハンドル",
    "korean": "핸들. 손잡이",
    "level": "N2"
  },
  {
    "kanji": "反応",
    "hiragana": "はんのう",
    "korean": "반응",
    "level": "N2"
  },
  {
    "kanji": "灯",
    "hiragana": "ひ",
    "korean": "불. 등불",
    "level": "N2"
  },
  {
    "kanji": "非-",
    "hiragana": "ひ-",
    "korean": "비- (부정)",
    "level": "N2"
  },
  {
    "kanji": "美-",
    "hiragana": "び-",
    "korean": "미- (아름다운)",
    "level": "N2"
  },
  {
    "kanji": "比較",
    "hiragana": "ひかく",
    "korean": "비교",
    "level": "N2"
  },
  {
    "kanji": "比較的",
    "hiragana": "ひかくてき",
    "korean": "비교적",
    "level": "N2"
  },
  {
    "kanji": "日陰",
    "hiragana": "ひかげ",
    "korean": "음지",
    "level": "N2"
  },
  {
    "kanji": "引き返す",
    "hiragana": "ひきかえす",
    "korean": "(오던 길을) 되돌아가다",
    "level": "N2"
  },
  {
    "kanji": "引き止める",
    "hiragana": "ひきとめる",
    "korean": "만류하다. 말리다",
    "level": "N2"
  },
  {
    "kanji": "卑怯な",
    "hiragana": "ひきょうな",
    "korean": "비겁한",
    "level": "N2"
  },
  {
    "kanji": "引き分け",
    "hiragana": "ひきわけ",
    "korean": "비김. 무승부",
    "level": "N2"
  },
  {
    "kanji": "ひく",
    "hiragana": "ひく",
    "korean": "(차가 사람을) 치다",
    "level": "N2"
  },
  {
    "kanji": "卑下",
    "hiragana": "ひげ",
    "korean": "비하. 스스로를 낮춤",
    "level": "N2"
  },
  {
    "kanji": "悲劇",
    "hiragana": "ひげき",
    "korean": "비극",
    "level": "N2"
  },
  {
    "kanji": "膝",
    "hiragana": "ひざ",
    "korean": "무릎",
    "level": "N2"
  },
  {
    "kanji": "日差し",
    "hiragana": "ひざし",
    "korean": "볕이 쬠. 햇살",
    "level": "N2"
  },
  {
    "kanji": "ひじ",
    "hiragana": "ひじ",
    "korean": "팔꿈치",
    "level": "N2"
  },
  {
    "kanji": "非常",
    "hiragana": "ひじょう",
    "korean": "비상",
    "level": "N2"
  },
  {
    "kanji": "非常に",
    "hiragana": "ひじょうに",
    "korean": "상당히",
    "level": "N2"
  },
  {
    "kanji": "ピストル",
    "hiragana": "ピストル",
    "korean": "권총",
    "level": "N2"
  },
  {
    "kanji": "額",
    "hiragana": "ひたい",
    "korean": "이마",
    "level": "N2"
  },
  {
    "kanji": "引っ掛かる",
    "hiragana": "ひっかかる",
    "korean": "걸리다. 무엇에 걸려 떨어지지 않다",
    "level": "N2"
  },
  {
    "kanji": "引っ繰り返す",
    "hiragana": "ひっくりかえす",
    "korean": "뒤집다. 뒤엎다. 쓰러뜨리다. 넘어뜨리다",
    "level": "N2"
  },
  {
    "kanji": "引っ繰り返る",
    "hiragana": "ひっくりかえる",
    "korean": "(1G) 뒤집히다. 거꾸로 되다",
    "level": "N2"
  },
  {
    "kanji": "引っ込む",
    "hiragana": "ひっこむ",
    "korean": "안으로 들어가다. 움패다. 틀어박히다",
    "level": "N2"
  },
  {
    "kanji": "必死に",
    "hiragana": "ひっしに",
    "korean": "필사적으로",
    "level": "N2"
  },
  {
    "kanji": "筆者",
    "hiragana": "ひっしゃ",
    "korean": "필자",
    "level": "N2"
  },
  {
    "kanji": "必需品",
    "hiragana": "ひつじゅひん",
    "korean": "필수품",
    "level": "N2"
  },
  {
    "kanji": "引っ張る",
    "hiragana": "ひっぱる",
    "korean": "끌다. 끌어당기다",
    "level": "N2"
  },
  {
    "kanji": "否定",
    "hiragana": "ひてい",
    "korean": "부정",
    "level": "N2"
  },
  {
    "kanji": "一言",
    "hiragana": "ひとこと",
    "korean": "한마디",
    "level": "N2"
  },
  {
    "kanji": "人込み",
    "hiragana": "ひとごみ",
    "korean": "붐빔. 북적임",
    "level": "N2"
  },
  {
    "kanji": "等しい",
    "hiragana": "ひとしい",
    "korean": "같다. 동등하다",
    "level": "N2"
  },
  {
    "kanji": "一通り",
    "hiragana": "ひととおり",
    "korean": "대강. 얼추",
    "level": "N2"
  },
  {
    "kanji": "人通り",
    "hiragana": "ひとどおり",
    "korean": "사람의 왕래",
    "level": "N2"
  },
  {
    "kanji": "瞳",
    "hiragana": "ひとみ",
    "korean": "눈동자",
    "level": "N2"
  },
  {
    "kanji": "一休み",
    "hiragana": "ひとやすみ",
    "korean": "잠깐 쉼",
    "level": "N2"
  },
  {
    "kanji": "独り",
    "hiragana": "ひとり",
    "korean": "혼자. 독신",
    "level": "N2"
  },
  {
    "kanji": "一人言/独り言",
    "hiragana": "ひとりごと",
    "korean": "혼잣말. 독백",
    "level": "N2"
  },
  {
    "kanji": "独りでに",
    "hiragana": "ひとりでに",
    "korean": "저절로. 자연히",
    "level": "N2"
  },
  {
    "kanji": "非難",
    "hiragana": "ひなん",
    "korean": "비난",
    "level": "N2"
  },
  {
    "kanji": "ビニール",
    "hiragana": "ビニール",
    "korean": "비닐",
    "level": "N2"
  },
  {
    "kanji": "皮肉な",
    "hiragana": "ひにくな",
    "korean": "빈정거린. 비꼬아서 말한. 아이러니한",
    "level": "N2"
  },
  {
    "kanji": "日日",
    "hiragana": "ひにち",
    "korean": "날. 날수. 날짜",
    "level": "N2"
  },
  {
    "kanji": "ひねる",
    "hiragana": "ひねる",
    "korean": "(1G) 비틀다. 틀다",
    "level": "N2"
  },
  {
    "kanji": "日の入り",
    "hiragana": "ひのいり",
    "korean": "일몰. 해넘이",
    "level": "N2"
  },
  {
    "kanji": "日の出",
    "hiragana": "ひので",
    "korean": "일출. 해돋이",
    "level": "N2"
  },
  {
    "kanji": "批判",
    "hiragana": "ひはん",
    "korean": "비판",
    "level": "N2"
  },
  {
    "kanji": "響き",
    "hiragana": "ひびき",
    "korean": "음향",
    "level": "N2"
  },
  {
    "kanji": "響く",
    "hiragana": "ひびく",
    "korean": "울리다. 울려 퍼지다",
    "level": "N2"
  },
  {
    "kanji": "批評",
    "hiragana": "ひひょう",
    "korean": "비평",
    "level": "N2"
  },
  {
    "kanji": "皮膚",
    "hiragana": "ひふ",
    "korean": "피부",
    "level": "N2"
  },
  {
    "kanji": "秘密",
    "hiragana": "ひみつ",
    "korean": "비밀",
    "level": "N2"
  },
  {
    "kanji": "微妙な",
    "hiragana": "びみょうな",
    "korean": "미묘한",
    "level": "N2"
  },
  {
    "kanji": "百科事典",
    "hiragana": "ひゃっかじてん",
    "korean": "백과사전",
    "level": "N2"
  },
  {
    "kanji": "評価",
    "hiragana": "ひょうか",
    "korean": "평가",
    "level": "N2"
  },
  {
    "kanji": "標識",
    "hiragana": "ひょうしき",
    "korean": "표지",
    "level": "N2"
  },
  {
    "kanji": "標準",
    "hiragana": "ひょうじゅん",
    "korean": "표준",
    "level": "N2"
  },
  {
    "kanji": "平等な",
    "hiragana": "びょうどうな",
    "korean": "평등한",
    "level": "N2"
  },
  {
    "kanji": "評判",
    "hiragana": "ひょうばん",
    "korean": "평",
    "level": "N2"
  },
  {
    "kanji": "標本",
    "hiragana": "ひょうほん",
    "korean": "표본. 채집 보존된 견본",
    "level": "N2"
  },
  {
    "kanji": "評論",
    "hiragana": "ひょうろん",
    "korean": "평론",
    "level": "N2"
  },
  {
    "kanji": "ビルディング",
    "hiragana": "ビルディング",
    "korean": "빌딩 ＝ビル",
    "level": "N2"
  },
  {
    "kanji": "疲労",
    "hiragana": "ひろう",
    "korean": "피로",
    "level": "N2"
  },
  {
    "kanji": "広場",
    "hiragana": "ひろば",
    "korean": "광장",
    "level": "N2"
  },
  {
    "kanji": "広々と",
    "hiragana": "ひろびろと",
    "korean": "널찍하게",
    "level": "N2"
  },
  {
    "kanji": "広める",
    "hiragana": "ひろめる",
    "korean": "널리 퍼지게 하다. 보급시키다",
    "level": "N2"
  },
  {
    "kanji": "ピン",
    "hiragana": "ピン",
    "korean": "핀",
    "level": "N2"
  },
  {
    "kanji": "-品",
    "hiragana": "ひん",
    "korean": "-품 (물건)",
    "level": "N2"
  },
  {
    "kanji": "瓶",
    "hiragana": "びん",
    "korean": "병",
    "level": "N2"
  },
  {
    "kanji": "-便",
    "hiragana": "びん",
    "korean": "-편 (교통수단. 우편)",
    "level": "N2"
  },
  {
    "kanji": "貧困",
    "hiragana": "ひんこん",
    "korean": "빈곤",
    "level": "N2"
  },
  {
    "kanji": "便箋",
    "hiragana": "びんせん",
    "korean": "편지지",
    "level": "N2"
  },
  {
    "kanji": "-部",
    "hiragana": "ぶ",
    "korean": "-부 (부서. 구분)",
    "level": "N2"
  },
  {
    "kanji": "不安な",
    "hiragana": "ふあんな",
    "korean": "불안한",
    "level": "N2"
  },
  {
    "kanji": "-風",
    "hiragana": "ふう",
    "korean": "-풍. -식 (style)",
    "level": "N2"
  },
  {
    "kanji": "風船",
    "hiragana": "ふうせん",
    "korean": "풍선",
    "level": "N2"
  },
  {
    "kanji": "ブーム",
    "hiragana": "ブーム",
    "korean": "붐",
    "level": "N2"
  },
  {
    "kanji": "不運な",
    "hiragana": "ふうんな",
    "korean": "불운한",
    "level": "N2"
  },
  {
    "kanji": "笛",
    "hiragana": "ふえ",
    "korean": "피리. 저. 호각",
    "level": "N2"
  },
  {
    "kanji": "不可",
    "hiragana": "ふか",
    "korean": "불가 ⇔ か[可]",
    "level": "N2"
  },
  {
    "kanji": "武器",
    "hiragana": "ぶき",
    "korean": "무기",
    "level": "N2"
  },
  {
    "kanji": "不規則な",
    "hiragana": "ふきそくな",
    "korean": "불규칙한",
    "level": "N2"
  },
  {
    "kanji": "普及",
    "hiragana": "ふきゅう",
    "korean": "보급",
    "level": "N2"
  },
  {
    "kanji": "付近/附近",
    "hiragana": "ふきん",
    "korean": "부근. 근처",
    "level": "N2"
  },
  {
    "kanji": "副-",
    "hiragana": "ふく-",
    "korean": "부- (vice-. sub-)",
    "level": "N2"
  },
  {
    "kanji": "副詞",
    "hiragana": "ふくし",
    "korean": "부사",
    "level": "N2"
  },
  {
    "kanji": "複写",
    "hiragana": "ふくしゃ",
    "korean": "복사",
    "level": "N2"
  },
  {
    "kanji": "複数",
    "hiragana": "ふくすう",
    "korean": "복수",
    "level": "N2"
  },
  {
    "kanji": "服装",
    "hiragana": "ふくそう",
    "korean": "복장",
    "level": "N2"
  },
  {
    "kanji": "含む",
    "hiragana": "ふくむ",
    "korean": "포함하다. 함유하다",
    "level": "N2"
  },
  {
    "kanji": "含める",
    "hiragana": "ふくめる",
    "korean": "포함시키다",
    "level": "N2"
  },
  {
    "kanji": "膨らます",
    "hiragana": "ふくらます",
    "korean": "부풀게 하다. 부풀리다. 불룩하게 하다",
    "level": "N2"
  },
  {
    "kanji": "膨らむ",
    "hiragana": "ふくらむ",
    "korean": "부풀다. 부풀어 오르다. 불룩해지다",
    "level": "N2"
  },
  {
    "kanji": "袋",
    "hiragana": "ふくろ",
    "korean": "자루. 주머니. 봉지. 봉투",
    "level": "N2"
  },
  {
    "kanji": "不潔な",
    "hiragana": "ふけつな",
    "korean": "불결한. 더러운",
    "level": "N2"
  },
  {
    "kanji": "更ける",
    "hiragana": "ふける",
    "korean": "(밤이) 깊어지다",
    "level": "N2"
  },
  {
    "kanji": "符号",
    "hiragana": "ふごう",
    "korean": "부호. 기호",
    "level": "N2"
  },
  {
    "kanji": "不幸な",
    "hiragana": "ふこうな",
    "korean": "불행한",
    "level": "N2"
  },
  {
    "kanji": "塞がる",
    "hiragana": "ふさがる",
    "korean": "막히다. 메다. 닫히다",
    "level": "N2"
  },
  {
    "kanji": "塞ぐ",
    "hiragana": "ふさぐ",
    "korean": "막다. 가리다",
    "level": "N2"
  },
  {
    "kanji": "ふざける",
    "hiragana": "ふざける",
    "korean": "장난치다. 까불다",
    "level": "N2"
  },
  {
    "kanji": "節",
    "hiragana": "ふし",
    "korean": "마디",
    "level": "N2"
  },
  {
    "kanji": "武士",
    "hiragana": "ぶし",
    "korean": "무사",
    "level": "N2"
  },
  {
    "kanji": "不思議な",
    "hiragana": "ふしぎな",
    "korean": "불가사의한. 신기한",
    "level": "N2"
  },
  {
    "kanji": "無事に",
    "hiragana": "ぶじに",
    "korean": "무사히",
    "level": "N2"
  },
  {
    "kanji": "部首",
    "hiragana": "ぶしゅ",
    "korean": "(한자의) 부수",
    "level": "N2"
  },
  {
    "kanji": "不自由な",
    "hiragana": "ふじゆうな",
    "korean": "부자유스러운. 자유롭지 못한",
    "level": "N2"
  },
  {
    "kanji": "夫人",
    "hiragana": "ふじん",
    "korean": "부인. 남의 아내의 존칭",
    "level": "N2"
  },
  {
    "kanji": "婦人",
    "hiragana": "ふじん",
    "korean": "부인. 여성",
    "level": "N2"
  },
  {
    "kanji": "ふすま",
    "hiragana": "ふすま",
    "korean": "맹장지",
    "level": "N2"
  },
  {
    "kanji": "不正な",
    "hiragana": "ふせいな",
    "korean": "부정한",
    "level": "N2"
  },
  {
    "kanji": "防ぐ",
    "hiragana": "ふせぐ",
    "korean": "막다. 방어하다",
    "level": "N2"
  },
  {
    "kanji": "付属/附属",
    "hiragana": "ふぞく",
    "korean": "부속",
    "level": "N2"
  },
  {
    "kanji": "双子",
    "hiragana": "ふたご",
    "korean": "쌍둥이",
    "level": "N2"
  },
  {
    "kanji": "再び",
    "hiragana": "ふたたび",
    "korean": "재차. 다시",
    "level": "N2"
  },
  {
    "kanji": "負担",
    "hiragana": "ふたん",
    "korean": "부담",
    "level": "N2"
  },
  {
    "kanji": "ぶつ",
    "hiragana": "ぶつ",
    "korean": "때리다. 치다",
    "level": "N2"
  },
  {
    "kanji": "-物",
    "hiragana": "ぶつ",
    "korean": "-물 (물체)",
    "level": "N2"
  },
  {
    "kanji": "不通",
    "hiragana": "ふつう",
    "korean": "불통",
    "level": "N2"
  },
  {
    "kanji": "物質",
    "hiragana": "ぶっしつ",
    "korean": "물질",
    "level": "N2"
  },
  {
    "kanji": "物騒な",
    "hiragana": "ぶっそうな",
    "korean": "세상이 뒤숭숭하고 위험한",
    "level": "N2"
  },
  {
    "kanji": "ふと",
    "hiragana": "ふと",
    "korean": "문득. 뜻밖에. 우연히",
    "level": "N2"
  },
  {
    "kanji": "船便",
    "hiragana": "ふなびん",
    "korean": "선편. 배편",
    "level": "N2"
  },
  {
    "kanji": "吹雪",
    "hiragana": "ふぶき",
    "korean": "눈보라",
    "level": "N2"
  },
  {
    "kanji": "不平",
    "hiragana": "ふへい",
    "korean": "불평",
    "level": "N2"
  },
  {
    "kanji": "父母",
    "hiragana": "ふぼ",
    "korean": "부모",
    "level": "N2"
  },
  {
    "kanji": "ふもと",
    "hiragana": "ふもと",
    "korean": "기슭",
    "level": "N2"
  },
  {
    "kanji": "フライパン",
    "hiragana": "フライパン",
    "korean": "프라이팬",
    "level": "N2"
  },
  {
    "kanji": "ぶら下げる",
    "hiragana": "ぶらさげる",
    "korean": "축 늘어뜨리다. 매달다",
    "level": "N2"
  },
  {
    "kanji": "プラスチック",
    "hiragana": "プラスチック",
    "korean": "플라스틱",
    "level": "N2"
  },
  {
    "kanji": "フリー",
    "hiragana": "フリー",
    "korean": "프리",
    "level": "N2"
  },
  {
    "kanji": "振り仮名",
    "hiragana": "ふりがな",
    "korean": "한자 옆에 읽는 법을 かな로 단 것",
    "level": "N2"
  },
  {
    "kanji": "不利な",
    "hiragana": "ふりな",
    "korean": "불리한",
    "level": "N2"
  },
  {
    "kanji": "振り向く",
    "hiragana": "ふりむく",
    "korean": "뒤돌아보다",
    "level": "N2"
  },
  {
    "kanji": "振(る)舞う",
    "hiragana": "ふるまう",
    "korean": "행동하다. 대접하다",
    "level": "N2"
  },
  {
    "kanji": "触れる",
    "hiragana": "ふれる",
    "korean": "닿다. 만지다. 접촉하다",
    "level": "N2"
  },
  {
    "kanji": "プロ",
    "hiragana": "プロ",
    "korean": "프로",
    "level": "N2"
  },
  {
    "kanji": "ブローチ",
    "hiragana": "ブローチ",
    "korean": "브로치",
    "level": "N2"
  },
  {
    "kanji": "プログラム",
    "hiragana": "プログラム",
    "korean": "프로그램",
    "level": "N2"
  },
  {
    "kanji": "風呂敷",
    "hiragana": "ふろしき",
    "korean": "보자기. 보따리",
    "level": "N2"
  },
  {
    "kanji": "ふわふわ",
    "hiragana": "ふわふわ",
    "korean": "둥실둥실. 둥둥. 푹신푹신",
    "level": "N2"
  },
  {
    "kanji": "-分",
    "hiragana": "ぶん",
    "korean": "-분 (몫. 분량. 성분)",
    "level": "N2"
  },
  {
    "kanji": "文",
    "hiragana": "ぶん",
    "korean": "글. 문장",
    "level": "N2"
  },
  {
    "kanji": "噴火",
    "hiragana": "ふんか",
    "korean": "분화",
    "level": "N2"
  },
  {
    "kanji": "分解",
    "hiragana": "ぶんかい",
    "korean": "분해",
    "level": "N2"
  },
  {
    "kanji": "文芸",
    "hiragana": "ぶんげい",
    "korean": "문예",
    "level": "N2"
  },
  {
    "kanji": "噴水",
    "hiragana": "ふんすい",
    "korean": "분수",
    "level": "N2"
  },
  {
    "kanji": "分数",
    "hiragana": "ぶんすう",
    "korean": "분수",
    "level": "N2"
  },
  {
    "kanji": "分析",
    "hiragana": "ぶんせき",
    "korean": "분석",
    "level": "N2"
  },
  {
    "kanji": "文体",
    "hiragana": "ぶんたい",
    "korean": "문체",
    "level": "N2"
  },
  {
    "kanji": "分布",
    "hiragana": "ぶんぷ",
    "korean": "분포",
    "level": "N2"
  },
  {
    "kanji": "文脈",
    "hiragana": "ぶんみゃく",
    "korean": "문맥",
    "level": "N2"
  },
  {
    "kanji": "文明",
    "hiragana": "ぶんめい",
    "korean": "문명",
    "level": "N2"
  },
  {
    "kanji": "分野",
    "hiragana": "ぶんや",
    "korean": "분야",
    "level": "N2"
  },
  {
    "kanji": "分量",
    "hiragana": "ぶんりょう",
    "korean": "분량",
    "level": "N2"
  },
  {
    "kanji": "分類",
    "hiragana": "ぶんるい",
    "korean": "분류",
    "level": "N2"
  },
  {
    "kanji": "塀",
    "hiragana": "へい",
    "korean": "담",
    "level": "N2"
  },
  {
    "kanji": "閉会",
    "hiragana": "へいかい",
    "korean": "폐회. 폐막",
    "level": "N2"
  },
  {
    "kanji": "並行",
    "hiragana": "へいこう",
    "korean": "병행",
    "level": "N2"
  },
  {
    "kanji": "兵隊",
    "hiragana": "へいたい",
    "korean": "병대. 병사",
    "level": "N2"
  },
  {
    "kanji": "平野",
    "hiragana": "へいや",
    "korean": "평야",
    "level": "N2"
  },
  {
    "kanji": "凹む",
    "hiragana": "へこむ",
    "korean": "움푹 패다. 찌부러지다",
    "level": "N2"
  },
  {
    "kanji": "へそ",
    "hiragana": "へそ",
    "korean": "배꼽",
    "level": "N2"
  },
  {
    "kanji": "隔たる",
    "hiragana": "へだたる",
    "korean": "(사이가) 떨어지다. 지나다. 경과하다",
    "level": "N2"
  },
  {
    "kanji": "隔てる",
    "hiragana": "へだてる",
    "korean": "사이를 떼다. 사이에 두다. 칸을 막다",
    "level": "N2"
  },
  {
    "kanji": "別荘",
    "hiragana": "べっそう",
    "korean": "별장",
    "level": "N2"
  },
  {
    "kanji": "ベテラン",
    "hiragana": "ベテラン",
    "korean": "베테랑",
    "level": "N2"
  },
  {
    "kanji": "ヘリコプター",
    "hiragana": "ヘリコプター",
    "korean": "헬리콥터",
    "level": "N2"
  },
  {
    "kanji": "-編",
    "hiragana": "へん",
    "korean": "(숫자+)-편 (시)",
    "level": "N2"
  },
  {
    "kanji": "ペンキ",
    "hiragana": "ペンキ",
    "korean": "페인트",
    "level": "N2"
  },
  {
    "kanji": "便所",
    "hiragana": "べんじょ",
    "korean": "변소. 화장실",
    "level": "N2"
  },
  {
    "kanji": "ベンチ",
    "hiragana": "ベンチ",
    "korean": "벤치",
    "level": "N2"
  },
  {
    "kanji": "ペンチ",
    "hiragana": "ペンチ",
    "korean": "펜치 (연장)",
    "level": "N2"
  },
  {
    "kanji": "ぽいと",
    "hiragana": "ぽいと",
    "korean": "홱 (+버리다)",
    "level": "N2"
  },
  {
    "kanji": "法",
    "hiragana": "ほう",
    "korean": "법. 법률",
    "level": "N2"
  },
  {
    "kanji": "棒",
    "hiragana": "ぼう",
    "korean": "몽둥이. 막대기",
    "level": "N2"
  },
  {
    "kanji": "望遠鏡",
    "hiragana": "ぼうえんきょう",
    "korean": "망원경",
    "level": "N2"
  },
  {
    "kanji": "方角",
    "hiragana": "ほうがく",
    "korean": "방위. 방향",
    "level": "N2"
  },
  {
    "kanji": "ほうき",
    "hiragana": "ほうき",
    "korean": "빗자루",
    "level": "N2"
  },
  {
    "kanji": "方言",
    "hiragana": "ほうげん",
    "korean": "방언. 사투리",
    "level": "N2"
  },
  {
    "kanji": "冒険",
    "hiragana": "ぼうけん",
    "korean": "모험",
    "level": "N2"
  },
  {
    "kanji": "方向",
    "hiragana": "ほうこう",
    "korean": "방향",
    "level": "N2"
  },
  {
    "kanji": "防止",
    "hiragana": "ぼうし",
    "korean": "방지",
    "level": "N2"
  },
  {
    "kanji": "放出",
    "hiragana": "ほうしゅつ",
    "korean": "방출",
    "level": "N2"
  },
  {
    "kanji": "方針",
    "hiragana": "ほうしん",
    "korean": "방침",
    "level": "N2"
  },
  {
    "kanji": "包装",
    "hiragana": "ほうそう",
    "korean": "포장",
    "level": "N2"
  },
  {
    "kanji": "包帯",
    "hiragana": "ほうたい",
    "korean": "붕대",
    "level": "N2"
  },
  {
    "kanji": "膨大な",
    "hiragana": "ぼうだいな",
    "korean": "방대한",
    "level": "N2"
  },
  {
    "kanji": "方程式",
    "hiragana": "ほうていしき",
    "korean": "방정식",
    "level": "N2"
  },
  {
    "kanji": "防犯",
    "hiragana": "ぼうはん",
    "korean": "방범",
    "level": "N2"
  },
  {
    "kanji": "豊富な",
    "hiragana": "ほうふな",
    "korean": "풍부한",
    "level": "N2"
  },
  {
    "kanji": "訪問",
    "hiragana": "ほうもん",
    "korean": "방문",
    "level": "N2"
  },
  {
    "kanji": "坊や",
    "hiragana": "ぼうや",
    "korean": "아가",
    "level": "N2"
  },
  {
    "kanji": "暴力",
    "hiragana": "ぼうりょく",
    "korean": "폭력",
    "level": "N2"
  },
  {
    "kanji": "ほうる",
    "hiragana": "ほうる",
    "korean": "멀리 내던지다. 집어치우다",
    "level": "N2"
  },
  {
    "kanji": "吠える",
    "hiragana": "ほえる",
    "korean": "짖다. 으르렁거리다",
    "level": "N2"
  },
  {
    "kanji": "頬",
    "hiragana": "ほお",
    "korean": "볼. 뺨 ＝ほほ",
    "level": "N2"
  },
  {
    "kanji": "ボーイ",
    "hiragana": "ボーイ",
    "korean": "보이",
    "level": "N2"
  },
  {
    "kanji": "ホーム",
    "hiragana": "ホーム",
    "korean": "홈",
    "level": "N2"
  },
  {
    "kanji": "朗らかな",
    "hiragana": "ほがらかな",
    "korean": "명랑한",
    "level": "N2"
  },
  {
    "kanji": "牧場",
    "hiragana": "ぼくじょう",
    "korean": "목장",
    "level": "N2"
  },
  {
    "kanji": "牧畜",
    "hiragana": "ぼくちく",
    "korean": "목축",
    "level": "N2"
  },
  {
    "kanji": "保健",
    "hiragana": "ほけん",
    "korean": "보건",
    "level": "N2"
  },
  {
    "kanji": "誇り",
    "hiragana": "ほこり",
    "korean": "자랑. 긍지",
    "level": "N2"
  },
  {
    "kanji": "募集",
    "hiragana": "ぼしゅう",
    "korean": "모집",
    "level": "N2"
  },
  {
    "kanji": "保証",
    "hiragana": "ほしょう",
    "korean": "보증",
    "level": "N2"
  },
  {
    "kanji": "北極",
    "hiragana": "ほっきょく",
    "korean": "북극",
    "level": "N2"
  },
  {
    "kanji": "坊っちゃん",
    "hiragana": "ぼっちゃん",
    "korean": "도련님",
    "level": "N2"
  },
  {
    "kanji": "仏",
    "hiragana": "ほとけ",
    "korean": "부처",
    "level": "N2"
  },
  {
    "kanji": "炎",
    "hiragana": "ほのお",
    "korean": "불꽃. 불길",
    "level": "N2"
  },
  {
    "kanji": "ほぼ",
    "hiragana": "ほぼ",
    "korean": "거의. 대부분",
    "level": "N2"
  },
  {
    "kanji": "頬",
    "hiragana": "ほほ",
    "korean": "볼. 뺨 →ほお",
    "level": "N2"
  },
  {
    "kanji": "堀",
    "hiragana": "ほり",
    "korean": "땅을 파서 만든 물길",
    "level": "N2"
  },
  {
    "kanji": "掘る",
    "hiragana": "ほる",
    "korean": "파다. 구멍을 뚫다. 캐다",
    "level": "N2"
  },
  {
    "kanji": "彫る",
    "hiragana": "ほる",
    "korean": "새기다. 조각하다",
    "level": "N2"
  },
  {
    "kanji": "ぼろ",
    "hiragana": "ぼろ",
    "korean": "넝마. 누더기. 낡은 것. 고물",
    "level": "N2"
  },
  {
    "kanji": "盆",
    "hiragana": "ぼん",
    "korean": "쟁반. 8월15일 쯤에 지내는 명절",
    "level": "N2"
  },
  {
    "kanji": "盆地",
    "hiragana": "ぼんち",
    "korean": "분지",
    "level": "N2"
  },
  {
    "kanji": "ほんと",
    "hiragana": "ほんと",
    "korean": "정말. 진짜 ＝ほんとう",
    "level": "N2"
  },
  {
    "kanji": "ほんの",
    "hiragana": "ほんの",
    "korean": "그저 명색뿐인. 정말 그 정도밖에 못되는",
    "level": "N2"
  },
  {
    "kanji": "ぼんやり",
    "hiragana": "ぼんやり",
    "korean": "어렴풋이. 아련히. 멍하니",
    "level": "N2"
  },
  {
    "kanji": "本来",
    "hiragana": "ほんらい",
    "korean": "본래",
    "level": "N2"
  },
  {
    "kanji": "間",
    "hiragana": "ま",
    "korean": "사이. 간격. 칸. 실. 방",
    "level": "N2"
  },
  {
    "kanji": "真-",
    "hiragana": "ま-",
    "korean": "진-. 한-. 새- (정말로. 완전히)",
    "level": "N2"
  },
  {
    "kanji": "マーケット",
    "hiragana": "マーケット",
    "korean": "마켓",
    "level": "N2"
  },
  {
    "kanji": "まあまあ",
    "hiragana": "まあまあ",
    "korean": "(불충분하지만) 그럭저럭. 그저 그렇다",
    "level": "N2"
  },
  {
    "kanji": "マイク",
    "hiragana": "マイク",
    "korean": "마이크",
    "level": "N2"
  },
  {
    "kanji": "枚数",
    "hiragana": "まいすう",
    "korean": "(종이의) 매수",
    "level": "N2"
  },
  {
    "kanji": "まく",
    "hiragana": "まく",
    "korean": "뿌리다. 살포하다. 파종하다",
    "level": "N2"
  },
  {
    "kanji": "幕",
    "hiragana": "まく",
    "korean": "막",
    "level": "N2"
  },
  {
    "kanji": "枕",
    "hiragana": "まくら",
    "korean": "베개",
    "level": "N2"
  },
  {
    "kanji": "摩擦",
    "hiragana": "まさつ",
    "korean": "마찰",
    "level": "N2"
  },
  {
    "kanji": "まさに",
    "hiragana": "まさに",
    "korean": "바로. 바야흐로",
    "level": "N2"
  },
  {
    "kanji": "混じる/交じる",
    "hiragana": "まじる",
    "korean": "(1G) 섞이다. 혼입하다",
    "level": "N2"
  },
  {
    "kanji": "増す",
    "hiragana": "ます",
    "korean": "늘어나다. 많아지다",
    "level": "N2"
  },
  {
    "kanji": "マスター",
    "hiragana": "マスター",
    "korean": "마스터",
    "level": "N2"
  },
  {
    "kanji": "益々",
    "hiragana": "ますます",
    "korean": "점점. 더욱더",
    "level": "N2"
  },
  {
    "kanji": "またぐ",
    "hiragana": "またぐ",
    "korean": "가랑이를 벌리고 넘다",
    "level": "N2"
  },
  {
    "kanji": "待合室",
    "hiragana": "まちあいしつ",
    "korean": "대합실",
    "level": "N2"
  },
  {
    "kanji": "-末",
    "hiragana": "まつ",
    "korean": "-말 (끝)",
    "level": "N2"
  },
  {
    "kanji": "真っ先に",
    "hiragana": "まっさきに",
    "korean": "맨 앞으로. 맨 먼저",
    "level": "N2"
  },
  {
    "kanji": "全く",
    "hiragana": "まったく",
    "korean": "완전히. 정말로. 참으로",
    "level": "N2"
  },
  {
    "kanji": "祭る",
    "hiragana": "まつる",
    "korean": "제사를 지내다. 혼령을 모시다",
    "level": "N2"
  },
  {
    "kanji": "真似る",
    "hiragana": "まねる",
    "korean": "흉내내다. 모방하다",
    "level": "N2"
  },
  {
    "kanji": "まぶた",
    "hiragana": "まぶた",
    "korean": "눈꺼풀",
    "level": "N2"
  },
  {
    "kanji": "ママ",
    "hiragana": "ママ",
    "korean": "마마. 엄마",
    "level": "N2"
  },
  {
    "kanji": "まもなく",
    "hiragana": "まもなく",
    "korean": "이윽고. 곧. 머지않아. 잠시후",
    "level": "N2"
  },
  {
    "kanji": "まるで",
    "hiragana": "まるで",
    "korean": "마치(+와 같음). 전혀(+하지 않음)",
    "level": "N2"
  },
  {
    "kanji": "稀な",
    "hiragana": "まれな",
    "korean": "드문. 희귀한",
    "level": "N2"
  },
  {
    "kanji": "回り道",
    "hiragana": "まわりみち",
    "korean": "길을 돌아서 감. 또는 그 길",
    "level": "N2"
  },
  {
    "kanji": "万一",
    "hiragana": "まんいち",
    "korean": "만일. 만약",
    "level": "N2"
  },
  {
    "kanji": "実",
    "hiragana": "み",
    "korean": "열매",
    "level": "N2"
  },
  {
    "kanji": "未-",
    "hiragana": "み-",
    "korean": "미- (아직)",
    "level": "N2"
  },
  {
    "kanji": "見掛け",
    "hiragana": "みかけ",
    "korean": "외관. 겉보기",
    "level": "N2"
  },
  {
    "kanji": "三日月",
    "hiragana": "みかづき",
    "korean": "초승달",
    "level": "N2"
  },
  {
    "kanji": "見事な",
    "hiragana": "みごとな",
    "korean": "훌륭한. 멋진. 완전한",
    "level": "N2"
  },
  {
    "kanji": "岬",
    "hiragana": "みさき",
    "korean": "갑. 곶",
    "level": "N2"
  },
  {
    "kanji": "惨めな",
    "hiragana": "みじめな",
    "korean": "비참한. 참혹한",
    "level": "N2"
  },
  {
    "kanji": "ミシン",
    "hiragana": "ミシン",
    "korean": "미싱. 재봉틀",
    "level": "N2"
  },
  {
    "kanji": "自ら",
    "hiragana": "みずから",
    "korean": "몸소. 자신이 스스로",
    "level": "N2"
  },
  {
    "kanji": "味噌",
    "hiragana": "みそ",
    "korean": "(일본)된장",
    "level": "N2"
  },
  {
    "kanji": "乱れる",
    "hiragana": "みだれる",
    "korean": "어지러워지다. 흐트러지다. 혼란해지다",
    "level": "N2"
  },
  {
    "kanji": "道順",
    "hiragana": "みちじゅん",
    "korean": "도정. 순서",
    "level": "N2"
  },
  {
    "kanji": "満ちる",
    "hiragana": "みちる",
    "korean": "차다. 그득 차다. (달이) 둥글어지다",
    "level": "N2"
  },
  {
    "kanji": "みっともない",
    "hiragana": "みっともない",
    "korean": "보기 흉하다. 꼴사납다. 창피하다",
    "level": "N2"
  },
  {
    "kanji": "見つめる",
    "hiragana": "みつめる",
    "korean": "응시하다. 주시하다",
    "level": "N2"
  },
  {
    "kanji": "認める",
    "hiragana": "みとめる",
    "korean": "인정하다",
    "level": "N2"
  },
  {
    "kanji": "見慣れる",
    "hiragana": "みなれる",
    "korean": "늘 보아서 익숙하다. 눈에 익다",
    "level": "N2"
  },
  {
    "kanji": "実る",
    "hiragana": "みのる",
    "korean": "열매를 맺다. 여물다. 결실하다",
    "level": "N2"
  },
  {
    "kanji": "身分",
    "hiragana": "みぶん",
    "korean": "신분",
    "level": "N2"
  },
  {
    "kanji": "見本",
    "hiragana": "みほん",
    "korean": "견본",
    "level": "N2"
  },
  {
    "kanji": "未満",
    "hiragana": "みまん",
    "korean": "미만",
    "level": "N2"
  },
  {
    "kanji": "都",
    "hiragana": "みやこ",
    "korean": "서울. 수도",
    "level": "N2"
  },
  {
    "kanji": "名字",
    "hiragana": "みょうじ",
    "korean": "성씨. 성",
    "level": "N2"
  },
  {
    "kanji": "妙な",
    "hiragana": "みょうな",
    "korean": "묘한. 이상한",
    "level": "N2"
  },
  {
    "kanji": "ミリ",
    "hiragana": "ミリ",
    "korean": "밀리",
    "level": "N2"
  },
  {
    "kanji": "魅力",
    "hiragana": "みりょく",
    "korean": "매력",
    "level": "N2"
  },
  {
    "kanji": "民主",
    "hiragana": "みんしゅ",
    "korean": "민주",
    "level": "N2"
  },
  {
    "kanji": "民謡",
    "hiragana": "みんよう",
    "korean": "민요",
    "level": "N2"
  },
  {
    "kanji": "無-",
    "hiragana": "む-",
    "korean": "무- (없음)",
    "level": "N2"
  },
  {
    "kanji": "向かう",
    "hiragana": "むかう",
    "korean": "향하다",
    "level": "N2"
  },
  {
    "kanji": "むく",
    "hiragana": "むく",
    "korean": "벗기다. 까다",
    "level": "N2"
  },
  {
    "kanji": "向ける",
    "hiragana": "むける",
    "korean": "(방향을) 돌리다",
    "level": "N2"
  },
  {
    "kanji": "無限な",
    "hiragana": "むげんな",
    "korean": "무한한",
    "level": "N2"
  },
  {
    "kanji": "矛盾",
    "hiragana": "むじゅん",
    "korean": "모순",
    "level": "N2"
  },
  {
    "kanji": "むしろ",
    "hiragana": "むしろ",
    "korean": "차라리. 오히려",
    "level": "N2"
  },
  {
    "kanji": "無数な",
    "hiragana": "むすうな",
    "korean": "무수한",
    "level": "N2"
  },
  {
    "kanji": "紫",
    "hiragana": "むらさき",
    "korean": "보라색",
    "level": "N2"
  },
  {
    "kanji": "群(れ)",
    "hiragana": "むれ",
    "korean": "떼. 무리",
    "level": "N2"
  },
  {
    "kanji": "芽",
    "hiragana": "め",
    "korean": "싹. 눈",
    "level": "N2"
  },
  {
    "kanji": "めい",
    "hiragana": "めい",
    "korean": "조카딸",
    "level": "N2"
  },
  {
    "kanji": "-名",
    "hiragana": "めい",
    "korean": "(숫자+)-명 (인원)",
    "level": "N2"
  },
  {
    "kanji": "名-",
    "hiragana": "めい-",
    "korean": "명- (훌륭한)",
    "level": "N2"
  },
  {
    "kanji": "名詞",
    "hiragana": "めいし",
    "korean": "명사",
    "level": "N2"
  },
  {
    "kanji": "名所",
    "hiragana": "めいしょ",
    "korean": "명소. 명승지",
    "level": "N2"
  },
  {
    "kanji": "命じる",
    "hiragana": "めいじる",
    "korean": "명하다. 명령하다",
    "level": "N2"
  },
  {
    "kanji": "迷信",
    "hiragana": "めいしん",
    "korean": "미신",
    "level": "N2"
  },
  {
    "kanji": "名物",
    "hiragana": "めいぶつ",
    "korean": "명물. 유명한 것",
    "level": "N2"
  },
  {
    "kanji": "命令",
    "hiragana": "めいれい",
    "korean": "명령",
    "level": "N2"
  },
  {
    "kanji": "メーター",
    "hiragana": "メーター",
    "korean": "미터 (자동 계기)",
    "level": "N2"
  },
  {
    "kanji": "恵まれる",
    "hiragana": "めぐまれる",
    "korean": "혜택받다",
    "level": "N2"
  },
  {
    "kanji": "巡る",
    "hiragana": "めぐる",
    "korean": "돌다. 순환하다. 순회하다. 둘러싸다",
    "level": "N2"
  },
  {
    "kanji": "目指す",
    "hiragana": "めざす",
    "korean": "지향하다. 목표로 하다. 노리다",
    "level": "N2"
  },
  {
    "kanji": "目印",
    "hiragana": "めじるし",
    "korean": "안표. 표지. 표적",
    "level": "N2"
  },
  {
    "kanji": "めちゃくちゃな",
    "hiragana": "めちゃくちゃな",
    "korean": "엉망의. 형편없는. 마구 하는. 엄청난",
    "level": "N2"
  },
  {
    "kanji": "めっきり",
    "hiragana": "めっきり",
    "korean": "뚜렷이. 현저히. 부쩍",
    "level": "N2"
  },
  {
    "kanji": "めったに",
    "hiragana": "めったに",
    "korean": "거의. 좀처럼",
    "level": "N2"
  },
  {
    "kanji": "めでたい",
    "hiragana": "めでたい",
    "korean": "경사스럽다 ＝おめでたい",
    "level": "N2"
  },
  {
    "kanji": "メモ",
    "hiragana": "メモ",
    "korean": "메모",
    "level": "N2"
  },
  {
    "kanji": "目安",
    "hiragana": "めやす",
    "korean": "목표. 어림잡음",
    "level": "N2"
  },
  {
    "kanji": "綿",
    "hiragana": "めん",
    "korean": "면. 무명",
    "level": "N2"
  },
  {
    "kanji": "面",
    "hiragana": "めん",
    "korean": "면. 표면",
    "level": "N2"
  },
  {
    "kanji": "面積",
    "hiragana": "めんせき",
    "korean": "면적. 넓이",
    "level": "N2"
  },
  {
    "kanji": "もうかる",
    "hiragana": "もうかる",
    "korean": "벌이가 되다. 이익이 남다. 득이 되다",
    "level": "N2"
  },
  {
    "kanji": "もうける",
    "hiragana": "もうける",
    "korean": "벌다. 이익을 보다. 덕을 보다",
    "level": "N2"
  },
  {
    "kanji": "もうご免だ",
    "hiragana": "もうごめんだ",
    "korean": "이젠 싫다. 딱 질색이다",
    "level": "N2"
  },
  {
    "kanji": "モーター",
    "hiragana": "モーター",
    "korean": "모터",
    "level": "N2"
  },
  {
    "kanji": "木材",
    "hiragana": "もくざい",
    "korean": "목재. 재목",
    "level": "N2"
  },
  {
    "kanji": "目次",
    "hiragana": "もくじ",
    "korean": "목차. 차례",
    "level": "N2"
  },
  {
    "kanji": "潜る",
    "hiragana": "もぐる",
    "korean": "잠입하다. 잠수하다. 숨다",
    "level": "N2"
  },
  {
    "kanji": "もしも",
    "hiragana": "もしも",
    "korean": "만약. 만일 ＝もし",
    "level": "N2"
  },
  {
    "kanji": "もたれる",
    "hiragana": "もたれる",
    "korean": "기대다. 의지하다",
    "level": "N2"
  },
  {
    "kanji": "モダン",
    "hiragana": "モダン",
    "korean": "모던",
    "level": "N2"
  },
  {
    "kanji": "-持ち",
    "hiragana": "もち",
    "korean": "…를 가짐. 가진 사람",
    "level": "N2"
  },
  {
    "kanji": "餅",
    "hiragana": "もち",
    "korean": "떡",
    "level": "N2"
  },
  {
    "kanji": "持ち上げる",
    "hiragana": "もちあげる",
    "korean": "들어 올리다. 쳐들다. 치켜세우다",
    "level": "N2"
  },
  {
    "kanji": "用いる",
    "hiragana": "もちいる",
    "korean": "쓰다. 사용하다. 이용하다",
    "level": "N2"
  },
  {
    "kanji": "もっとも",
    "hiragana": "もっとも",
    "korean": "그렇다고는 하지만. 하긴. 다만",
    "level": "N2"
  },
  {
    "kanji": "もっともな",
    "hiragana": "もっともな",
    "korean": "지당한. 사리에 맞는",
    "level": "N2"
  },
  {
    "kanji": "モデル",
    "hiragana": "モデル",
    "korean": "모델",
    "level": "N2"
  },
  {
    "kanji": "基",
    "hiragana": "もと",
    "korean": "근본. 토대. 기초",
    "level": "N2"
  },
  {
    "kanji": "元",
    "hiragana": "もと",
    "korean": "사물의 시작. 본디. 원래",
    "level": "N2"
  },
  {
    "kanji": "素",
    "hiragana": "もと",
    "korean": "만물이 생기는 바탕. 원료",
    "level": "N2"
  },
  {
    "kanji": "基づく",
    "hiragana": "もとづく",
    "korean": "-에 근거하다. -에 기초를 두다",
    "level": "N2"
  },
  {
    "kanji": "求める",
    "hiragana": "もとめる",
    "korean": "구하다. 요구하다",
    "level": "N2"
  },
  {
    "kanji": "元々",
    "hiragana": "もともと",
    "korean": "원래",
    "level": "N2"
  },
  {
    "kanji": "者",
    "hiragana": "もの",
    "korean": "…자. 사람",
    "level": "N2"
  },
  {
    "kanji": "物音",
    "hiragana": "ものおと",
    "korean": "소리",
    "level": "N2"
  },
  {
    "kanji": "物語る",
    "hiragana": "ものがたる",
    "korean": "말하다. 이야기하다",
    "level": "N2"
  },
  {
    "kanji": "物事",
    "hiragana": "ものごと",
    "korean": "물건과 일. 일체의 사물",
    "level": "N2"
  },
  {
    "kanji": "物差(し)",
    "hiragana": "ものさし",
    "korean": "자 (문방구). 척도",
    "level": "N2"
  },
  {
    "kanji": "ものすごい",
    "hiragana": "ものすごい",
    "korean": "엄청나다. 굉장하다. 끔찍하다",
    "level": "N2"
  },
  {
    "kanji": "モノレール",
    "hiragana": "モノレール",
    "korean": "모노레일",
    "level": "N2"
  },
  {
    "kanji": "紅葉",
    "hiragana": "もみじ",
    "korean": "단풍(잎)",
    "level": "N2"
  },
  {
    "kanji": "もむ",
    "hiragana": "もむ",
    "korean": "비비다. 문질러 비비대다. 구기다",
    "level": "N2"
  },
  {
    "kanji": "催し",
    "hiragana": "もよおし",
    "korean": "주최. 행사. 이벤트",
    "level": "N2"
  },
  {
    "kanji": "やがて",
    "hiragana": "やがて",
    "korean": "얼마 안 있어. 머지않아. 즉시",
    "level": "N2"
  },
  {
    "kanji": "やかん",
    "hiragana": "やかん",
    "korean": "주전자",
    "level": "N2"
  },
  {
    "kanji": "役",
    "hiragana": "やく",
    "korean": "역. 역할. 구실",
    "level": "N2"
  },
  {
    "kanji": "約",
    "hiragana": "やく",
    "korean": "약. 대략",
    "level": "N2"
  },
  {
    "kanji": "-薬",
    "hiragana": "やく",
    "korean": "-약 (약)",
    "level": "N2"
  },
  {
    "kanji": "訳",
    "hiragana": "やく",
    "korean": "번역",
    "level": "N2"
  },
  {
    "kanji": "役者",
    "hiragana": "やくしゃ",
    "korean": "배우. 광대",
    "level": "N2"
  },
  {
    "kanji": "役所",
    "hiragana": "やくしょ",
    "korean": "관청. 관공서",
    "level": "N2"
  },
  {
    "kanji": "訳す",
    "hiragana": "やくす",
    "korean": "번역하다. 해석하다",
    "level": "N2"
  },
  {
    "kanji": "役人",
    "hiragana": "やくにん",
    "korean": "관리. 공무원",
    "level": "N2"
  },
  {
    "kanji": "薬品",
    "hiragana": "やくひん",
    "korean": "약품",
    "level": "N2"
  },
  {
    "kanji": "役目",
    "hiragana": "やくめ",
    "korean": "임무. 책임. 역할",
    "level": "N2"
  },
  {
    "kanji": "役割",
    "hiragana": "やくわり",
    "korean": "역할",
    "level": "N2"
  },
  {
    "kanji": "夜行",
    "hiragana": "やこう",
    "korean": "야행. 밤에 감",
    "level": "N2"
  },
  {
    "kanji": "矢印",
    "hiragana": "やじるし",
    "korean": "화살표",
    "level": "N2"
  },
  {
    "kanji": "野生",
    "hiragana": "やせい",
    "korean": "야생",
    "level": "N2"
  },
  {
    "kanji": "厄介な",
    "hiragana": "やっかいな",
    "korean": "귀찮은. 성가신. 폐가 되는. 신세를 지는",
    "level": "N2"
  },
  {
    "kanji": "やっつける",
    "hiragana": "やっつける",
    "korean": "해치우다",
    "level": "N2"
  },
  {
    "kanji": "宿",
    "hiragana": "やど",
    "korean": "묵는 곳. 숙소",
    "level": "N2"
  },
  {
    "kanji": "雇う",
    "hiragana": "やとう",
    "korean": "고용하다",
    "level": "N2"
  },
  {
    "kanji": "野党",
    "hiragana": "やとう",
    "korean": "야당",
    "level": "N2"
  },
  {
    "kanji": "家主",
    "hiragana": "やぬし",
    "korean": "집주인",
    "level": "N2"
  },
  {
    "kanji": "屋根",
    "hiragana": "やね",
    "korean": "지붕",
    "level": "N2"
  },
  {
    "kanji": "破く",
    "hiragana": "やぶく",
    "korean": "찢다",
    "level": "N2"
  },
  {
    "kanji": "辞める",
    "hiragana": "やめる",
    "korean": "그만두다. 사직하다",
    "level": "N2"
  },
  {
    "kanji": "唯一",
    "hiragana": "ゆいいつ",
    "korean": "유일",
    "level": "N2"
  },
  {
    "kanji": "遊園地",
    "hiragana": "ゆうえんち",
    "korean": "유원지",
    "level": "N2"
  },
  {
    "kanji": "夕刊",
    "hiragana": "ゆうかん",
    "korean": "석간",
    "level": "N2"
  },
  {
    "kanji": "有効な",
    "hiragana": "ゆうこうな",
    "korean": "유효한",
    "level": "N2"
  },
  {
    "kanji": "優秀な",
    "hiragana": "ゆうしゅうな",
    "korean": "우수한",
    "level": "N2"
  },
  {
    "kanji": "優勝",
    "hiragana": "ゆうしょう",
    "korean": "우승",
    "level": "N2"
  },
  {
    "kanji": "夕立",
    "hiragana": "ゆうだち",
    "korean": "소나기",
    "level": "N2"
  },
  {
    "kanji": "有能な",
    "hiragana": "ゆうのうな",
    "korean": "유능한",
    "level": "N2"
  },
  {
    "kanji": "ユーモア",
    "hiragana": "ユーモア",
    "korean": "유머",
    "level": "N2"
  },
  {
    "kanji": "悠々と",
    "hiragana": "ゆうゆうと",
    "korean": "유유히",
    "level": "N2"
  },
  {
    "kanji": "有利な",
    "hiragana": "ゆうりな",
    "korean": "유리한",
    "level": "N2"
  },
  {
    "kanji": "愉快な",
    "hiragana": "ゆかいな",
    "korean": "유쾌한",
    "level": "N2"
  },
  {
    "kanji": "浴衣",
    "hiragana": "ゆかた",
    "korean": "목욕을 한 뒤 또는 여름철에 입는 전통옷",
    "level": "N2"
  },
  {
    "kanji": "行方",
    "hiragana": "ゆくえ",
    "korean": "행방",
    "level": "N2"
  },
  {
    "kanji": "湯気",
    "hiragana": "ゆげ",
    "korean": "김. 수증기",
    "level": "N2"
  },
  {
    "kanji": "輸血",
    "hiragana": "ゆけつ",
    "korean": "수혈",
    "level": "N2"
  },
  {
    "kanji": "譲る",
    "hiragana": "ゆずる",
    "korean": "양보하다. 양도하다. 물려주다",
    "level": "N2"
  },
  {
    "kanji": "輸送",
    "hiragana": "ゆそう",
    "korean": "수송",
    "level": "N2"
  },
  {
    "kanji": "豊かな",
    "hiragana": "ゆたかな",
    "korean": "풍족한. 풍부한",
    "level": "N2"
  },
  {
    "kanji": "油断",
    "hiragana": "ゆだん",
    "korean": "방심. 부주의",
    "level": "N2"
  },
  {
    "kanji": "湯飲み",
    "hiragana": "ゆのみ",
    "korean": "찻잔. 찻종",
    "level": "N2"
  },
  {
    "kanji": "夜",
    "hiragana": "よ",
    "korean": "밤",
    "level": "N2"
  },
  {
    "kanji": "よいしょ",
    "hiragana": "よいしょ",
    "korean": "이영차 (무거운 짐을 들 때). (よいしょする의 형태로) 치켜세우다. 부",
    "level": "N2"
  },
  {
    "kanji": "洋-",
    "hiragana": "よう-",
    "korean": "양- (서양의)",
    "level": "N2"
  },
  {
    "kanji": "容易な",
    "hiragana": "よういな",
    "korean": "용이한. 손쉬운",
    "level": "N2"
  },
  {
    "kanji": "溶岩",
    "hiragana": "ようがん",
    "korean": "용암",
    "level": "N2"
  },
  {
    "kanji": "容器",
    "hiragana": "ようき",
    "korean": "용기",
    "level": "N2"
  },
  {
    "kanji": "陽気",
    "hiragana": "ようき",
    "korean": "화창한 날씨. 발랄한 모양",
    "level": "N2"
  },
  {
    "kanji": "陽気な",
    "hiragana": "ようきな",
    "korean": "쾌활한",
    "level": "N2"
  },
  {
    "kanji": "用語",
    "hiragana": "ようご",
    "korean": "용어",
    "level": "N2"
  },
  {
    "kanji": "用紙",
    "hiragana": "ようし",
    "korean": "용지",
    "level": "N2"
  },
  {
    "kanji": "要旨",
    "hiragana": "ようし",
    "korean": "요지. 주요 내용",
    "level": "N2"
  },
  {
    "kanji": "用心",
    "hiragana": "ようじん",
    "korean": "조심. 주의. 경계",
    "level": "N2"
  },
  {
    "kanji": "様子",
    "hiragana": "ようす",
    "korean": "상황. 상태. 모습. 모양",
    "level": "N2"
  },
  {
    "kanji": "要するに",
    "hiragana": "ようするに",
    "korean": "요컨대. 요약하면",
    "level": "N2"
  },
  {
    "kanji": "容積",
    "hiragana": "ようせき",
    "korean": "용적. 부피",
    "level": "N2"
  },
  {
    "kanji": "要素",
    "hiragana": "ようそ",
    "korean": "요소",
    "level": "N2"
  },
  {
    "kanji": "幼稚な",
    "hiragana": "ようちな",
    "korean": "유치한",
    "level": "N2"
  },
  {
    "kanji": "要点",
    "hiragana": "ようてん",
    "korean": "요점",
    "level": "N2"
  },
  {
    "kanji": "養分",
    "hiragana": "ようぶん",
    "korean": "영양분",
    "level": "N2"
  },
  {
    "kanji": "要領",
    "hiragana": "ようりょう",
    "korean": "요령",
    "level": "N2"
  },
  {
    "kanji": "予感",
    "hiragana": "よかん",
    "korean": "예감",
    "level": "N2"
  },
  {
    "kanji": "予期",
    "hiragana": "よき",
    "korean": "예기",
    "level": "N2"
  },
  {
    "kanji": "余計な",
    "hiragana": "よけいな",
    "korean": "쓸데없는. 불필요한",
    "level": "N2"
  },
  {
    "kanji": "よす",
    "hiragana": "よす",
    "korean": "중지하다. 취소하다. 그만두다",
    "level": "N2"
  },
  {
    "kanji": "寄せる",
    "hiragana": "よせる",
    "korean": "밀려오다. 바싹 옆으로 대다",
    "level": "N2"
  },
  {
    "kanji": "よそ",
    "hiragana": "よそ",
    "korean": "딴 곳. 남의 집",
    "level": "N2"
  },
  {
    "kanji": "予測",
    "hiragana": "よそく",
    "korean": "예측",
    "level": "N2"
  },
  {
    "kanji": "四つ角",
    "hiragana": "よつかど",
    "korean": "네거리. 십자로",
    "level": "N2"
  },
  {
    "kanji": "ヨット",
    "hiragana": "ヨット",
    "korean": "요트",
    "level": "N2"
  },
  {
    "kanji": "酔っ払い",
    "hiragana": "よっぱらい",
    "korean": "술 취한 사람. 술주정꾼",
    "level": "N2"
  },
  {
    "kanji": "与党",
    "hiragana": "よとう",
    "korean": "여당",
    "level": "N2"
  },
  {
    "kanji": "予備",
    "hiragana": "よび",
    "korean": "예비",
    "level": "N2"
  },
  {
    "kanji": "呼び掛ける",
    "hiragana": "よびかける",
    "korean": "소래 내어 부르다. 호소하다",
    "level": "N2"
  },
  {
    "kanji": "余分な",
    "hiragana": "よぶんな",
    "korean": "여분의. 나머지의",
    "level": "N2"
  },
  {
    "kanji": "読み",
    "hiragana": "よみ",
    "korean": "읽기",
    "level": "N2"
  },
  {
    "kanji": "嫁",
    "hiragana": "よめ",
    "korean": "며느리",
    "level": "N2"
  },
  {
    "kanji": "余裕",
    "hiragana": "よゆう",
    "korean": "여유",
    "level": "N2"
  },
  {
    "kanji": "より",
    "hiragana": "より",
    "korean": "보다. 한결. 더욱더",
    "level": "N2"
  },
  {
    "kanji": "因る",
    "hiragana": "よる",
    "korean": "-로 인하다. 말미암다",
    "level": "N2"
  },
  {
    "kanji": "ら",
    "hiragana": "ら",
    "korean": "일부 명사에 붙어서 복수를 나타냄. -들",
    "level": "N2"
  },
  {
    "kanji": "来-",
    "hiragana": "らい-",
    "korean": "내- (다가올)",
    "level": "N2"
  },
  {
    "kanji": "ライター",
    "hiragana": "ライター",
    "korean": "라이터",
    "level": "N2"
  },
  {
    "kanji": "来日",
    "hiragana": "らいにち",
    "korean": "외국인이 일본에 옴. 방일",
    "level": "N2"
  },
  {
    "kanji": "落第",
    "hiragana": "らくだい",
    "korean": "낙제. 유급",
    "level": "N2"
  },
  {
    "kanji": "ラケット",
    "hiragana": "ラケット",
    "korean": "라켓",
    "level": "N2"
  },
  {
    "kanji": "ラッシュアワー",
    "hiragana": "ラッシュアワー",
    "korean": "러시아워",
    "level": "N2"
  },
  {
    "kanji": "-欄",
    "hiragana": "らん",
    "korean": "-란 (신문 등)",
    "level": "N2"
  },
  {
    "kanji": "乱暴な",
    "hiragana": "らんぼうな",
    "korean": "난폭한",
    "level": "N2"
  },
  {
    "kanji": "利益",
    "hiragana": "りえき",
    "korean": "이익",
    "level": "N2"
  },
  {
    "kanji": "利害",
    "hiragana": "りがい",
    "korean": "득실. 이해(관계)",
    "level": "N2"
  },
  {
    "kanji": "陸",
    "hiragana": "りく",
    "korean": "뭍. 육지",
    "level": "N2"
  },
  {
    "kanji": "リズム",
    "hiragana": "リズム",
    "korean": "리듬",
    "level": "N2"
  },
  {
    "kanji": "-率",
    "hiragana": "りつ",
    "korean": "-률 (비율)",
    "level": "N2"
  },
  {
    "kanji": "リポート",
    "hiragana": "リポート",
    "korean": "리포트. 보고",
    "level": "N2"
  },
  {
    "kanji": "略する",
    "hiragana": "りゃくする",
    "korean": "생략하다",
    "level": "N2"
  },
  {
    "kanji": "-流",
    "hiragana": "りゅう",
    "korean": "-류 (style)",
    "level": "N2"
  },
  {
    "kanji": "流域",
    "hiragana": "りゅういき",
    "korean": "유역",
    "level": "N2"
  },
  {
    "kanji": "両-",
    "hiragana": "りょう-",
    "korean": "양- (두)",
    "level": "N2"
  },
  {
    "kanji": "寮",
    "hiragana": "りょう",
    "korean": "기숙사",
    "level": "N2"
  },
  {
    "kanji": "-料",
    "hiragana": "りょう",
    "korean": "-료 (요금)",
    "level": "N2"
  },
  {
    "kanji": "-領",
    "hiragana": "りょう",
    "korean": "-령 (영토)",
    "level": "N2"
  },
  {
    "kanji": "漁師",
    "hiragana": "りょうし",
    "korean": "어부",
    "level": "N2"
  },
  {
    "kanji": "領事館",
    "hiragana": "りょうじかん",
    "korean": "영사관",
    "level": "N2"
  },
  {
    "kanji": "領収書",
    "hiragana": "りょうしゅうしょ",
    "korean": "영수증",
    "level": "N2"
  },
  {
    "kanji": "-力",
    "hiragana": "りょく",
    "korean": "-력 (힘)",
    "level": "N2"
  },
  {
    "kanji": "臨時",
    "hiragana": "りんじ",
    "korean": "임시",
    "level": "N2"
  },
  {
    "kanji": "例",
    "hiragana": "れい",
    "korean": "예. 선례. 전례",
    "level": "N2"
  },
  {
    "kanji": "礼",
    "hiragana": "れい",
    "korean": "예. 예의. 절. 감사의 뜻(おれい)",
    "level": "N2"
  },
  {
    "kanji": "礼儀",
    "hiragana": "れいぎ",
    "korean": "예의",
    "level": "N2"
  },
  {
    "kanji": "零点",
    "hiragana": "れいてん",
    "korean": "영점",
    "level": "N2"
  },
  {
    "kanji": "レジャー",
    "hiragana": "レジャー",
    "korean": "레저",
    "level": "N2"
  },
  {
    "kanji": "列島",
    "hiragana": "れっとう",
    "korean": "열도",
    "level": "N2"
  },
  {
    "kanji": "れんが",
    "hiragana": "れんが",
    "korean": "벽돌",
    "level": "N2"
  },
  {
    "kanji": "連合",
    "hiragana": "れんごう",
    "korean": "연합",
    "level": "N2"
  },
  {
    "kanji": "連想",
    "hiragana": "れんそう",
    "korean": "연상",
    "level": "N2"
  },
  {
    "kanji": "連続",
    "hiragana": "れんぞく",
    "korean": "연속",
    "level": "N2"
  },
  {
    "kanji": "-路",
    "hiragana": "ろ",
    "korean": "-로 (길)",
    "level": "N2"
  },
  {
    "kanji": "ろうそく",
    "hiragana": "ろうそく",
    "korean": "초. 양초. 촛불",
    "level": "N2"
  },
  {
    "kanji": "労働",
    "hiragana": "ろうどう",
    "korean": "노동",
    "level": "N2"
  },
  {
    "kanji": "ローマ字",
    "hiragana": "ローマじ",
    "korean": "로마자",
    "level": "N2"
  },
  {
    "kanji": "ロケット",
    "hiragana": "ロケット",
    "korean": "로켓",
    "level": "N2"
  },
  {
    "kanji": "ロッカー",
    "hiragana": "ロッカー",
    "korean": "로커. 보관함",
    "level": "N2"
  },
  {
    "kanji": "-論",
    "hiragana": "ろん",
    "korean": "-론 (이론)",
    "level": "N2"
  },
  {
    "kanji": "論争",
    "hiragana": "ろんそう",
    "korean": "논쟁",
    "level": "N2"
  },
  {
    "kanji": "論文",
    "hiragana": "ろんぶん",
    "korean": "논문",
    "level": "N2"
  },
  {
    "kanji": "和-",
    "hiragana": "わ-",
    "korean": "일본의-",
    "level": "N2"
  },
  {
    "kanji": "ワイン",
    "hiragana": "ワイン",
    "korean": "와인",
    "level": "N2"
  },
  {
    "kanji": "和英辞典",
    "hiragana": "わえいじてん",
    "korean": "일영사전",
    "level": "N2"
  },
  {
    "kanji": "我が",
    "hiragana": "わが",
    "korean": "나의…. 우리의…",
    "level": "N2"
  },
  {
    "kanji": "わがままな",
    "hiragana": "わがままな",
    "korean": "제멋대로 구는. 버릇없는",
    "level": "N2"
  },
  {
    "kanji": "若々しい",
    "hiragana": "わかわかしい",
    "korean": "아주 젊다. 젊디젊다. 생기발랄하다",
    "level": "N2"
  },
  {
    "kanji": "脇",
    "hiragana": "わき",
    "korean": "겨드랑이. 옆. 곁",
    "level": "N2"
  },
  {
    "kanji": "わく",
    "hiragana": "わく",
    "korean": "솟다. 솟아나다",
    "level": "N2"
  },
  {
    "kanji": "僅かな",
    "hiragana": "わずかな",
    "korean": "얼마 안 되는. 조금만 있는",
    "level": "N2"
  },
  {
    "kanji": "綿",
    "hiragana": "わた",
    "korean": "목화. 솜",
    "level": "N2"
  },
  {
    "kanji": "わびる",
    "hiragana": "わびる",
    "korean": "사죄하다. 사과하다",
    "level": "N2"
  },
  {
    "kanji": "和服",
    "hiragana": "わふく",
    "korean": "일본옷",
    "level": "N2"
  },
  {
    "kanji": "-割",
    "hiragana": "わり",
    "korean": "(숫자+)-할 (10%)",
    "level": "N2"
  },
  {
    "kanji": "割合",
    "hiragana": "わりあい",
    "korean": "비율",
    "level": "N2"
  },
  {
    "kanji": "割と",
    "hiragana": "わりと",
    "korean": "비교적",
    "level": "N2"
  },
  {
    "kanji": "悪口",
    "hiragana": "わるくち/わるぐち",
    "korean": "욕",
    "level": "N2"
  },
  {
    "kanji": "我々",
    "hiragana": "われわれ",
    "korean": "우리들 ＝われら",
    "level": "N2"
  },
  {
    "kanji": "わん",
    "hiragana": "わん",
    "korean": "공기. 도자기의 식기 ＝おわん",
    "level": "N2"
  },
  {
    "kanji": "湾",
    "hiragana": "わん",
    "korean": "만",
    "level": "N2"
  }
];
