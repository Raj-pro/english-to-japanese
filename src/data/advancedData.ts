export interface Example {
  japanese: string;
  hiragana: string;
  pronunciation: string;
  english: string;
  breakdown: string;
}

export interface AdvancedLesson {
  id: string;
  name: string;
  description: string;
  grammarPoint: string;
  examples: Example[];
}

export const advancedLessons: AdvancedLesson[] = [
  {
    id: 'keigo',
    name: 'Keigo (Honorific Language)',
    description: 'Polite and respectful language forms',
    grammarPoint: 'Using respectful language to show politeness and social hierarchy',
    examples: [
      {
        japanese: 'いらっしゃいませ、何かお探しでしょうか',
        hiragana: 'irasshaimase, nanika osagashi deshou ka',
        pronunciation: 'i-ras-shai-ma-se-na-ni-ka-o-sa-ga-shi-de-shou-ka',
        english: 'Welcome, are you looking for something?',
        breakdown: 'いらっしゃいませ (respectful welcome) + お探し (honorific form of "looking for")'
      },
      {
        japanese: 'お忙しい中、お時間をいただき、ありがとうございます',
        hiragana: 'oisogashii naka, ojikan wo itadaki, arigatou gozaimasu',
        pronunciation: 'o-i-so-ga-shii-na-ka-o-ji-kan-wo-i-ta-da-ki-a-ri-ga-tou-go-zai-ma-su',
        english: 'Thank you for taking time out of your busy schedule',
        breakdown: 'お忙しい (honorific "busy") + いただき (humble form of "receive") + formal thanks'
      },
      {
        japanese: '恐れ入りますが、もう一度おっしゃっていただけませんか',
        hiragana: 'osore irimasu ga, mou ichido osshatte itadakemasen ka',
        pronunciation: 'o-so-re-i-ri-ma-su-ga-mou-i-chi-do-os-shat-te-i-ta-da-ke-ma-sen-ka',
        english: 'I\'m sorry to trouble you, but could you please say that again?',
        breakdown: '恐れ入りますが (formal apology) + おっしゃって (honorific "say") + いただけませんか (polite request)'
      },
      {
        japanese: 'お名前をお伺いしてもよろしいでしょうか',
        hiragana: 'onamae wo ukagai shite mo yoroshii deshou ka',
        pronunciation: 'o-na-ma-e-wo-u-ka-gai-shi-te-mo-yo-ro-shii-de-shou-ka',
        english: 'May I ask your name?',
        breakdown: 'お名前 (honorific "name") + お伺いする (humble form of "ask") + てもよろしいでしょうか (formal permission request)'
      },
      {
        japanese: 'ご迷惑をおかけして申し訳ございません',
        hiragana: 'gomeiwaku wo okake shite moushiwake gozaimasen',
        pronunciation: 'go-mei-wa-ku-wo-o-ka-ke-shi-te-mou-shi-wa-ke-go-zai-ma-sen',
        english: 'I\'m very sorry for causing you trouble',
        breakdown: 'ご迷惑 (honorific "trouble") + おかけする (causative honorific) + 申し訳ございません (formal apology)'
      },
      {
        japanese: 'お手伝いさせていただきます',
        hiragana: 'otetsudai sasete itadakimasu',
        pronunciation: 'o-te-tsu-dai-sa-se-te-i-ta-da-ki-ma-su',
        english: 'I will help you',
        breakdown: 'お手伝い (honorific "help") + させていただく (humble permission form)'
      },
      {
        japanese: 'ご指導いただき、感謝しております',
        hiragana: 'goshidou itadaki, kansha shite orimasu',
        pronunciation: 'go-shi-dou-i-ta-da-ki-kan-sha-shi-te-o-ri-ma-su',
        english: 'I am grateful for your guidance',
        breakdown: 'ご指導 (honorific "guidance") + いただく (humble receive) + 感謝しております (formal gratitude)'
      },
      {
        japanese: 'お時間を割いていただき、ありがとうございます',
        hiragana: 'ojikan wo sai itadaki, arigatou gozaimasu',
        pronunciation: 'o-ji-kan-wo-sa-i-ta-da-ki-a-ri-ga-tou-go-zai-ma-su',
        english: 'Thank you for sparing your time',
        breakdown: 'お時間を割く (honorific "spare time") + いただく (humble receive) + formal thanks'
      }
    ]
  },
  {
    id: 'conditionals',
    name: 'Conditional Forms',
    description: 'If-then statements and hypothetical situations',
    grammarPoint: 'Using たら, と, ば, and なら for different types of conditional statements',
    examples: [
      {
        japanese: '雨が降ったら、家にいます',
        hiragana: 'ame ga futtara, ie ni imasu',
        pronunciation: 'a-me-ga-fut-ta-ra-i-e-ni-i-ma-su',
        english: 'If it rains, I will stay home',
        breakdown: 'たら form expresses a conditional with uncertain outcome'
      },
      {
        japanese: '宝くじに当たれば、新しい車を買います',
        hiragana: 'takarakuji ni atareba, atarashii kuruma wo kaimasu',
        pronunciation: 'ta-ka-ra-ku-ji-ni-a-ta-re-ba-a-ta-ra-shii-ku-ru-ma-wo-kai-ma-su',
        english: 'If I win the lottery, I will buy a new car',
        breakdown: 'ば form expresses a hypothetical condition with a logical result'
      },
      {
        japanese: '時間があるなら、映画を見に行きましょう',
        hiragana: 'jikan ga aru nara, eiga wo mi ni ikimashou',
        pronunciation: 'ji-kan-ga-a-ru-na-ra-ei-ga-wo-mi-ni-i-ki-ma-shou',
        english: 'If you have time, let\'s go see a movie',
        breakdown: 'なら form expresses a condition based on given information or assumption'
      },
      {
        japanese: '勉強すれば、試験に合格できます',
        hiragana: 'benkyou sureba, shiken ni goukaku dekimasu',
        pronunciation: 'ben-kyou-su-re-ba-shi-ken-ni-gou-ka-ku-de-ki-ma-su',
        english: 'If you study, you can pass the exam',
        breakdown: 'ば form shows logical consequence of studying'
      },
      {
        japanese: '明日雨が降ったら、ピクニックは中止です',
        hiragana: 'ashita ame ga futtara, pikunikku wa chuushi desu',
        pronunciation: 'a-shi-ta-a-me-ga-fut-ta-ra-pi-ku-nik-ku-wa-chuu-shi-de-su',
        english: 'If it rains tomorrow, the picnic is cancelled',
        breakdown: 'たら form for uncertain future condition'
      },
      {
        japanese: 'お金があれば、海外旅行に行きたいです',
        hiragana: 'okane ga areba, kaigai ryokou ni ikitai desu',
        pronunciation: 'o-ka-ne-ga-a-re-ba-kai-gai-ryo-kou-ni-i-ki-tai-de-su',
        english: 'If I had money, I would like to go on an overseas trip',
        breakdown: 'ば form for hypothetical situation'
      },
      {
        japanese: '君が行くなら、私も一緒に行きます',
        hiragana: 'kimi ga iku nara, watashi mo issho ni ikimasu',
        pronunciation: 'ki-mi-ga-i-ku-na-ra-wa-ta-shi-mo-is-sho-ni-i-ki-ma-su',
        english: 'If you go, I will go with you too',
        breakdown: 'なら form based on the other person\'s decision'
      },
      {
        japanese: '早く来なければ、電車に乗り遅れます',
        hiragana: 'hayaku konakereba, densha ni noriokuremasu',
        pronunciation: 'ha-ya-ku-ko-na-ke-re-ba-den-sha-ni-no-ri-o-ku-re-ma-su',
        english: 'If you don\'t come early, you\'ll miss the train',
        breakdown: 'なければ (negative ば) expresses "if not" condition'
      }
    ]
  },
  {
    id: 'causative',
    name: 'Causative Form',
    description: 'Making or letting someone do something',
    grammarPoint: 'Using せる/させる to express causing someone to do an action',
    examples: [
      {
        japanese: '先生は学生に漢字を覚えさせました',
        hiragana: 'sensei wa gakusei ni kanji wo oboesasemashita',
        pronunciation: 'sen-sei-wa-ga-ku-sei-ni-kan-ji-wo-o-bo-e-sa-se-ma-shi-ta',
        english: 'The teacher made the students memorize kanji',
        breakdown: '覚えさせる (causative of 覚える) - forcing someone to memorize'
      },
      {
        japanese: '子供を公園で遊ばせています',
        hiragana: 'kodomo wo kouen de asobasete imasu',
        pronunciation: 'ko-do-mo-wo-kou-en-de-a-so-ba-se-te-i-ma-su',
        english: 'I\'m letting the children play in the park',
        breakdown: '遊ばせる (causative of 遊ぶ) - allowing someone to play'
      },
      {
        japanese: '部下に資料を作らせました',
        hiragana: 'buka ni shiryou wo tsukurasemashita',
        pronunciation: 'bu-ka-ni-shi-ryou-wo-tsu-ku-ra-se-ma-shi-ta',
        english: 'I had my subordinate create the materials',
        breakdown: '作らせる (causative of 作る) - having someone create something'
      },
      {
        japanese: '医者は患者に薬を飲ませました',
        hiragana: 'isha wa kanja ni kusuri wo nomasemashita',
        pronunciation: 'i-sha-wa-kan-ja-ni-ku-su-ri-wo-no-ma-se-ma-shi-ta',
        english: 'The doctor made the patient take medicine',
        breakdown: '飲ませる (causative of 飲む) - making someone take medicine'
      },
      {
        japanese: '親は子供に野菜を食べさせます',
        hiragana: 'oya wa kodomo ni yasai wo tabesasemasu',
        pronunciation: 'o-ya-wa-ko-do-mo-ni-ya-sai-wo-ta-be-sa-se-ma-su',
        english: 'Parents make their children eat vegetables',
        breakdown: '食べさせる (causative of 食べる) - making children eat vegetables'
      },
      {
        japanese: '上司は部下に残業をさせました',
        hiragana: 'joushi wa buka ni zangyou wo sasemashita',
        pronunciation: 'jou-shi-wa-bu-ka-ni-zan-gyou-wo-sa-se-ma-shi-ta',
        english: 'The boss made the subordinate work overtime',
        breakdown: 'させる (causative of する) - making someone work overtime'
      },
      {
        japanese: '先生は生徒に発表をさせます',
        hiragana: 'sensei wa seito ni happyou wo sasemasu',
        pronunciation: 'sen-sei-wa-sei-to-ni-hap-pyou-wo-sa-se-ma-su',
        english: 'The teacher makes students give presentations',
        breakdown: 'させる (causative of する) - making students present'
      },
      {
        japanese: '母は子供に宿題をさせています',
        hiragana: 'haha wa kodomo ni shukudai wo sasete imasu',
        pronunciation: 'ha-ha-wa-ko-do-mo-ni-shu-ku-dai-wo-sa-se-te-i-ma-su',
        english: 'Mother is making her child do homework',
        breakdown: 'させる (causative of する) - making child do homework'
      }
    ]
  },
  {
    id: 'passive',
    name: 'Passive Form',
    description: 'Actions done to the subject',
    grammarPoint: 'Using れる/られる to express passive voice and suffering passive',
    examples: [
      {
        japanese: 'この本は多くの人に読まれています',
        hiragana: 'kono hon wa ooku no hito ni yomarete imasu',
        pronunciation: 'ko-no-hon-wa-oo-ku-no-hi-to-ni-yo-ma-re-te-i-ma-su',
        english: 'This book is read by many people',
        breakdown: '読まれる (passive of 読む) - being read by someone'
      },
      {
        japanese: '雨に降られて、服が濡れました',
        hiragana: 'ame ni furarete, fuku ga nuremashita',
        pronunciation: 'a-me-ni-fu-ra-re-te-fu-ku-ga-nu-re-ma-shi-ta',
        english: 'I got caught in the rain and my clothes got wet',
        breakdown: '降られる (suffering passive of 降る) - being negatively affected by rain'
      },
      {
        japanese: '新しい法律が議会で可決されました',
        hiragana: 'atarashii houritsu ga gikai de kaketsu saremashita',
        pronunciation: 'a-ta-ra-shii-hou-ri-tsu-ga-gi-kai-de-ka-ke-tsu-sa-re-ma-shi-ta',
        english: 'A new law was passed by the parliament',
        breakdown: '可決される (passive of 可決する) - being passed/approved'
      },
      {
        japanese: '先生に褒められて、嬉しいです',
        hiragana: 'sensei ni homerarete, ureshii desu',
        pronunciation: 'sen-sei-ni-ho-me-ra-re-te-u-re-shii-de-su',
        english: 'I\'m happy to be praised by the teacher',
        breakdown: '褒められる (passive of 褒める) - being praised'
      },
      {
        japanese: '友達に騙されて、お金を失いました',
        hiragana: 'tomodachi ni damasarete, okane wo ushinaimashita',
        pronunciation: 'to-mo-da-chi-ni-da-ma-sa-re-te-o-ka-ne-wo-u-shi-nai-ma-shi-ta',
        english: 'I was tricked by my friend and lost money',
        breakdown: '騙される (passive of 騙す) - being tricked (suffering passive)'
      },
      {
        japanese: 'この絵はピカソによって描かれました',
        hiragana: 'kono e wa pikaso ni yotte kakararemashita',
        pronunciation: 'ko-no-e-wa-pi-ka-so-ni-yot-te-ka-ka-ra-re-ma-shi-ta',
        english: 'This painting was drawn by Picasso',
        breakdown: '描かれる (passive of 描く) - being drawn by someone'
      },
      {
        japanese: '犬に噛まれて、病院に行きました',
        hiragana: 'inu ni kamarete, byouin ni ikimashita',
        pronunciation: 'i-nu-ni-ka-ma-re-te-byou-in-ni-i-ki-ma-shi-ta',
        english: 'I was bitten by a dog and went to the hospital',
        breakdown: '噛まれる (passive of 噛む) - being bitten (suffering passive)'
      },
      {
        japanese: 'この映画は多くの人に愛されています',
        hiragana: 'kono eiga wa ooku no hito ni aisarete imasu',
        pronunciation: 'ko-no-ei-ga-wa-oo-ku-no-hi-to-ni-ai-sa-re-te-i-ma-su',
        english: 'This movie is loved by many people',
        breakdown: '愛される (passive of 愛する) - being loved'
      }
    ]
  },
  {
    id: 'complex-grammar',
    name: 'Complex Grammar Patterns',
    description: 'Advanced grammar constructions',
    grammarPoint: 'Using complex patterns like によって, に関して, というのは',
    examples: [
      {
        japanese: '技術の進歩によって、私たちの生活は大きく変わりました',
        hiragana: 'gijutsu no shinpo ni yotte, watashitachi no seikatsu wa ookiku kawarimashita',
        pronunciation: 'gi-ju-tsu-no-shin-po-ni-yot-te-wa-ta-shi-ta-chi-no-sei-ka-tsu-wa-oo-ki-ku-ka-wa-ri-ma-shi-ta',
        english: 'Due to technological advancement, our lives have changed greatly',
        breakdown: 'によって indicates cause/means + 大きく (greatly) + 変わる (change)'
      },
      {
        japanese: '環境問題に関して、政府は新しい政策を発表しました',
        hiragana: 'kankyou mondai ni kanshite, seifu wa atarashii seisaku wo happyou shimashita',
        pronunciation: 'kan-kyou-mon-dai-ni-kan-shi-te-sei-fu-wa-a-ta-ra-shii-sei-sa-ku-wo-hap-pyou-shi-ma-shi-ta',
        english: 'Regarding environmental issues, the government announced a new policy',
        breakdown: 'に関して (regarding/concerning) + 政策 (policy) + 発表する (announce)'
      },
      {
        japanese: '彼が言ったというのは、本当だったのでしょうか',
        hiragana: 'kare ga itta to iu no wa, hontou datta no deshou ka',
        pronunciation: 'ka-re-ga-it-ta-to-iu-no-wa-hon-tou-dat-ta-no-de-shou-ka',
        english: 'I wonder if what he said was really true',
        breakdown: 'というのは (the thing that/what is called) + でしょうか (wondering/probability)'
      },
      {
        japanese: 'この問題については、専門家の意見を聞く必要があります',
        hiragana: 'kono mondai ni tsuite wa, senmonka no iken wo kiku hitsuyou ga arimasu',
        pronunciation: 'ko-no-mon-dai-ni-tsu-i-te-wa-sen-mon-ka-no-i-ken-wo-ki-ku-hi-tsu-you-ga-a-ri-ma-su',
        english: 'Regarding this problem, we need to hear expert opinions',
        breakdown: 'については (concerning/as for) + 専門家 (expert) + 意見 (opinion) + 聞く (hear)'
      },
      {
        japanese: '経済の発展に伴って、環境破壊も進んでいます',
        hiragana: 'keizai no hatten ni tomonatte, kankyou hakai mo susunde imasu',
        pronunciation: 'kei-zai-no-hat-ten-ni-to-mo-nat-te-kan-kyou-ha-kai-mo-su-sun-de-i-ma-su',
        english: 'Along with economic development, environmental destruction is also progressing',
        breakdown: 'に伴って (along with/accompanying) + 環境破壊 (environmental destruction) + 進む (progress)'
      },
      {
        japanese: 'この計画に関しては、多くの反対意見が出ています',
        hiragana: 'kono keikaku ni kanshite wa, ooku no hantai iken ga dete imasu',
        pronunciation: 'ko-no-kei-ka-ku-ni-kan-shi-te-wa-oo-ku-no-han-tai-i-ken-ga-de-te-i-ma-su',
        english: 'Regarding this plan, many opposing opinions have come out',
        breakdown: 'に関しては (concerning/as for) + 反対意見 (opposing opinions) + 出る (come out)'
      },
      {
        japanese: '成功するかどうかは、努力次第です',
        hiragana: 'seikou suru ka dou ka wa, doryoku shidai desu',
        pronunciation: 'sei-kou-su-ru-ka-dou-ka-wa-do-ryo-ku-shi-dai-de-su',
        english: 'Whether you succeed or not depends on your effort',
        breakdown: '次第です (depends on) + 努力 (effort) + 成功する (succeed)'
      },
      {
        japanese: 'このような状況においては、慎重な対応が必要です',
        hiragana: 'kono you na joukyou ni oite wa, shincho na taiou ga hitsuyou desu',
        pronunciation: 'ko-no-you-na-jou-kyou-ni-o-i-te-wa-shin-cho-na-tai-ou-ga-hi-tsu-you-de-su',
        english: 'In this kind of situation, careful response is necessary',
        breakdown: 'においては (in/as for) + 慎重な (careful) + 対応 (response) + 必要 (necessary)'
      }
    ]
  }
];