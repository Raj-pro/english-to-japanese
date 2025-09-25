export interface Sentence {
  japanese: string;
  hiragana: string;
  pronunciation: string;
  english: string;
  note?: string;
}

export interface IntermediateCategory {
  id: string;
  name: string;
  description: string;
  sentences: Sentence[];
}

export const intermediateSentences: IntermediateCategory[] = [
  {
    id: 'greetings',
    name: 'Daily Greetings',
    description: 'Simple greeting sentences',
    sentences: [
      { japanese: '今日はいい天気ですね', hiragana: 'kyou wa ii tenki desu ne', pronunciation: 'kyou-wa-i-i-ten-ki-de-su-ne', english: 'Today is nice weather, isn\'t it?' },
      { japanese: 'お元気ですか', hiragana: 'ogenki desu ka', pronunciation: 'o-gen-ki-de-su-ka', english: 'How are you?' },
      { japanese: 'はじめまして', hiragana: 'hajimemashite', pronunciation: 'ha-ji-me-ma-shi-te', english: 'Nice to meet you' },
      { japanese: 'お疲れさまでした', hiragana: 'otsukaresama deshita', pronunciation: 'o-tsu-ka-re-sa-ma-de-shi-ta', english: 'Thank you for your hard work' },
      { japanese: 'おやすみなさい', hiragana: 'oyasumi nasai', pronunciation: 'o-ya-su-mi-na-sai', english: 'Good night' },
      { japanese: 'いってきます', hiragana: 'ittekimasu', pronunciation: 'i-tte-ki-ma-su', english: 'I\'m going (leaving home)' },
      { japanese: 'ただいま', hiragana: 'tadaima', pronunciation: 'ta-dai-ma', english: 'I\'m home' },
      { japanese: 'お帰りなさい', hiragana: 'okaerinasai', pronunciation: 'o-ka-e-ri-na-sai', english: 'Welcome home' },
      { japanese: 'こんにちは', hiragana: 'konnichiwa', pronunciation: 'kon-ni-chi-wa', english: 'Hello / Good afternoon' },
      { japanese: 'こんばんは', hiragana: 'konbanwa', pronunciation: 'kon-ban-wa', english: 'Good evening' },
      { japanese: 'おはようございます', hiragana: 'ohayou gozaimasu', pronunciation: 'o-ha-you-go-zai-ma-su', english: 'Good morning (formal)' },
      { japanese: 'さようなら', hiragana: 'sayounara', pronunciation: 'sa-you-na-ra', english: 'Goodbye' },
      { japanese: 'また明日', hiragana: 'mata ashita', pronunciation: 'ma-ta-a-shi-ta', english: 'See you tomorrow' },
      { japanese: 'お先に失礼します', hiragana: 'osaki ni shitsurei shimasu', pronunciation: 'o-sa-ki-ni-shi-tsu-rei-shi-ma-su', english: 'Excuse me for leaving first' },
      { japanese: 'お邪魔します', hiragana: 'ojama shimasu', pronunciation: 'o-ja-ma-shi-ma-su', english: 'Excuse me for intruding' },
      { japanese: 'ごめんなさい', hiragana: 'gomen nasai', pronunciation: 'go-men-na-sai', english: 'I\'m sorry' },
      { japanese: 'すみません', hiragana: 'sumimasen', pronunciation: 'su-mi-ma-sen', english: 'Excuse me / I\'m sorry' },
      { japanese: 'ありがとうございます', hiragana: 'arigatou gozaimasu', pronunciation: 'a-ri-ga-tou-go-zai-ma-su', english: 'Thank you very much' },
      { japanese: 'どういたしまして', hiragana: 'dou itashimashite', pronunciation: 'dou-i-ta-shi-ma-shi-te', english: 'You\'re welcome' },
      { japanese: 'お大事に', hiragana: 'odaiji ni', pronunciation: 'o-dai-ji-ni', english: 'Take care of yourself' }
    ]
  },
  {
    id: 'shopping',
    name: 'Shopping Phrases',
    description: 'Common shopping expressions',
    sentences: [
      { japanese: 'これはいくらですか', hiragana: 'kore wa ikura desu ka', pronunciation: 'ko-re-wa-i-ku-ra-de-su-ka', english: 'How much is this?' },
      { japanese: 'それをください', hiragana: 'sore wo kudasai', pronunciation: 'so-re-wo-ku-da-sai', english: 'Please give me that' },
      { japanese: 'レシートをください', hiragana: 'reshiito wo kudasai', pronunciation: 're-shii-to-wo-ku-da-sai', english: 'Please give me a receipt' },
      { japanese: 'カードで払います', hiragana: 'kaado de haraimasu', pronunciation: 'kaa-do-de-ha-rai-ma-su', english: 'I\'ll pay by card' },
      { japanese: '現金で払います', hiragana: 'genkin de haraimasu', pronunciation: 'gen-kin-de-ha-rai-ma-su', english: 'I\'ll pay in cash' },
      { japanese: '袋はいりません', hiragana: 'fukuro wa irimasen', pronunciation: 'fu-ku-ro-wa-i-ri-ma-sen', english: 'I don\'t need a bag' },
      { japanese: '試着できますか', hiragana: 'shichaku dekimasu ka', pronunciation: 'shi-cha-ku-de-ki-ma-su-ka', english: 'Can I try this on?' },
      { japanese: '安くしてください', hiragana: 'yasuku shite kudasai', pronunciation: 'ya-su-ku-shi-te-ku-da-sai', english: 'Please make it cheaper' },
      { japanese: 'サイズはありますか', hiragana: 'saizu wa arimasu ka', pronunciation: 'sai-zu-wa-a-ri-ma-su-ka', english: 'Do you have this in my size?' },
      { japanese: '色を変えられますか', hiragana: 'iro wo kaeraremasu ka', pronunciation: 'i-ro-wo-ka-e-ra-re-ma-su-ka', english: 'Can you change the color?' },
      { japanese: '返品できますか', hiragana: 'henpin dekimasu ka', pronunciation: 'hen-pin-de-ki-ma-su-ka', english: 'Can I return this?' },
      { japanese: '割引はありますか', hiragana: 'waribiki wa arimasu ka', pronunciation: 'wa-ri-bi-ki-wa-a-ri-ma-su-ka', english: 'Is there a discount?' },
      { japanese: 'ポイントカードはありますか', hiragana: 'pointokaado wa arimasu ka', pronunciation: 'po-in-to-kaa-do-wa-a-ri-ma-su-ka', english: 'Do you have a point card?' },
      { japanese: '包装をお願いします', hiragana: 'housou wo onegai shimasu', pronunciation: 'hou-sou-wo-o-ne-gai-shi-ma-su', english: 'Please wrap this' },
      { japanese: 'ギフト包装にしてください', hiragana: 'gifuto housou ni shite kudasai', pronunciation: 'gi-fu-to-hou-sou-ni-shi-te-ku-da-sai', english: 'Please gift wrap it' },
      { japanese: '在庫はありますか', hiragana: 'zaiko wa arimasu ka', pronunciation: 'zai-ko-wa-a-ri-ma-su-ka', english: 'Do you have this in stock?' },
      { japanese: '予約できますか', hiragana: 'yoyaku dekimasu ka', pronunciation: 'yo-ya-ku-de-ki-ma-su-ka', english: 'Can I make a reservation?' },
      { japanese: '値下げ交渉できますか', hiragana: 'nedan koudan dekimasu ka', pronunciation: 'ne-dan-kou-dan-de-ki-ma-su-ka', english: 'Can I negotiate the price?' },
      { japanese: 'クーポンは使えますか', hiragana: 'kuupon wa tsukaemasu ka', pronunciation: 'kuu-pon-wa-tsu-ka-e-ma-su-ka', english: 'Can I use a coupon?' },
      { japanese: '配送はできますか', hiragana: 'haisou wa dekimasu ka', pronunciation: 'hai-sou-wa-de-ki-ma-su-ka', english: 'Can you deliver this?' }
    ]
  },
  {
    id: 'restaurant',
    name: 'Restaurant Phrases',
    description: 'Ordering food and restaurant expressions',
    sentences: [
      { japanese: 'メニューをください', hiragana: 'menyuu wo kudasai', pronunciation: 'me-nyuu-wo-ku-da-sai', english: 'Please give me the menu' },
      { japanese: 'これを注文します', hiragana: 'kore wo chuumon shimasu', pronunciation: 'ko-re-wo-chuu-mon-shi-ma-su', english: 'I\'ll order this' },
      { japanese: '水をください', hiragana: 'mizu wo kudasai', pronunciation: 'mi-zu-wo-ku-da-sai', english: 'Please give me water' },
      { japanese: 'お会計をお願いします', hiragana: 'okaikei wo onegai shimasu', pronunciation: 'o-kai-kei-wo-o-ne-gai-shi-ma-su', english: 'Please bring the bill' },
      { japanese: 'とてもおいしいです', hiragana: 'totemo oishii desu', pronunciation: 'to-te-mo-o-i-shii-de-su', english: 'It\'s very delicious' },
      { japanese: 'ごちそうさまでした', hiragana: 'gochisousama deshita', pronunciation: 'go-chi-sou-sa-ma-de-shi-ta', english: 'Thank you for the meal' },
      { japanese: '辛くないですか', hiragana: 'karakunai desu ka', pronunciation: 'ka-ra-ku-nai-de-su-ka', english: 'Is it not spicy?' },
      { japanese: '席を予約したいです', hiragana: 'seki wo yoyaku shitai desu', pronunciation: 'se-ki-wo-yo-ya-ku-shi-tai-de-su', english: 'I want to reserve a seat' },
      { japanese: 'お勧めは何ですか', hiragana: 'osusume wa nan desu ka', pronunciation: 'o-su-su-me-wa-nan-de-su-ka', english: 'What do you recommend?' },
      { japanese: 'アレルギーがあります', hiragana: 'arerugii ga arimasu', pronunciation: 'a-re-ru-gii-ga-a-ri-ma-su', english: 'I have allergies' },
      { japanese: 'ベジタリアンです', hiragana: 'bejitarian desu', pronunciation: 'be-ji-ta-ri-an-de-su', english: 'I\'m vegetarian' },
      { japanese: '追加で注文できますか', hiragana: 'tsuika de chuumon dekimasu ka', pronunciation: 'tsu-i-ka-de-chuu-mon-de-ki-ma-su-ka', english: 'Can I order more?' },
      { japanese: 'デザートは何がありますか', hiragana: 'dezaato wa nani ga arimasu ka', pronunciation: 'de-zaa-to-wa-na-ni-ga-a-ri-ma-su-ka', english: 'What desserts do you have?' },
      { japanese: 'お腹がいっぱいです', hiragana: 'onaka ga ippai desu', pronunciation: 'o-na-ka-ga-ip-pai-de-su', english: 'I\'m full' },
      { japanese: '持ち帰りにできますか', hiragana: 'mochikae ni dekimasu ka', pronunciation: 'mo-chi-ka-e-ni-de-ki-ma-su-ka', english: 'Can I take this to go?' },
      { japanese: 'お箸をください', hiragana: 'ohashi wo kudasai', pronunciation: 'o-ha-shi-wo-ku-da-sai', english: 'Please give me chopsticks' },
      { japanese: 'フォークはありますか', hiragana: 'fooku wa arimasu ka', pronunciation: 'foo-ku-wa-a-ri-ma-su-ka', english: 'Do you have a fork?' },
      { japanese: 'トイレはどこですか', hiragana: 'toire wa doko desu ka', pronunciation: 'to-i-re-wa-do-ko-de-su-ka', english: 'Where is the restroom?' },
      { japanese: '禁煙席はありますか', hiragana: 'kinenseki wa arimasu ka', pronunciation: 'ki-nen-se-ki-wa-a-ri-ma-su-ka', english: 'Do you have non-smoking seats?' },
      { japanese: '子供用の椅子はありますか', hiragana: 'kodomo you no isu wa arimasu ka', pronunciation: 'ko-do-mo-you-no-i-su-wa-a-ri-ma-su-ka', english: 'Do you have children\'s chairs?' }
    ]
  },
  {
    id: 'transportation',
    name: 'Transportation',
    description: 'Travel and transport related phrases',
    sentences: [
      { japanese: '駅はどこですか', hiragana: 'eki wa doko desu ka', pronunciation: 'e-ki-wa-do-ko-de-su-ka', english: 'Where is the station?' },
      { japanese: '電車に乗ります', hiragana: 'densha ni norimasu', pronunciation: 'den-sha-ni-no-ri-ma-su', english: 'I\'ll take the train' },
      { japanese: 'タクシーを呼んでください', hiragana: 'takushii wo yonde kudasai', pronunciation: 'ta-ku-shii-wo-yon-de-ku-da-sai', english: 'Please call a taxi' },
      { japanese: '空港まで行きます', hiragana: 'kuukou made ikimasu', pronunciation: 'kuu-kou-ma-de-i-ki-ma-su', english: 'I\'m going to the airport' },
      { japanese: 'バス停はどこですか', hiragana: 'basu tei wa doko desu ka', pronunciation: 'ba-su-tei-wa-do-ko-de-su-ka', english: 'Where is the bus stop?' },
      { japanese: '切符を買います', hiragana: 'kippu wo kaimasu', pronunciation: 'ki-pu-wo-kai-ma-su', english: 'I\'ll buy a ticket' },
      { japanese: '次の駅で降ります', hiragana: 'tsugi no eki de orimasu', pronunciation: 'tsu-gi-no-e-ki-de-o-ri-ma-su', english: 'I\'ll get off at the next station' },
      { japanese: '道に迷いました', hiragana: 'michi ni mayoimashita', pronunciation: 'mi-chi-ni-ma-yoi-ma-shi-ta', english: 'I got lost' },
      { japanese: '地図を見せてください', hiragana: 'chizu wo misete kudasai', pronunciation: 'chi-zu-wo-mi-se-te-ku-da-sai', english: 'Please show me the map' },
      { japanese: '新幹線に乗ります', hiragana: 'shinkansen ni norimasu', pronunciation: 'shin-kan-sen-ni-no-ri-ma-su', english: 'I\'ll take the Shinkansen' },
      { japanese: '飛行機の時間は何時ですか', hiragana: 'hikouki no jikan wa nanji desu ka', pronunciation: 'hi-kou-ki-no-ji-kan-wa-nan-ji-de-su-ka', english: 'What time is the flight?' },
      { japanese: '乗り換えは必要ですか', hiragana: 'norikae wa hitsuyou desu ka', pronunciation: 'no-ri-ka-e-wa-hi-tsu-you-de-su-ka', english: 'Do I need to transfer?' },
      { japanese: 'プラットフォームは何番ですか', hiragana: 'purattofoomu wa nanban desu ka', pronunciation: 'pu-rat-to-foo-mu-wa-nan-ban-de-su-ka', english: 'Which platform is it?' },
      { japanese: '遅延していますか', hiragana: 'chien shite imasu ka', pronunciation: 'chi-en-shi-te-i-ma-su-ka', english: 'Is it delayed?' },
      { japanese: '予約をキャンセルしたいです', hiragana: 'yoyaku wo kyanseru shitai desu', pronunciation: 'yo-ya-ku-wo-kyan-se-ru-shi-tai-de-su', english: 'I want to cancel my reservation' },
      { japanese: '荷物を預けられますか', hiragana: 'nimotsu wo azukeraremasu ka', pronunciation: 'ni-mo-tsu-wo-a-zu-ke-ra-re-ma-su-ka', english: 'Can I check my baggage?' },
      { japanese: 'タクシーの料金はいくらですか', hiragana: 'takushii no ryookin wa ikura desu ka', pronunciation: 'ta-ku-shii-no-ryou-kin-wa-i-ku-ra-de-su-ka', english: 'How much is the taxi fare?' },
      { japanese: 'レンタカーを借りたいです', hiragana: 'rentakaa wo karitai desu', pronunciation: 'ren-ta-kaa-wo-ka-ri-tai-de-su', english: 'I want to rent a car' },
      { japanese: '自転車を貸してください', hiragana: 'jitensha wo kashite kudasai', pronunciation: 'ji-ten-sha-wo-ka-shi-te-ku-da-sai', english: 'Please lend me a bicycle' },
      { japanese: '道を教えてください', hiragana: 'michi wo oshiete kudasai', pronunciation: 'mi-chi-wo-o-shi-e-te-ku-da-sai', english: 'Please tell me the way' }
    ]
  },
  {
    id: 'weather',
    name: 'Weather Talk',
    description: 'Weather-related conversations',
    sentences: [
      { japanese: '今日は暑いです', hiragana: 'kyou wa atsui desu', pronunciation: 'kyou-wa-a-tsui-de-su', english: 'Today is hot' },
      { japanese: '昨日は寒かった', hiragana: 'kinou wa samukatta', pronunciation: 'ki-nou-wa-sa-mu-kat-ta', english: 'Yesterday was cold' },
      { japanese: '雨が降っています', hiragana: 'ame ga futte imasu', pronunciation: 'a-me-ga-fut-te-i-ma-su', english: 'It\'s raining' },
      { japanese: '雪が降りました', hiragana: 'yuki ga furimashita', pronunciation: 'yu-ki-ga-fu-ri-ma-shi-ta', english: 'It snowed' },
      { japanese: '風が強いです', hiragana: 'kaze ga tsuyoi desu', pronunciation: 'ka-ze-ga-tsu-yoi-de-su', english: 'The wind is strong' },
      { japanese: '晴れていますね', hiragana: 'harete imasu ne', pronunciation: 'ha-re-te-i-ma-su-ne', english: 'It\'s sunny, isn\'t it?' },
      { japanese: '曇っています', hiragana: 'kumotte imasu', pronunciation: 'ku-mot-te-i-ma-su', english: 'It\'s cloudy' },
      { japanese: '台風が来ます', hiragana: 'taifuu ga kimasu', pronunciation: 'tai-fuu-ga-ki-ma-su', english: 'A typhoon is coming' },
      { japanese: '気温は何度ですか', hiragana: 'kion wa nan do desu ka', pronunciation: 'ki-on-wa-nan-do-de-su-ka', english: 'What\'s the temperature?' },
      { japanese: '湿度が高いです', hiragana: 'shitsudo ga takai desu', pronunciation: 'shi-tsu-do-ga-ta-kai-de-su', english: 'The humidity is high' },
      { japanese: '霧が出ています', hiragana: 'kiri ga dete imasu', pronunciation: 'ki-ri-ga-de-te-i-ma-su', english: 'It\'s foggy' },
      { japanese: '雷が鳴っています', hiragana: 'kaminari ga natte imasu', pronunciation: 'ka-mi-na-ri-ga-nat-te-i-ma-su', english: 'It\'s thundering' },
      { japanese: '虹が出ています', hiragana: 'niji ga dete imasu', pronunciation: 'ni-ji-ga-de-te-i-ma-su', english: 'There\'s a rainbow' },
      { japanese: '気圧が低いです', hiragana: 'kiatsu ga hikui desu', pronunciation: 'ki-a-tsu-ga-hi-kui-de-su', english: 'The atmospheric pressure is low' },
      { japanese: '花粉症がひどいです', hiragana: 'kafunshou ga hidoi desu', pronunciation: 'ka-fun-shou-ga-hi-doi-de-su', english: 'My hay fever is bad' },
      { japanese: '傘を持ってきてよかったです', hiragana: 'kasa wo mottekite yokatta desu', pronunciation: 'ka-sa-wo-mot-te-ki-te-yo-kat-ta-de-su', english: 'I\'m glad I brought an umbrella' },
      { japanese: '天気が変わりやすいです', hiragana: 'tenki ga kawarigai desu', pronunciation: 'ten-ki-ga-ka-wa-ri-gai-de-su', english: 'The weather changes easily' },
      { japanese: '季節の変わり目です', hiragana: 'kisetsu no kawarime desu', pronunciation: 'ki-se-tsu-no-ka-wa-ri-me-de-su', english: 'It\'s the change of seasons' },
      { japanese: '夏は暑くて冬は寒いです', hiragana: 'natsu wa atsukute fuyu wa samui desu', pronunciation: 'na-tsu-wa-a-tsu-ku-te-fu-yu-wa-sa-mui-de-su', english: 'Summer is hot and winter is cold' },
      { japanese: '天気予報を見ましたか', hiragana: 'tenki yohou wo mimashita ka', pronunciation: 'ten-ki-yo-hou-wo-mi-ma-shi-ta-ka', english: 'Did you check the weather forecast?' }
    ]
  }
];